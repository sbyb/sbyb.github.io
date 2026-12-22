/**
 * The cusped arch that frames the portrait, after the sandstone arches in the
 * photo. Drawn once on a 320 × 400 grid: jambs, three scallops on each side,
 * and an ogee tip.
 */
export const ARCH_WIDTH = 320;
export const ARCH_HEIGHT = 400;

const cusps: Array<[number, number]> = [
  [13, 160],
  [23, 104],
  [59, 60],
  [110, 38],
];
const tip: [number, number] = [ARCH_WIDTH / 2, 0];

/** SVG path data, optionally scaled (e.g. to the 0–1 box a clip path needs). */
export function archPath(sx = 1, sy = 1): string {
  const n = (v: number) => Number(v.toFixed(5));
  const at = (x: number, y: number) => `${n(x * sx)} ${n(y * sy)}`;
  const mirror = ([x, y]: [number, number]): [number, number] => [ARCH_WIDTH - x, y];
  const scallop = (a: [number, number], b: [number, number]) => {
    const r = Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.56;
    return `A${n(r * sx)} ${n(r * sy)} 0 0 1 ${at(...b)}`;
  };

  const left = cusps;
  const right = [...cusps].reverse().map(mirror);
  const [lx, ly] = left[left.length - 1];
  const [rx, ry] = right[0];

  return [
    `M${at(0, ARCH_HEIGHT)}V${n(left[0][1] * sy)}H${n(left[0][0] * sx)}`,
    ...left.slice(1).map((c, i) => scallop(left[i], c)),
    `C${at(lx + 7, ly - 19)} ${at(tip[0] - 9, tip[1] + 19)} ${at(...tip)}`,
    `C${at(tip[0] + 9, tip[1] + 19)} ${at(rx - 7, ry - 19)} ${at(rx, ry)}`,
    ...right.slice(1).map((c, i) => scallop(right[i], c)),
    `H${n(ARCH_WIDTH * sx)}V${n(ARCH_HEIGHT * sy)}Z`,
  ].join("");
}
