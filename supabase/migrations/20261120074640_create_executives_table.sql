/*
# Create executives table for editable leader profiles

1. New Tables
- `executives`: Stores the church's executive council member profiles.
  - id (uuid, primary key)
  - rank (text, unique, not null) — ordering key like '01', '02'
  - name (text, not null) — editable leader name
  - office (text, not null) — editable role/title
  - photo_url (text, nullable) — path or URL to the leader's portrait photo
  - created_at (timestamptz, default now())
  - updated_at (timestamptz, default now())

2. Seed Data
- Inserts 6 default executive council members matching the current hardcoded list.

3. Security
- Enable RLS on `executives`.
- Grant SELECT, INSERT, UPDATE, DELETE to anon, authenticated — single-tenant, no-auth public site where site admins manage leader profiles directly.
- RLS policies: full CRUD for anon + authenticated since this is a shared/public content table on a no-auth site.
*/

CREATE TABLE IF NOT EXISTS executives (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  rank text UNIQUE NOT NULL,
  name text NOT NULL,
  office text NOT NULL,
  photo_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE executives ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON executives TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_executives" ON executives;
CREATE POLICY "anon_select_executives"
ON executives FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_executives" ON executives;
CREATE POLICY "anon_insert_executives"
ON executives FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_executives" ON executives;
CREATE POLICY "anon_update_executives"
ON executives FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_executives" ON executives;
CREATE POLICY "anon_delete_executives"
ON executives FOR DELETE
TO anon, authenticated USING (true);

-- Seed default executives (idempotent: only insert if table is empty)
INSERT INTO executives (rank, name, office)
SELECT * FROM (VALUES
  ('01', 'Pastor Samuel Okoro', 'Senior Pastor & President'),
  ('02', 'Pastor Grace Okoro', 'Associate Pastor, Women''s Ministry'),
  ('03', 'Bro. David Eze', 'General Secretary'),
  ('04', 'Sis. Mary Bello', 'Treasurer & Finance Director'),
  ('05', 'Bro. John Adeyemi', 'Youth President'),
  ('06', 'Sis. Esther Nwosu', 'Welfare & Hospitality Coordinator')
) AS v(rank, name, office)
WHERE NOT EXISTS (SELECT 1 FROM executives);
