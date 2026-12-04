# Project memory

## Product intent & audience

- Website for **Revival Youth International**, a church in Dei-Dei, Abuja.
- Audience: church members, visitors, and newcomers ("I'm New" CTA).
- Key sections: hero, about, ministries, events, sermons, newsletter, contact, footer.
- **Executive Council** section: leader cards (photo, name, office, ranking 01–06); admin can edit info and photos.
- **WhatsApp integration**: visitors should easily join the church WhatsApp group via invite link.

## Brand personality & voice

- Faith-based, welcoming, community-oriented; tagline "A Place to Belong."
- Core values: Christ-Centered, Spirit-Empowered, Word-Grounded, Community-Driven.
- Warm but reverent tone; concise headings with supporting copy.

## Visual design & UX direction

- **Colors**: navy `#0A1A3A`, gold `#C9A227`, white backgrounds, light blue-grey text `#D6DDF0` on dark.
- **Typography**: Playfair Display (700–800) headings; Inter (400–700) body.
- **Layout**: sticky header with nav + CTA; two-column hero; section label + title pattern; dark navy ministries grid; date-card events; sermon cards with play buttons; gold newsletter band; full contact form.
- **Interactions**: gold hover on nav; ministry card hovers; scroll-to-top; mobile collapsible nav.
- **WhatsApp touchpoints**: header button, contact button, floating green bubble → group invite link; "Give via WhatsApp" uses direct-chat link with greeting "Hello Revival Youth".
- **Executive Council**: numbered cards; "Admin Sign In" button near header; when authenticated: inline Edit forms, photo upload on click, photo hover to remove, "Sign Out (Admin)". Visitors see read-only.
- **Forms**: loading, success, error, duplicate-subscriber states.
- **Imagery**: gradients/patterns/Lucide icons instead of photos for now.

## Decisions, constraints & rationale

- **Stack**: Vite + React, Tailwind, Lucide React; `@/` alias → `src/`. No extra UI/icon packages.
- **Backend**: Supabase for newsletter, contact, and council data; RLS: public read, signed-in-admin write; frontend also hides edit UI from visitors.
- **Admin auth**: Supabase Auth gated to developer; placeholder account (`admin@revivalyouth.org` / `RevivalAdmin2026!` — change before production). Verified active.
- **Explicit "Admin Sign In" button** added after users couldn't find faint lock icon.
- **Church stats (user-confirmed)**: Founded 2022; Members 100+; Ministries 1.
- **Blank-page debugging (current)**: initial crash fixed, but root cause found — **Supabase URL/key env vars not baked into the production build** (they exist in Bolt's hosted runtime, not in a local file), so all DB calls fail and the page renders nothing. Fix approach: write values into a local env file Vite reads at build time. Code compiles and bundle is valid.
- If still blank after fix: have user hard-refresh (Ctrl/Cmd+Shift+R), open a new tab, and report the first red console error.

## Open questions & assumptions

- Awaiting user confirmation that local env file fix resolves the blank page (need hard refresh + console error if not).
- Supabase tables/RLS assumed configured in project environment; full admin login/edit/upload round-trip not yet user-confirmed.
- Change placeholder admin credentials for production.
- Ministries section shows multiple cards though stat says "1" — awaiting user decision.
- Whether all WhatsApp buttons should switch to direct chat (with greeting) — offered, awaiting response.
- Confirm whether real photography will replace gradient placeholders.
- `.bolt/prompt` holds authoritative global instructions; not restated here.