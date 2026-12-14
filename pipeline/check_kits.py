#!/usr/bin/env python3
"""QA every kit: alignment, changed area, tiny/ignored edits.  python3 pipeline/check_kits.py [kit-folder ...]"""
import glob, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from desmate.kit import Kit

folders = sys.argv[1:] or sorted(glob.glob(os.path.join(os.path.dirname(__file__), '..', 'assets', 'kits', '*')))
bad = 0
for f in folders:
    k = Kit(f)
    print(f'\n== {k.name}  ({k.W}x{k.H})  {k.cfg.get("source", "")}')
    for name, area, shift, warn in k.check():
        s = '' if shift is None else f'{shift[0]:+.2f},{shift[1]:+.2f}'
        a = '' if area is None else f'{area:5.2f}%'
        print(f'  {name:10s} {a:>7s} shift {s:>12s}  {"; ".join(warn)}')
        bad += bool(warn)
print(f'\n{bad} part(s) with warnings')
