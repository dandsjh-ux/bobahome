// STUB: the creature agent replaces this file and keeps this interface.
import * as THREE from 'three';
import { Kit, MAT } from '../kit.js';
const COL = { bo: '#c98f4e', ba: '#f6e6c8' };
export function makeCreature(G, kind, look, opts = {}) {
  const c = look?.main || COL[kind] || '#b9a58c', k = new Kit(); k.ball(0.45, { s: [1, 1.05, 0.95], color: c }).ball(0.33, { y: 0.62, color: c }).ball(0.12, { x: 0.22, y: 1.1, color: c }).ball(0.12, { x: -0.22, y: 1.1, color: c }).ball(0.05, { x: 0.12, y: 0.95, z: 0.29, color: '#33211a' }).ball(0.05, { x: -0.12, y: 0.95, z: 0.29, color: '#33211a' }).ball(0.12, { y: 0.8, z: 0.24, s: [1, 0.8, 0.8], color: '#fff3df' });
  const root = new THREE.Group(), m = k.mesh(MAT.indoor); root.add(m); let t = Math.random() * 9, v = 0; const hand = new THREE.Object3D(); hand.position.set(0.4, 0.5, 0.25); root.add(hand);
  return { kind, root, height: 1.2, radius: 0.4, hand, look, play() { return 1; }, setMove(s) { v = s; }, update(dt) { t += dt * (1 + v * 2); m.position.y = Math.abs(Math.sin(t * 3)) * 0.06 * Math.min(1, v); m.rotation.z = Math.sin(t * 3) * 0.05 * Math.min(1, v); }, face() {}, talk() {}, lookAt() {}, headTop(q) { return q.copy(root.position).setY(root.position.y + 1.35); }, hold(o) { hand.clear(); if (o) hand.add(o); }, setLook(l) { this.look = l; }, setOutfit() {}, press() {}, dispose() { m.geometry.dispose(); } };
}
