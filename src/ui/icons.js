// STUB: the icon agent replaces this file. icon(id) → svg string for any item key or interface id.
import { item, baseId } from '../data/items.js';
import { hashStr } from '../core/util.js';
export function icon(id) { const n = item(baseId(id)).name || id; const h = hashStr(baseId(id)) % 360; return `<svg class="ic" viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="hsl(${h} 60% 70%)" stroke="#5A3B2E" stroke-width="3"/><text x="32" y="38" font-size="17" text-anchor="middle" font-family="Baloo 2" font-weight="700" fill="#5A3B2E">${n.slice(0, 3)}</text></svg>`; }
