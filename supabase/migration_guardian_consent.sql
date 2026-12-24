-- Parent or guardian agreement for applicants under 18.
-- Run this in the Supabase SQL editor BEFORE deploying the new application forms.
-- Safe to run more than once. It adds one table and changes nothing else.

CREATE TABLE IF NOT EXISTS guardian_consents (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  assessment_id UUID REFERENCES assessments(id) ON DELETE CASCADE UNIQUE NOT NULL,
  guardian_name TEXT NOT NULL,
  guardian_email TEXT NOT NULL,
  -- When the student said that the parent knows about the application
  student_confirmed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  -- Secret in the link sent to the parent
  token UUID UNIQUE NOT NULL DEFAULT gen_random_uuid(),
  -- When the parent agreed. NULL means not yet.
  confirmed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- No policies on purpose: only the server (service role) can read or write this table.
ALTER TABLE guardian_consents ENABLE ROW LEVEL SECURITY;

NOTIFY pgrst, 'reload schema';
