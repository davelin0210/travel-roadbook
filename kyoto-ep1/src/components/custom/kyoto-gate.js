// 京都門樓紙雕（唐門／三門／城門意象）：兩側粗木柱＋深色屋頂＋中央門洞，三門另有上層。辨識特徵：高聳門柱、雙層或單層大屋頂。
// 尺寸約 1×1×1，底面 y=0，正面朝 +z。opts.twoStory=true 做兩層門（知恩院三門）。
import { T, C, box, finish, snowRoof } from '../paperkit.js';
export function makeKyotoGate(opts = {}) {
  const g = new T.Group();
  const two = !!opts.twoStory;
  const w = two ? 0.95 : 0.72, H = two ? 0.62 : 0.46;
  box(g, [w + 0.2, 0.05, 0.5], [0, 0.025, 0], C.beige);
  for (const s of [-1, 1]) {
    box(g, [0.09, H, 0.09], [s * w * 0.42, 0.05 + H / 2, 0.12], C.log1);
    box(g, [0.09, H, 0.09], [s * w * 0.42, 0.05 + H / 2, -0.12], C.log1);
  }
  box(g, [w * 0.95, 0.06, 0.36], [0, 0.05 + H * 0.72, 0], C.log2);      // 橫樑
  if (two) {
    box(g, [w * 0.8, 0.16, 0.30], [0, 0.05 + H * 0.86, 0], C.ivory);   // 上層
    for (let i = -2; i <= 2; i++) box(g, [0.025, 0.16, 0.012], [i * w * 0.15, 0.05 + H * 0.86, 0.155], C.log1);
  }
  const ry = 0.05 + H + (two ? 0.06 : 0);
  for (const s of [-1, 1]) { const r = box(g, [w * 0.66, 0.05, 0.56], [s * w * 0.27, ry + 0.10, 0], C.coffee); r.rotation.z = -s * 0.34; }
  box(g, [w * 0.5, 0.05, 0.06], [0, ry + 0.22, 0], C.coffee);
  snowRoof(g, w + 0.18, 0.52, ry + 0.11, 1.1);
  if (opts.accent) box(g, [w * 0.9, 0.025, 0.38], [0, 0.05 + H * 0.72 + 0.04, 0], C.red);
  return finish(g);
}
export default { type: 'kyoto-gate', make: makeKyotoGate };
