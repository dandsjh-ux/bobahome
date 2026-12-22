import { Stage, tickStage } from './festivals/stage.js';
import { village } from './festivals/set.js';
export default { id: 'festivals', init(G) { G.festivals = this; this.G = G; this.Stage = Stage; }, update(G, dt) { tickStage(dt); },
 demo(o, v) { const st = new Stage(this.G, { title: 'demo', ...o }); window.st = st; st.run(() => { village(st, v); st.put('me', -0.7, 0, 0.2, 'sit'); st.put('you', 0.7, 0, -0.2); st.person('marla', -2.5, -1, 0.3); st.person('fig', 2.5, -1, -0.3); }, async () => { await st.cam({ y: 0.9, dist: 9.5, pitch: 0.34 }, 0.1); st.tell('Drag the dishes on to the rug'); await st.press('Ring the bell'); }); } };
