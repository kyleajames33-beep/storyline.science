// Bundled open-licence (OFL) fonts so renders look the same on any machine.
import {continueRender, delayRender, staticFile} from 'remotion';

const FONTS: [string, string, string?][] = [
  ['Anton', 'fonts/Anton-Regular.ttf'],
  ['Archivo Black', 'fonts/ArchivoBlack-Regular.ttf'],
  ['Lora', 'fonts/Lora-Variable.ttf'],
  ['Lora Italic', 'fonts/Lora-Italic-Variable.ttf'],
];
let loaded = false;
export const loadFonts = () => {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;
  const h = delayRender('fonts');
  Promise.all(FONTS.map(([fam, path]) => new FontFace(fam, `url(${staticFile(path)})`).load().then((f) => document.fonts.add(f))))
    .then(() => continueRender(h))
    .catch(() => continueRender(h));
};
export const F = {title: 'Anton, "Archivo Black", sans-serif', heavy: '"Archivo Black", sans-serif', serif: 'Lora, Georgia, serif', hand: '"Lora Italic", Georgia, serif'};
