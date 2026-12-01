# Cut every action sheet in a folder that follows the master-list naming NNN_<who>_<view>_<action>_12f.png
# into public/motion/<who>/<action>/ (via scripts/cut_action.py). Loops are flagged from docs/motion/ep1-motion-list.json.
# usage: python3 scripts/ingest_motion.py <folder of downloaded sheets>
import sys, os, re, json, subprocess, glob
folder = sys.argv[1]
# loop flags from every motion list (ep1-motion-list.json, job04-list.json, ...)
loops = {(i['who'], i['action']): i['loop'] for f in sorted(glob.glob('docs/motion/*-list.json')) for i in json.load(open(f))}
for f in sorted(os.listdir(folder)):
    m = re.match(r'(\d{3,4})_([a-z-]+)_([\w-]+?)_([a-z0-9-]+)_12f\.png$', f)
    if not m: continue
    n, who, view, action = m.groups()
    base = action
    if view == 'closeup': action += '-cu'  # close-ups live beside the full-body action of the same name
    lib = json.load(open('src/motion-library.json'))
    prev = lib.get(f'{who}/{action}', {}).get('sheet')
    if prev and prev != f and not prev.endswith(f.split('_', 1)[1]) and '--force' not in sys.argv:
        print(n, f'SKIPPED: {who}/{action} already exists from {prev}; rename the action or pass --force'); continue
    args = ['python3', 'scripts/cut_action.py', os.path.join(folder, f), who, action, '4', '3', '--view', view]
    if loops.get((who, base)): args.append('--loop')
    if 'closeup' in view: args += ['--anchor', 'none']  # head-and-shoulders sheets have no feet to align on
    r = subprocess.run(args, capture_output=True, text=True)
    print(n, (r.stdout or r.stderr).strip().splitlines()[-1])
subprocess.run(['python3', 'scripts/measure_rest.py'])
