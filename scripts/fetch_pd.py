# Download public-domain reference images from Wikimedia Commons (for background-plate prompts and
# "the real thing" inserts). Only files whose licence is public domain or CC0 are kept; every file is logged
# with its source page and licence in docs/reference/pd/credits.md.
# Wikimedia asks automated clients to give a contact, so the contact comes from the WIKI_CONTACT environment
# variable, which Kyle sets himself when he runs this:
#   WIKI_CONTACT=you@example.com python3 scripts/fetch_pd.py [max_per_query=3]
import os, sys, json, time, re, urllib.request, urllib.parse

contact = os.environ.get('WIKI_CONTACT')
if not contact: sys.exit('Set WIKI_CONTACT=<your email> when you run this (Wikimedia asks for a contact).')
UA = f'StorylineScience-research/0.1 (non-commercial educational animation; {contact})'
PER = int(sys.argv[1]) if len(sys.argv) > 1 else 3
OUT = 'docs/reference/pd'
os.makedirs(OUT, exist_ok=True)

QUERIES = {
  'ep1': ['Ignaz Semmelweis portrait', 'Allgemeines Krankenhaus Wien 19th century', 'Vienna General Hospital engraving',
          '19th century hospital ward engraving', 'Jakob Kolletschka', 'Vienna 1840s street lithograph'],
  'ep2': ['Snow cholera map 1854', 'John Snow physician portrait', 'Broad Street pump Soho', 'Henry Whitehead clergyman',
          'Soho London 19th century engraving', 'Father Thames Punch 1858', 'Bazalgette sewer construction engraving',
          'Victorian London street gas lamp engraving', 'Board of Guardians Victorian meeting illustration'],
  'ep3': ['Gillray cow-pock 1802', 'Edward Jenner portrait', 'Jenner vaccinating James Phipps', 'Berkeley Gloucestershire Chantry Jenner',
          'smallpox 18th century illustration', 'milkmaid 18th century painting'],
}
def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=40) as r: return r.read()
def api(params):
    params = {**params, 'format': 'json'}
    return json.loads(get('https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(params)))
PD = re.compile(r'public domain|^pd|cc0', re.I)

credits = []
seen = set()
for ep, qs in QUERIES.items():
    os.makedirs(f'{OUT}/{ep}', exist_ok=True)
    for q in qs:
        try:
            res = api({'action': 'query', 'generator': 'search', 'gsrsearch': q, 'gsrnamespace': 6, 'gsrlimit': 12,
                       'prop': 'imageinfo', 'iiprop': 'url|extmetadata|mime', 'iiurlwidth': 2000})
        except Exception as e:
            print('search failed', q, e); time.sleep(3); continue
        pages = sorted(res.get('query', {}).get('pages', {}).values(), key=lambda p: p.get('index', 99))
        got = 0
        for p in pages:
            if got >= PER: break
            ii = (p.get('imageinfo') or [{}])[0]
            if not ii.get('mime', '').startswith('image/') or 'svg' in ii.get('mime', ''): continue
            meta = ii.get('extmetadata', {})
            lic = meta.get('LicenseShortName', {}).get('value', '')
            if not PD.search(lic) or p['title'] in seen: continue
            seen.add(p['title'])
            url = ii.get('thumburl') or ii['url']
            name = re.sub(r'[^A-Za-z0-9._-]+', '_', p['title'].replace('File:', ''))[:90]
            if not re.search(r'\.(jpe?g|png|tiff?|gif)$', name, re.I): name += '.jpg'
            try:
                data = get(url); open(f'{OUT}/{ep}/{name}', 'wb').write(data)
            except Exception as e:
                print('download failed', name, e); time.sleep(3); continue
            desc = re.sub('<[^>]+>', '', meta.get('ImageDescription', {}).get('value', ''))[:160].replace('\n', ' ')
            credits.append(f"| {ep} | `{name}` | {q} | {lic} | {ii.get('descriptionurl', '')} | {desc} |")
            print('saved', ep, name, '·', lic); got += 1
            time.sleep(1.2)
        time.sleep(1.5)

with open(f'{OUT}/credits.md', 'w') as fh:
    fh.write('# Public-domain reference images (Wikimedia Commons)\n\nOnly public-domain / CC0 files were kept. Check each source page before using an image on screen.\n\n| Ep | File | Search | Licence | Source | Description |\n|---|---|---|---|---|---|\n')
    fh.write('\n'.join(credits) + '\n')
print(len(credits), 'images saved to', OUT)
