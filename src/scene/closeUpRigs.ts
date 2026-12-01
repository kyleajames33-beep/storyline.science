import anna from '../rig-anna-cu.json';
import beryl from '../rig-beryl-cu.json';
import craig from '../rig-craig-cu.json';
import des from '../rig-des-cu.json';
import jayden from '../rig-jayden-cu.json';
import kolletschka from '../rig-kolletschka-cu.json';
import mate from '../rig-mate-cu.json';
import semmelweis from '../rig-semmelweis-cu.json';
import senior from '../rig-senior-cu.json';
import type {CloseUpRig} from './Talker';

const manifests = {
  anna, beryl, craig, des, jayden, kolletschka, mate, semmelweis, senior,
};
export const closeUpRigFor = (who: string): CloseUpRig | undefined => {
  if (!Object.prototype.hasOwnProperty.call(manifests, who)) return undefined;
  const rig = manifests[who as keyof typeof manifests];
  return {...rig, kind: rig.kind === 'leaves' ? 'leaves' : 'mouths'};
};
