"""
Bing IndexNow — submit recently changed URLs for fast Bing + Yandex indexing.

IndexNow key: fb555a6e825b4c729eb70c08c060e069
Key file hosted at: https://eduentry.com/fb555a6e825b4c729eb70c08c060e069.txt

Usage:
  python3 indexnow_bing.py          # submit URLs from files changed in the last RECENT_DAYS
  python3 indexnow_bing.py --all    # submit all blog + static URLs (up to BATCH_SIZE)
  python3 indexnow_bing.py url1 url2 ...  # submit specific URLs

Limits: IndexNow accepts up to 10,000 URLs per request; Bing processes ~100/day per site.
"""

import json
import re
import subprocess
import sys
import urllib.request
import urllib.error
from pathlib import Path
from datetime import datetime, timedelta, timezone

INDEXNOW_KEY = "fb555a6e825b4c729eb70c08c060e069"
INDEXNOW_ENDPOINT = "https://www.bing.com/indexnow"
BASE_URL = "https://eduentry.com"
RECENT_DAYS = 7
BATCH_SIZE = 100

REPO_ROOT = Path(__file__).parent

# Static/tool pages worth re-submitting on content changes
STATIC_URLS = [
    f"{BASE_URL}/",
    f"{BASE_URL}/blog",
    f"{BASE_URL}/tools/map-percentile-calculator",
    f"{BASE_URL}/tools/nwea-rit-calculator",
    f"{BASE_URL}/academic-assessment",
    f"{BASE_URL}/personality-assessment",
]

# Locale prefixes and their posts-*.ts files
LOCALE_MAP = {
    "app/blog/posts.ts": "/blog/",
    "app/blog/posts-tr.ts": "/tr/blog/",
    "app/blog/posts-es.ts": "/es/blog/",
    "app/blog/posts-fr.ts": "/fr/blog/",
    "app/blog/posts-ar.ts": "/ar/blog/",
    "app/blog/posts-ru.ts": "/ru/blog/",
    "app/blog/posts-zh.ts": "/zh/blog/",
}


def extract_slugs_from_file(filepath: Path) -> list[str]:
    """Extract slug values from a TypeScript posts array file."""
    try:
        content = filepath.read_text()
        return re.findall(r"slug:\s*'([^']+)'", content)
    except Exception:
        return []


def build_all_urls() -> list[str]:
    urls = list(STATIC_URLS)
    for rel_path, url_prefix in LOCALE_MAP.items():
        slugs = extract_slugs_from_file(REPO_ROOT / rel_path)
        for slug in slugs:
            urls.append(f"{BASE_URL}{url_prefix}{slug}")
    return urls


def get_recently_changed_files(days: int) -> set[str]:
    since = (datetime.now(timezone.utc) - timedelta(days=days)).strftime("%Y-%m-%d")
    try:
        result = subprocess.run(
            ["git", "log", "--name-only", "--pretty=format:", f"--since={since}"],
            capture_output=True, text=True, cwd=REPO_ROOT,
        )
        lines = [l.strip() for l in result.stdout.splitlines() if l.strip()]
        return set(lines)
    except Exception:
        return set()


def urls_for_changed_files(changed_files: set[str]) -> list[str]:
    """Map changed source files to their corresponding live URLs."""
    urls: list[str] = []

    # If any posts file changed, extract slugs from it
    for rel_path, url_prefix in LOCALE_MAP.items():
        if rel_path in changed_files or any(rel_path in f for f in changed_files):
            slugs = extract_slugs_from_file(REPO_ROOT / rel_path)
            for slug in slugs:
                urls.append(f"{BASE_URL}{url_prefix}{slug}")

    # If content files changed, map to affected blog routes
    content_to_locale = {
        "app/blog/content-us.tsx": "/blog/",
        "app/blog/content-tr.tsx": "/tr/blog/",
        "app/blog/content-ar.tsx": "/ar/blog/",
        "app/blog/content-es.tsx": "/es/blog/",
        "app/blog/content-fr.tsx": "/fr/blog/",
        "app/blog/content-ru.tsx": "/ru/blog/",
        "app/blog/content-zh.tsx": "/zh/blog/",
    }
    for content_file, url_prefix in content_to_locale.items():
        if content_file in changed_files:
            # Heuristic: extract slugs from matching posts file
            posts_file = content_file.replace("content-", "posts-").replace(".tsx", ".ts")
            if posts_file == "app/blog/posts-us.ts":
                posts_file = "app/blog/posts.ts"
            slugs = extract_slugs_from_file(REPO_ROOT / posts_file)
            for slug in slugs[:20]:  # cap per file
                urls.append(f"{BASE_URL}{url_prefix}{slug}")

    # Always include homepage + blog index if any app file changed
    app_files_changed = any(f.startswith("app/") for f in changed_files)
    if app_files_changed:
        urls += STATIC_URLS

    return urls


def submit_urls(urls: list[str]) -> None:
    if not urls:
        print("No URLs to submit.")
        return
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
        body = e.read().decode()
        print(f"HTTP {e.code}: {body}")
        return
    except Exception as e:
        print(f"Request failed: {e}")
        return

    print(f"\nSubmitted {len(urls)} URLs:")
    for u in urls:
        print(f"  {u}")


def main() -> None:
    args = sys.argv[1:]

    # Explicit URL list
    if args and not args[0].startswith("--"):
        submit_urls(args)
        return

    if "--all" in args:
        urls = build_all_urls()
        print(f"All URLs: {len(urls)} total, submitting up to {BATCH_SIZE}.")
    else:
        changed = get_recently_changed_files(RECENT_DAYS)
        print(f"Changed files in last {RECENT_DAYS} days: {len(changed)}")
        if changed:
            for f in sorted(changed)[:10]:
                print(f"  {f}")
        urls = urls_for_changed_files(changed)
        if not urls:
            print("No recent changes detected. Use --all to submit everything.")
            return
        print(f"Mapped to {len(urls)} URLs.")

    submit_urls(urls)


if __name__ == "__main__":
    main()
