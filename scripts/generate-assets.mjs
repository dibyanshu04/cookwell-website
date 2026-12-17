import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const outDir = path.resolve(process.cwd(), 'public', 'images');

async function addFilmGrain(width, height, intensity = 9) {
  const buffer = Buffer.alloc(width * height * 4);
  let seed = 42197;
  for (let i = 0; i < buffer.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const v = ((seed >>> 24) & 0xff) > 127 ? 255 : 0;
    buffer[i] = v;
    buffer[i + 1] = v;
    buffer[i + 2] = v;
    buffer[i + 3] = intensity;
  }
  return sharp(buffer, { raw: { width, height, channels: 4 } }).png().toBuffer();
}

function heroRooftopSvg(w = 1440, h = 810) {
  const stars = Array.from({ length: 64 }, (_, i) => {
    const x = ((i * 197 + 41) % (w - 80)) + 40;
    const y = ((i * 89 + 23) % 340) + 18;
    const r = (i % 3 === 0 ? 1.5 : 0.85).toFixed(1);
    const op = (0.16 + (i % 5) * 0.09).toFixed(2);
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#f7ead3" fill-opacity="${op}" />`;
  }).join('');

  const bulbsTop = Array.from({ length: 17 }, (_, i) => {
    const t = i / 16;
    const x = 140 + t * 1160;
    const y = 135 + Math.sin(t * Math.PI) * 72;
    return `
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16" fill="#f2a94b" fill-opacity="0.18" filter="url(#blurMd)"/>
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="#ffe4ad"/>
    `;
  }).join('');

  const bulbsRight = Array.from({ length: 11 }, (_, i) => {
    const t = i / 10;
    const x = 620 + t * 720;
    const y = 215 + Math.sin(t * Math.PI) * 58;
    return `
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="#d98a36" fill-opacity="0.15" filter="url(#blurMd)"/>
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="#ffd995"/>
    `;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#07080d"/>
        <stop offset="48%" stop-color="#1d191e"/>
        <stop offset="82%" stop-color="#1b1817"/>
        <stop offset="100%" stop-color="#141116"/>
      </linearGradient>
      <radialGradient id="amberHorizon" cx="68%" cy="62%" r="48%">
        <stop offset="0%" stop-color="#d48938" stop-opacity="0.34"/>
        <stop offset="45%" stop-color="#8a4a1a" stop-opacity="0.14"/>
        <stop offset="100%" stop-color="#141116" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="loungeGlow" cx="28%" cy="74%" r="42%">
        <stop offset="0%" stop-color="#e3a852" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#141116" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="deckGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#18161a"/>
        <stop offset="100%" stop-color="#09090c"/>
      </linearGradient>
      <filter id="blurLg"><feGaussianBlur stdDeviation="24"/></filter>
      <filter id="blurMd"><feGaussianBlur stdDeviation="7"/></filter>
    </defs>

    <rect width="${w}" height="${h}" fill="url(#sky)"/>
    ${stars}
    <rect width="${w}" height="${h}" fill="url(#amberHorizon)"/>
    <rect width="${w}" height="${h}" fill="url(#loungeGlow)"/>

    <path d="M0 510 Q260 475 490 502 T980 486 T1440 504 L1440 810 L0 810 Z" fill="#101118"/>
    <ellipse cx="940" cy="520" rx="340" ry="38" fill="#fd8019" fill-opacity="0.08" filter="url(#blurLg)"/>

    <g opacity="0.9">
      <line x1="120" y1="88" x2="120" y2="620" stroke-width="10" stroke="#151418"/>
      <line x1="560" y1="74" x2="560" y2="620" stroke-width="8" stroke="#151418"/>
      <line x1="1040" y1="74" x2="1040" y2="620" stroke-width="8" stroke="#151418"/>
      <line x1="1330" y1="88" x2="1330" y2="620" stroke-width="10" stroke="#151418"/>
      <path d="M60 112 L1390 112" stroke="#1c1917" stroke-width="12"/>
      <path d="M90 144 L1360 144" stroke="#fd8019" stroke-opacity="0.16" stroke-width="1.2"/>
    </g>

    <path d="M140 135 Q720 278 1300 135" fill="none" stroke="#fd8019" stroke-opacity="0.28" stroke-width="1.2"/>
    <path d="M620 215 Q980 330 1340 215" fill="none" stroke="#fd8019" stroke-opacity="0.22" stroke-width="1"/>
    ${bulbsTop}
    ${bulbsRight}

    <path d="M0 575 L1440 575 L1440 810 L0 810 Z" fill="url(#deckGrad)"/>
    <line x1="0" y1="538" x2="1440" y2="538" stroke="#fd8019" stroke-opacity="0.28" stroke-width="1.5"/>
    <rect x="0" y="538" width="1440" height="37" fill="#ffffff" fill-opacity="0.025"/>

    <g>
      <rect x="170" y="560" width="240" height="90" rx="16" fill="#18161a" stroke="#fd8019" stroke-opacity="0.2" stroke-width="1"/>
      <ellipse cx="290" cy="605" rx="74" ry="20" fill="#231d19" stroke="#fd8019" stroke-opacity="0.35" stroke-width="1"/>
      <circle cx="290" cy="594" r="24" fill="#f3ad52" fill-opacity="0.24" filter="url(#blurMd)"/>
      <rect x="284" y="588" width="12" height="16" rx="3" fill="#ffda96"/>

      <ellipse cx="735" cy="626" rx="92" ry="24" fill="#1d1a18" stroke="#fd8019" stroke-opacity="0.3" stroke-width="1.2"/>
      <circle cx="735" cy="612" r="28" fill="#f3ad52" fill-opacity="0.28" filter="url(#blurMd)"/>
      <rect x="729" y="604" width="12" height="18" rx="3" fill="#ffe2a8"/>

      <rect x="1030" y="476" width="265" height="130" rx="12" fill="#141318" stroke="#fd8019" stroke-opacity="0.26" stroke-width="1.2"/>
      <rect x="1055" y="492" width="215" height="6" rx="3" fill="#fd8019" fill-opacity="0.45"/>
      <ellipse cx="1162" cy="482" rx="90" ry="30" fill="#e98432" fill-opacity="0.22" filter="url(#blurLg)"/>
      <path d="M1125 468 Q1112 425 1138 386 T1130 315" fill="none" stroke="#f5e6cf" stroke-opacity="0.16" stroke-width="3" filter="url(#blurMd)"/>
      <path d="M1175 464 Q1190 416 1166 376 T1182 302" fill="none" stroke="#f5e6cf" stroke-opacity="0.13" stroke-width="3.5" filter="url(#blurMd)"/>
    </g>

    <rect x="0" y="700" width="${w}" height="110" fill="url(#deckGrad)" opacity="0.65"/>
  </svg>`;
}

function sizzlersSvg(w = 960, h = 720) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <radialGradient id="bg" cx="50%" cy="54%" r="68%">
        <stop offset="0%" stop-color="#2b1b12"/>
        <stop offset="48%" stop-color="#141112"/>
        <stop offset="100%" stop-color="#09090c"/>
      </radialGradient>
      <radialGradient id="ember" cx="50%" cy="58%" r="36%">
        <stop offset="0%" stop-color="#f5983b" stop-opacity="0.34"/>
        <stop offset="52%" stop-color="#b8521b" stop-opacity="0.12"/>
        <stop offset="100%" stop-color="#09090c" stop-opacity="0"/>
      </radialGradient>
      <filter id="blurLg"><feGaussianBlur stdDeviation="24"/></filter>
      <filter id="blurMd"><feGaussianBlur stdDeviation="8"/></filter>
    </defs>

    <rect width="${w}" height="${h}" fill="url(#bg)"/>
    <rect width="${w}" height="${h}" fill="url(#ember)"/>

    <!-- Subtle editorial frame lines -->
    <rect x="38" y="38" width="884" height="644" rx="18" fill="none" stroke="#fd8019" stroke-opacity="0.14" stroke-width="1"/>

    <!-- Soft rising smoke plumes -->
    <path d="M390 420 C350 320 445 250 398 130" fill="none" stroke="#f7dfb8" stroke-opacity="0.15" stroke-width="26" filter="url(#blurLg)"/>
    <path d="M495 415 C548 310 455 235 516 105" fill="none" stroke="#ffd8a1" stroke-opacity="0.16" stroke-width="32" filter="url(#blurLg)"/>
    <path d="M585 430 C618 340 538 260 586 155" fill="none" stroke="#f7dfb8" stroke-opacity="0.12" stroke-width="22" filter="url(#blurLg)"/>

    <!-- Fine gold-engraved cloche & sizzler plate perspective -->
    <ellipse cx="480" cy="480" rx="285" ry="96" fill="#121012" fill-opacity="0.88" stroke="#fd8019" stroke-opacity="0.48" stroke-width="1.4"/>
    <ellipse cx="480" cy="472" rx="242" ry="74" fill="none" stroke="#fd8019" stroke-opacity="0.25" stroke-width="1"/>
    <ellipse cx="480" cy="472" rx="195" ry="52" fill="#23160f" fill-opacity="0.65" stroke="#e9a95c" stroke-opacity="0.35" stroke-width="1"/>

    <!-- Charred grill skewer fine-line motifs -->
    <g stroke="#e8b872" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.72">
      <line x1="315" y1="455" x2="645" y2="455"/>
      <line x1="340" y1="484" x2="620" y2="484"/>
      <rect x="372" y="439" width="38" height="32" rx="7" fill="#1c1410" stroke="#e8b872"/>
      <rect x="434" y="437" width="42" height="34" rx="7" fill="#221712" stroke="#e8b872"/>
      <rect x="498" y="439" width="38" height="32" rx="7" fill="#1c1410" stroke="#e8b872"/>
      <rect x="556" y="442" width="34" height="28" rx="7" fill="#221712" stroke="#e8b872"/>
    </g>

    <!-- Warm ember bokeh sparks -->
    <circle cx="425" cy="365" r="3.5" fill="#ffd28a" filter="url(#blurMd)"/>
    <circle cx="515" cy="332" r="2.8" fill="#ffd28a" filter="url(#blurMd)"/>
    <circle cx="468" cy="276" r="2.4" fill="#ffe6ba" filter="url(#blurMd)"/>
    <circle cx="545" cy="384" r="2.6" fill="#f5a54b" filter="url(#blurMd)"/>
    <circle cx="388" cy="396" r="2.2" fill="#f5a54b" filter="url(#blurMd)"/>

    <!-- Overhead warm spotlight halo -->
    <ellipse cx="480" cy="465" rx="140" ry="30" fill="#f2a249" fill-opacity="0.16" filter="url(#blurLg)"/>
  </svg>`;
}

function biryaniMocktailsSvg(w = 960, h = 720) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <linearGradient id="barBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#090b10"/>
        <stop offset="65%" stop-color="#141319"/>
        <stop offset="100%" stop-color="#0b0a0d"/>
      </linearGradient>
      <radialGradient id="amberSpot" cx="35%" cy="54%" r="36%">
        <stop offset="0%" stop-color="#e39f49" stop-opacity="0.26"/>
        <stop offset="100%" stop-color="#0b0a0d" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="coolSpot" cx="72%" cy="48%" r="32%">
        <stop offset="0%" stop-color="#53bed6" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#0b0a0d" stop-opacity="0"/>
      </radialGradient>
      <filter id="blurLg"><feGaussianBlur stdDeviation="20"/></filter>
    </defs>

    <rect width="${w}" height="${h}" fill="url(#barBg)"/>
    <rect width="${w}" height="${h}" fill="url(#amberSpot)"/>
    <rect width="${w}" height="${h}" fill="url(#coolSpot)"/>
    <rect x="38" y="38" width="884" height="644" rx="18" fill="none" stroke="#fd8019" stroke-opacity="0.14" stroke-width="1"/>

    <!-- Warm pendant light bokeh -->
    <circle cx="240" cy="140" r="36" fill="#fd8019" fill-opacity="0.14" filter="url(#blurLg)"/>
    <circle cx="490" cy="108" r="42" fill="#fd8019" fill-opacity="0.11" filter="url(#blurLg)"/>
    <circle cx="745" cy="145" r="38" fill="#58c7e0" fill-opacity="0.14" filter="url(#blurLg)"/>

    <!-- Bar counter line -->
    <line x1="70" y1="538" x2="890" y2="538" stroke="#fd8019" stroke-opacity="0.26" stroke-width="1.2"/>
    <rect x="0" y="538" width="${w}" height="182" fill="#0f0e12" fill-opacity="0.8"/>

    <!-- Refined Champagne-Gold Line Engraved Dum Handi -->
    <g>
      <path d="M222 396 C194 468 228 538 340 538 C452 538 486 468 458 396 Z" fill="#181310" fill-opacity="0.9" stroke="#fd8019" stroke-opacity="0.72" stroke-width="1.6"/>
      <ellipse cx="340" cy="396" rx="119" ry="26" fill="#120f0e" stroke="#e8be7a" stroke-opacity="0.72" stroke-width="1.6"/>
      <ellipse cx="340" cy="394" rx="92" ry="15" fill="#d49c4b" fill-opacity="0.22" stroke="#fd8019" stroke-opacity="0.35" stroke-width="1"/>
      <path d="M312 350 Q296 280 330 212" fill="none" stroke="#f6e3be" stroke-opacity="0.18" stroke-width="12" filter="url(#blurLg)"/>
      <path d="M366 350 Q386 276 352 204" fill="none" stroke="#f6e3be" stroke-opacity="0.15" stroke-width="12" filter="url(#blurLg)"/>
    </g>

    <!-- Fine-line Highball & Coupe Cocktail Silhouettes -->
    <g stroke-width="1.5" fill="none">
      <!-- Coupe glass -->
      <path d="M585 330 Q640 398 695 330 Z" fill="#182b33" fill-opacity="0.45" stroke="#8ad9eb" stroke-opacity="0.7"/>
      <line x1="640" y1="364" x2="640" y2="538" stroke="#fd8019" stroke-opacity="0.65"/>
      <ellipse cx="640" cy="538" rx="34" ry="6" stroke="#fd8019" stroke-opacity="0.65"/>
      <circle cx="694" cy="330" r="14" stroke="#e8be7a" stroke-opacity="0.75"/>

      <!-- Tall Highball glass -->
      <path d="M745 270 L817 270 L807 538 L755 538 Z" fill="#122320" fill-opacity="0.45" stroke="#fd8019" stroke-opacity="0.62"/>
      <line x1="750" y1="322" x2="812" y2="322" stroke="#87e2b9" stroke-opacity="0.45"/>
      <line x1="794" y1="226" x2="776" y2="495" stroke="#e8be7a" stroke-opacity="0.62"/>
    </g>
  </svg>`;
}

function hotelSuiteSvg(w = 960, h = 720) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <linearGradient id="wallBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0d0d12"/>
        <stop offset="60%" stop-color="#171414"/>
        <stop offset="100%" stop-color="#141116"/>
      </linearGradient>
      <radialGradient id="sconceLeft" cx="27%" cy="34%" r="24%">
        <stop offset="0%" stop-color="#f2b25c" stop-opacity="0.42"/>
        <stop offset="100%" stop-color="#171414" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="sconceRight" cx="73%" cy="34%" r="24%">
        <stop offset="0%" stop-color="#f2b25c" stop-opacity="0.42"/>
        <stop offset="100%" stop-color="#171414" stop-opacity="0"/>
      </radialGradient>
      <filter id="blurMd"><feGaussianBlur stdDeviation="12"/></filter>
    </defs>

    <rect width="${w}" height="${h}" fill="url(#wallBg)"/>
    <rect width="${w}" height="${h}" fill="url(#sconceLeft)"/>
    <rect width="${w}" height="${h}" fill="url(#sconceRight)"/>
    <rect x="38" y="38" width="884" height="644" rx="18" fill="none" stroke="#fd8019" stroke-opacity="0.14" stroke-width="1"/>

    <rect x="90" y="64" width="780" height="5" rx="2.5" fill="#fd8019" fill-opacity="0.45"/>
    <rect x="90" y="68" width="780" height="22" fill="#fd8019" fill-opacity="0.1" filter="url(#blurMd)"/>

    <!-- Fine architectural headboard & suite line drawing -->
    <rect x="175" y="180" width="610" height="238" rx="12" fill="#181312" fill-opacity="0.88" stroke="#fd8019" stroke-opacity="0.34" stroke-width="1.3"/>
    <line x1="378" y1="180" x2="378" y2="418" stroke="#fd8019" stroke-opacity="0.15" stroke-width="1"/>
    <line x1="582" y1="180" x2="582" y2="418" stroke="#fd8019" stroke-opacity="0.15" stroke-width="1"/>

    <rect x="246" y="220" width="24" height="48" rx="5" fill="#fd8019" fill-opacity="0.88"/>
    <rect x="690" y="220" width="24" height="48" rx="5" fill="#fd8019" fill-opacity="0.88"/>

    <rect x="415" y="206" width="130" height="90" rx="4" fill="#121114" stroke="#fd8019" stroke-opacity="0.52" stroke-width="1.2"/>
    <circle cx="480" cy="251" r="22" fill="none" stroke="#fd8019" stroke-opacity="0.42" stroke-width="1"/>

    <rect x="308" y="334" width="154" height="62" rx="12" fill="#1e1c20" stroke="#e8dfd0" stroke-opacity="0.42" stroke-width="1.3"/>
    <rect x="498" y="334" width="154" height="62" rx="12" fill="#1e1c20" stroke="#e8dfd0" stroke-opacity="0.42" stroke-width="1.3"/>
    <path d="M210 398 L750 398 L818 592 L142 592 Z" fill="#1c1a1f" stroke="#e8dfd0" stroke-opacity="0.32" stroke-width="1.3"/>
    <path d="M168 494 L792 494 L818 592 L142 592 Z" fill="#141317" stroke="#fd8019" stroke-opacity="0.38" stroke-width="1.2"/>

    <rect x="115" y="410" width="88" height="122" rx="6" fill="#151213" stroke="#fd8019" stroke-opacity="0.22" stroke-width="1"/>
    <rect x="757" y="410" width="88" height="122" rx="6" fill="#151213" stroke="#fd8019" stroke-opacity="0.22" stroke-width="1"/>
    <line x1="0" y1="592" x2="${w}" y2="592" stroke="#fd8019" stroke-opacity="0.22" stroke-width="1"/>
  </svg>`;
}

function banquetHallSvg(w = 960, h = 720) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <linearGradient id="hallWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0b0b10"/>
        <stop offset="58%" stop-color="#19161b"/>
        <stop offset="100%" stop-color="#0d0c10"/>
      </linearGradient>
      <radialGradient id="chandelierGlow" cx="50%" cy="22%" r="44%">
        <stop offset="0%" stop-color="#f3bd68" stop-opacity="0.34"/>
        <stop offset="65%" stop-color="#a86a24" stop-opacity="0.08"/>
        <stop offset="100%" stop-color="#0d0c10" stop-opacity="0"/>
      </radialGradient>
      <filter id="blurMd"><feGaussianBlur stdDeviation="10"/></filter>
    </defs>

    <rect width="${w}" height="${h}" fill="url(#hallWall)"/>
    <rect width="${w}" height="${h}" fill="url(#chandelierGlow)"/>
    <rect x="38" y="38" width="884" height="644" rx="18" fill="none" stroke="#fd8019" stroke-opacity="0.14" stroke-width="1"/>

    <rect x="285" y="185" width="390" height="270" rx="180" fill="#131116" stroke="#fd8019" stroke-opacity="0.4" stroke-width="1.6"/>
    <rect x="315" y="212" width="330" height="243" rx="165" fill="none" stroke="#fd8019" stroke-opacity="0.18" stroke-width="1.2"/>

    <rect x="135" y="140" width="8" height="320" rx="4" fill="#fd8019" fill-opacity="0.25"/>
    <rect x="817" y="140" width="8" height="320" rx="4" fill="#fd8019" fill-opacity="0.25"/>
    <ellipse cx="139" cy="240" rx="46" ry="120" fill="#fd8019" fill-opacity="0.09" filter="url(#blurMd)"/>
    <ellipse cx="821" cy="240" rx="46" ry="120" fill="#fd8019" fill-opacity="0.09" filter="url(#blurMd)"/>

    <line x1="480" y1="0" x2="480" y2="95" stroke="#fd8019" stroke-opacity="0.5" stroke-width="1.5"/>
    <ellipse cx="480" cy="115" rx="140" ry="26" fill="none" stroke="#ffe1a6" stroke-width="4" stroke-opacity="0.88"/>
    <ellipse cx="480" cy="150" rx="95" ry="18" fill="none" stroke="#fd8019" stroke-width="3" stroke-opacity="0.75"/>

    <g>
      <ellipse cx="220" cy="540" rx="125" ry="42" fill="#231f24" stroke="#fd8019" stroke-opacity="0.38" stroke-width="1.4"/>
      <path d="M95 540 L345 540 L330 640 L110 640 Z" fill="#17151a"/>
      <circle cx="220" cy="516" r="18" fill="#ffca74" fill-opacity="0.32" filter="url(#blurMd)"/>
      <rect x="216" y="510" width="8" height="18" rx="2" fill="#ffe6b2"/>

      <ellipse cx="480" cy="575" rx="142" ry="46" fill="#272227" stroke="#fd8019" stroke-opacity="0.45" stroke-width="1.6"/>
      <path d="M338 575 L622 575 L605 685 L355 685 Z" fill="#1a171c"/>
      <circle cx="480" cy="548" r="22" fill="#ffca74" fill-opacity="0.38" filter="url(#blurMd)"/>
      <rect x="475" y="540" width="10" height="22" rx="2" fill="#ffebb8"/>

      <ellipse cx="740" cy="540" rx="125" ry="42" fill="#231f24" stroke="#fd8019" stroke-opacity="0.38" stroke-width="1.4"/>
      <path d="M615 540 L865 540 L850 640 L630 640 Z" fill="#17151a"/>
      <circle cx="740" cy="516" r="18" fill="#ffca74" fill-opacity="0.32" filter="url(#blurMd)"/>
      <rect x="736" y="510" width="8" height="18" rx="2" fill="#ffe6b2"/>
    </g>
  </svg>`;
}

async function generate() {
  await fs.mkdir(outDir, { recursive: true });
  const specs = [
    { name: 'hero-rooftop.webp', w: 1440, h: 810, svg: heroRooftopSvg(1440, 810) },
    { name: 'signature-sizzlers.webp', w: 960, h: 720, svg: sizzlersSvg(960, 720) },
    { name: 'biryani-mocktails.webp', w: 960, h: 720, svg: biryaniMocktailsSvg(960, 720) },
    { name: 'hotel-suite.webp', w: 960, h: 720, svg: hotelSuiteSvg(960, 720) },
    { name: 'banquet-hall.webp', w: 960, h: 720, svg: banquetHallSvg(960, 720) },
  ];

  for (const item of specs) {
    const grain = await addFilmGrain(item.w, item.h, 8);
    const outPath = path.join(outDir, item.name);
    await sharp(Buffer.from(item.svg))
      .composite([{ input: grain, blend: 'overlay' }])
      .webp({ quality: 84, effort: 5 })
      .toFile(outPath);
    const stat = await fs.stat(outPath);
    console.log(`Generated ${item.name} (${Math.round(stat.size / 1024)} KB)`);
  }
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
