import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {F, loadFonts} from '../brand/fonts';
import {ThumbEp1Doors, ThumbEp1Morgue, ThumbEp2Pump, ThumbEp2Smell} from '../brand/Thumbs';
import {Grain} from '../brand/Paint';
import {Plate} from '../scene/Plate';
import {SnowMap} from '../scenes/ep2/SnowMap';

loadFonts();

// Limit the webpack contexts to the job outputs and the existing thumbnail mock-ups.
type ArtContext = {keys: () => string[]; (key: string): string};
declare const require: {context: (folder: string, recursive: boolean, pattern: RegExp) => ArtContext};
const newArt = require.context('../../docs/art', false, /^\.\/\d{3}_art_thumb-.*\.png$/);
const mockupImages = require.context('../../docs/art/thumbs', false, /^\.\/Thumb.*\.png$/);

const mockups = {
  ThumbEp1Doors, ThumbEp1Morgue, ThumbEp2Pump, ThumbEp2Smell,
};

type Anchor = 'left' | 'right' | 'top';
type Concept = {
  id: string;
  art: string;
  lines: string[];
  accent: string;
  anchor: Anchor;
  sizes: number[];
  mockup?: keyof typeof mockups;
  fallback?: 'wash' | 'map' | 'lancet' | 'cow' | 'horn';
  mockupAnchor?: Anchor;
};

export const thumbnailConcepts: Concept[] = [
  {id: 'KeyThumbEp1Wash', art: 'thumb-ep1-wash', lines: ['WASH YOUR', 'HANDS?!'], accent: '#ffca71', anchor: 'left', sizes: [133, 224], fallback: 'wash'},
  {id: 'KeyThumbEp1Doors', art: 'thumb-ep1-doors', lines: ["DON’T PICK", 'DOOR 1'], accent: '#ff6d53', anchor: 'top', sizes: [170, 170], mockup: 'ThumbEp1Doors', mockupAnchor: 'left'},
  {id: 'KeyThumbEp1Beryl', art: 'thumb-ep1-beryl', lines: ["THEY DIDN’T", 'WASH'], accent: '#e3b2ff', anchor: 'left', sizes: [118, 215], mockup: 'ThumbEp1Morgue', mockupAnchor: 'right'},
  {id: 'KeyThumbEp2Pump', art: 'thumb-ep2-pump', lines: ["DON’T", 'DRINK IT'], accent: '#c3ed8a', anchor: 'left', sizes: [165, 190], mockup: 'ThumbEp2Pump'},
  {id: 'KeyThumbEp2Map', art: 'thumb-ep2-map', lines: ['600', 'DEAD'], accent: '#ff775c', anchor: 'top', sizes: [176, 176], fallback: 'map'},
  {id: 'KeyThumbEp2Des', art: 'thumb-ep2-des', lines: ["IT’S NOT", 'THE SMELL'], accent: '#c3ed8a', anchor: 'left', sizes: [150, 139], mockup: 'ThumbEp2Smell', mockupAnchor: 'right'},
  {id: 'KeyThumbEp4Age', art: 'thumb-ep[34]-hes-8', lines: ['HE’S', '8'], accent: '#ffbe69', anchor: 'top', sizes: [195, 210], fallback: 'lancet'},
  {id: 'KeyThumbEp4Cow', art: 'thumb-ep[34]-this-cow', lines: ['THIS', 'COW'], accent: '#ffca72', anchor: 'top', sizes: [183, 183], fallback: 'cow'},
  {id: 'KeyThumbEp4Horn', art: 'thumb-ep[34]-arm', lines: ['TURNED', 'INTO COWS?'], accent: '#ffbd72', anchor: 'left', sizes: [174, 122], fallback: 'horn'},
];

const Portrait: React.FC<{src: string; x: number; y: number; width: number; flip?: boolean}> = ({src, x, y, width, flip}) => (
  <Img src={staticFile(src)} style={{position: 'absolute', left: x, top: y, width, transform: flip ? 'scaleX(-1)' : undefined,
    filter: 'drop-shadow(0 6px 10px #201724) drop-shadow(6px -4px 6px #eab57688)'}} />
);

