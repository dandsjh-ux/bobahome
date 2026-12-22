// The first ten minutes, the storyteller's chapters, the companion's tips, the pointer, sleeping and the morning card.
import * as THREE from 'three';
import { el, addCSS, clamp, rand, plural } from '../core/util.js';
import { ico, icon } from '../ui/ui.js';
import { HOME, COTTAGE, shop, frontOf, GREEN } from '../world/layout.js';
import { OPENING, INSIDE, MORNING, ENDING1, SEASON_PAGES, CHAPTERS, TIPS } from '../data/chapters.js';
const V = new THREE.Vector3();
const F = HOME.firstTiles;
/** The steps of the first day. hint: standing instruction. at: where the pointer goes. done(G): checked twice a second. */
const STEPS = {
  door: { hint: (G) => (G.touch ? 'To walk, push your left thumb upwards. Let’s head over to the front door.' : 'Walk about with W A S D or the arrow keys. Let’s head over to the front door.'), at: () => ({ ...COTTAGE.door, y: 2.2 }), done: (G) => G.world.loc !== 'out', next: 'soup' },
  bed: { hint: () => 'Walk over to the bed, and then press the big round button.', at: (G) => { const b = G.house?.bedSpot?.(G.who); return b && { ...b, y: 1.3 }; }, next: 'morning' },
  letter: { hint: (G) => (G.world.loc === 'out' ? 'There is a letter waiting in the postbox. Go and open it up.' : 'Pop out through the front door. There is a letter waiting in the postbox.'), at: () => ({ ...HOME.postbox, y: 1.7 }), done: (G) => G.count('radish_seed') >= 6 || G.state.story.seeds, next: 'dig' },
  dig: { hint: () => 'Choose the hoe, and then drag a finger across six squares in the field to dig them.', at: () => ({ x: F.x + 3, z: F.z + 1, y: 0.7 }), done: (G) => tiles(G).tilled >= 6, next: 'plant', count: (G) => [Math.min(6, tiles(G).tilled), 6] },
  plant: { hint: () => 'Now choose the seed bag, and drag across the six squares you dug to plant them.', at: () => ({ x: F.x + 3, z: F.z + 1, y: 0.7 }), done: (G) => tiles(G).planted >= 6 || (G.count('radish_seed') === 0 && tiles(G).planted > 0), next: 'water', count: (G) => [Math.min(6, tiles(G).planted), 6] },
  water: { hint: () => 'Next, choose the watering can, and give all six squares a lovely drink.', at: () => ({ x: F.x + 3, z: F.z + 1, y: 0.7 }), done: (G) => { const t = tiles(G); return t.watered >= Math.min(6, t.planted) || G.time.wet; }, next: 'bramble', count: (G) => [Math.min(6, tiles(G).watered), 6] },
  bramble: { hint: () => 'Choose the sickle, and tidy away three brambles or tufts of grass.', at: (G) => G.farm?.nearest?.('bramble', G.player.pos) || { x: F.x - 2, z: F.z + 2, y: 0.8 }, done: (G) => G.state.story.cut >= 3, next: 'key', count: (G) => [Math.min(3, G.state.story.cut), 3] },
  gate: { hint: () => 'The brass key fits the old gate behind the cottage. Let’s go and open it!', at: () => ({ ...HOME.gardenGate, y: 1.6 }), done: (G) => !!G.state.flags.gardenopen || G.buildings?.gateOpen === true, next: 'gateopen' },
  village: { hint: () => 'Follow the lane east to the village, and say a friendly hello to Marla the baker.', at: (G) => { const m = G.people?.actor?.('marla'), f = frontOf(shop('bakery'), 1); return m && !m.hidden && m.loc === 'out' && Math.hypot(m.pos.x - f.x, m.pos.z - f.z) < 14 ? { x: m.pos.x, z: m.pos.z, y: 2.3 } : { ...f, y: 2.2 }; }, done: (G) => G.state.story.marla, next: 'loaf' },
  share: { hint: (G) => `Carry the warm loaf home. Then tap ${G.partner.name} and choose “Give a snack”.`, at: () => ({ ...COTTAGE.door, y: 2.2 }), done: (G) => (G.state.stats.snacks || 0) > 0 || G.count('bread') === 0, next: 'end' },
};
const tiles = (G) => G.farm?.counts?.() || { tilled: 0, planted: 0, watered: 0 };

