# Download reference images from the Library of Congress Prints & Photographs catalogue (works from this
# workspace; Wikimedia refuses this server). Keeps items made before 1900, logs title, date, rights text and
# source page to docs/reference/pd/credits-loc.md. Check each item's rights note before putting it on screen.
# usage: python3 scripts/fetch_loc.py [max_per_query=3]
import sys, os, json, re, time, urllib.request, urllib.parse

PER = int(sys.argv[1]) if len(sys.argv) > 1 else 3
OUT = 'docs/reference/pd'
QUERIES = {
  'ep1': ['Semmelweis', 'Vienna hospital', 'hospital ward 19th century', 'Vienna street 1840', 'childbed fever', 'dissecting room'],
  'ep2': ['cholera London', 'Soho London', 'street pump', 'London fog street', 'Thames 1858 Punch', 'London sewer construction', 'brewery London', 'gas lamp street'],
  'ep3': ['cow-pock Gillray', 'Edward Jenner', 'Jenner vaccination', 'smallpox', 'milkmaid', 'English country lane 18th century'],
}
def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'StorylineScience-research/0.1'}), timeout=40) as r: return r.read()

credits, seen = [], set()
for ep, qs in QUERIES.items():
    os.makedirs(f'{OUT}/{ep}', exist_ok=True)
    for q in qs:
        try:
            res = json.loads(get('https://www.loc.gov/pictures/search/?' + urllib.parse.urlencode({'q': q, 'fo': 'json', 'c': 30})))
        except Exception as e:
            print('search failed', q, e); time.sleep(2); continue
        got = 0
        for it in res.get('results', []):
            if got >= PER: break
            img = (it.get('image') or {}).get('full'); link = (it.get('links') or {}).get('item', '')
            date = str(it.get('created_published_date', '') or '')
            years = [int(y) for y in re.findall(r'1[5-9]\d\d', date)]
            if not img or link in seen or not years or min(years) >= 1900: continue
            seen.add(link)
            rights = ''
            try:
                item = json.loads(get(link.rstrip('/') + '/?fo=json'))
                rights = re.sub(r'\s+', ' ', str(item.get('item', {}).get('rights_information', '') or ''))[:160]
            except Exception: pass
            name = re.sub(r'[^A-Za-z0-9]+', '_', it.get('title', 'item'))[:70].strip('_') + '_' + link.rstrip('/').split('/')[-1] + '.jpg'
            try:
                open(f'{OUT}/{ep}/{name}', 'wb').write(get(img))
            except Exception as e:
                print('download failed', name, e); continue
            credits.append(f"| {ep} | `{name}` | {q} | {it.get('title','')[:90]} | {date[:40]} | {rights} | {link} |")
            print('saved', ep, name, date[:20]); got += 1
            time.sleep(0.8)
        time.sleep(1)
with open(f'{OUT}/credits-loc.md', 'w') as fh:
    fh.write('# Reference images from the Library of Congress\n\nPre-1900 items only. Rights notes copied from each item page; check before using on screen.\n\n| Ep | File | Search | Title | Date | Rights | Source |\n|---|---|---|---|---|---|---|\n' + '\n'.join(credits) + '\n')
print(len(credits), 'images saved')
