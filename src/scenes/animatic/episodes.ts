import {ep03Shots} from '../ep03/ep03Shots';
import {ep04Shots} from '../ep04/ep04Shots';
import {ep05Shots} from '../ep05/ep05Shots';
import {ep06Shots} from '../ep06/ep06Shots';
import {ep07Shots} from '../ep07/ep07Shots';
import {ep08Shots} from '../ep08/ep08Shots';
import {ep09Shots} from '../ep09/ep09Shots';
import {ep10Shots} from '../ep10/ep10Shots';
import {episodeLength} from './shots';

export const animaticEpisodes = [
  ep03Shots, ep04Shots, ep05Shots, ep06Shots, ep07Shots, ep08Shots, ep09Shots, ep10Shots,
].map((shots, index) => ({
  id: `Ep${index + 3}Animatic`,
  shots,
  durationInFrames: episodeLength(shots),
}));
