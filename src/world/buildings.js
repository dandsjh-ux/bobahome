// Everything built by paws outdoors: the cottage, the farm buildings, fences and furniture, and the village.
import * as THREE from 'three';
import { COTTAGE } from './layout.js';
import { Shape, townMat } from './buildings/shape.js';
import { cottage, footprint, works } from './buildings/cottage.js';
import { MAT } from '../gfx/kit.js';
export default {
  id: 'buildings', defaults: () => ({ style: {} }),
  init(G) { G.buildings = this; this.G = G; this.sets = new Map(); this.refresh(); },
  get s() { return this.G.state.buildings; },
  put(id, { x = 0, z = 0, ry = 0, build, occ }) {
    this.drop(id); const k = new Shape(), g = new Shape(), set = { meshes: [], mat: townMat() }; build(k, g);
    const add = (m) => { m.position.set(x, 0, z); m.rotation.y = ry; m.updateMatrix(); m.matrixAutoUpdate = false; this.G.world.out.add(m); set.meshes.push(m); };
    add(k.mesh(set.mat)); if (g.count) add(g.mesh(MAT.glass, { cast: false, receive: false })); this.sets.set(id, set); set.tris = k.tris + g.tris; return set;
  },
  drop(id) { const s = this.sets.get(id); if (!s) return; for (const m of s.meshes) { m.geometry.dispose(); m.removeFromParent(); } s.mat.dispose(); this.sets.delete(id); },
  refresh() { const has = (q) => this.G.builder.has(q); this.put('cottage', { x: COTTAGE.x, z: COTTAGE.z, build: (k, g) => { cottage(k, g, has, this.s.style); const j = this.G.builder.job; if (j) works(k, j.id, has); } }); },
};
