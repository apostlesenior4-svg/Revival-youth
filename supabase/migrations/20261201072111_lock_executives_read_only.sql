/*
# Lock executives table and leader-photos bucket to read-only for public

1. Security changes
- `executives` table: revoke INSERT, UPDATE, DELETE from anon and authenticated.
  Only SELECT (read) remains allowed through the public site.
  The owner manages leader data directly via the Bolt editor/database, not the website.
- `leader-photos` storage bucket: drop the public INSERT, UPDATE, DELETE policies
  so visitors cannot upload, change, or delete photos. Public read remains.

2. Notes
- RLS on `executives` stays enabled. The existing SELECT policy
  ("anon_select_executives") still allows public reading.
- The service_role key (used by trusted server-side tooling) bypasses RLS and
  keeps full access for the owner's administrative operations.
*/

REVOKE INSERT, UPDATE, DELETE ON executives FROM anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_executives" ON executives;
DROP POLICY IF EXISTS "anon_update_executives" ON executives;
DROP POLICY IF EXISTS "anon_delete_executives" ON executives;

DROP POLICY IF EXISTS "anon_insert_leader_photos" ON storage.objects;
DROP POLICY IF EXISTS "anon_update_leader_photos" ON storage.objects;
DROP POLICY IF EXISTS "anon_delete_leader_photos" ON storage.objects;
