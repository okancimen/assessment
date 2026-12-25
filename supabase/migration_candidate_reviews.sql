-- Decisions and private notes about internship and fellowship candidates.
-- Run this in the Supabase SQL editor. Safe to run more than once.
-- It adds one table and changes nothing else. The admin area works without it,
-- but decisions and notes cannot be saved until it has been run.
--
-- This is a separate table because students can read their own application row.

CREATE TABLE IF NOT EXISTS candidate_reviews (
  assessment_id UUID PRIMARY KEY REFERENCES assessments(id) ON DELETE CASCADE,
  stage TEXT NOT NULL DEFAULT 'new'
    CHECK (stage IN ('new', 'shortlisted', 'offered', 'confirmed', 'declined')),
  note TEXT,
  updated_by TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- No policies on purpose: only the server (service role) can read or write this table.
ALTER TABLE candidate_reviews ENABLE ROW LEVEL SECURITY;

NOTIFY pgrst, 'reload schema';
