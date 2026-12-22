import { Game } from './core/game.js';
import { addCSS } from './core/util.js';
const q = new URLSearchParams(location.search);
async function go() {
  await Promise.race([document.fonts?.load('700 20px "Baloo 2"').then(() => document.fonts.load('700 20px "Nunito"')), new Promise((r) => setTimeout(r, 1500))]).catch(() => {});
  const G = (window.__G = new Game(q)); await G.boot(); document.getElementById('boot')?.remove(); window.__ready = true;
  let last = performance.now(), acc = 0;
  const frame = (now) => {
    requestAnimationFrame(frame); if (G.manual) return; const gap = (now - last) / 1000, idle = now - G.input.last > 60000 && !G.ui.busy, fps = idle ? 15 : G.quality.now.fps; if (gap < 1 / fps - 0.004) return; last = now;
    G.tick(Math.min(gap, 0.05)); G.render(); if (!idle) G.quality.watch(gap);
  };
  requestAnimationFrame(frame);
  /** For tests: stop the real clock and step the game by hand. await __step(seconds) */
  window.__step = async (s = 1, dt = 1 / 30) => { G.manual = true; for (let t = 0; t < s - 1e-6; t += dt) { G.tick(dt); for (let i = 0; i < 4; i++) await null; } G.render(); };
}
go().catch((e) => { console.error(e); const b = document.getElementById('boot'); if (b) b.textContent = 'Oh dear, something went wrong while waking up the bears. Please reload the page and try again.'; });
// Installed or opened from a website: keep a copy on the device so it works with no internet. From a file on disk nothing is needed.
if (/^https?:$/.test(location.protocol) && 'serviceWorker' in navigator && !q.has('fresh')) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch((e) => console.warn('offline copy not possible', e)));
