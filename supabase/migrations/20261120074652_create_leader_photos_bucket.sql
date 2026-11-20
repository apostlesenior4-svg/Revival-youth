/*
# Create storage bucket for leader photos

1. Storage
- Create public bucket `leader-photos` for executive council portrait uploads.
- Allow public read access so site visitors can see the photos.
- Allow anon + authenticated upload/insert/update/delete so site admins can manage photos.

2. Security
- Storage policies on the `storage.objects` table for the `leader-photos` bucket.
- SELECT (read) public to everyone.
- INSERT/UPDATE/DELETE allowed for anon + authenticated (single-tenant, no-auth site).
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('leader-photos', 'leader-photos', true)
ON CONFLICT (id) DO NOTHING;

-- Public read
DROP POLICY IF EXISTS "public_read_leader_photos" ON storage.objects;
CREATE POLICY "public_read_leader_photos"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'leader-photos');

-- Allow inserts
DROP POLICY IF EXISTS "anon_insert_leader_photos" ON storage.objects;
CREATE POLICY "anon_insert_leader_photos"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (bucket_id = 'leader-photos');

-- Allow updates
DROP POLICY IF EXISTS "anon_update_leader_photos" ON storage.objects;
CREATE POLICY "anon_update_leader_photos"
ON storage.objects FOR UPDATE
TO anon, authenticated
USING (bucket_id = 'leader-photos')
WITH CHECK (bucket_id = 'leader-photos');

-- Allow deletes
DROP POLICY IF EXISTS "anon_delete_leader_photos" ON storage.objects;
CREATE POLICY "anon_delete_leader_photos"
ON storage.objects FOR DELETE
TO anon, authenticated
USING (bucket_id = 'leader-photos');
