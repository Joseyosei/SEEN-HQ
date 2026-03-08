

# Plan: Improve PromoteMe Platform to Attract More Clients

After reviewing the full codebase, here's what exists today and a prioritized set of improvements to make the platform more compelling and conversion-focused.

## Current State

- Landing page with hero, how-it-works, categories, pricing, testimonials, FAQ
- Submit flow (4-step wizard: category → package → details → review)
- Media Hub (admin video uploads, public viewing)
- Pricing page with comparison table
- Static categories, FAQs, testimonials pages
- Dark/light theme toggle
- No payments integration (submit just redirects to /success)
- No social proof counters, no live listings, no trust signals beyond 3 testimonials

---

## Proposed Improvements (Prioritized)

### 1. Stripe Payments Integration
Wire up real payments so the submit flow actually collects money. Use Stripe Checkout via a backend function. This removes the biggest friction point — right now the "Pay" button does nothing real.

- Create a backend function that creates a Stripe Checkout session
- Update the submit flow's final step to redirect to Stripe
- Handle success/cancel callbacks on /success page
- Store submission data in a `listings` database table on payment success

### 2. Social Proof & Trust Signals on Landing Page
Add elements that build credibility for new visitors:

- **Stats banner** below hero: "500+ businesses promoted", "1M+ views generated", "50+ categories" (configurable numbers in constants)
- **Logo/platform bar**: Show TikTok, Instagram, YouTube, X logos with "As seen on" framing
- **More testimonials**: Expand from 3 to 6+, add star ratings and profile avatars
- **"Recently promoted" ticker**: A subtle animated strip showing recent listing names/categories

### 3. Portfolio / Case Studies Section
A dedicated section (or page) showing before/after results:

- Add a `/results` or `/portfolio` page
- Cards showing: business name, category, views achieved, engagement stats, video embed
- This gives potential clients tangible proof of ROI

### 4. Lead Capture & Contact Form
Not everyone is ready to buy immediately — capture warm leads:

- Add a "Get a Free Quote" or "Not sure? Talk to us" CTA section on the landing page
- Simple contact form (name, email, message) that stores enquiries in a `contact_submissions` table
- Auto-reply email confirmation (optional, via backend function)

### 5. SEO & Meta Tags
Improve discoverability:

- Add proper `<title>`, `<meta description>`, Open Graph tags per page
- Add structured data (JSON-LD) for the business service

### 6. Mobile UX Polish
- Ensure all pages render well on small screens (the current layout looks desktop-first)
- Add swipe gestures on the media hub video cards
- Make the submit wizard more thumb-friendly

---

## Recommended Implementation Order

| Priority | Feature | Effort |
|----------|---------|--------|
| 1 | Stripe payments | Medium |
| 2 | Social proof (stats, logos, more testimonials) | Small |
| 3 | Contact/lead capture form | Small |
| 4 | Portfolio/results page | Medium |
| 5 | SEO meta tags | Small |
| 6 | Mobile polish | Small |

---

## Technical Notes

- Stripe integration requires connecting the Stripe connector and creating a backend function for checkout sessions
- New database tables needed: `listings` (paid submissions), `contact_submissions` (lead capture)
- Stats can start as hardcoded constants and later be driven by real database counts
- All new tables will have appropriate RLS policies

