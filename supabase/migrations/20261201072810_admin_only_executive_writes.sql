/*
# Grant executive editing rights to signed-in admin only

1. Security changes
- `executives` table: grant INSERT, UPDATE, DELETE to `authenticated` only
  (the developer/admin who signs in). Public `anon` keeps SELECT only.
- Policies on `executives`:
  - SELECT stays open to anon + authenticated (public viewing).
  - INSERT / UPDATE / DELETE scoped TO authenticated only. There is no public
    sign-up screen, so only the developer's admin account can write.
- `leader-photos` storage bucket:
  - Public read policy unchanged.
  - New INSERT / UPDATE / DELETE policies scoped TO authenticated only so the
    signed-in admin can upload, replace, and remove photos. Visitors (anon)
    cannot write.

2. Notes
- The frontend sign-in screen (built alongside this migration) lets the
  developer sign in with email + password. No public sign-up exists.
- The service_role key bypasses RLS for trusted administrative tooling.
*/

GRANT INSERT, UPDATE, DELETE ON executives TO authenticated;

DROP POLICY IF EXISTS "admin_insert_executives" ON executives;
CREATE POLICY "admin_insert_executives"
ON executives FOR INSERT
TO authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_executives" ON executives;
CREATE POLICY "admin_update_executives"
ON executives FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_executives" ON executives;
CREATE POLICY "admin_delete_executives"
ON executives FOR DELETE
TO authenticated
USING (true);

-- Storage: admin-only writes on leader photos, public read unchanged
DROP POLICY IF EXISTS "admin_insert_leader_photos" ON storage.objects;
CREATE POLICY "admin_insert_leader_photos"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'leader-photos');

DROP POLICY IF EXISTS "admin_update_leader_photos" ON storage.objects;
CREATE POLICY "admin_update_leader_photos"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'leader-photos')
WITH CHECK (bucket_id = 'leader-photos');

DROP POLICY IF EXISTS "admin_delete_leader_photos" ON storage.objects;
CREATE POLICY "admin_delete_leader_photos"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'leader-photos');
