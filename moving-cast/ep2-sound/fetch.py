import json,glob,subprocess,os
O=['J1','J2','D1','D2','M1','W1','W2','W3','W4','S1','S2','S3','L1','E1','B1','C1','O1','P1','I1','U1','N1']
I='VaChO7lv4HO815pa1Bwb GpapzXB4I4kEzHyWjxVd Ermw8gJLvZV0eSXnhIhP QZt3Jbrjm2BuKkxcdRFX vgqV3RFfg5z8NixOmYlu Bnt76ElMkxdHpLD1BYAj AsOqNvydW29zuQZaEU2H wou8gY5EaUfPIWr6utmz N8g9xOTjaEeSmF2DCDbx C5ZY54kLqfvmyHoxCTxe qmYHfi9A4ex9Uikl0iYd 7K63njrpn8IcXaOtUsN2 JobE0ox6YIwxlFMbSp82 JcrUzWmeRQR66S5G7F7u 0irC8tMkCSK9npfeGFgJ nnF2eXGrESij4utTwQWj ryXqHhEUrYBu5kKpNJpc aAxHkpgGIwrPWax1kACY azmd3YCRW1KxZcEQn9fB 6YfK2FXsElgDaeFUMBn6 nqLclPbSBebe2CipvvKR b9MTmVS0Nh8LBHgqnsJY exD7sUMPxdc2CXgqYYnd 1cBoVXjF7oHv17FjL9iw NmoGFaShQj6UpY2BzFm7 JHXr5ZLS2Hwun9R4Eile A5n2TdOmPJnYsj666Oat S5CcBIA8zfeJJVFtw33l S3NJXr7ExIYEuuK7ZgZx Ax04awOv1i6FH0ojQ3XL TXUq5wkxgSYpEyzPVd3U g7bl7QX3VhjAoETtyKjR 5lI2YcdtNunzDvDvrnic QWKQqfgmLnvKC0MF55Hw 2SHucnmFnUq1kChqeIZw fA4ccPjr8muAd2WG0q5L A92MOBiXUsusi3QhhhmB 5rP5Pu68rMJQ4KlUtwZD 5SzjJK8WVoYC2ZT84yko FlRl1hawo1DGXSKIAQGn ICpAp8qHbJL54U9wAkP1 zLRhhPDJbajmEIrRrD0i'.split()
N={g:O[i//2]+'ab'[i%2] for i,g in enumerate(I)};D={}
for f in glob.glob('/tmp/claude-tool-results/*/toolu_*.txt'):
    s=open(f,errors='ignore').read()
    if 'AaJHK1t8bcwip4dJDkui' not in s:continue
    try:d=json.loads(s)
    except Exception:continue
    L={l['generation_id']:l['download_url'] for l in d.get('generation_links',[])}
    for m in d.get('media',[]):
        g=m['generation_id']
        if g in N and g in L and m.get('words'):D[N[g]]=(L[g],m['words'])
for n,(u,w) in sorted(D.items()):
    if not os.path.exists(f'aud/{n}.mp3'):subprocess.run(['curl','-sSfL','-o',f'aud/{n}.mp3',u],check=True)
    json.dump(w,open(f'aud/{n}.json','w'))
print(len(D),'missing',sorted(set(N.values())-set(D)))
