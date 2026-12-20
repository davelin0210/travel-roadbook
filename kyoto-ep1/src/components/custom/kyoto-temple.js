// 京都寺院紙雕：白牆木柱本堂＋深色大屋頂（出檐、屋脊）＋石台基。辨識特徵：大而厚的深色屋頂、白牆、正面木格門。
// 尺寸約 1×1×1，底面 y=0，正面朝 +z。opts.wide 可加寬（三十三間堂的長本堂）。
import { T, C, box, finish, snowRoof } from '../paperkit.js';
export function makeKyotoTemple(opts = {}) {
  const g = new T.Group();
  const w = opts.wide ? 1.25 : 0.82, d = 0.58, h = 0.34;
  box(g, [w + 0.16, 0.06, d + 0.16], [0, 0.03, 0], C.beige);          // 石台基
  box(g, [w, h, d], [0, 0.06 + h / 2, 0], C.ivory);                    // 白牆
  const n = opts.wide ? 7 : 4;
  for (let i = 0; i <= n; i++) { const x = -w / 2 + (w * i) / n; box(g, [0.035, h, 0.02], [x, 0.06 + h / 2, d / 2 + 0.008], C.log1); }
  for (let i = 0; i < n; i++) { const x = -w / 2 + (w * (i + 0.5)) / n; box(g, [w / n - 0.07, h * 0.62, 0.012], [x, 0.06 + h * 0.36, d / 2 + 0.012], C.log2); }
  const ry = 0.06 + h;
  for (const s of [-1, 1]) { const r = box(g, [w * 0.62, 0.05, d + 0.30], [s * w * 0.26, ry + 0.11, 0], C.coffee); r.rotation.z = -s * 0.36; }
  for (const s of [-1, 1]) { const r = box(g, [d * 0.9, 0.05, w + 0.30], [0, ry + 0.11, s * d * 0.0], C.coffee); r.rotation.x = 0; r.visible = false; }
  box(g, [w * 0.42, 0.06, 0.07], [0, ry + 0.25, 0], C.coffee);         // 屋脊
  for (const s of [-1, 1]) box(g, [0.05, 0.10, 0.08], [s * w * 0.22, ry + 0.28, 0], C.coffee);
  const snow = snowRoof(g, w + 0.22, d + 0.26, ry + 0.12, 1.2); snow.scale.set(1, 0.8, 1);
  return finish(g);
}
export default { type: 'kyoto-temple', make: makeKyotoTemple };
