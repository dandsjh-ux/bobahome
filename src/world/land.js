// STUB: the landscape agent replaces this file. Must set G.light = {sun, hemi, setIndoor(on)}.
import * as THREE from 'three';
import { height, WATER } from './ground.js';
import { U } from '../gfx/kit.js';
import { ZONES, HOME, PATHS } from './layout.js';
import { SHOPS } from './layout.js';
export default { id: 'land', init(G) {
  G.land = this; this.G = G; const sun = new THREE.DirectionalLight(0xfff1d0, 2.4), hemi = new THREE.HemisphereLight(0xdff0ff, 0xb8c890, 1.6); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); const c = sun.shadow.camera; c.left = c.bottom = -22; c.right = c.top = 22; c.near = 1; c.far = 90; sun.shadow.normalBias = 0.05; G.scene.add(sun, sun.target, hemi); G.light = { sun, hemi, setIndoor() {} }; this.sun = sun;
  G.scene.background = new THREE.Color('#bfe6f5'); G.scene.fog = new THREE.Fog('#bfe6f5', 45, 130);
  const g = new THREE.PlaneGeometry(280, 170, 280, 170).rotateX(-Math.PI / 2).translate(48, 0, 56), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, height(p.getX(i), p.getZ(i))); g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: '#9ccb68' })); m.receiveShadow = true; G.world.out.add(m);
  const box = (x, z, w, d, h, col, y = 0) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: col })); b.position.set(x, y + h / 2, z); G.world.out.add(b); return b; };
  for (const q of PATHS) box(q.x + q.w / 2, q.z + q.d / 2, q.w, q.d, 0.03, '#e0c99a'); for (const s of SHOPS) box(s.x, s.z, Math.abs(Math.sin(s.face)) > 0.5 ? s.d : s.w, Math.abs(Math.sin(s.face)) > 0.5 ? s.w : s.d, 3, '#e8b98a');
  const w = new THREE.Mesh(new THREE.CircleGeometry(1, 30).rotateX(-Math.PI / 2).scale(HOME.pond.rx, 1, HOME.pond.rz), new THREE.MeshLambertMaterial({ color: '#7cc4e0' })); w.position.set(HOME.pond.x, WATER.pond, HOME.pond.z); G.world.out.add(w);
}, update(G) { const p = G.player.pos, s = this.sun; s.position.set(p.x + 14, 30, p.z + 12); s.target.position.set(p.x, 0, p.z); } };
