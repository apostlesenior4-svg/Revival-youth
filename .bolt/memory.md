# Project memory

## Product intent & audience

- Website for **Revival Youth International**, a church in Dei-Dei, Abuja.
- Audience: church members, visitors, and newcomers ("I'm New" CTA).
- Key sections: hero, about, ministries, events, sermons, newsletter, contact, footer.
- **Executive Council** section: leader cards showing photo, name, office, and ranking (01–06); admin can edit info and photos.

## Brand personality & voice

- Faith-based, welcoming, community-oriented; tagline "A Place to Belong."
- Core values: Christ-Centered, Spirit-Empowered, Word-Grounded, Community-Driven.
- Warm but reverent tone; concise headings with supporting descriptive copy.

## Visual design & UX direction

- **Colors**: navy `#0A1A3A`, gold `#C9A227`, white backgrounds, light blue-grey text `#D6DDF0` on dark.
- **Typography**: Playfair Display (serif, 700–800) for headings; Inter (400–700) for body.
- **Layout**: sticky header with nav + CTA; two-column hero (text + decorative panel); section label + title pattern; dark navy ministries grid; date-card event listings; sermon cards with play buttons; gold newsletter band; full contact form.
- **Interactions**: hover gold accent on nav; hover effects on ministry cards; scroll-to-top button; mobile collapsible nav menu.
- **Executive Council**: numbered leader cards (ranking 01–06) with photo, name, office. Admin entry is a clearly visible dark **"Admin Sign In"** button near the section header (replaced a nearly invisible faint lock icon). When authenticated, each card shows **Edit** (toggle inline form with Save/Cancel), photo click to **upload** new image, photo hover to **remove**; **"Sign Out (Admin)"** control visible when done. Visitors see read-only view with no edit controls.
- **Forms**: loading, success, error, and duplicate-subscriber states for newsletter and contact.
- **Imagery**: gradients, patterns, and Lucide icons used instead of photos (Pexels unavailable at build time); real photos may be added later.

## Decisions, constraints & rationale

- **Stack**: Vite + React, Tailwind CSS, Lucide React icons; `@/` path alias maps to `src/`.
- **Backend**: Supabase used for newsletter signups, contact form submissions, and executive council data; tables created within project.
- **Admin auth**: Supabase Auth gated to developer only; placeholder admin account (`admin@revivalyouth.org` / `RevivalAdmin2026!` — changeable later). Account and password verified active.
- **Row-Level Security**: database RLS enforces public read-only and signed-in-admin write for executive/leader tables; frontend additionally hides all edit controls from visitors.
- **Auth state hook**: tracks signed-in status to conditionally render editing UI.
- **Admin entry visibility**: faint lock icon replaced with explicit "Admin Sign In" button because the original entry was nearly invisible and users couldn't find it.
- **Church stats (user-confirmed)**: Founded **2022**; Members **100+**; Ministries **1**. Updated in both the About section stat counters and the hero panel member count.
- No additional UI/icon packages installed beyond defaults.
- Build and typecheck pass.

## Open questions & assumptions

- Supabase tables, credentials, and RLS policies are configured within the project environment.
- Admin credentials and sign-in flow verified at account/password level; full browser end-to-end login + edit/upload round-trip not yet confirmed by user — watch for reported error messages.
- Placeholder admin credentials should be changed for production.
- The Ministries section still displays multiple ministry cards although the stat counter now says "1." User was asked whether to trim the section to a single card; awaiting decision on which card to keep.
- Photo strategy is temporary (gradients/patterns) — confirm whether real photography will be supplied.
- `.bolt/prompt` contains authoritative global instructions (beauty, stack defaults, path alias); not duplicated here.