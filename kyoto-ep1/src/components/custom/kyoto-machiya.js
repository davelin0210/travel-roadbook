// 京都町家紙雕（午餐外帶店意象）：窄面寬木造兩層小屋＋深色瓦頂＋暖簾。辨識特徵：深色斜屋頂、木格正面、紅色暖簾。底面 y=0，正面朝 +z。
import { T, C, box, finish, snowRoof } from '../paperkit.js';
export function makeMachiya() {
  const g = new T.Group();
  const w = 0.42, d = 0.5, h = 0.46;
  box(g, [w + 0.08, 0.04, d + 0.08], [0, 0.02, 0], C.beige);
  box(g, [w, h, d], [0, 0.04 + h / 2, 0], C.felt);
  for (let i = -2; i <= 2; i++) box(g, [0.018, h * 0.42, 0.012], [i * 0.075, 0.04 + h * 0.23, d / 2 + 0.006], C.log1);
  box(g, [w * 0.8, 0.09, 0.012], [0, 0.04 + h * 0.74, d / 2 + 0.006], C.log2);
  box(g, [0.22, 0.09, 0.012], [0, 0.04 + h * 0.5, d / 2 + 0.012], C.red);
  for (const s of [-1, 1]) { const r = box(g, [w * 0.66, 0.045, d + 0.14], [s * w * 0.27, 0.04 + h + 0.08, 0], C.coffee); r.rotation.z = -s * 0.34; }
  snowRoof(g, w + 0.12, d + 0.1, 0.04 + h + 0.08, 1.0);
  return finish(g);
}
export default { type: 'kyoto-machiya', make: makeMachiya };
