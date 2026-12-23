-- Admin security, university applications and admin tooling.
-- Run in the Supabase SQL editor BEFORE deploying the matching code.
-- Safe to run more than once. Runs as one transaction: all of it applies, or none.
--
-- Before running, check who currently has the admin flag. Anyone unexpected
-- should be set to false:
--   SELECT id, email, is_admin FROM profiles WHERE is_admin;

BEGIN;

-- 1. Stop signed-in users from making themselves admin ----------------------
-- The "Users can update own profile" policy covers the whole row, including
-- is_admin. This trigger ignores any attempt to set it from the browser roles.
-- Server code (service_role) and the SQL editor (postgres) are unaffected.
CREATE OR REPLACE FUNCTION protect_profile_admin_flag()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN
  IF current_user IN ('anon', 'authenticated') THEN
    IF TG_OP = 'INSERT' THEN
      NEW.is_admin := false;
    ELSE
      NEW.is_admin := OLD.is_admin;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS protect_profile_admin_flag ON profiles;
CREATE TRIGGER protect_profile_admin_flag
  BEFORE INSERT OR UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION protect_profile_admin_flag();

-- 2. University applications ------------------------------------------------
-- University students register themselves: no parent, and no date of birth asked.
ALTER TABLE children ALTER COLUMN parent_id DROP NOT NULL;
ALTER TABLE children ALTER COLUMN date_of_birth DROP NOT NULL;

-- cv_url holds the file's path inside the private bucket, not a public link.
ALTER TABLE university_profiles ADD COLUMN IF NOT EXISTS cv_url TEXT;

-- 3. University CVs are private ---------------------------------------------
INSERT INTO storage.buckets (id, name, public)
VALUES ('fellowship-cvs', 'fellowship-cvs', false)
ON CONFLICT (id) DO UPDATE SET public = false;

DROP POLICY IF EXISTS "Public CV read access" ON storage.objects;

DROP POLICY IF EXISTS "Authenticated users can upload their own CV" ON storage.objects;
CREATE POLICY "Authenticated users can upload their own CV" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'fellowship-cvs' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "Users can read their own fellowship CV" ON storage.objects;
CREATE POLICY "Users can read their own fellowship CV" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'fellowship-cvs' AND (storage.foldername(name))[1] = auth.uid()::text);

-- 4. Test records can be hidden from the admin figures ----------------------
ALTER TABLE internship_profiles ADD COLUMN IF NOT EXISTS is_test BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE university_profiles ADD COLUMN IF NOT EXISTS is_test BOOLEAN NOT NULL DEFAULT false;

-- 5. Record of admin actions ------------------------------------------------
-- RLS is on with no policies, so only server code can read or write it.
CREATE TABLE IF NOT EXISTS admin_audit_log (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  admin_id    UUID,
  admin_email TEXT,
  action      TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_id   TEXT,
  details     JSONB,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE admin_audit_log ENABLE ROW LEVEL SECURITY;
CREATE INDEX IF NOT EXISTS idx_admin_audit_log_created_at ON admin_audit_log(created_at DESC);

COMMIT;

-- Make the new columns visible to the API straight away.
NOTIFY pgrst, 'reload schema';
