// Takes the pictures that the rivers mirror on a phone (assets/phone/mirrors.webp), and the height of every roof seen from above
// (assets/phone/roofs.webp, which must be LOSSLESS: its red and green are one number). Run it again when the valley has changed much.
// Used from a Playwright page that has opened the game with `window.starboughTest = t => { window.t = t; }` and without the two files (404).
//   const png = await page.evaluate(takeAlbum);    then save it as WebP, quality 92, without any colour profile.
export const takeAlbum = async () => {
  const { mirrorsNow } = await import('./js/water.js'), maps = mirrorsNow(), n = maps[0].width;
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = n * 6; c.height = n * maps.length;
  const half = new Uint16Array(n * n * 4);
  for (const [r, map] of maps.entries()) for (let s = 0; s < 6; s++) {
    window.t.renderer.readRenderTargetPixels(map, 0, 0, n, n, half, s);
    const d = g.createImageData(n, n);
    for (let i = 0; i < half.length; i++) { const v = Math.max(0, window.t.THREE.DataUtils.fromHalfFloat(half[i])); d.data[i] = i % 4 === 3 ? 255 : Math.sqrt(v / (1 + v)) * 255 + 0.5; }
    g.putImageData(d, s * n, r * n);
  }
  return c.toDataURL('image/png');
};
export const takeRoofs = async () => {
  const { roofsNow } = await import('./js/weather.js'), over = roofsNow(), n = Math.sqrt(over.length / 4), c = document.createElement('canvas');
  c.width = c.height = n;
  const d = new ImageData(new Uint8ClampedArray(over), n);
  for (let i = 3; i < d.data.length; i += 4) d.data[i] = 255;
  c.getContext('2d').putImageData(d, 0, 0);
  return c.toDataURL('image/png');
};
