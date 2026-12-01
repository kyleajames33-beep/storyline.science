// From the repository root:
// node_modules/.bin/esbuild scripts/animatic_coverage.ts --bundle --platform=node --outfile=/tmp/animatic-coverage.cjs
// node /tmp/animatic-coverage.cjs
import {readdirSync} from 'node:fs';
import {assetResolver, shotAssets, type Asset} from '../src/scenes/animatic/assets';
import {animaticEpisodes} from '../src/scenes/animatic/episodes';

const files = new Set(
  readdirSync('public', {recursive: true, withFileTypes: true})
    .filter((entry) => entry.isFile())
    .map((entry) => `${entry.parentPath.replaceAll('\\', '/')}/${entry.name}`.slice('public/'.length)),
);
const assets = assetResolver(files);
const kinds: Asset['kind'][] = ['plate', 'action', 'prop'];

for (const {id, shots} of animaticEpisodes) {
  const missing = {
    plate: new Set<string>(),
    action: new Set<string>(),
    prop: new Set<string>(),
  };
  const placeholderShots = shots.filter((shot) => {
    const unresolved = shotAssets(shot).filter(({kind, name}) => !assets[kind](name));
    for (const {kind, name} of unresolved) missing[kind].add(name);
    return unresolved.length > 0;
  }).length;
  console.log(`${id}: ${shots.length - placeholderShots}/${shots.length} fully real, ${placeholderShots} with placeholders`);
  for (const kind of kinds) {
    if (missing[kind].size) {
      console.log(`  Missing ${kind}s (${missing[kind].size}): ${[...missing[kind]].sort().join(', ')}`);
    }
  }
}
