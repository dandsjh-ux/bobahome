// Height of the ground anywhere. Flat where bears farm and shop, lower in pond, brook and sea, hills all round.
import { ZONES, HOME, BROOK, COVE } from './layout.js';
import { clamp, smooth } from '../core/util.js';
export const WATER = { pond: -0.16, brook: -0.28, sea: -0.9 };
export function brookDist(x, z) { let d = 1e9; const P = BROOK.pts; for (let i = 0; i < P.length - 1; i++) { const [ax, az] = P[i], [bx, bz] = P[i + 1], vx = bx - ax, vz = bz - az, t = clamp(((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz)); d = Math.min(d, Math.hypot(x - ax - vx * t, z - az - vz * t)); } return d; }
/** 0 at the pond's middle, 1 at its edge. */
export const pondDist = (x, z) => Math.hypot((x - HOME.pond.x) / HOME.pond.rx, (z - HOME.pond.z) / HOME.pond.rz);
/** Metres outside the playable areas; 0 inside. */
export function outside(x, z) { let d = 1e9; for (const q of ZONES) { const dx = Math.max(q.x - x, 0, x - q.x - q.w), dz = Math.max(q.z - z, 0, z - q.z - q.d); d = Math.min(d, Math.hypot(dx, dz)); } return d; }
export function height(x, z) {
  let h = 0;
  const pd = pondDist(x, z); if (pd < 1.12) h -= 1.15 * smooth((1.12 - pd) / 0.6);
  const bd = brookDist(x, z); if (bd < BROOK.w * 0.75) h -= 0.8 * smooth((BROOK.w * 0.75 - bd) / (BROOK.w * 0.5));
  if (z > 78 && x > 84 && x < 180) { const side = smooth((x - 84) / 10) * smooth((180 - x) / 10); h -= (z - 78) * 0.045 * side; }
  const o = outside(x, z);
  if (o > 0) { const sea = z > 88 && x > 88 && x < 176 ? 1 - smooth((z - 88) / 14) : 1; h += sea * (smooth(o / 26) * 8 + smooth(o / 7) * 0.7 + smooth(o / 10) * (0.5 + 0.5 * Math.sin(x * 0.13) * Math.cos(z * 0.11)) * 1.6); }
  return h;
}