export default {
  id: 'story', defaults: () => ({ step: null, cut: 0, marla: false, seeds: false, told: {}, seasons: 0, t: 0 }),
  init(G) { G.story = this; this.G = G; G.touch = navigator.maxTouchPoints > 0 && matchMedia('(pointer:coarse)').matches; G.sleep = () => this.sleep(); },
  get s() { return this.G.state.story; },
  start(G) {
    addCSS(`#morning{left:50%;top:calc(16px + var(--safeT));transform:translateX(-50%);width:min(560px,56vw);padding:18px 26px 20px;pointer-events:auto;z-index:12;animation:rise2 .5s cubic-bezier(.2,1.3,.4,1)}#morning h3{font-size:24px;color:var(--berry);display:flex;align-items:center;gap:10px}#morning ul{list-style:none;margin:10px 0 0;padding:0;display:flex;flex-direction:column;gap:7px}#morning li{display:flex;gap:10px;align-items:center;font-size:17px;font-weight:700;line-height:1.2}#morning li .ico{width:32px;height:32px}@keyframes rise2{from{transform:translate(-50%,-60px);opacity:0}}#hint .c{color:var(--leaf2);margin-left:8px;font-family:'Baloo 2'}`);
    this.ptr = el('div', { id: 'ptr' }, el('div.a'), el('div.p', { html: icon('paw') })); G.ui.root.append(this.ptr);
    if (G.test && !G.q.has('story')) { this.s.step = 'free'; G.companion.follow(true, true); }
    G.bus.on('clear', () => { this.s.cut++; }); G.bus.on('chat', (id) => { if (id === 'marla') this.s.marla = true; });
    G.bus.on('harvest', () => this.chapter('harvest')); G.bus.on('built', (id) => { G.sched.after(3, () => { if (CHAPTERS[id]) this.chapter(id); if (['kitchen', 'bathroom', 'bedroom', 'living', 'sunroom', 'side', 'stairs', 'west', 'east', 'attic', 'cellar', 'tower'].every((r) => G.state.builder.done[r])) this.chapter('allrooms'); }); });
    G.bus.on('animal', () => this.chapter('animal')); G.bus.on('festival', () => G.sched.after(4, () => this.chapter('festival'))); G.bus.on('keepsake', () => G.sched.after(3, () => { this.chapter('keepsake'); if (Object.keys(G.state.stamps.keepsakes || {}).length >= 14) this.chapter('keepsakes'); })); G.bus.on('friend', (id, cup) => { if (cup === 5) G.sched.after(3, () => this.chapter('friend')); });
    for (const t of TIPS) if (t.on) G.bus.on(t.on, (...a) => { if (this.s.step === 'free' && !G.state.tips[t.id] && (!t.test || t.test(G, ...a))) G.sched.after(2.5, () => G.ui.tip(t.id, t.text)); });
    G.bus.on('awake', (i) => this._awake(i));
    if (G.state.started && this.s.step && this.s.step !== 'free') this._enter(this.s.step, true);
  },
  names(t) { const G = this.G; return t.replace(/\{me\}/g, G.player.name).replace(/\{you\}/g, G.partner.name); },
  pages(list) { return list.map((p) => ({ ...p, text: this.names(p.text) })); },
  tell(list, o) { return this.G.ui.narrate(this.pages(list), o); },
  /** Tell a milestone chapter once. */
  chapter(id) { const c = CHAPTERS[id]; if (!c || this.s.told[id] || this.s.step !== 'free') return; this.s.told[id] = this.G.time.day; this.G.sched.after(1.2, async () => { while (this.G.ui.busy || this.G.locked) await this.G.sched.wait(0.6); this.tell(c.pages.map((text, i) => ({ text, title: i ? undefined : c.title, art: c.icon }))); }); },
  // ------------------------------------------------------------ the opening
  /** skip: start on the first morning with everything the introduction gives. */
  async begin({ skip = false } = {}) {
    const G = this.G, s = G.state; s.started = true; G.time.hold('intro'); s.time.day = 1; G.companion.follow(true, true);
    if (skip) { s.time.min = 360; G.add('radish_seed', 6, { quiet: true }); G.add('brasskey', 1, { quiet: true }); G.add('bread', 1, { quiet: true }); s.flags.brasskey = true; s.flags.intro = true; this.s.marla = false; G.player.place(COTTAGE.door.x, COTTAGE.door.z + 1.2, 0, 'out'); G.partner.place(COTTAGE.door.x + 1.2, COTTAGE.door.z + 1.4, 0, 'out'); G.cam.release(); G.cam.snap(); this.s.step = 'free'; G.time.release('intro'); G.save(true); await this.tell(ENDING1.slice(2)); return; }
    s.time.min = 18 * 60 + 40; G.lock('intro'); G.ui.cutscene(true); G.cam.taken = null; const P = G.player, p = G.partner, tansy = G.people?.actor?.('tansy');
    const cart = G.buildings?.prop?.('cart'); let x = 57; const Z = 32; if (cart) { G.world.out.add(cart); }
    const ride = (dx) => { x = dx; if (cart) { cart.position.set(x, 0, Z); cart.rotation.y = -Math.PI / 2; } for (const [b, o] of [[P, 0.32], [p, -0.32]]) { b.place(x + 0.1, Z + o, -Math.PI / 2, 'out'); b.lift = cart ? cart.userData.seatY ?? 0.75 : 0; b.keepAnim = true; b.settle(); } };
    ride(57); P.play('sit'); p.play('sit'); G.companion.busy = true; G.cam.shot({ x: 50, y: 1, z: 32, yaw: 0.9, pitch: 0.3, dist: 10 }, 0);
    let rolling = true; const roll = G.sched.tween(26, (k) => { if (rolling) { ride(57 - 30 * k); if (G.cam.taken) { G.cam.taken.x = x - 2; G.cam.taken.z = 32; } } }, (t) => t);
    await this.tell(OPENING); rolling = false; ride(27.5); G.audio.sfx('bell'); G.cam.shot({ x: 25.5, y: 1, z: 29.5, yaw: 0.35, pitch: 0.34, dist: 9.5 }, 1.6); await G.sched.wait(0.8);
    for (const b of [P, p]) { b.keepAnim = false; b.lift = 0; b.idle(); } P.place(25.6, 31, Math.PI, 'out'); p.place(27, 30.8, Math.PI, 'out'); G.audio.sfx('pop'); void roll;
    if (tansy) { this._tansy = true; tansy.stop(); tansy.busyStory = true; tansy.place(23, 27.4, 0.4, 'out'); tansy.hidden = false; }
    await G.sched.wait(0.7); await p.talk('[love] Is that it? Is that really our cottage? Oh, it is perfect!'); await P.talk('[think] The chimney does look a little bit wonky, you know.'); await p.talk('[laugh] So are you, and I love you all the same. Come on, let’s go!');
    P.walkTo(24.6, 29.2); await p.walkTo(25.8, 29.4); if (tansy) { P.faceTo(tansy); p.faceTo(tansy); await G.sched.wait(0.4); await tansy.talk(['[happy] Ah, here come the new bears at last. You certainly took your time.', '[wink] So did I, mind you. I set off to meet you on Tuesday.', '[happy] My name is Tansy, and I used to farm this land, a long while ago.', '[love] I have left some soup warming on the stove. Eat it all up, and sleep well.', '[wink] The valley wakes up very early, my dears, and it is well worth seeing.']); tansy.busyStory = false; tansy.walkTo(31, 32).then(() => { this._tansy = false; G.people?.resume?.('tansy'); }); }
    if (cart) { G.sched.after(4, () => G.sched.tween(9, (k) => { cart.position.x = 27.5 + 40 * k; cart.rotation.y = Math.PI / 2; }).then(() => cart.removeFromParent())); }
    G.companion.busy = false; G.cam.release(); G.cam.want.yaw = 0; G.cam.want.dist = 8; G.ui.cutscene(false); G.unlock('intro'); this._enter('door');
  },
  async _enter(step, resumed) {
    const G = this.G; this.s.step = step; G.save(); this.at = null;
    const S = STEPS[step]; if (S) { this.G.ui.hint(null); G.sched.after(resumed ? 1 : 0.4, () => this._hint()); }
    const p = G.partner;
    if (step === 'door' || step === 'soup' || step === 'bed') { G.time.hold('intro'); }
    switch (step) {
      case 'soup': G.ui.hint(null); await G.sched.wait(0.7); await this.tell(INSIDE); await p.talk(['[happy] There is only one bed, and I shall have the left side, please.', '[excited] And tomorrow we can do everything, absolutely everything!']); this._enter('bed'); break;
      case 'morning': G.ui.hint(null); await this._firstMorning(); break;
      case 'letter': G.time.release('intro'); if (!G.post?.send) { G.add('radish_seed', 6); } if (resumed && !G.count('radish_seed')) this._firstLetter(); break;
      case 'dig': if (!resumed) { await G.sched.wait(0.4); p.say('[excited] We’ve got seeds! Our little field is just past the lane.').then(() => p.say('[happy] Choose the hoe down there, and then draw a line across the soil.')); } G.farm?.ensureSeeds?.(); break;
      case 'plant': if (!resumed) p.say('[proud] Just look at that lovely dug soil! Now let’s pop the seeds in.', { dur: 5 }); break;
      case 'water': if (!resumed) p.say('[love] All tucked in cosy. I expect they’re thirsty now, so let’s water them.', { dur: 5 }); break;
      case 'bramble': this.s.cut = resumed ? this.s.cut : 0; if (!resumed) p.say('[excited] In four days we shall have radishes! Now, what shall we do next?').then(() => p.say('[surprised] Ooh. Those brambles are looking at me in a funny way.')); break;
      case 'key': G.ui.hint(null); await G.sched.wait(0.6); if (!G.state.flags.brasskey) { G.state.flags.brasskey = true; G.add('brasskey', 1, { quiet: true }); G.save(true); await G.ui.card({ title: 'A brass key!', text: 'It was fast asleep under the brambles. The little tag on it says “back garden”.', art: icon('scene_key') }); } p.say('[excited] There’s an old gate behind the cottage! I bet this key fits it!', { dur: 5 }); this._enter('gate'); break;
      case 'gateopen': G.ui.hint(null); await G.sched.wait(1.2); await this.tell(CHAPTERS.garden.pages.map((text, i) => ({ text, title: i ? undefined : CHAPTERS.garden.title, art: 'scene_key' }))); this.s.told.garden = 1; p.say('[laugh] We’ve got a whole jungle in the garden! I’m ever so hungry, though.').then(() => p.say('[love] I can smell fresh bread. It’s coming from the east, I’m sure of it.')); this._enter('village'); break;
      case 'loaf': G.ui.hint(null); await G.sched.wait(0.5); while (G.ui.busy || G.locked) await G.sched.wait(0.3); if (G.count('bread') < 1) G.add('bread', 1); { const m = G.people?.actor?.('marla'); if (m) { await m.talk(['[happy] Here, take this loaf. No buttons, mind, because your first one is free.', '[wink] But you must share it between you. Loaves can always tell.']); } else await G.ui.card({ title: 'A warm loaf', text: 'Marla pressed a warm loaf into your paws. “Your first one is free,” she said, “but you must share it.”', icon: 'bread' }); } this._enter('share'); break;
      case 'end': G.ui.hint(null); await G.sched.wait(2.6); while (G.ui.busy || G.locked) await G.sched.wait(0.3); G.state.flags.intro = true; await this.tell(ENDING1); this.s.step = 'free'; this.s.t = 0; this.at = null; G.save(true); G.ui.tabs.classList.add('words'); G.sched.after(14, () => G.ui.tabs.classList.remove('words')); break;
    }
  },
  _hint() { const G = this.G, S = STEPS[this.s.step]; if (!S) return; const c = S.count?.(G); const t = S.hint(G); const k = t + (c || ''); if (k === this._hk && G.ui.hintBox.classList.contains('on')) return; this._hk = k; G.ui.hint(t); if (c) G.ui.hintBox.append(el('span.c', { text: `${c[0]} of ${c[1]}` })); },
  _firstLetter() { this.G.post?.send?.({ id: 'first', from: 'bramble', title: 'So you found it, then!', text: 'Dear Bo and Ba,\n\nIf you are reading this letter, then you minded the third step. Well done, my clever bears.\n\nI have tucked six radish seeds inside. Radishes are quick and cheerful, just like good news. Dig a little bed, pop them in, give them a drink, and do not stare at them, because they are terribly shy.', sign: 'Love, Great-Aunt Bramble', items: { radish_seed: 6 }, now: true }); },
  async _firstMorning() {
    const G = this.G, t = G.state.time; G.lock('night'); await G.ui.fade(async () => { t.day = 1; t.min = 360; G.house?.unbed?.(); const b = G.house?.bedSpot?.(G.who); for (const q of [G.player, G.partner]) { q.lift = 0; q.keepAnim = false; q.idle(); } if (b) { const g = G.world.gridOf(b.loc), f = g.nearestFree(b.x + 1.2, b.z + 0.6, 4) || b; G.player.place(f.x, f.z, 0, b.loc); const f2 = g.nearestFree(f.x + 0.9, f.z + 0.4, 4) || f; G.partner.place(f2.x, f2.z, 0, b.loc); } this._firstLetter(); G.save(true); }, 'Good night, sleep tight…'); G.unlock('night'); G.audio.sfx('bird'); await this.tell(MORNING); G.partner.say('[excited] Post! I heard the little flag on the postbox go up!', { dur: 5 }); G.player.play('stretch', { dur: 2 }); this._enter('letter');
  },
  // ------------------------------------------------------------ sleeping
  async sleep() {
    const G = this.G; if (this.s.step === 'bed') return this._enter('morning'); if (this.s.step === 'door' || this.s.step === 'soup') return;
    if (G.time.min < 18 * 60) { G.player.say(rand.pick(['[sad] It is far too early for bed just yet, more’s the pity.', '[think] Beds are for after six o’clock. That is the rule.', '[happy] I’m not sleepy yet. I checked, and checked again.'])); return; }
    const fl = G.festivals?.today?.(); const yes = await G.ui.ask('Is it time for bed?', `${fl && G.time.hour < 20 && G.time.hour > 9 ? 'The festival is still going on, you know. ' : ''}When you go to sleep, the day will end, the crops will grow, and everything will be saved for you.`, [{ id: true, text: 'Good night', icon: 'wx_moon' }, { id: false, text: 'Not yet', kind: 'plain' }], { icon: 'bed' }); if (!yes) return;
    const P = G.player, p = G.partner; G.lock('bed'); G.companion.busy = true; G.time.hold('bed');
    try { const a = G.house?.bedSpot?.(P.id), b = G.house?.bedSpot?.(p.id); if (a && a.loc === P.loc) { for (const [q, s] of [[P, a], [p, b || a]]) { if (q.loc !== P.loc) q.loc = P.loc; q.place(s.x, s.z, s.face, s.loc); q.lift = s.y || 0; q.keepAnim = true; q.settle(); q.play('sleep'); } G.audio.sfx('yawn'); G.ui.emote(P, 'sleep'); await G.sched.wait(1.5); } this._inBed = true; await G.nextDay(); } finally { G.unlock('bed'); G.time.release('bed'); G.companion.busy = false; }
  },
  morning(G, news, { allNight }) {
    for (const q of [G.player, G.partner]) { q.lift = 0; q.keepAnim = false; q.idle(); }
    if (this._inBed) { this._inBed = false; const b = G.house?.bedSpot?.(G.who); if (b) { const g = G.world.gridOf(b.loc), f = g.nearestFree(b.x + 1.2, b.z + 0.8, 4) || b; G.player.place(f.x, f.z, 0, b.loc); const f2 = g.nearestFree(f.x + 0.9, f.z + 0.5, 4) || f; G.partner.place(f2.x, f2.z, 0, b.loc); } }
    if (allNight) G.state.time.tired = true; this._yawn = allNight ? 4 : 0;
  },
  async _awake({ allNight, newSeason, news }) {
    const G = this.G; if (G.time.day === 57) this.chapter('year');
    if (newSeason) { G.save(true); if (G.land?.glide && G.world.loc === 'out') await G.land.glide(); else if (G.land?.glide) { const P = G.player, k = { loc: P.loc, x: P.pos.x, z: P.pos.z }; try { await G.world.enter('out', COTTAGE.door.x, COTTAGE.door.z + 1, 0, { withPartner: true }); await G.land.glide(); } catch (e) { console.error(e); } void k; } const set = SEASON_PAGES[G.time.season]; await this.tell(set[G.time.year > 1 ? 1 : 0]); }
    if (allNight) { G.partner.say('[sleepy] We stayed up all night long! I’m so tired that I can see two breakfasts.'); }
    this.card(news || []);
  },
  /** The gentle morning card. It leaves by itself. */
  card(news) {
    const G = this.G, t = G.time; document.getElementById('morning')?.remove(); const w = { sun: 'A lovely sunny day', rain: 'A rainy day. The sky is watering everything outdoors for you', storm: 'A stormy day. Cosy indoors, and very brave outside', breeze: 'A breezy, blowy day', haze: 'A warm and hazy day', snow: 'Soft snow is falling', fog: 'A foggy, quiet day' }[t.weather];
    const ready = G.farm?.cropsReady?.() || 0, list = [{ icon: 'wx_' + t.weather, text: w + '.' }, ...news]; if (ready) list.push({ icon: 'basket', text: `${plural(ready, 'plant is', 'plants are')} ready and waiting to be picked.` });
    const f = G.festivals?.next?.(); if (f && f.inDays <= 1) list.push({ icon: 'fest_' + f.festival.id, text: f.inDays ? `Don’t forget, ${f.festival.name} is tomorrow.` : `Hooray! ${f.festival.name} is today, from ten o’clock on the green!` });
    const n = el('div.felt', { id: 'morning', onpointerdown: (e) => { e.stopPropagation(); n.remove(); } }, el('h3', {}, ico('season' + t.season), `Good morning! ${t.seasonName} ${t.dayOfSeason}`), el('ul', {}, list.slice(0, 7).map((x) => el('li', {}, ico(x.icon), el('span', { text: x.text }))))); G.ui.root.append(n); G.sched.after(8 + list.slice(0, 7).reduce((a, x) => a + x.text.length, 0) * 0.055, () => n.remove());
  },
  // ------------------------------------------------------------ the pointer
  /** Show the way to a point {x,z,y,loc} for some seconds. */
  point(at, secs = 12) { this.at = at; this._atT = secs; },
  _pointer(dt) {
    const G = this.G, S = STEPS[this.s.step]; let a = S && !G.ui.root.classList.contains('cut') ? S.at?.(G) : null; if (!a && this.at) { this._atT -= dt; if (this._atT <= 0 || (G.world.loc === 'out' && G.player.distTo(this.at) < 2)) this.at = null; a = this.at; }
    const here = G.world.loc; if (a && (a.loc || 'out') !== here) a = here === 'out' ? { ...COTTAGE.door, y: 2.2 } : G.house?.exitSpot?.() || null;
    const on = !!a && !G.ui.busy && !G.locked; this.ptr.classList.toggle('on', on); if (!on) return;
    V.set(a.x, a.y ?? 1.2, a.z).project(G.camera); let x = V.x, y = V.y; const behind = V.z > 1; if (behind) { x = -x; y = -Math.abs(y) - 0.5; } const m = Math.max(Math.abs(x) / 0.86, Math.abs(y) / 0.74); const off = behind || m > 1; if (m > 1) { x /= m; y /= m; } const px = (x * 0.5 + 0.5) * innerWidth, py = (-y * 0.5 + 0.5) * innerHeight - (off ? 0 : 34 + Math.sin(G.player.G.state.played * 5) * 6);
    const ang = off ? Math.atan2(-y, x) : Math.PI / 2; this.ptr.style.transform = `translate(${px}px,${py}px)`; this.ptr.firstChild.style.transform = `rotate(${ang - Math.PI * 0.75}rad)`;
  },
  update(G, dt) {
    if (!G.state.started) return; this._pointer(dt); this._c = (this._c || 0) + dt; if (this._c < 0.4) return; const d = this._c; this._c = 0; const st = this.s.step, S = STEPS[st];
    if (S && !G.locked) { this._hint(); if (S.done?.(G)) { const n = S.next; G.audio.sfx('sparkle'); this._enter(n); } }
    if (st === 'free') { this.s.t += d; for (const t of TIPS) if (t.after && this.s.t > t.after && !G.state.tips[t.id] && !G.locked && !G.ui.busy) { G.ui.tip(t.id, t.text); break; } if (this._yawn > 0 && G.time.hour < 12) { this._yawn -= d * 0.05; if (rand() < 0.02 && !G.player.anim && G.player.vel < 0.1) { G.player.play('yawn', { dur: 2 }); G.audio.sfx('yawn'); } } }
  },
};