const Palm: React.FC<{x: number; y: number; angle: number; flip?: boolean}> = ({x, y, angle, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${flip ? -1 : 1} 1)`}>
    <path d="M-58 359Q-72 243-73 195-104 151-135 101-155 71-137 61-122 52-100 76l27 36-19-117q-4-27 13-30 19-3 25 23l27 92-9-130q-2-30 18-29 17 0 19 22L11 65 32-43q7-27 26-19 17 9 12 29L55 76l31-76q11-22 28-14 15 6 6 28L98 124q-12 38-44 74-15 30 2 161Z"
      fill="url(#thumb-palm)" stroke="#503539" strokeWidth="9" strokeLinejoin="round" />
    <path d="M-55 129q33-23 56 13m-33 38q22-39 71-40m-30-24q-27-5-47-23M-60 233q43 5 89-9"
      fill="none" stroke="#9e6d60" strokeWidth="7" opacity=".68" strokeLinecap="round" />
    <path d="M-63-18l27 104M-15-57l12 119m45-81l-15 92m72-53L74 91"
      fill="none" stroke="#ffe0b1" strokeWidth="6" opacity=".64" strokeLinecap="round" />
    <path d="M-82 113q44 18 75 61-25 17-75-5m109-59q58-29 53-4-6 35-45 29Z" fill="#ad856e" opacity=".45" />
  </g>
);

const PlaceholderArt: React.FC<{kind: NonNullable<Concept['fallback']>}> = ({kind}) => {
  if (kind === 'map') return <SnowMap variant="thumbnail" />;
  const wash = kind === 'wash';
  const cow = kind === 'cow';
  const lancet = kind === 'lancet';
  return (
    <AbsoluteFill>
      <Plate name={wash ? 'ward-bedside-night' : cow ? 'gumbowie' : 'yard-verandah'} f={32} />
      <AbsoluteFill style={{background: wash ? 'radial-gradient(ellipse at 73% 49%, #7f53323e, #1c1915bd 77%)'
        : 'radial-gradient(ellipse at 60% 49%, #d0984c70, #36222ddd 80%)'}} />
      {wash && <>
        <Portrait src="rig/semmelweis/shout.png" x={1000} y={248} width={840} flip />
        <svg width="1920" height="1080" style={{position: 'absolute'}}>
          <defs><linearGradient id="thumb-palm" x2=".63" y2="1">
            <stop stopColor="#efc393" /><stop offset=".53" stopColor="#b68c78" /><stop offset="1" stopColor="#704f48" />
          </linearGradient></defs>
          <Palm x={1070} y={565} angle={-21} />
          <Palm x={1740} y={554} angle={24} flip />
        </svg>
      </>}
      {lancet && <>
        <Portrait src="rig/jayden-34/o.png" x={85} y={271} width={750} />
        <svg width="1920" height="1080" style={{position: 'absolute'}}>
          <defs><linearGradient id="arm-skin" x2=".4" y2="1"><stop stopColor="#efb178" /><stop offset="1" stopColor="#9f584a" /></linearGradient></defs>
          <path d="M1900 972C1630 872 1370 741 1083 711 956 703 943 592 1061 587 1371 563 1686 632 1950 760Z"
            fill="url(#arm-skin)" stroke="#4e2b29" strokeWidth="14" />
          <path d="M1900 798C1550 657 1320 616 1110 632" stroke="#ffcca2" strokeWidth="11" opacity=".55" fill="none" strokeLinecap="round" />
        </svg>
        <Img src={staticFile('props/scalpel.png')} style={{position: 'absolute', left: 950, top: 238, width: 485, transform: 'rotate(141deg)',
          filter: 'drop-shadow(0 6px 24px #f3ba6d8a)'}} />
      </>}
      {cow && <svg width="1920" height="1080" style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="cow-glow"><stop stopColor="#ffe8a1" stopOpacity=".82" /><stop offset="1" stopColor="#cf8024" stopOpacity="0" /></radialGradient>
          <linearGradient id="cow-hide" x2=".66" y2="1"><stop stopColor="#ffe5ab" /><stop offset=".46" stopColor="#ca986c" /><stop offset="1" stopColor="#844938" /></linearGradient>
          <linearGradient id="cow-spot" x2=".62" y2="1"><stop stopColor="#71513c" /><stop offset="1" stopColor="#402b32" /></linearGradient>
        </defs>
        <ellipse cx="971" cy="638" rx="675" ry="510" fill="url(#cow-glow)" />
        <g stroke="#432b29" strokeWidth="14" strokeLinejoin="round">
          <path d="M774 482Q639 478 586 405 586 520 749 569m415-87q134-4 186-77 0 115-162 164" fill="#d4b180" />
          <path d="M765 529Q555 473 602 597 648 638 768 616m394-87q211-56 163 68-46 41-166 19" fill="url(#cow-hide)" />
          <path d="M732 587Q728 432 969 435 1210 432 1207 587L1179 791Q1143 934 968 930 795 934 762 790Z" fill="url(#cow-hide)" />
          <path d="M754 502Q797 450 881 446 950 494 895 590L862 688Q803 727 749 654Z" fill="url(#cow-spot)" stroke="none" />
          <path d="M1072 464Q1195 484 1200 559L1197 649Q1110 665 1061 608 1043 539 1072 464Z" fill="url(#cow-spot)" stroke="none" />
          <path d="M796 793Q796 725 969 728 1143 725 1143 793 1142 875 969 891 796 875 796 793Z" fill="#c98377" />
        </g>
        <path d="M804 607q48-26 84 13m168 0q36-39 84-13" fill="none" stroke="#2d2024" strokeWidth="15" strokeLinecap="round" />
        <ellipse cx="900" cy="802" rx="22" ry="13" fill="#733e43" transform="rotate(17 900 802)" />
        <ellipse cx="1042" cy="802" rx="22" ry="13" fill="#733e43" transform="rotate(-17 1042 802)" />
        <path d="M771 568q16-61 88-75m29-7 29-2m-78 289q24-19 68-21" stroke="#ffe0a1" fill="none" strokeWidth="10" opacity=".53" strokeLinecap="round" />
      </svg>}
      {kind === 'horn' && <>
        <Portrait src="rig/des-34/o.png" x={1120} y={344} width={865} flip />
        <svg width="1920" height="1080" style={{position: 'absolute'}}>
          <defs><linearGradient id="horn-skin" x2=".38" y2="1"><stop stopColor="#ffd199" /><stop offset="1" stopColor="#914a3d" /></linearGradient>
            <linearGradient id="horn-shell" x2=".7" y2="1"><stop stopColor="#fff0bb" /><stop offset="1" stopColor="#ac7949" /></linearGradient></defs>
          <path d="M1840 1080Q1492 985 1240 822l-77-45q-43-21-31-59 14-36 60-25l107 33q283 66 557 181Z"
            fill="url(#horn-skin)" stroke="#673a32" strokeWidth="12" />
          <path d="M1442 774Q1459 698 1415 615 1522 651 1538 801Z" fill="url(#horn-shell)" stroke="#6b4833" strokeWidth="10" />
          <path d="M1454 757q30-21 68-3m-63-24q22-18 49-6" stroke="#9b6741" strokeWidth="6" fill="none" opacity=".76" />
        </svg>
      </>}
      <Grain opacity={0.58} />
    </AbsoluteFill>
  );
};

export const KeyArtThumbnail: React.FC<{id: string; artSrc?: string; safeArea?: boolean}> = ({id, artSrc, safeArea = false}) => {
  const concept = thumbnailConcepts.find((item) => item.id === id) ?? thumbnailConcepts[0];
  const match = newArt.keys().sort().reverse().find((file) => new RegExp(`_art_${concept.art}\\.png$`).test(file));
  const keyArt = artSrc || (match && newArt(match));
  const mockup = !keyArt && concept.mockup;
  const CleanMockup = mockup ? mockups[mockup] : undefined;
  const anchor = mockup ? concept.mockupAnchor ?? concept.anchor : concept.anchor;
  const left = anchor === 'left';
  const top = anchor === 'top';
  const direction = top ? '180deg' : left ? '90deg' : '270deg';
  // Blend the existing PNG away from its baked lettering into the same artwork rendered without words.
  return (
    <AbsoluteFill style={{background: '#201724', overflow: 'hidden'}}>
      {keyArt ? <Img src={keyArt} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: top ? '50% 34%' : '50% 50%'}} />
        : mockup && CleanMockup ? <>
          <CleanMockup showWords={false} />
          <Img src={mockupImages(`./${mockup}.png`)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover',
            maskImage: `linear-gradient(${left ? '90deg' : '270deg'}, transparent 47%, black 58%)`}} />
        </> : <PlaceholderArt kind={concept.fallback ?? 'wash'} />}
      <AbsoluteFill style={{background: `linear-gradient(${direction}, #211323dc, #20142260 31%, transparent 60%)`}} />
      <div style={{position: 'absolute', top: top ? 63 : mockup ? 75 : 143, left: top || left ? 97 : undefined, right: top || !left ? 97 : undefined,
        display: 'flex', flexDirection: top ? 'row' : 'column', justifyContent: top ? 'center' : undefined, gap: top ? 39 : 5,
        textAlign: left ? 'left' : 'right', alignItems: top ? 'baseline' : undefined, fontFamily: F.title, lineHeight: 1.1}}>
        {concept.lines.map((line, i) => {
          const size = mockup ? Math.min(concept.sizes[i], 176) : concept.sizes[i];
          return <div key={line} style={{fontSize: size, color: i === concept.lines.length - 1 ? concept.accent : '#fff3d6',
            WebkitTextStroke: '13px #1c1220', paintOrder: 'stroke fill', textShadow: '0 12px #1c1220, 0 18px 22px #140e19bd',
            whiteSpace: 'nowrap'}}>{line}</div>;
        })}
      </div>
      {safeArea && <div style={{position: 'absolute', inset: '5%', border: '3px dashed #fbe6ba', pointerEvents: 'none'}}>
        <div style={{position: 'absolute', right: 0, bottom: 0, width: 190, height: 88, background: '#241a2699',
          border: '3px dashed #fbe6ba', color: '#fbe6ba', display: 'grid', placeItems: 'center', fontFamily: F.serif, fontSize: 19}}>Timestamp</div>
      </div>}
    </AbsoluteFill>
  );
};
