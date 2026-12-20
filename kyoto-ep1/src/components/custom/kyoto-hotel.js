// 現代飯店紙雕：白色方正樓體＋成排暖光窗＋入口雨遮。辨識特徵：方正高樓、整齊窗格。底面 y=0，正面朝 +z。
import { T, C, box, finish } from '../paperkit.js';
export function makeKyotoHotel(opts = {}) {
  const g = new T.Group();
  const w = 0.62, d = 0.46, h = opts.tall ? 0.95 : 0.72;
  box(g, [w + 0.14, 0.04, d + 0.14], [0, 0.02, 0], C.beige);
  box(g, [w, h, d], [0, 0.04 + h / 2, 0], C.ivory);
  box(g, [w + 0.04, 0.04, d + 0.04], [0, 0.04 + h + 0.02, 0], C.snow);
  const rows = opts.tall ? 6 : 4;
  for (let r = 0; r < rows; r++) for (let c = -1; c <= 1; c++) {
    const y = 0.16 + r * ((h - 0.2) / rows);
    box(g, [0.11, 0.07, 0.012], [c * 0.18, y, d / 2 + 0.006], C.light, { emissive: C.light, emissiveIntensity: 0.35 });
  }
  box(g, [0.14, 0.12, 0.014], [0, 0.10, d / 2 + 0.007], C.brown);
  box(g, [0.30, 0.025, 0.14], [0, 0.19, d / 2 + 0.07], C.brown);
  return finish(g);
}
export default { type: 'kyoto-hotel', make: makeKyotoHotel };
