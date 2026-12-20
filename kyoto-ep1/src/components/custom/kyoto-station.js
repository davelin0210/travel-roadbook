// 車站／巴士乘車處紙雕：玻璃帷幕站體＋站前雨遮＋站牌桿。辨識特徵：長條玻璃站房、雨遮、站牌。底面 y=0，正面朝 +z。
import { T, C, box, cyl, finish } from '../paperkit.js';
export function makeKyotoStation() {
  const g = new T.Group();
  box(g, [1.0, 0.04, 0.6], [0, 0.02, 0], C.beige);
  box(g, [0.86, 0.34, 0.36], [0, 0.21, -0.06], C.ivory);
  box(g, [0.78, 0.18, 0.012], [0, 0.22, 0.125], C.blue);
  box(g, [0.92, 0.035, 0.42], [0, 0.40, -0.06], C.snow);
  box(g, [0.7, 0.025, 0.22], [0, 0.30, 0.26], C.brown);
  for (const s of [-1, 1]) cyl(g, 0.012, 0.012, 0.26, [s * 0.3, 0.17, 0.34], C.brown, 6);
  cyl(g, 0.012, 0.012, 0.5, [0.46, 0.29, 0.2], C.coffee, 6);
  box(g, [0.14, 0.09, 0.015], [0.46, 0.50, 0.2], C.red);
  return finish(g);
}
export default { type: 'kyoto-station', make: makeKyotoStation };
