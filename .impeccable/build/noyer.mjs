import sharp from "sharp";
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="900"><filter id="g" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".0016 .16" numOctaves="5" seed="5"/><feColorMatrix values="0 0 0 0 .26 0 0 0 0 .175 0 0 0 0 .105 .95 0 0 0 -.36"/></filter><rect width="100%" height="100%" fill="#684a30"/><rect width="100%" height="100%" filter="url(#g)"/></svg>`;
await sharp(Buffer.from(svg)).webp({ quality: 62 }).toFile("src/assets/textures/noyer.webp");
const s = await sharp("src/assets/textures/noyer.webp").stats();
console.log(s.channels.map((c) => [c.min, Math.round(c.mean), c.max]));
