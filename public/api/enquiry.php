<?php
// AMS Africa website enquiry handler.
// Runs on the Namecheap Stellar (cPanel) host next to the static site. Receives the contact form,
// validates it, and emails it to the sales inbox using the server's own mail().
// Configure the two addresses below before launch (see docs/launch-checklist.md).

$TO   = 'info@amsafrica.com.ng';       // inbox that receives enquiries
$FROM = 'website@amsa.com.ng';         // must be an address on this hosting account's domain

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function fail($code, $msg) { http_response_code($code); echo json_encode(['ok' => false, 'error' => $msg]); exit; }
function clean($k, $max = 200) {
  $v = isset($_POST[$k]) ? trim((string)$_POST[$k]) : '';
  $v = str_replace(["\r", "\n"], $k === 'message' ? ["", "\n"] : ' ', $v);
  return mb_substr($v, 0, $max);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail(405, 'Method not allowed');

// Only accept posts from our own pages.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = $_SERVER['HTTP_HOST'] ?? '';
if ($origin && parse_url($origin, PHP_URL_HOST) !== $host) fail(403, 'Forbidden');

// Honeypot: real visitors never fill this.
if (!empty($_POST['website'])) { echo json_encode(['ok' => true]); exit; }

// Simple rate limit: 5 enquiries per IP per hour.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$bucket = sys_get_temp_dir() . '/amsa_rl_' . md5($ip);
$hits = array_filter(@json_decode(@file_get_contents($bucket), true) ?: [], fn($t) => $t > time() - 3600);
if (count($hits) >= 5) fail(429, 'Too many requests');
$hits[] = time();
@file_put_contents($bucket, json_encode(array_values($hits)));

$name    = clean('name', 120);
$email   = clean('email', 160);
$company = clean('company', 160);
$phone   = clean('phone', 40);
$country = clean('country', 80);
$topic   = clean('topic', 80);
$area    = clean('area', 80);
$message = clean('message', 5000);

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($message) < 10) fail(422, 'Please complete the required fields.');

$subject = 'Website enquiry: ' . ($topic ?: 'General') . ' – ' . ($company ?: $name);
$body = "New enquiry from amsa.com.ng\n\n"
  . "Name:     $name\nCompany:  $company\nEmail:    $email\nPhone:    $phone\nCountry:  $country\n"
  . "Topic:    $topic\nArea:     $area\n\nMessage:\n$message\n\n"
  . "--\nSent " . date('Y-m-d H:i') . " from IP $ip\n";

$headers = [
  'From: AMS Africa website <' . $FROM . '>',
  'Reply-To: ' . $name . ' <' . $email . '>',
  'Content-Type: text/plain; charset=UTF-8',
  'X-Mailer: amsa-site',
];

$sent = mail($TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers), '-f' . $FROM);
if (!$sent) fail(500, 'Mail could not be sent');
echo json_encode(['ok' => true]);
