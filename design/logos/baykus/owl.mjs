// A realistic owl (tawny eagle-owl) with round spectacles, a handlebar moustache and a briar
// pipe, perched on a book. Drawn in a 200 x 200 box; the bird is centred near (100, 110).
// `p` prefixes every id so the drawing can appear more than once in a document.

const MUSTACHE = "M100 156 C90 143 70 142 55 154 C43 164 28 168 17 157 C13 175 33 189 58 184 C77 180 91 171 100 165 C109 171 123 180 142 184 C167 189 187 175 183 157 C172 168 157 164 145 154 C130 142 110 143 100 156 Z";

function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n) => Math.round(n * 10) / 10;

// A pointed feather from (x, y) in direction `deg`, `len` long and `w` wide.
function feather(x, y, deg, len, w) {
  const a = (deg * Math.PI) / 180, dx = Math.cos(a), dy = Math.sin(a);
  const tx = x + dx * len, ty = y + dy * len, mx = x + dx * len * 0.45, my = y + dy * len * 0.45;
  return `M${f(x)} ${f(y)} Q${f(mx - dy * w)} ${f(my + dx * w)} ${f(tx)} ${f(ty)} Q${f(mx + dy * w)} ${f(my - dx * w)} ${f(x)} ${f(y)}Z`;
}

const BODY = "M100 46 C88 45 76 48 68 54 C56 63 50 78 50 94 C42 108 38 128 40 150 C43 174 66 192 100 193 C134 192 157 174 160 150 C162 128 158 108 150 94 C150 78 144 63 132 54 C124 48 112 45 100 46 Z";

