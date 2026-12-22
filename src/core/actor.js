// Anyone who walks: the two bears, neighbours, animals. Wraps a creature model with position, paths and speech.
import * as THREE from 'three';
import { clamp, dampAng, angDiff } from './util.js';
export class Actor {
  /** opts: {id, name, kind, look, voice, colour, x, z, face, loc, speed, radius} */
  constructor(G, opts) {
    this.G = G; Object.assign(this, { id: '', name: '', voice: 1, colour: null, loc: 'out', speed: 4, radius: 0.32, heading: opts.face ?? 0, solid: false }, opts);
    this.creature = G.makeCreature(opts.kind, opts.look, opts.creatureOpts); this.root = this.creature.root; this.pos = this.root.position; this.pos.set(opts.x ?? 0, 0, opts.z ?? 0);
    this.vel = 0; this.path = null; this.busy = null; this.hidden = false; G.scene.add(this.root); G.actors.add(this); this.want = null; this.settle();
  }
  get visible() { return this.root.visible; }
  headTop(v) { return this.creature.headTop(v); }
  settle() { this.pos.y = (this.G.world?.height(this.pos.x, this.pos.z, this.loc) ?? 0) + (this.lift || 0); this.root.rotation.y = this.heading; }
  place(x, z, face, loc) { this.pos.x = x; this.pos.z = z; if (face !== undefined) this.heading = face; if (loc) this.loc = loc; this.stop(); this.settle(); return this; }
  get grid() { return this.G.world.gridOf(this.loc); }
  /** Direct steering, metres per second. */
  steer(dx, dz, dt) { const s = Math.hypot(dx, dz); if (s < 0.01) { this.vel = 0; return; } this.heading = dampAng(this.heading, Math.atan2(dx, dz), 14, dt); const ok = this.grid.move(this.pos, dx * dt, dz * dt, this.radius) || this.grid.slip?.(this.pos, dx * dt, dz * dt, this.radius); this.vel = ok ? s : 0; this._moved = true; }
  /** Walk there round obstacles. Promise → true if arrived, false if interrupted or no way. */
  walkTo(x, z, { near = 0.12, speed, face, max } = {}) {
    this.stop(); const p = this.grid.path(this.pos.x, this.pos.z, x, z, max); if (!p) return Promise.resolve(false);
    return new Promise((res) => { this.path = { pts: p, i: 0, near, speed: speed ?? this.speed, res, face, stuck: 0 }; });
  }
  stop() { const p = this.path; this.path = null; if (p) p.res(false); }
  get walking() { return !!this.path; }
  /** Turn to look at a point (or actor). */
  async faceTo(t, dur = 0.25, z) { if (typeof t === 'number') { t = { x: t, z: dur }; dur = z ?? 0.25; } const q = t.pos || t, a = Math.atan2(q.x - this.pos.x, q.z - this.pos.z), from = this.heading, d = angDiff(from, a); await this.G.sched.tween(dur, (k) => { this.heading = from + d * k; }); }
  /** Play an animation. With dur, resolves after it and returns to idle. loop:false plays once and resolves at its end. */
  play(name, { dur, loop = true, speed = 1, hold = false } = {}) {
    this.anim = name; const len = this.creature.play(name, { loop: loop && !(!dur && !loop), speed, hold }); if (loop && !dur) return Promise.resolve();
    const tok = (this._tok = {}); return this.G.sched.wait(dur ?? len ?? 1).then(() => { if (this._tok === tok && !hold) { this.anim = null; this.creature.play('idle', { loop: true }); } });
  }
  idle() { this._tok = null; this.anim = null; this.creature.play('idle', { loop: true }); }
  say(text, o = {}) { return this.G.ui.bubble(this, text, { name: this.bear ? undefined : this.name, colour: this.colour, ...o }); }
  talk(lines, o = {}) { return this.G.ui.talk(this, lines, o); }
  emote(id, dur) { return this.G.ui.emote(this, id, dur); }
  distTo(o) { const p = o.pos || o; return Math.hypot(p.x - this.pos.x, p.z - this.pos.z); }
  tick(dt) {
    const show = !this.hidden && this.loc === this.G.world.loc; this.root.visible = show;
    if (this.path) {
      const P = this.path, t = P.pts[P.i], dx = t.x - this.pos.x, dz = t.z - this.pos.z, d = Math.hypot(dx, dz), last = P.i === P.pts.length - 1;
      if (d < (last ? P.near : 0.2)) { if (last) { this.path = null; this.vel = 0; if (P.face !== undefined) this.heading = P.face; P.res(true); } else P.i++; }
      else {
        const s = Math.min(P.speed, d / Math.max(dt, 1e-3)), nx = dx / d, nz = dz / d; this.heading = dampAng(this.heading, Math.atan2(dx, dz), 12, dt);
        if (this.ghost) { this.pos.x += nx * s * dt; this.pos.z += nz * s * dt; this.vel = s; }
        else { const bx = this.pos.x, bz = this.pos.z; this.grid.move(this.pos, nx * s * dt, nz * s * dt, 0.18); const m = Math.hypot(this.pos.x - bx, this.pos.z - bz); this.vel = m / Math.max(dt, 1e-3); P.stuck = m < s * dt * 0.15 ? P.stuck + dt : 0; if (P.stuck > 0.8) { P.tries = (P.tries || 0) + 1; if (P.tries > 3) { this.path = null; this.vel = 0; P.res(d < 1.2); } else { const e = P.pts[P.pts.length - 1], np = this.grid.path(this.pos.x, this.pos.z, e.x, e.z); P.stuck = 0; if (np) { P.pts = np; P.i = 0; } } } }
      }
    } else if (!this._moved) this.vel = 0;
    this._moved = false; const y = this.G.world.height(this.pos.x, this.pos.z, this.loc) + (this.lift || 0); this.pos.y += (y - this.pos.y) * Math.min(1, dt * 14); this.root.rotation.y = this.heading;
    if (show) { if (this.vel > 0.1 && this.anim && !this.keepAnim) { this._tok = null; this.anim = null; this.creature.play('idle', { loop: true }); } this.creature.setMove(this.vel); const c = this.G.camera.position; this.creature.update(dt, { camDist: Math.hypot(c.x - this.pos.x, c.y - this.pos.y, c.z - this.pos.z) }); }
  }
  remove() { this.stop(); this.G.actors.delete(this); this.root.removeFromParent(); this.creature.dispose?.(); }
}
