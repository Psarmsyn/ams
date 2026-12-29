<?php
/**
 * AMS Africa website assistant.  POST /api/assistant.php  {messages:[{role,content}], page}
 * Returns {reply} where the reply may end with the token [[WHATSAPP]] (the widget turns it into
 * a WhatsApp hand-off button).
 *
 * Calls the Claude Messages API over HTTPS with PHP's cURL extension. (Namecheap shared hosting
 * has no Composer, so the official anthropic-sdk-php package can't be installed; if the host
 * gains Composer, swap callClaude() for the SDK.)
 *
 * The API key is read from, in order:
 *   1. the ANTHROPIC_API_KEY environment variable
 *   2. amsa-config.php one level ABOVE public_html (recommended, never web-served)
 *   3. api/config.php next to this file (blocked by api/.htaccess)
 * Each config file returns: array('anthropic_api_key' => 'sk-ant-...', 'model' => 'claude-opus-5-5')
 * Without a key it answers 503 and the widget falls back to its built-in answers + WhatsApp.
 */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function out($code, $data) { http_response_code($code); echo json_encode($data); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, array('error' => 'method'));

// Same-site only (browsers always send Origin on a cross-site fetch POST).
$host = isset($_SERVER['HTTP_HOST']) ? $_SERVER['HTTP_HOST'] : '';
if (!empty($_SERVER['HTTP_ORIGIN']) && parse_url($_SERVER['HTTP_ORIGIN'], PHP_URL_HOST) !== preg_replace('/:\d+$/', '', $host)) out(403, array('error' => 'origin'));

// ---- config ----
$cfg = array();
foreach (array(dirname(dirname(__DIR__)) . '/amsa-config.php', __DIR__ . '/config.php') as $f) {
  if (is_readable($f)) { $c = include $f; if (is_array($c)) { $cfg = $c; break; } }
}
$key = getenv('ANTHROPIC_API_KEY') ?: (isset($cfg['anthropic_api_key']) ? $cfg['anthropic_api_key'] : '');
$model = isset($cfg['model']) ? $cfg['model'] : 'claude-opus-5-5';
if (!$key) out(503, array('error' => 'not_configured'));

// ---- rate limit: 30 messages per IP per hour ----
$ip = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : 'x';
$rl = sys_get_temp_dir() . '/amsa-ai-' . sha1($ip . 'amsa');
$now = time(); $hits = array();
if (is_readable($rl)) { $hits = json_decode((string)file_get_contents($rl), true); if (!is_array($hits)) $hits = array(); }
$fresh = array(); foreach ($hits as $t) { if ($t > $now - 3600) $fresh[] = $t; }
if (count($fresh) >= 30) out(429, array('error' => 'rate_limited'));
$fresh[] = $now; @file_put_contents($rl, json_encode($fresh), LOCK_EX);

// ---- input ----
$in = json_decode((string)file_get_contents('php://input'), true);
if (!is_array($in) || !isset($in['messages']) || !is_array($in['messages'])) out(400, array('error' => 'bad_request'));

function clip($s, $n) { // UTF-8 safe truncate without mbstring
  $s = (string)$s;
  if (preg_match('/^.{0,' . (int)$n . '}/us', $s, $m)) return $m[0];
  return substr($s, 0, $n);
}
$msgs = array();
foreach (array_slice($in['messages'], -16) as $m) {
  if (!is_array($m) || !isset($m['role'], $m['content'])) continue;
  $role = $m['role'] === 'assistant' ? 'assistant' : 'user';
  $text = trim(clip($m['content'], $role === 'user' ? 800 : 2400));
  if ($text === '') continue;
  // merge consecutive same-role turns so roles alternate
  $last = count($msgs) - 1;
  if ($last >= 0 && $msgs[$last]['role'] === $role) { $msgs[$last]['content'] .= "\n\n" . $text; continue; }
  $msgs[] = array('role' => $role, 'content' => $text);
}
while (count($msgs) && $msgs[0]['role'] !== 'user') array_shift($msgs);
if (!count($msgs) || $msgs[count($msgs) - 1]['role'] !== 'user') out(400, array('error' => 'bad_request'));

// Instructions + facts generated from the site's content (scripts/assistant-knowledge.mjs).
$system = (string)@file_get_contents(__DIR__ . '/assistant-prompt.txt') . "\n" . (string)@file_get_contents(__DIR__ . '/assistant-knowledge.txt');
$page = isset($in['page']) ? preg_replace('~[^a-z0-9/_-]~i', '', clip($in['page'], 80)) : '/';

// ---- Claude ----
$body = array(
  'model' => $model,
  'max_tokens' => 2048,
  'system' => array(
    // stable prefix, cached across visitors
    array('type' => 'text', 'text' => $system, 'cache_control' => array('type' => 'ephemeral')),
  ),
  'messages' => $msgs,
  'output_config' => array('effort' => 'low'), // short chat replies
  'fallbacks' => 'default',                     // server-side fallback if a request is declined
);
// the visitor's current page, as a mid-conversation system note after the last user turn
$body['messages'][] = array('role' => 'system', 'content' => 'The visitor is on the page ' . $page . '.');

$ch = curl_init('https://api.anthropic.com/v1/messages');
curl_setopt_array($ch, array(
  CURLOPT_POST => true,
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_TIMEOUT => 40,
  CURLOPT_HTTPHEADER => array(
    'Content-Type: application/json',
    'x-api-key: ' . $key,
    'anthropic-version: 2026-10-21',
    'anthropic-beta: server-side-fallback-2026-07-01',
  ),
  CURLOPT_POSTFIELDS => json_encode($body),
));
$raw = curl_exec($ch);
$status = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
$err = curl_error($ch);
curl_close($ch);

if ($raw === false) { error_log('AMSA assistant curl: ' . $err); out(502, array('error' => 'upstream')); }
$res = json_decode($raw, true);
if ($status !== 200 || !is_array($res)) {
  error_log('AMSA assistant API ' . $status . ': ' . substr((string)$raw, 0, 500));
  out($status === 429 ? 429 : 502, array('error' => 'upstream'));
}

if (isset($res['stop_reason']) && $res['stop_reason'] === 'refusal') {
  out(200, array('reply' => "I can't help with that here, but our team can talk it through with you.\n[[WHATSAPP]]"));
}
$text = '';
if (isset($res['content']) && is_array($res['content'])) {
  foreach ($res['content'] as $b) { if (isset($b['type']) && $b['type'] === 'text') $text .= $b['text']; }
}
$text = trim($text);
if ($text === '') out(502, array('error' => 'empty'));
out(200, array('reply' => $text));
