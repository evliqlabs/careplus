# CarePlus Medical Centre — Kandy, Sri Lanka

A production-grade medical centre website built with **Next.js 16**, **TypeScript**, and **Tailwind CSS v4**. Designed for deployment on **Vercel**.

## Overview

CarePlus is a comprehensive private medical centre platform featuring:

- **Public Website** — Hero, services, doctor profiles, testimonials, FAQ, appointment booking, contact with Google Maps
- **Admin Dashboard** — Patient stats, appointment management, analytics, patient records
- **WhatsApp Integration** — Floating chat button, direct booking via WhatsApp
- **24/7 Emergency Strip** — Always-visible emergency contact bar
- **Sri Lankan Context** — SLMC registration, Arogya insurance, trilingual support (Sinhala/Tamil/English), Kandy geography

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React (SVG) |
| Fonts | Playfair Display + DM Sans |
| Deployment | Vercel |

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Deploy to Vercel

### Option 1: Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2: GitHub Integration
1. Push this project to a GitHub repository
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Vercel auto-detects Next.js — click **Deploy**

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Tailwind + design tokens
│   ├── layout.tsx           # Root layout with fonts & SEO
│   ├── page.tsx             # Public homepage
│   └── dashboard/
│       └── page.tsx         # Admin dashboard
├── components/
│   ├── EmergencyStrip.tsx   # 24/7 emergency bar
│   ├── Navbar.tsx           # Navigation with mobile menu
│   ├── Hero.tsx             # Hero with float cards
│   ├── TrustBar.tsx         # Trust indicators
│   ├── Services.tsx         # Medical services grid
│   ├── WhyUs.tsx            # Why choose CarePlus
│   ├── Doctors.tsx          # Doctor profiles
│   ├── Testimonials.tsx     # Patient testimonials
│   ├── FAQ.tsx              # Accordion FAQ
│   ├── AppointmentForm.tsx  # Booking form
│   ├── CTA.tsx              # Call to action
│   ├── Contact.tsx          # Contact + Google Maps
│   ├── Footer.tsx           # Site footer
│   └── WhatsAppFloat.tsx    # Floating WhatsApp button
└── lib/
    └── data.ts              # All site data & content
```

## Customization

All content, doctor profiles, services, and contact details are centralized in `src/lib/data.ts`. Update this single file to change any site content.

## License

MIT
