"""
Bing IndexNow — submit recently changed URLs for fast Bing + Yandex indexing.

IndexNow key: 668f5830837348c9b10a615b5d3ee411
Key file hosted at: https://eduentry.com/668f5830837348c9b10a615b5d3ee411.txt

Usage:
  python3 indexnow_bing.py          # submit all URLs changed in the last RECENT_DAYS
  python3 indexnow_bing.py --all    # submit every URL in the sitemap (max BATCH_SIZE)
  python3 indexnow_bing.py url1 url2 ...  # submit specific URLs

Limits: IndexNow accepts up to 10,000 URLs per request; Bing processes ~100/day per site.
"""

import json
import re
import sys
import urllib.request
import urllib.error
from pathlib import Path
from datetime import datetime, timedelta, timezone

INDEXNOW_KEY = "668f5830837348c9b10a615b5d3ee411"
INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow"
BASE_URL = "https://eduentry.com"
SITEMAP_URL = f"{BASE_URL}/sitemap.xml"
RECENT_DAYS = 7
BATCH_SIZE = 100

REPO_ROOT = Path(__file__).parent


def get_recent_git_paths(days: int) -> set[str]:
    import subprocess
    since = (datetime.now(timezone.utc) - timedelta(days=days)).strftime("%Y-%m-%d")
    try:
        result = subprocess.run(
            ["git", "diff", "--name-only", f"HEAD@{{'{since}'}}"],
            capture_output=True, text=True, cwd=REPO_ROOT
        )
        return set(result.stdout.strip().splitlines())
    except Exception:
        return set()


def fetch_sitemap_urls() -> list[str]:
    try:
        with urllib.request.urlopen(SITEMAP_URL, timeout=15) as resp:
            content = resp.read().decode("utf-8")
        return re.findall(r"<loc>(https://eduentry\.com[^<]*)</loc>", content)
    except Exception as e:
        print(f"Could not fetch sitemap: {e}")
        return []


def filter_recent_urls(all_urls: list[str], days: int) -> list[str]:
    changed_paths = get_recent_git_paths(days)
    if not changed_paths:
        # Fall back to all URLs if git history unavailable
        return all_urls[:BATCH_SIZE]
    recent = []
    for url in all_urls:
        path = url.replace(BASE_URL, "")
        # Match URL path to any changed file loosely
        slug = path.strip("/").split("/")[-1]
        if any(slug in p or path in p for p in changed_paths):
            recent.append(url)
    return recent or all_urls[:BATCH_SIZE]


def submit_urls(urls: list[str]) -> None:
    if not urls:
        print("No URLs to submit.")
        return
    # Deduplicate and limit
    urls = list(dict.fromkeys(urls))[:BATCH_SIZE]
    payload = {
        "host": "eduentry.com",
        "key": INDEXNOW_KEY,
        "keyLocation": f"{BASE_URL}/{INDEXNOW_KEY}.txt",
        "urlList": urls,
    }
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        INDEXNOW_ENDPOINT,
        data=data,
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            status = resp.status
            body = resp.read().decode("utf-8")
        print(f"IndexNow response: {status}")
        if body:
            print(body)
    except urllib.error.HTTPError as e:
        print(f"HTTP {e.code}: {e.read().decode()}")
    except Exception as e:
        print(f"Request failed: {e}")

    print(f"\nSubmitted {len(urls)} URLs:")
    for u in urls:
        print(f"  {u}")


def main() -> None:
    args = sys.argv[1:]

    if args and not args[0].startswith("--"):
        # Specific URLs passed on CLI
        submit_urls(args)
        return

    all_urls = fetch_sitemap_urls()
    if not all_urls:
        print("Could not retrieve sitemap. Aborting.")
        return
    print(f"Sitemap: {len(all_urls)} URLs found.")

    if "--all" in args:
        urls = all_urls[:BATCH_SIZE]
    else:
        urls = filter_recent_urls(all_urls, RECENT_DAYS)
        print(f"Recent ({RECENT_DAYS}d): {len(urls)} URLs selected.")

    submit_urls(urls)


if __name__ == "__main__":
    main()
