# Project memory

## Product intent & audience

- Website for **Revival Youth International**, a church in Dei-Dei, Abuja.
- Audience: church members, visitors, and newcomers ("I'm New" CTA).
- Key sections: hero, about, ministries, events, sermons, newsletter, contact, footer.
- **Executive Council** section: leader cards showing photo, name, office, and ranking (01–06); admin can edit info and photos.
- **WhatsApp integration**: user wants visitors to easily join the church WhatsApp group via a shareable invite link.

## Brand personality & voice

- Faith-based, welcoming, community-oriented; tagline "A Place to Belong."
- Core values: Christ-Centered, Spirit-Empowered, Word-Grounded, Community-Driven.
- Warm but reverent tone; concise headings with supporting descriptive copy.

## Visual design & UX direction

- **Colors**: navy `#0A1A3A`, gold `#C9A227`, white backgrounds, light blue-grey text `#D6DDF0` on dark.
- **Typography**: Playfair Display (serif, 700–800) for headings; Inter (400–700) for body.
- **Layout**: sticky header with nav + CTA; two-column hero (text + decorative panel); section label + title pattern; dark navy ministries grid; date-card event listings; sermon cards with play buttons; gold newsletter band; full contact form.
- **Interactions**: hover gold accent on nav; hover effects on ministry cards; scroll-to-top button; mobile collapsible nav menu.
- **WhatsApp touchpoints**: header WhatsApp button, contact section button, and floating green chat bubble all link to the WhatsApp **group invite**; floating bubble and contact button labeled "Join our WhatsApp Group." The "Give via WhatsApp" button uses a direct-chat link with pre-filled greeting "Hello Revival Youth" (group links can't carry pre-filled messages).
- **Executive Council**: numbered leader cards (ranking 01–06) with photo, name, office. Visible dark **"Admin Sign In"** button near section header. When authenticated, cards show **Edit** (inline form with Save/Cancel), photo click to **upload**, photo hover to **remove**; **"Sign Out (Admin)"** control visible. Visitors see read-only view.
- **Forms**: loading, success, error, and duplicate-subscriber states for newsletter and contact.
- **Imagery**: gradients, patterns, and Lucide icons used instead of photos; real photos may be added later.

## Decisions, constraints & rationale

- **Stack**: Vite + React, Tailwind CSS, Lucide React icons; `@/` path alias maps to `src/`.
- **Backend**: Supabase for newsletter signups, contact submissions, and executive council data.
- **Admin auth**: Supabase Auth gated to developer only; placeholder admin account (`admin@revivalyouth.org` / `RevivalAdmin2026!` — changeable later). Verified active.
- **Row-Level Security**: public read-only, signed-in-admin write for leader tables; frontend also hides edit controls from visitors.
- **Auth state hook**: tracks signed-in status to conditionally render editing UI.
- **Admin entry visibility**: faint lock icon replaced with explicit "Admin Sign In" button after users couldn't find it.
- **WhatsApp links**: user-supplied group invite link (`https://chat.whatsapp.com/JV59Rb26x8NKIuDTmy7x0d...`) wired to header, contact, and floating bubble. Pre-filled "Hello Revival Youth" greeting only possible on direct-chat links (used by "Give via WhatsApp"); explained this limitation to user — user may ask to switch all buttons to direct chat.
- **Church stats (user-confirmed)**: Founded **2022**; Members **100+**; Ministries **1**. Updated in About stat counters and hero panel.
- No additional UI/icon packages installed beyond defaults.
- Build and typecheck pass.

## Open questions & assumptions

- Supabase tables, credentials, and RLS policies configured within the project environment.
- Full browser end-to-end admin login + edit/upload round-trip not yet confirmed by user.
- Placeholder admin credentials should be changed for production.
- Ministries section shows multiple cards though stat says "1" — awaiting user decision on trimming to a single card.
- Whether all WhatsApp buttons should eventually open a one-on-one chat (with greeting) instead of the group — offered to user, awaiting response.
- Confirm whether real photography will be supplied to replace gradient/pattern placeholders.
- `.bolt/prompt` contains authoritative global instructions (beauty, stack defaults, path alias); not duplicated here.