from googleapiclient.discovery import build
from google.oauth2 import service_account

KEY_FILE = 'service_account.json'
SITE = 'sc-domain:eduentry.com'
START = '2026-11-23'
END   = '2026-12-06'

creds = service_account.Credentials.from_service_account_file(
    KEY_FILE, scopes=['https://www.googleapis.com/auth/webmasters.readonly'])
svc = build('searchconsole', 'v1', credentials=creds)

def query(dims, filters=None, limit=200):
    body = {'startDate': START, 'endDate': END, 'dimensions': dims, 'rowLimit': limit,
            'orderBy': [{'fieldName': 'impressions', 'sortOrder': 'DESCENDING'}]}
    if filters:
        body['dimensionFilterGroups'] = [{'filters': filters}]
    return svc.searchanalytics().query(siteUrl=SITE, body=body).execute().get('rows', [])

# ── 1. Top queries by impressions ───────────────────────────────────────────
print('━' * 100)
print('1. TOP QUERIES (Nov 23 – Dec 6)')
print('━' * 100)
print(f'\n{"Query":<55} {"Impr":>7} {"Clicks":>7} {"CTR":>7} {"Pos":>7}')
print('-' * 90)
for row in query(['query'], limit=40):
    q = row['keys'][0]
    print(f'{q[:54]:<55} {row["impressions"]:>7} {row["clicks"]:>7} {row["ctr"]*100:>6.1f}% {row["position"]:>7.1f}')

# ── 2. Top pages ─────────────────────────────────────────────────────────────
print('\n' + '━' * 100)
print('2. TOP PAGES (Nov 23 – Dec 6)')
print('━' * 100)
print(f'\n{"Page":<62} {"Impr":>7} {"Clicks":>7} {"CTR":>7} {"Pos":>7}')
print('-' * 95)
for row in query(['page'], limit=30):
    p = row['keys'][0].replace('https://eduentry.com', '') or '/'
    print(f'{p[:61]:<62} {row["impressions"]:>7} {row["clicks"]:>7} {row["ctr"]*100:>6.1f}% {row["position"]:>7.1f}')

# ── 3. High impression / low CTR — title/snippet quick wins ─────────────────
print('\n' + '━' * 100)
print('3. HIGH IMPRESSION / LOW CTR OPPORTUNITIES (impr ≥ 100, CTR < 3%)')
print('━' * 100)
print(f'\n{"Query":<55} {"Impr":>7} {"Clicks":>7} {"CTR":>7} {"Pos":>7}')
print('-' * 90)
opps = [r for r in query(['query'], limit=200) if r['impressions'] >= 100 and r['ctr'] < 0.03]
for row in sorted(opps, key=lambda x: -x['impressions']):
    q = row['keys'][0]
    print(f'{q[:54]:<55} {row["impressions"]:>7} {row["clicks"]:>7} {row["ctr"]*100:>6.1f}% {row["position"]:>7.1f}')

# ── 4. Near-page-1 queries (pos 4–20, impr ≥ 30) — bump to page 1 ───────────
print('\n' + '━' * 100)
print('4. NEAR-PAGE-1 QUERIES (avg position 4–20, impr ≥ 30) — easy ranking wins')
print('━' * 100)
print(f'\n{"Query":<55} {"Impr":>7} {"Clicks":>7} {"CTR":>7} {"Pos":>7}')
print('-' * 90)
near = [r for r in query(['query'], limit=200) if 4 <= r['position'] <= 20 and r['impressions'] >= 30]
for row in sorted(near, key=lambda x: x['position']):
    q = row['keys'][0]
    print(f'{q[:54]:<55} {row["impressions"]:>7} {row["clicks"]:>7} {row["ctr"]*100:>6.1f}% {row["position"]:>7.1f}')

# ── 5. Country breakdown ──────────────────────────────────────────────────────
print('\n' + '━' * 100)
print('5. BY COUNTRY')
print('━' * 100)
print(f'\n{"Country":<25} {"Impr":>7} {"Clicks":>7} {"CTR":>7} {"Pos":>7}')
print('-' * 60)
for row in query(['country'], limit=25):
    print(f'{row["keys"][0].upper():<25} {row["impressions"]:>7} {row["clicks"]:>7} {row["ctr"]*100:>6.1f}% {row["position"]:>7.1f}')

# ── 6. Device breakdown ──────────────────────────────────────────────────────
print('\n' + '━' * 100)
print('6. BY DEVICE')
print('━' * 100)
print(f'\n{"Device":<15} {"Impr":>7} {"Clicks":>7} {"CTR":>7} {"Pos":>7}')
print('-' * 50)
for row in query(['device']):
    print(f'{row["keys"][0]:<15} {row["impressions"]:>7} {row["clicks"]:>7} {row["ctr"]*100:>6.1f}% {row["position"]:>7.1f}')
