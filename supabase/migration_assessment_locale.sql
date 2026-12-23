-- Language of an academic assessment: its screens, questions, report and emails.
-- Run this BEFORE deploying the multilingual assessment. Existing rows become 'en'.

ALTER TABLE assessments
  ADD COLUMN IF NOT EXISTS locale TEXT NOT NULL DEFAULT 'en';

ALTER TABLE assessments DROP CONSTRAINT IF EXISTS assessments_locale_check;
ALTER TABLE assessments ADD CONSTRAINT assessments_locale_check
  CHECK (locale IN ('en', 'tr', 'fr', 'es', 'ar', 'ru', 'zh'));

NOTIFY pgrst, 'reload schema';
