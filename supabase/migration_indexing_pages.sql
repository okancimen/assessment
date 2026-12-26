-- What the daily Google indexing job knows about each page.
create table if not exists indexing_pages (
  url          text primary key,
  content_hash text not null,          -- fingerprint of the page's text when last checked
  changed_at   timestamptz not null,   -- when the text last changed
  sent_at      timestamptz,            -- when Google last accepted it
  refused_at   timestamptz             -- set when Google refused it because the daily quota was used up
);

alter table indexing_pages enable row level security;

-- only the service role can read or write
drop policy if exists "service role only" on indexing_pages;
create policy "service role only" on indexing_pages
  using (false)
  with check (false);
