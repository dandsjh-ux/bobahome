// The storyteller's voice. Short pages, read in the story window. {me} and {you} become the bears' names.
export const OPENING = [
  { art: 'scene_letter', title: 'Once upon a letter', text: 'Two small, round, very fluffy bears lived in a flat above a noisy tram stop. One morning, a letter came through the door.' },
  { art: 'scene_letter', text: '“Dear Bo and Ba. I have gone to live by the sea. The cottage is yours. Mind the third step. Be kind to the garden. Love, Great-Aunt Bramble.”' },
  { art: 'scene_road', text: 'So they packed one suitcase, one teapot and eleven sandwiches. They said goodbye to the tram. And they set off down a very long road.' },
  { art: 'scene_road', text: 'By dusk there were nine sandwiches fewer, and the road had turned into a lane.' },
];
export const INSIDE = [{ art: 'scene_soup', title: 'One room', text: 'It was only one room. The floor was dusty and the clock had stopped. But the stove was warm, and somebody had left soup.' }, { art: 'scene_soup', text: 'They ate it straight from the pot, with two spoons, and did not say very much. It was that sort of soup.' }];
export const MORNING = [{ art: 'scene_home', title: 'The first morning', text: 'Birds woke them. Not trams. Birds! Outside, the whole valley was tangled and green and waiting.' }];
export const ENDING1 = [
  { art: 'scene_home', title: 'Home', text: 'They sat on the front step and shared a loaf that was still a little warm. Six small seeds were asleep in the field.' },
  { art: 'scene_home', text: 'There was no hurry. There was a garden to open, a house to grow and a whole village to meet. Every day, they thought, we will make it a little nicer.' },
  { art: 'homebook', title: 'The rest is yours', text: 'Do whatever you like, in any order. If you are ever unsure, tap the round picture of {you} and ask, or open the Home Book. Everything is saved by itself.' },
];
/** First morning of each season. Year two and later use the second set. */
export const SEASON_PAGES = [
  [[{ art: 'scene_spring', title: 'Spring', text: 'The valley shook off its blankets. Blossom blew in at the window and landed in the butter.' }], [{ art: 'scene_spring', title: 'Spring again', text: 'The same blossom, a different butter dish. The garden remembered them. It had come up early to say so.' }]],
  [[{ art: 'scene_summer', title: 'Summer', text: 'The days went golden at the edges. Down at the village, somebody untied a rope, and the path to Shell Cove was open.' }, { art: 'scene_summer', text: 'On warm evenings there would be fireflies. {me} promised to stay awake for them. {you} promised to help.' }], [{ art: 'scene_summer', title: 'Summer again', text: 'The sea had not moved. They checked. It had only been practising its waves.' }]],
  [[{ art: 'scene_autumn', title: 'Autumn', text: 'The trees turned the colour of toast. Leaves fell into neat piles, which was kind of them, because piles are for jumping in.' }, { art: 'scene_autumn', text: 'In the village they were putting up market stalls. There was a space left over, just wide enough for two bears.' }], [{ art: 'scene_autumn', title: 'Autumn again', text: 'The pumpkins looked over the fence to see who was home. It was the same two bears, a little rounder.' }]],
  [[{ art: 'scene_winter', title: 'Winter', text: 'It snowed in the night, without telling anyone. The pond had gone hard and shiny. The whole valley was holding its breath.' }, { art: 'scene_winter', text: 'Inside, the stove ticked. “We were clever to bring a teapot,” said {you}.' }], [{ art: 'scene_winter', title: 'Winter again', text: 'Snow again, right up to the third step. They minded it. They always did, now.' }]],
];
/** Little chapters for milestones, told once each. */
export const CHAPTERS = {
  harvest: { icon: 'radish', title: 'The first harvest', pages: ['It was a small radish. It was, both bears agreed, the best radish that had ever happened.', 'They looked at it for quite a long time before anyone was allowed to eat it.'] },
  garden: { icon: 'scene_key', title: 'Behind the gate', pages: ['The gate had not opened for years. It said so, loudly, all the way round.', 'Behind it was a garden, or the memory of one. A tortoise-shaped dent in the grass was still warm.'] },
  kitchen: { icon: 'kitchen', title: 'A proper kitchen', pages: ['Oswin measured the last shelf twice, then once more for luck.', 'That night the cottage smelled of baking right out to the lane. Two neighbours found reasons to walk past.'] },
  living: { icon: 'living', title: 'Somewhere to sit', pages: ['A living room is a room for living in, {you} explained, and showed how, by lying down.'] },
  stairs: { icon: 'stairs', title: 'Up', pages: ['Neither bear had owned stairs before. They went up and down them eleven times, to be sure.'] },
  tower: { icon: 'tower', title: 'The round tower', pages: ['From the top you could see all of it. The wood, the lane, the village lights, the thin silver line of the sea.', '“We did that,” said {me}. “Bit by bit,” said {you}. And they stayed up there until the stars came out.'] },
  sluice: { icon: 'sluice', title: 'Water comes home', pages: ['All night the brook whispered into the hollow. By morning there was a pond where the mud had been, with the sky already in it.'] },
  animal: { icon: 'hen', title: 'Somebody new', pages: ['The farmyard had been very quiet. Now it had opinions.'] },
  festival: { icon: 'ribbon', title: 'Bunting', pages: ['They had been to the village many times. That day was the first time it felt like going to see friends.'] },
  keepsake: { icon: 'star', title: 'Lost and found', pages: ['The brambles had been keeping something safe. Perhaps they were not such bad brambles.', 'There may be one lost thing under every wild corner of the land. Old Tansy would know the stories.'] },
  keepsakes: { icon: 'star', title: 'All fourteen', pages: ['The last wild corner was wild no more. Fourteen lost things stood in the sun again.', 'Old Tansy walked the whole valley that evening, very slowly, and touched each one. “There you are,” said Tansy. “There you all are.”'] },
  friend: { icon: 'heart', title: 'Five full cups', pages: ['There is a kind of friend who knocks, and a kind who just comes in. That week, somebody stopped knocking.'] },
  year: { icon: 'scene_home', title: 'A whole year', pages: ['Once round the sun, and back to the front step. The step had been mended. So, somehow, had the bears.', 'Great-Aunt Bramble sent a shell in an envelope. On the back she had written: “I knew it would be you two.”'] },
  allrooms: { icon: 'scene_cottage', title: 'Room for everyone', pages: ['Oswin put away his ruler. “There is nowhere left to build,” he said, and blew his nose on a plan.', 'It had been one room and a pot of soup. Now every window was lit, and every window was theirs.'] },
};
/** Tips from the companion. on: bus event; test(G, ...args) decides. Each is said once. Twelve words or so. */
export const TIPS = [
  { id: 'look', after: 45, text: 'Drag on the right to look around. Pinch to zoom.' },
  { id: 'trot', after: 100, text: 'Push the stick right to its edge and we trot!' },
  { id: 'save', after: 200, text: 'No need to save. I write everything down for us.' },
  { id: 'book', after: 330, text: 'Our Home Book collects stamps. Peek inside when you like.' },
  { id: 'map', on: 'zone', test: (G, z) => z === 'village', text: 'Tap a place on the map and we will walk there.' },
  { id: 'crate', on: 'harvest', text: 'Pop spare crops in the crate. We are paid each night.' },
  { id: 'eat', on: 'cook', text: 'Eating a dish gives a small treat. Try one!' },
  { id: 'rain', on: 'awake', test: (G) => G.time.wet, text: 'Rain waters everything outdoors. A day off for the can!' },
  { id: 'evening', on: 'hour', test: (G, h) => h === 18, text: 'We can go to bed from now. Or wait for stars.' },
  { id: 'late', on: 'hour', test: (G, h) => h === 22, text: 'My eyes are closing. Shall we find our bed?' },
  { id: 'wood', on: 'awake', test: (G) => G.time.day === 3, text: 'The mossy gate to the west is open! Shall we explore?' },
  { id: 'woodin', on: 'zone', test: (G, z) => z === 'wood', text: 'Look for sparkles. New things grow here every night.' },
  { id: 'cove', on: 'zone', test: (G, z) => z === 'cove', text: 'Shells wash in every morning. And peek in the pools!' },
  { id: 'shops', on: 'hour', test: (G, h) => h === 20 && G.world.zone === 'village', text: 'Shops are closing. They open again at eight.' },
  { id: 'gift', on: 'chat', text: 'One gift a day each. Watch their faces for clues.' },
  { id: 'tools', on: 'earn', test: (G) => G.state.buttons >= 300 && G.count('ore') >= 5, text: 'We have ore! Oswin can make our tools better.' },
  { id: 'build', on: 'gain earn', test: (G) => G.state.buttons >= 800 && G.count('wood') >= 40 && G.count('stone') >= 20, text: 'We could build a kitchen! Oswin will know how.' },
  { id: 'boulder', on: 'clear', test: (G, k) => /boulder/.test(k), text: 'Two bears can push what one bear cannot.' },
  { id: 'compost', on: 'gain', test: (G, k) => k === 'compost', text: 'Compost makes prize vegetables. Feed the soil before planting.' },
  { id: 'lovely', on: 'gain', test: (G, k) => /:[12]$/.test(k), text: 'Ooh, a special one! Those sell for more.' },
  { id: 'winter', on: 'awake', test: (G) => G.time.season === 3, text: 'Leeks and winterberries grow in snow. Clever things.' },
  { id: 'pond', on: 'built', test: (G, id) => id === 'sluice', text: 'The pond is full! Fish will come. Nori sells better rods.' },
  { id: 'oven', on: 'built', test: (G, id) => id === 'kitchen', text: 'We have an oven! Pies. I am thinking of pies.' },
  { id: 'decor', on: 'loc', test: (G, l) => l !== 'out' && G.time.day > 2, text: 'Open the Catalogue to move things about. The clock waits.' },
  { id: 'crossing', on: 'plant', test: (G, id) => /^(tulip|daisy|poppy|pansy|rose|cosmos|aster|snowdrop)/.test(id), text: 'Plant two colours side by side. They might surprise us.' },
  { id: 'muddle', on: 'cook', test: (G, id) => id === 'muddle', text: 'It wobbles! Nori will adore it. Keep it safe.' },
  { id: 'fest', on: 'awake', test: (G) => [6, 12].includes(G.time.dayOfSeason), text: 'There is a festival tomorrow! From ten, on the green.' },
  { id: 'games', on: 'chat', test: (G) => G.time.day >= 2, text: 'Neighbours have games to play. The board says who.' },
  { id: 'swap', after: 1500, text: 'Want to be me for a bit? Tap my picture.' },
];
