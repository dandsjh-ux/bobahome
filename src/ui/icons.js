import { svg, mix, dk } from './icons/pen.js';
import { GROW, BLOOM, seedOf, flowerSeed, sapling, potted } from './icons/grow.js';
import { GOODS } from './icons/goods.js';
import { CROPS, TREES, FLOWER_COLOURS } from '../data/items.js';
import { DISH, dishIcon, familyDish, guessDish, KIND } from './icons/dishes.js';
import { FACES } from './icons/faces.js';
export function icon(id) { let m;
 if (FACES[id]) return svg(FACES[id]);
 if (id.startsWith('k:')) return svg(dishIcon({kind:id.slice(2)}));
 if (DISH[id]) return svg(dishIcon({kind:DISH[id][0],colours:DISH[id][1],topping:DISH[id][2]}));
 if (id.includes('~')) return svg(familyDish(id));
 if (id.startsWith('g:')) return svg(guessDish(id.slice(2)));
 if (GOODS[id]) return svg(GOODS[id]);
 if (GROW[id]) return svg(GROW[id]);
 if (m = id.match(/^(\w+)_seed$/)) { if (CROPS[m[1]]) return svg(seedOf(m[1], CROPS[m[1]].season)); }
 if (m = id.match(/^(\w+)_sapling$/)) return svg(sapling(m[1], TREES[m[1]].glass));
 if (m = id.match(/^(\w+)_plant$/)) return svg(potted(m[1]));
 if (m = id.match(/^([a-z]+)_([a-z]+)(_seed)?$/)) { const c = FLOWER_COLOURS.find(q=>q[0]===m[2])[2]; return svg(m[3] ? flowerSeed(m[1], c) : BLOOM[m[1]](c)); }
 return svg(''); }
