// Takes the pictures that the rivers mirror on a phone: assets/phone/mirrors.webp. Run it again when the valley has changed much.
// Used from a Playwright page that has opened the game with `window.starboughTest = t => { window.t = t; }` and without the album (404).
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
