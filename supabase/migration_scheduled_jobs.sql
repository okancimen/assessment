-- Starts the daily jobs from Supabase, because Plesk and GitHub did not start them on time.
-- First add two secrets in the dashboard (Integrations > Vault). Never write them in this file:
--   cron_secret   the CRON_SECRET of eduentry.com
--   github_token  fine-grained token, only the assessment repository, Actions: read and write
-- Safe to run more than once.

create extension if not exists pg_cron with schema pg_catalog;
create extension if not exists pg_net;

-- Not in "public", so the functions cannot be called through the API.
create schema if not exists jobs;
revoke all on schema jobs from public;

create or replace function jobs.secret(wanted text) returns text
language plpgsql set search_path = '' as $$
declare value text;
begin
  select trim(decrypted_secret) into value from vault.decrypted_secrets where name = wanted;
  if coalesce(value, '') = '' then raise exception 'Vault secret "%" is missing', wanted; end if;
  return value;
end $$;

-- Reminder emails, and with them the daily check that tests work.
create or replace function jobs.start_reminders() returns bigint
language sql set search_path = '' as $$
  select net.http_get(
    url := 'https://eduentry.com/api/cron/assessment-reminder',
    headers := jsonb_build_object('Authorization', 'Bearer ' || jobs.secret('cron_secret')),
    timeout_milliseconds := 90000
  );
$$;

-- Asks GitHub to run .github/workflows/indexing.yml now.
create or replace function jobs.start_indexing() returns bigint
language sql set search_path = '' as $$
  select net.http_post(
    url := 'https://api.github.com/repos/okancimen/assessment/actions/workflows/indexing.yml/dispatches',
    headers := jsonb_build_object(
      'Authorization', 'Bearer ' || jobs.secret('github_token'),
      'Accept', 'application/vnd.github+json',
      'Content-Type', 'application/json',
      'User-Agent', 'supabase-cron'
    ),
    body := '{"ref": "main", "inputs": {"dry_run": "false", "limit": "200"}}'::jsonb,
    timeout_milliseconds := 30000
  );
$$;

revoke all on all functions in schema jobs from public;

-- Times are UTC. Google's quota resets at midnight Pacific time (08:00 UTC in winter). The second
-- indexing run is for days when a site blocks the first one.
select cron.schedule('assessment-reminder', '0 8 * * *', 'select jobs.start_reminders()');
select cron.schedule('indexing', '10 8 * * *', 'select jobs.start_indexing()');
select cron.schedule('indexing-second-try', '10 14 * * *', 'select jobs.start_indexing()');
