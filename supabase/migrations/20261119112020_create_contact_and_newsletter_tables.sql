/*
# Create contact messages and newsletter subscribers tables

1. New Tables
- `contact_messages`: Stores submissions from the website contact form.
  - id (uuid, primary key)
  - name (text, not null)
  - email (text, not null)
  - phone (text, nullable)
  - subject (text, nullable)
  - message (text, not null)
  - created_at (timestamptz, default now())
- `newsletter_subscribers`: Stores email sign-ups from the newsletter form.
  - id (uuid, primary key)
  - email (text, unique, not null)
  - created_at (timestamptz, default now())

2. Security
- Enable RLS on both tables.
- Grant INSERT to anon, authenticated (public can submit forms).
- No SELECT/UPDATE/DELETE for anon or authenticated (submissions are one-way from the public site).
- RLS policies: INSERT only with WITH CHECK (true) since the data is intentionally public-facing form submission.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;
CREATE POLICY "anon_insert_contact_messages"
ON contact_messages FOR INSERT
TO anon, authenticated WITH CHECK (true);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON newsletter_subscribers TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_newsletter_subscribers" ON newsletter_subscribers;
CREATE POLICY "anon_insert_newsletter_subscribers"
ON newsletter_subscribers FOR INSERT
TO anon, authenticated WITH CHECK (true);
