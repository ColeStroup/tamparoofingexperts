# Tampa Roofing Experts Website

Production-ready local SEO lead-generation website for **Tampa Roofing Experts** using:
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Static generation by default
- Vercel-friendly form handling

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env.local
```

3. Start development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Production Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the project in Vercel.
3. Set environment variables from `.env.example`.
4. Deploy.
5. Confirm:
   - `/robots.txt` is live
   - `/sitemap.xml` is live
   - Contact form submissions succeed in chosen lead mode

## Form Delivery Modes

The quote form posts to `POST /api/quote`.

- `LEAD_DELIVERY_MODE=webhook`:
  - sends JSON payload to `LEAD_WEBHOOK_URL` (Zapier/Make/custom endpoint)
- `LEAD_DELIVERY_MODE=email`:
  - sends email through Resend API (`RESEND_API_KEY`, `LEAD_EMAIL_TO`, optional `LEAD_EMAIL_FROM`)
- `LEAD_DELIVERY_MODE=log`:
  - logs leads to server logs (safe fallback)

Spam prevention included:
- Honeypot field (`website`)
- Server-side validation
- Consent requirement

## Route Map

### Core Pages
- `/`
- `/about`
- `/contact`

### Service Pages
- `/roof-repair-tampa`
- `/roof-replacement-tampa`
- `/emergency-roof-repair-tampa`
- `/storm-damage-roof-repair-tampa`
- `/free-roof-inspection-tampa`

### Service Area Pages
- `/service-areas`
- `/service-areas/tampa`
- `/service-areas/brandon`
- `/service-areas/riverview`
- `/service-areas/clearwater`
- `/service-areas/st-petersburg`

### Blog
- `/blog`
- `/blog/roof-replacement-cost-tampa`
- `/blog/signs-you-need-roof-repair-tampa`
- `/blog/storm-damage-roof-checklist-tampa`
- `/blog/how-long-does-a-roof-last-in-florida`
- `/blog/insurance-claims-for-roof-damage-tampa`
- `/blog/emergency-roof-tarping-tampa`

### Technical
- `/api/quote`
- `/sitemap.xml`
- `/robots.txt`

## SEO and Content Architecture

- Reusable metadata utility in `lib/seo.ts` for:
  - unique titles
  - unique descriptions
  - canonical URLs
  - Open Graph + Twitter cards
- JSON-LD helpers in `lib/schema.ts`:
  - Organization
  - RoofingContractor
  - Service
  - FAQPage
  - BreadcrumbList
  - BlogPosting
- Structured content modules:
  - `content/services.ts`
  - `content/areas.ts`
  - `content/blog.ts`
- Reusable templates:
  - service pages
  - area pages
  - blog post pages

## Accessibility and Performance Notes

- Semantic headings and sectioning
- One H1 per page
- Descriptive alt text
- Mobile-first layout
- Minimal client-side JavaScript (form only)
- Static generation for content routes

## Pre-Launch Customization Checklist

1. Replace placeholder phone/email if needed.
2. Confirm legal business credentials in licensed/insured messaging.
3. Configure form delivery mode and environment variables.
4. Add real social profile URLs.
5. Replace brand imagery with real project photos.
6. Add verified customer reviews (visible on page) before adding any review schema.
7. QA all CTAs and mobile click-to-call behavior.
8. Verify metadata and canonical tags in production.

## Recommended Next SEO Steps

1. Connect Google Search Console.
2. Submit `https://tamparoofingexperts.com/sitemap.xml`.
3. Set up and optimize Google Business Profile.
4. Build local citations with consistent business details.
5. Add real project photos and project-specific case studies.
6. Add real customer reviews once available.
7. Publish additional city pages and service-supporting articles over time.
