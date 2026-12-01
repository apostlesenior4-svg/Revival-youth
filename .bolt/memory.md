# Project memory

## Product intent & audience

- Website for **Revival Youth International**, a church in Dei-Dei, Abuja.
- Audience: church members, visitors, and newcomers ("I'm New" CTA).
- Key sections: hero, about, ministries, events, sermons, newsletter, contact, footer.
- **Executive Council** section: leader cards showing photo, name, office, and ranking (01–06).

## Brand personality & voice

- Faith-based, welcoming, community-oriented; tagline "A Place to Belong."
- Core values: Christ-Centered, Spirit-Empowered, Word-Grounded, Community-Driven.
- Warm but reverent tone; concise headings with supporting descriptive copy.

## Visual design & UX direction

- **Colors**: navy `#0A1A3A`, gold `#C9A227`, white backgrounds, light blue-grey text `#D6DDF0` on dark.
- **Typography**: Playfair Display (serif, 700–800) for headings; Inter (400–700) for body.
- **Layout**: sticky header with nav + CTA; two-column hero (text + decorative panel); section label + title pattern; dark navy ministries grid; date-card event listings; sermon cards with play buttons; gold newsletter band; full contact form.
- **Interactions**: hover gold accent on nav; hover effects on ministry cards; scroll-to-top button; mobile collapsible nav menu.
- **Executive Council**: numbered leader cards (ranking 01–06) with photo, name, office; discreet lock icon near section header opens admin sign-in modal; edit/upload/remove buttons and sign-out control appear only when admin is authenticated.
- **Forms**: loading, success, error, and duplicate-subscriber states for newsletter and contact.
- **Imagery**: gradients, patterns, and Lucide icons used instead of photos (Pexels unavailable at build time); real photos may be added later.

## Decisions, constraints & rationale

- **Stack**: Vite + React, Tailwind CSS, Lucide React icons; `@/` path alias maps to `src/`.
- **Backend**: Supabase used for newsletter signups, contact form submissions, and executive council data; tables created within project.
- **Admin auth**: Supabase Auth gated to developer only; placeholder admin account created (`admin@revivalyouth.org` / `RevivalAdmin2026!` — changeable later).
- **Row-Level Security**: database RLS enforces public read-only and signed-in-admin write for executive/leader tables; frontend additionally hides all edit controls from visitors.
- **Auth state hook**: tracks signed-in status to conditionally render editing UI.
- No additional UI/icon packages installed beyond defaults.
- Build and typecheck pass.

## Open questions & assumptions

- Supabase tables, credentials, and RLS policies are configured within the project environment.
- Admin sign-in flow was implemented and builds successfully but not browser-tested end-to-end — verify login works and report any issues.
- Placeholder admin credentials should be changed for production.
- Church details (founded 2015, 500+ members, service times, location) taken from provided HTML; verify accuracy with client.
- Photo strategy is temporary (gradients/patterns) — confirm whether real photography will be supplied.
- `.bolt/prompt` contains authoritative global instructions (beauty, stack defaults, path alias); not duplicated here.