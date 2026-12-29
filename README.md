# AMS Africa website (amsa.com.ng)

Rebuild of amsa.com.ng for All Manufacturing Solution Africa Ltd: Next.js 16, exported as a static site, with a small PHP mailer for the contact form. It runs on Namecheap Stellar shared hosting with no Node.js process.

## Commands

```bash
npm install          # once
npm run dev          # local preview at http://localhost:3000 (the contact form needs PHP, so it falls back to email locally)
npm run build        # static site in ./out
npm run package      # build + amsa-upload.zip, ready for cPanel
npm run images       # re-encode new JPGs in public/images to WebP
```

## Where things live

| What | Where |
| --- | --- |
| Company facts (address, phones, stats, mission) | `lib/site.ts` |
| Solutions, partners, clients, lifecycle, services | `lib/content.ts` |
| Design system (colours, type, every component style) | `app/globals.css` |
| Scroll animation rules (`data-split`, `data-reveal`, …) | `components/Motion.tsx` |
| Contact form → email | `components/EnquiryForm.tsx` → `public/api/enquiry.php` |
| HTTPS, redirects from old WordPress URLs, caching | `public/.htaccess` |

## AI assistant

A chat window on every page (`components/Assistant.tsx`) answers basic questions and hands visitors over to the team on WhatsApp.

- **Server:** `public/api/assistant.php` calls the Claude API (model `claude-opus-5-5`, low effort, prompt caching). It runs on the Namecheap host only. On Vercel and in `npm run dev`, PHP doesn't run, so the window uses its built-in answers instead.
- **Facts:** `public/api/assistant-knowledge.txt` is generated from `lib/site.ts` and `lib/content.ts` by `scripts/assistant-knowledge.mjs` before every build, so the assistant always matches the pages. The rules are in `public/api/assistant-prompt.txt`.
- **API key:** copy `public/api/config.sample.php` to `amsa-config.php` one level above `public_html` on the server and add the key. Never commit it.
- **WhatsApp number:** `SITE.whatsapp` in `lib/site.ts`.

## Docs (kept locally, not in the repository)

- `docs/deploy-namecheap.md`: how to upload to Stellar.
- `docs/launch-checklist.md`: what must be confirmed before going live.
- `docs/content-sources.md`: where every fact and photo came from.
- `docs/design-notes.md`: the design concept and what was taken from the Syntegon benchmark and the cinematic skill pack.
