// node render.cjs <sharp path> <site public dir>: PNG icons + share image from the built SVGs.
const sharp = require(process.argv[2]); const pub = process.argv[3];
(async () => {
  for (const [w, f] of [[32, "icons/favicon-32.png"], [48, "icons/favicon-48.png"], [192, "icons/icon-192.png"], [512, "icons/icon-512.png"], [180, "icons/apple-touch-icon.png"], [180, "apple-touch-icon.png"]])
    await sharp("simge.svg", { density: 600 }).resize(w, w).png().toFile(`${pub}/${f}`);
  await sharp("og.svg", { density: 96 }).resize(1200, 630).png().toFile(`${pub}/og-image.png`);
})();
