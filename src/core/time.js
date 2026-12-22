// The clock: one real second is one game minute. Seasons of 14 days. Weather is decided by the save's seed.
import { hash01, clamp } from './util.js';
export const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];
const MIX = [
  [['sun', 0.5], ['rain', 0.35], ['breeze', 0.15]],
  [['sun', 0.65], ['rain', 0.15], ['storm', 0.1], ['haze', 0.1]],
  [['sun', 0.5], ['rain', 0.25], ['breeze', 0.25]],
  [['snow', 0.45], ['sun', 0.35], ['fog', 0.2]],
];
export const WEATHER_NAME = { sun: 'Sunny', rain: 'Rain', breeze: 'Breezy', storm: 'Storm', haze: 'Warm haze', snow: 'Snow', fog: 'Fog' };
export const FESTIVAL_DAYS = [7, 13];

export class Time {
  constructor(G) { this.G = G; this.holds = new Set(); this.acc = 0; this.scale = 1; }
  get s() { return this.G.state.time; }
  /** Days since the start, from 1. */
  get day() { return this.s.day; }
  get season() { return Math.floor((this.day - 1) / 14) % 4; }
  get seasonName() { return SEASONS[this.season]; }
  get dayOfSeason() { return ((this.day - 1) % 14) + 1; }
  get year() { return Math.floor((this.day - 1) / 56) + 1; }
  /** Minutes since midnight, 360 (06:00) up to 1800 (06:00 next morning). Fractional. */
  get min() { return this.s.min; }
  get hour() { return (this.min / 60) % 24; }
  get isNight() { const h = this.min / 60; return h >= 20.5 || h < 5.5; }
  /** 0 = broad day, 1 = full night, changing smoothly at dusk and dawn. */
  get dark() { const h = this.min / 60, set = [19.5, 20, 18.5, 17.5][this.season]; if (h < 7) return clamp(1 - (h - 5.4) / 1.4); if (h > 27.5) return clamp(1 - (h - 28.5) / 1.4); return clamp((h - set) / 2); }
  get weather() { return this.weatherOn(this.day); }
  get wet() { const w = this.weather; return w === 'rain' || w === 'storm'; }
  weatherOn(day) {
    const forced = this.G.state.time.forced?.[day]; if (forced) return forced;
    const season = Math.floor((day - 1) / 14) % 4, dos = ((day - 1) % 14) + 1;
    if (day <= 2 || FESTIVAL_DAYS.includes(dos)) return season === 3 ? 'snow' : 'sun';
    if (day === 3) return 'rain';
    let r = hash01(this.G.state.seed, 'w', day); for (const [w, p] of MIX[season]) { if (r < p) return w; r -= p; } return 'sun';
  }
  /** Full moon on days 13 and 14 of each season. */
  get fullMoon() { return this.dayOfSeason >= 13; }
  text(min = this.min) { const m = Math.floor(min / 10) * 10, h = Math.floor(m / 60) % 24; return `${String(h).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; }
  dateText() { return `${this.seasonName} ${this.dayOfSeason}, year ${this.year}`; }
  /** Stop the clock while anything holds it. */
  hold(token) { this.holds.add(token); }
  release(token) { this.holds.delete(token); }
  get running() { return this.holds.size === 0; }
  tick(dt) {
    if (!this.running) return;
    this.acc += dt * this.scale * (this.G.state.settings.slowDays ? 0.5 : 1);
    while (this.acc >= 1) {
      this.acc -= 1; const h0 = Math.floor(this.s.min / 60);
      this.s.min += 1;
      this.G.bus.emit('minute', this.s.min);
      const h1 = Math.floor(this.s.min / 60); if (h1 !== h0) this.G.bus.emit('hour', h1 % 24);
      if (this.s.min >= 1800) { this.G.nextDay({ allNight: true }); break; }
    }
  }
}
