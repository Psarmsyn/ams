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

## Docs (kept locally, not in the repository)

- `docs/deploy-namecheap.md`: how to upload to Stellar.
- `docs/launch-checklist.md`: what must be confirmed before going live.
- `docs/content-sources.md`: where every fact and photo came from.
- `docs/design-notes.md`: the design concept and what was taken from the Syntegon benchmark and the cinematic skill pack.
