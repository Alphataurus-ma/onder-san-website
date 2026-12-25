// Owl seal logo for Önder San Tercüme. Run: node build.mjs [out-dir]
// Writes the owl mark into the A1 seal layout and the matching site files.
import { readFileSync, writeFileSync } from "node:fs";
import { owl } from "./owl.mjs";
const C = { navy: "#1A2E40", steel: "#4B6B88", sage: "#5D7260", sageD: "#46584A", sageL: "#7F937F",
  sand: "#DECBB7", charcoal: "#2C2E35", ochre: "#C89241", brown: "#8A5A2B", bg: "#F7F4EF", bubble: "#A9C1D6" };
const MUSTACHE = "M100 156 C90 143 70 142 55 154 C43 164 28 168 17 157 C13 175 33 189 58 184 C77 180 91 171 100 165 C109 171 123 180 142 184 C167 189 187 175 183 157 C172 168 157 164 145 154 C130 142 110 143 100 156 Z";

// Owl centred on (0,0) at a given scale (the owl's own box is about 160 wide).
let n = 0;
const owlAt = (s, dy = 0) => `<g transform="translate(0 ${dy}) scale(${s}) translate(-100 -112)">${owl(`o${n++}`)}</g>`;

function seal(id, ring) {
  return `<circle r="116" fill="${ring}"/><circle r="108" fill="none" stroke="${C.ochre}" stroke-width="2.5"/>
<circle r="74" fill="none" stroke="${C.ochre}" stroke-width="2.5"/><circle r="70" fill="${C.sand}"/>
<defs><path id="${id}a" d="M -86 0 A 86 86 0 0 1 86 0"/><path id="${id}b" d="M -86 0 A 86 86 0 0 0 86 0"/></defs>
<text fill="${C.sand}" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="20" letter-spacing="4"><textPath href="#${id}a" startOffset="50%" text-anchor="middle">ÖNDER SAN</textPath></text>
<text fill="${C.sand}" font-family="'Segoe UI', Inter, Arial, sans-serif" font-weight="600" font-size="15.6" letter-spacing="5" dominant-baseline="hanging"><textPath href="#${id}b" startOffset="50%" text-anchor="middle">YEMİNLİ TERCÜME</textPath></text>
<polygon fill="${C.ochre}" points="-90.0,2.0 -88.4,5.8 -84.3,6.1 -87.4,8.8 -86.5,12.9 -90.0,10.7 -93.5,12.9 -92.6,8.8 -95.7,6.1 -91.6,5.8"/><polygon fill="${C.ochre}" points="90.0,2.0 91.6,5.8 95.7,6.1 92.6,8.8 93.5,12.9 90.0,10.7 86.5,12.9 87.4,8.8 84.3,6.1 88.4,5.8"/>
<clipPath id="${id}c"><circle r="70"/></clipPath><g clip-path="url(#${id}c)">${owlAt(0.66, -2)}</g>`;
}
const lockup = (id, ring, name, sub) => `<g transform="translate(100 100) scale(.78)">${seal(id, ring)}</g>
<text x="210" y="98" font-family="Georgia, 'Times New Roman', serif" font-size="58" font-weight="700" fill="${name}">Önder San</text>
<path d="M212 116 h330" stroke="${C.ochre}" stroke-width="2.5"/>
<text x="213" y="148" font-family="'Segoe UI', Inter, Arial, sans-serif" font-size="21" font-weight="600" letter-spacing="7" fill="${sub}">YEMİNLİ TERCÜME</text>`;
const svg = (vb, label, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${label}">\n${body}\n</svg>\n`;
const LABEL = "Önder San Tercüme logosu: gözlüklü, bıyıklı, pipolu baykuş";

export const files = {
  "simge-koyu.svg": svg("-120 -120 240 240", LABEL, seal("s", C.navy)),
  "icons/logo-simge.svg": svg("-120 -120 240 240", LABEL, seal("l", C.navy)),
  "icons/simge.svg": svg("-120 -120 240 240", "Önder San Tercüme simgesi", `<circle r="118" fill="${C.navy}"/><circle r="104" fill="none" stroke="${C.ochre}" stroke-width="5"/><circle r="96" fill="${C.sand}"/>
<clipPath id="ic"><circle r="96"/></clipPath><g clip-path="url(#ic)">${owlAt(0.9, 0)}</g>`),
  "logo.svg": svg("0 0 620 200", "Önder San Yeminli Tercüme logosu", lockup("y", C.navy, C.navy, C.steel)),
  "logo-koyu.svg": svg("0 0 620 200", "Önder San Yeminli Tercüme logosu", lockup("k", C.charcoal, C.sand, C.ochre)),
  "og-mark": `<g transform="translate(250 300) scale(1.45)"><circle r="118" fill="${C.navy}"/><circle r="104" fill="none" stroke="${C.ochre}" stroke-width="5"/><circle r="96" fill="${C.sand}"/>
<clipPath id="oc"><circle r="96"/></clipPath><g clip-path="url(#oc)">${owlAt(0.9, 0)}</g></g>`,
};
const out = process.argv[2] ?? ".";
// Share image: the A1 OG source with its mark swapped for the owl.
const og = process.argv[3];
if (og) { const src = readFileSync(og, "utf8"); const a = src.indexOf('<g transform="translate(250 300)'); const b = src.indexOf("<text x=\"480\"");
  writeFileSync(`${out}/og.svg`, src.slice(0, a) + files["og-mark"] + "\n" + src.slice(b)); }
for (const [n, s] of Object.entries(files)) if (n !== "og-mark") writeFileSync(`${out}/${n.replace("icons/", "")}`, s);
