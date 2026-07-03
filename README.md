# VitalSense Smart Health Landing Page

Premium Next.js landing page for VitalSense, a smart health tracker focused on sleep, heart rate, stress, SpO2, and AI-powered wellness insights.

## Overview

This project presents VitalSense as a premium health-tech product with a dark hero, bento storytelling, an interactive Health OS dashboard, responsive product visuals, technical specs, and a conversion-focused lead form.

## Standout UX/UI Features

- Dark premium hero with gradient headline treatment
- CSS-only product mockups and wearable visuals
- Bento grid storytelling section
- Interactive Health OS dashboard with tab switching
- Sticky scrollytelling product experience
- Premium chatbot widget and polished lead form
- Responsive glassmorphism cards and restrained motion

## Technical Features

- Next.js App Router
- TypeScript
- Tailwind CSS
- Lightweight React state and IntersectionObserver reveal effects
- SEO metadata with Open Graph and Twitter cards
- Dark mode with persisted preference
- LocalStorage favorite and viewed-state interaction
- Webhook-ready lead form

## Bonus Features

- Dark mode toggle
- Floating chatbot mockup
- LocalStorage-based favorite state
- Recently viewed browser state
- Smooth scroll reveal animations
- Reduced-motion support

## Test Requirements Covered

- Responsive behavior for 1440px, 1280px, 1024px, 768px, and 390px
- No horizontal overflow
- Readable mobile typography
- Premium interactive dashboard
- Form validation and success state
- Dark mode contrast
- Animation restraint and reduced-motion behavior

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS

## Folder Structure

- `src/app` - App Router pages, layout, and global styles
- `src/components` - Landing page sections and shared UI components
- `src/lib` - Content data and validation helpers
- `public` - Favicon and Open Graph image assets

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variable

Optional webhook target for form submissions:

```bash
NEXT_PUBLIC_LEAD_WEBHOOK_URL=https://your-webhook.example.com
```

If the variable is not set, the form simulates a successful submission locally.

## Vercel Deployment Guide

1. Push the repository to GitHub.
2. Import the project into Vercel.
3. Add `NEXT_PUBLIC_LEAD_WEBHOOK_URL` if you want live submissions.
4. Deploy the default branch.
5. Verify the Open Graph image and metadata in the Vercel preview.

## Performance and SEO Notes

- Uses lightweight CSS/SVG visuals instead of heavy image assets
- Avoids chart libraries for the dashboard
- Supports reduced motion
- Includes title, meta description, Open Graph, and Twitter metadata
- Designed to minimize layout shift and horizontal scrolling

## Verification

Run the recommended checks:

```bash
npm run lint
npm run build
```