export function owl(p = "o") {
  const r = rng(1982);
  const inEll = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1;

  // Ear tufts: fans of dark feathers with lighter edges.
  let tufts = "";
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const deg = s < 0 ? -112 - i * 6 : -68 + i * 6;
      const bx = 100 + s * (18 + i * 3), by = 56 + i * 1.5;
      const len = 34 - i * 3.2;
      tufts += `<path d="${feather(bx, by, deg, len, 4.2)}" fill="url(#${p}tuft)" stroke="#2E1F14" stroke-width=".6"/>`;
    }
  }

  // Scalloped feather tips over the back, head and wings.
  let scallops = "";
  for (let y = 52, row = 0; y < 188; y += 5.5, row++) {
    for (let x = 42 + (row % 2) * 4; x < 160; x += 8) {
      if (!inEll(x, y, 100, 122, 58, 74)) continue;
      if (inEll(x, y, 100, 154, 33, 36)) continue;
      if (inEll(x, y, 80, 88, 25, 27) || inEll(x, y, 120, 88, 25, 27)) continue;
      const jx = x + (r() - 0.5) * 2, jy = y + (r() - 0.5) * 1.5;
      scallops += `M${f(jx - 3.6)} ${f(jy)} Q${f(jx)} ${f(jy + 3.4)} ${f(jx + 3.6)} ${f(jy)} `;
    }
  }
  // Dark crown and nape streaks.
  let crown = "";
  for (let i = 0; i < 46; i++) {
    const x = 62 + r() * 76, y = 50 + r() * 16;
    if (!inEll(x, y, 100, 64, 38, 20)) continue;
    crown += `M${f(x)} ${f(y)} q${f((r() - 0.5) * 1.2)} 1.5 0 ${f(2 + r() * 2)} `;
  }
  // Breast: dark drop-shaped streaks and fine wavy barring.
  let streaks = "", bars = "";
  for (let i = 0; i < 60; i++) {
    const x = 70 + r() * 60, y = 124 + r() * 64;
    if (!inEll(x, y, 100, 156, 30, 34)) continue;
    const h = 3 + r() * 4, w = 1.1 + r() * 0.9;
    streaks += `M${f(x)} ${f(y - h)} Q${f(x + w)} ${f(y)} ${f(x)} ${f(y + h)} Q${f(x - w)} ${f(y)} ${f(x)} ${f(y - h)}Z `;
  }
  for (let y = 124; y < 192; y += 3.2) {
    bars += `M66 ${f(y)} q4 -1.2 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 `;
  }
  // Facial discs: fine radiating feathers.
  let disc = "";
  for (const cx of [80, 120]) {
    for (let i = 0; i < 44; i++) {
      const a = (i / 44) * Math.PI * 2, r0 = 14, r1 = 22 + r() * 4;
      disc += `M${f(cx + Math.cos(a) * r0)} ${f(88 + Math.sin(a) * r0)} L${f(cx + Math.cos(a) * r1)} ${f(88 + Math.sin(a) * r1)} `;
    }
  }
  // Iris fibres.
  let iris = "";
  for (const cx of [82, 118]) {
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      iris += `M${f(cx + Math.cos(a) * 5.6)} ${f(88 + Math.sin(a) * 5.6)} L${f(cx + Math.cos(a) * 10.2)} ${f(88 + Math.sin(a) * 10.2)} `;
    }
  }
  // Wing primaries.
  let prim = "";
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const x0 = 100 + s * (40 + i * 2.6), y0 = 118 + i * 10;
      prim += `M${f(x0)} ${f(y0)} Q${f(x0 + s * 9)} ${f(y0 + 26)} ${f(100 + s * (46 + i * 1.2))} ${f(190 - i * 1.5)} `;
    }
  }
  // Pale spots on the folded wings.
  let spots = "";
  for (const s of [-1, 1]) for (let i = 0; i < 7; i++) {
    const x = 100 + s * (44 + r() * 9), y = 106 + r() * 50;
    spots += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(1.3 + r())}" ry="${f(2 + r())}" fill="#E9D7B4" opacity=".75"/>`;
  }
  // Moustache hair.
  let hair = "";
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) {
    const y = 114.5 + i * 0.7;
    hair += `M${f(100 + s * 1.5)} ${f(y + 1)} Q${f(100 + s * 18)} ${f(y + 9 - i * 0.4)} ${f(100 + s * (30 + i * 0.7))} ${f(y + 3 - i * 0.7)} `;
  }

  return `<defs>
<radialGradient id="${p}body" cx=".5" cy=".38" r=".65"><stop offset="0" stop-color="#A9824F"/><stop offset=".6" stop-color="#7D5A35"/><stop offset="1" stop-color="#4E3520"/></radialGradient>
<linearGradient id="${p}tuft" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#6B4A2C"/><stop offset="1" stop-color="#2E1F14"/></linearGradient>
<radialGradient id="${p}disc" cx=".5" cy=".5" r=".5"><stop offset=".45" stop-color="#E8D3AE"/><stop offset=".85" stop-color="#C29B66"/><stop offset="1" stop-color="#8A6238"/></radialGradient>
<linearGradient id="${p}breast" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4CCA0"/><stop offset="1" stop-color="#B88F5E"/></linearGradient>
<linearGradient id="${p}wingL" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#7B5735"/><stop offset="1" stop-color="#3E2A19"/></linearGradient>
<linearGradient id="${p}wingR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7B5735"/><stop offset="1" stop-color="#3E2A19"/></linearGradient>
<radialGradient id="${p}iris" cx=".45" cy=".42" r=".6"><stop offset="0" stop-color="#FFD35A"/><stop offset=".55" stop-color="#F29A1E"/><stop offset="1" stop-color="#B4520C"/></radialGradient>
<linearGradient id="${p}beak" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5D5852"/><stop offset="1" stop-color="#1F1C19"/></linearGradient>
<linearGradient id="${p}must" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A4E2A"/><stop offset="1" stop-color="#3B2414"/></linearGradient>
<radialGradient id="${p}wood" cx=".3" cy=".3" r=".85"><stop offset="0" stop-color="#5C5C64"/><stop offset=".45" stop-color="#1C1C21"/><stop offset="1" stop-color="#040405"/></radialGradient>
<radialGradient id="${p}ember" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFB347"/><stop offset=".6" stop-color="#C2410C"/><stop offset="1" stop-color="#1A0D06"/></radialGradient>
<linearGradient id="${p}book" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B4560"/><stop offset="1" stop-color="#14212E"/></linearGradient>
<clipPath id="${p}bodyClip"><path d="${BODY}"/><path d="M146 98 C162 116 166 150 156 178 C152 188 144 192 136 192 C148 162 150 128 146 98 Z"/><path d="M54 98 C38 116 34 150 44 178 C48 188 56 192 64 192 C52 162 50 128 54 98 Z"/></clipPath>
<clipPath id="${p}breastClip"><ellipse cx="100" cy="156" rx="30" ry="34"/></clipPath>
<filter id="${p}soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".9"/></filter>
</defs>
<g>
${tufts}
<path d="${BODY}" fill="url(#${p}body)"/>
<g clip-path="url(#${p}bodyClip)"><path d="${scallops}" fill="none" stroke="#3B2717" stroke-width=".8" opacity=".4"/>
<path d="${crown}" fill="none" stroke="#2E1F14" stroke-width=".8" stroke-linecap="round" opacity=".5"/></g>
<path d="M146 98 C162 116 166 150 156 178 C152 188 144 192 136 192 C148 162 150 128 146 98 Z" fill="url(#${p}wingR)"/>
<path d="M54 98 C38 116 34 150 44 178 C48 188 56 192 64 192 C52 162 50 128 54 98 Z" fill="url(#${p}wingL)"/>
<path d="${prim}" fill="none" stroke="#24170D" stroke-width="1" opacity=".55"/>
<g clip-path="url(#${p}bodyClip)">${spots}</g>
<ellipse cx="100" cy="156" rx="30" ry="34" fill="url(#${p}breast)"/>
<g clip-path="url(#${p}breastClip)"><path d="${bars}" fill="none" stroke="#8C6640" stroke-width=".6" opacity=".3"/>
<path d="${streaks}" fill="#4E3320" opacity=".7"/></g>
<ellipse cx="80" cy="88" rx="24" ry="26" fill="url(#${p}disc)"/><ellipse cx="120" cy="88" rx="24" ry="26" fill="url(#${p}disc)"/>
<path d="${disc}" fill="none" stroke="#8F6A40" stroke-width=".55" opacity=".6"/>
<g fill="none" stroke="#3A2616" stroke-width="2.4" opacity=".75" stroke-linecap="round"><path d="M58 76 C54 92 60 110 76 114"/><path d="M142 76 C146 92 140 110 124 114"/></g>
<path d="M100 104 C96 92 90 74 76 64 C88 66 96 72 100 80 C104 72 112 66 124 64 C110 74 104 92 100 104 Z" fill="#F3E7CF" opacity=".9"/>
<path d="M100 98 C98 88 94 76 84 68 M100 98 C102 88 106 76 116 68" fill="none" stroke="#C8A877" stroke-width=".8"/>
<g><circle cx="82" cy="88" r="13" fill="#1E140D"/><circle cx="118" cy="88" r="13" fill="#1E140D"/>
<circle cx="82" cy="88" r="10.6" fill="url(#${p}iris)"/><circle cx="118" cy="88" r="10.6" fill="url(#${p}iris)"/>
<path d="${iris}" fill="none" stroke="#9A4A0E" stroke-width=".5" opacity=".55"/>
<circle cx="83" cy="88.5" r="5.4" fill="#0B0705"/><circle cx="119" cy="88.5" r="5.4" fill="#0B0705"/>
<path d="M70 84 Q82 73 94 84 Q82 79 70 84 Z M106 84 Q118 73 130 84 Q118 79 106 84 Z" fill="#2A1C12" opacity=".8"/>
<g fill="#fff"><circle cx="79" cy="84.5" r="2.5"/><circle cx="115" cy="84.5" r="2.5"/><circle cx="86" cy="92" r="1.1" opacity=".8"/><circle cx="122" cy="92" r="1.1" opacity=".8"/></g></g>
<g><circle cx="82" cy="88" r="17" fill="#DCEBF5" opacity=".1"/><circle cx="118" cy="88" r="17" fill="#DCEBF5" opacity=".1"/>
<path d="M70 82 A14 14 0 0 1 80 73.5 M106 82 A14 14 0 0 1 116 73.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/>
<g fill="none" stroke-linecap="round"><g stroke="#1A2E40" stroke-width="3.2"><circle cx="82" cy="88" r="17"/><circle cx="118" cy="88" r="17"/>
<path d="M99 85 Q100 81.5 101 85 M65.2 85 L54 80 M134.8 85 L146 80"/></g>
<g stroke="#6E8CA8" stroke-width=".8" opacity=".9"><path d="M68 77 A17 17 0 0 1 82 71 M104 77 A17 17 0 0 1 118 71"/></g></g></g>
<path d="M100 98 C95 101 93.5 108 96 114 C97.5 118 99 121 100.5 121 C102 118 105.5 112 105 106 C104.5 101 103 99 100 98 Z" fill="url(#${p}beak)"/>
<path d="M99 101 C97.5 105 97.5 110 98.5 114" fill="none" stroke="#9A948C" stroke-width=".8" stroke-linecap="round"/>
<g fill="none" stroke-linecap="round"><path d="M97 122 C86 126 78 130 68 131" stroke="#F3E7CF" stroke-width="8.6"/>
<path d="M97 122 C86 126 78 130 68 131" stroke="#0B0B0D" stroke-width="6"/>
<path d="M95 120.6 C85 124 78 127.6 69 128.8" stroke="#8A8A92" stroke-width="1.2" opacity=".8"/></g>
<rect x="72.5" y="126" width="6.5" height="7.6" rx="1.3" fill="#C89241" stroke="#F3E7CF" stroke-width=".8" transform="rotate(-12 75.7 129.8)"/>
<path d="M46 112 C46 132 50 143.5 58.5 144.5 C67 143.5 71 132 71 112 Z" fill="url(#${p}wood)" stroke="#F3E7CF" stroke-width="2.4" stroke-linejoin="round"/>
<ellipse cx="58.5" cy="112" rx="13.4" ry="4" fill="#C89241" stroke="#F3E7CF" stroke-width="1"/>
<ellipse cx="58.5" cy="112.3" rx="10.4" ry="2.8" fill="url(#${p}ember)"/>
<path d="M50 117 C50 128 52.5 136 56.5 140" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".5"/>
<path d="M66.5 119 C66.5 127 65.5 133 63.5 137" fill="none" stroke="#fff" stroke-width=".8" stroke-linecap="round" opacity=".25"/>
<rect x="46.4" y="117.5" width="24.2" height="2.4" fill="#C89241" opacity=".9"/>
<g fill="none" stroke="#8D8780" stroke-linecap="round" opacity=".55">
<path d="M56 107 C49 95 59 87 51 75 C44 65 51 55 42 43" stroke-width="2.6"/>
<path d="M62 107 C59 98 67 91 62 81 C58 73 64 65 59 55" stroke-width="1.5" opacity=".7"/></g>
<g transform="translate(100 120) scale(.46) translate(-100 -163)"><path fill="url(#${p}must)" d="${MUSTACHE}"/>
<path d="M17 157 C14 149 19 142 26 143 M183 157 C186 149 181 142 174 143" fill="none" stroke="#3B2414" stroke-width="7" stroke-linecap="round"/></g>
<path d="${hair}" fill="none" stroke="#A06A3A" stroke-width=".45" opacity=".75"/>
<path d="M40 190 L160 190 L162 212 L38 212 Z" fill="url(#${p}book)"/>
<path d="M44 190 L156 190 L156 193 L44 193 Z" fill="#EADFC8"/><path d="M44 191.5 H156" stroke="#C8B48E" stroke-width=".5"/>
<path d="M38 212 L162 212 L162 215 L38 215 Z" fill="#C89241"/>
<path d="M58 196 H142 M58 209 H142" stroke="#C89241" stroke-width=".6" opacity=".8"/>
<text x="100" y="206.6" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="13" font-weight="700" letter-spacing="3" fill="#E0B05E">1982</text>
<g fill="#7A5A38"><path d="M80 182 C76 186 76 190 80 191 L94 191 C96 188 94 183 90 181 Z"/><path d="M120 182 C124 186 124 190 120 191 L106 191 C104 188 106 183 110 181 Z"/></g>
<g fill="none" stroke="#151110" stroke-width="2" stroke-linecap="round"><path d="M80 190 q-2 3 0 5 M86 191 q-1 3 1 5 M92 191 q0 3 2 4.5 M120 190 q2 3 0 5 M114 191 q1 3 -1 5 M108 191 q0 3 -2 4.5"/></g>
</g>`;
}
