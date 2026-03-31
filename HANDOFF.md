# Earth & Sun, LLC — Website Handoff

## Live URLs

| What | URL |
|------|-----|
| Production | https://earth-and-sun.vercel.app |
| GitHub Repo | https://github.com/enckequity/earth-and-sun |
| Vercel Dashboard | https://vercel.com/denck-enckegcoms-projects/earth-and-sun |

## Company Info

| Field | Value |
|-------|-------|
| Company | Earth & Sun, LLC |
| Phone | (304) 312-9295 |
| Address | 1610 Warwood Ave Suite# 203, Wheeling, WV 26003 |
| Hours | Mon-Fri 7 AM - 5 PM |
| Google Rating | 5.0 (4 reviews) |
| Key Cert | Factory Authorized Sub-Zero & Wolf Service Centre |

## Tech Stack

- **Framework**: Next.js 15 (App Router, TypeScript)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Outfit (headings) + Source Sans 3 (body) via next/font
- **Hosting**: Vercel (auto-deploy from GitHub)

## Project Structure

```
earth-and-sun/
├── app/
│   ├── globals.css        # Design system (Tailwind v4 @theme)
│   ├── layout.tsx         # Root layout, fonts, JSON-LD
│   ├── page.tsx           # Homepage (all sections)
│   ├── not-found.tsx      # Custom 404
│   ├── robots.ts          # robots.txt
│   ├── sitemap.ts         # sitemap.xml
│   └── icon.svg           # Favicon
├── components/
│   ├── Header.tsx         # Sticky nav, mobile menu
│   ├── Hero.tsx           # Full-viewport hero
│   ├── Services.tsx       # Service grid
│   ├── LuxurySection.tsx  # Sub-Zero/Wolf premium section
│   ├── About.tsx          # Company story + stats
│   ├── Testimonials.tsx   # Review cards
│   ├── CTA.tsx            # Call-to-action banner
│   ├── FAQ.tsx            # Accordion FAQ
│   ├── ServiceAreas.tsx   # Coverage area pills
│   ├── Footer.tsx         # Footer with contact
│   ├── Logo.tsx           # SVG logo
│   ├── ScrollReveal.tsx   # IntersectionObserver animations
│   └── AnimatedCounter.tsx # Counting animation
├── lib/
│   └── constants.ts       # All company data, services, testimonials, FAQ
└── public/images/         # Image assets
```

## How to Update

1. Clone: `git clone https://github.com/enckequity/earth-and-sun`
2. Install: `npm install`
3. Dev: `npm run dev`
4. Edit content in `lib/constants.ts`
5. Push to `master` — Vercel auto-deploys

## No API Keys Required

Zero environment variables. Zero external services. Fully static site.

## Custom Domain

To connect a custom domain:
1. Go to Vercel Dashboard → Settings → Domains
2. Add domain (e.g., earthandsunwv.com)
3. Update DNS per Vercel instructions

## SEO Features

- JSON-LD structured data (HVACBusiness + FAQPage schemas)
- sitemap.xml and robots.txt
- Optimized meta tags for HVAC + Sub-Zero/Wolf keywords
- Semantic HTML headings hierarchy
- Service area content for local SEO

## Brand Colors

| Token | Hex | Usage |
|-------|-----|-------|
| brand-900 | #0f2240 | Primary dark navy |
| brand-700 | #1e3f6e | Headings, dark accents |
| copper-500 | #c47a4a | Secondary warm metallic |
| amber-500 | #f59e0b | CTA highlights |
