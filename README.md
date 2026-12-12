# ClingMax Dental: website + booking API

A Next.js 16 site for a South Austin, TX dental practice, built for local SEO and for AI answer engines (GEO), with a live-availability booking form backed by its own API.

```bash
npm install
cp .env.example .env.local   # then edit it
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Where things live

| What | File |
| --- | --- |
| **All business facts** (address, phone, hours, doctors, services, prices, FAQs, insurers) | `src/lib/site.ts` |
| Booking rules (slot length, chairs per slot, booking window, validation) | `src/lib/booking.ts` |
| Structured data (schema.org JSON-LD) | `src/lib/schema.ts` |
| Design tokens & styles | `src/app/globals.css` |
| Pages | `src/app/**/page.tsx` |

Change `site.ts` and every page, the JSON-LD, the sitemap, `llms.txt` and the booking form update together.

## Booking API

All times are clinic time (America/Chicago).

### `GET /api/availability?date=YYYY-MM-DD`
```json
{ "ok": true, "date": "2026-12-14", "timeZone": "America/Chicago",
  "slots": [{ "time": "08:00", "available": true }, { "time": "08:30", "available": false }] }
```
Slots run every 30 minutes from opening until 60 minutes before closing, need 90 minutes' notice on the same day, and are offered up to 90 days ahead. Each slot holds 2 bookings (two chairs).

### `POST /api/bookings` (JSON)
```json
{
  "service": "dental-implants",          // a service slug from site.ts, or "not-sure"
  "date": "2026-12-14", "time": "10:00",
  "firstName": "Jordan", "lastName": "Lee",
  "email": "jordan@example.com", "phone": "(512) 555-0100",
  "patientType": "new",                  // "new" | "returning"
  "insurance": "Delta Dental PPO",       // optional
  "notes": "",                           // optional, max 1000 chars
  "smsOptIn": false, "consent": true,
  "website": "",                         // honeypot: must be empty
  "startedAt": 1765500000000             // ms timestamp when the form was opened
}
```
| Status | Meaning |
| --- | --- |
| `201` | `{ ok: true, id: "CMX-7KQ2PX", date, time, service }` |
| `409` | That slot just filled up; pick another |
| `415` / `400` | Not JSON / invalid JSON |
| `422` | `{ ok: false, error, fieldErrors: { field: [message] } }` |
| `429` | More than 5 requests in 10 minutes from one IP |

Spam protection: a honeypot field and a minimum 3-second fill time (bots get a fake success and nothing is stored), plus the rate limit.

### `GET /api/bookings` (staff only)
`Authorization: Bearer $ADMIN_API_TOKEN`, optional `?date=YYYY-MM-DD`. Returns every booking, sorted by time.

### Getting bookings to your team
Set `BOOKING_WEBHOOK_URL` and every new booking is POSTed there as `{ event: "booking.requested", practice, booking }`. Point it at Zapier, Make, n8n, Slack, or your CRM to send email/SMS confirmations. If `BOOKING_WEBHOOK_SECRET` is set, the request carries `X-ClingMax-Signature`, an HMAC-SHA256 of the body.

Bookings are also written to `data/bookings.json`. That works on a VPS or any always-on Node host. **On serverless hosts (Vercel, Netlify) the filesystem isn't persistent**: rely on the webhook, or swap `readBookings`/`writeBookings` in `src/lib/booking.ts` for a database (Postgres, Supabase, Turso...). The rate limiter is in-memory per instance; use Redis/Upstash if you run several instances.

## SEO & GEO: what's built in

- **Every page is static HTML**, so crawlers and AI bots see the full content without running JavaScript.
- **Structured data** on every page, linked by stable `@id`s: `Dentist` (address, geo, hours, areas served, languages, insurers, prices, `ReserveAction`), `Physician` for each doctor, `MedicalProcedure` per service, `MedicalWebPage` with `reviewedBy` + `lastReviewed`, `FAQPage`, `BreadcrumbList`, `ItemList` and an `Offer` for the membership plan.
- **Answer-first copy**: every service page opens with a quotable "short answer" giving price, time and who it's for, which is the format AI assistants lift into answers.
- **"At a glance" fact table** and consistent name/address/phone across the page, the footer, the schema and `llms.txt`.
- **`/llms.txt` and `/llms-full.txt`**: plain-language summaries for ChatGPT, Claude, Perplexity and Gemini.
- **`robots.txt`** explicitly welcomes search engines and AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended...), and blocks `/api/`.
- `sitemap.xml`, canonical URLs, Open Graph/Twitter cards with a generated OG image, geo meta tags, web manifest, and medical-reviewer bylines (E-E-A-T).
- Local intent built into titles and copy: "in Austin, TX", neighborhoods, parking, transit, ZIP 78704.

## Before launch (important)

1. **Replace the placeholder facts in `src/lib/site.ts`.** The address, phone numbers, email, doctors, credentials, insurers and prices are realistic samples, not a real practice. Search engines cross-check them against your Google Business Profile, so they must match it exactly.
2. Set `NEXT_PUBLIC_SITE_URL`, `ADMIN_API_TOKEN` and `BOOKING_WEBHOOK_URL` in your host's environment.
3. Choose storage that fits your host (see above).
4. Claim and verify your **Google Business Profile** and **Bing Places** with the same name, address and phone; add the site URL and "Book" link.
5. Submit `https://your-domain/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
6. Add real reviews to your Google profile. The site deliberately has **no review stars in its schema**: Google doesn't allow self-serving review markup, and invented reviews would be misleading.
7. Swap the initials avatars for real team photos, and have the privacy page reviewed for HIPAA/TCPA compliance.
8. Validate with Google's [Rich Results Test](https://search.google.com/test/rich-results) and run PageSpeed Insights.
