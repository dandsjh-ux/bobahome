// Everything that can be cooked: 60 exact recipes, 12 families named after what went in, and Muddle Pudding.
// Order of matching: exact recipe, then family, then muddle. Pure data and logic, no DOM: safe to import anywhere.
import { ITEMS, CROPS, TREES, FISH, FORAGE, defineItems, registerResolver, item, baseId, qualityOf } from './items.js';

export const STATIONS = {
  pan: { name: 'Stove pan', verb: 'fry', tip: 'Flick up to flip' }, pot: { name: 'Stove pot', verb: 'simmer', tip: 'Stir in slow circles' },
  bowl: { name: 'Mixing bowl', verb: 'mix', tip: 'Tap to chop, then swirl' }, teapot: { name: 'Teapot', verb: 'brew', tip: 'Hold to pour, slowly' },
  oven: { name: 'Oven', verb: 'bake', tip: 'Knead, shape, listen for the bell' },
  jampot: { name: 'Jam pot', verb: 'make', overnight: true }, cheesecrock: { name: 'Cheese crock', verb: 'make', overnight: true }, mill: { name: 'Flour mill', verb: 'grind', overnight: true },
};
/** Little treats a dish gives for six game hours (jars and loaves last longer). speed: walking bonus. */
export const EFFECTS = {
  hearty: { name: 'Hearty', text: 'You tire more slowly.', col: '#e08a3c', speed: 1.05 }, fresh: { name: 'Fresh', text: 'A spring in your step.', col: '#6fb85a', speed: 1.12 },
  cheerful: { name: 'Cheerful', text: 'Your paws feel like skipping.', col: '#f2a93a', speed: 1.12 }, warm: { name: 'Warm', text: 'No shivers, even in the snow.', col: '#d9486e', speed: 1.04 },
  cool: { name: 'Cool', text: 'Fresh and breezy, even in the heat.', col: '#5fb3dc', speed: 1.04 }, restful: { name: 'Restful', text: 'Sleep on it for a very good dream.', col: '#9a86d0', speed: 1 },
  lucky: { name: 'Lucky fishing', text: 'Fish come sooner and stay longer.', col: '#3f9fa8', speed: 1 }, keeps: { name: 'Keeps you going', text: 'A small lift that lasts all day.', col: '#b8743a', speed: 1.06, hours: 12 },
  favourite: { name: 'Festival favourite', text: 'Everyone smiles at you today.', col: '#c95a9a', speed: 1.12 },
};
/** What a loose slot such as "any herb" is called, and the item whose price and picture stand for it. */
export const LOOSE = {
  leafy: ['something leafy', 'springonion'], milk: ['milk', 'milk'], egg: ['egg', 'egg'], veg: ['any vegetable', 'radish'], fish: ['any fish', 'perch'],
  mushroom: ['any mushroom', 'mushroomlog'], herb: ['any herb', 'mint'], cocoa: ['chocolate or cocoa', 'chocolate'],
};
/** One main colour for everything that can go in a pan. Used by dish pictures and by the cooking scenes. */
export const TINT = {
  springonion: '#8fc45c', radish: '#e4587c', peas: '#7fc24a', potato: '#dcb67c', strawberry: '#e2413f', rhubarb: '#dd6782', cucumber: '#74b65c', tomato: '#e4523a', blueberry: '#5a6fc4', sunflower: '#e8b93c', sweetcorn: '#f6cf4a', watermelon: '#ef5f63',
  carrot: '#f08a3c', wheat: '#e2bf6e', sweetpotato: '#e27f45', mushroomlog: '#c9a27e', cranberry: '#c8323f', pumpkin: '#ef8b2f', leek: '#a9cf7a', winterberry: '#d2384f', snowcabbage: '#d6e8bc', pineapple: '#f4cf4e', chilli: '#dc3a2c', vanilla: '#f1dfa8',
  cherry: '#c92a4a', plum: '#8a4f9e', apple: '#dd4a3a', pear: '#c5cf5a', mango: '#f5a53a', coconut: '#fbf4e4', cocoa: '#6e4327', mint: '#6fc28a', basil: '#4fa04f', thyme: '#7d9e5c', rosemary: '#5f8a5c', lavender: '#a48ad6',
  flour: '#f8ecd4', sugar: '#fffdf8', rice: '#fbf6e6', bread: '#e3b06a', oil: '#efcf4a', chocolate: '#7a4a2c', milk: '#fffaf0', butter: '#fbe08a', cheese: '#f8c84a', egg: '#ffcf52', duckegg: '#ffc24a', goatmilk: '#fff8ea', honey: '#f2a93a',
  minnow: '#a9bcc4', carp: '#d99a55', perch: '#9fb35a', smelt: '#c4d4dc', pike: '#8fa06a', koi: '#f0803c', trout: '#c79a7a', catfish: '#8a8494', eel: '#6f7a72', sardine: '#9db6c8', bream: '#e0a0a0', puffcheek: '#e8cf7a',
  wildgarlic: '#86bf62', morel: '#a77f58', primrose: '#f7e27a', raspberry: '#e0486a', elderflower: '#f8f3da', chanterelle: '#f0ae3c', hazelnut: '#b57f4a', blackberry: '#5c3a6e', penny: '#b98a5c', acorn: '#a9763f', rosehip: '#dc4a35', snowmushroom: '#f3efe6', seaweed: '#4f8f6a',
};

// ------------------------------------------------------------------ the sixty
/** By id. {id,name,station,slots:[{id}|{tag}],effect,kind,colours,topping,tags,desc,crumb,clue,seasons,price} */
export const RECIPES = {};
const parse = (s) => s.split(' ').flatMap((w) => { const [q, n] = w.split('*'), slot = q[0] === '#' ? { tag: q.slice(1) } : { id: q }; return Array(+(n || 1)).fill(slot); });
const slotPrice = (s) => ITEMS[s.id || LOOSE[s.tag][1]].sell;
const priceOf = (total) => Math.round(total * 1.4 + 10);
const seasonOf = (id) => { if (CROPS[id]) return CROPS[id].glass ? null : [CROPS[id].season]; if (TREES[id]) return TREES[id].glass ? null : [TREES[id].season]; if (FISH[id]) return FISH[id].seasons; for (const s in FORAGE) if (FORAGE[s].includes(id)) return [+s]; return null; };
const TASTES = ['fruit', 'veg', 'leafy', 'root', 'nut', 'mushroom', 'fish', 'sea', 'dairy', 'butter', 'cheese', 'herb', 'berry', 'spicy', 'tropical', 'cocoa', 'honey'];
const tastes = (ids) => TASTES.filter((t) => ids.some((id) => ITEMS[id].tags.includes(t)));
/** [id, name, station, ingredients, effect, art kind, colours, topping, extra tags, description, crumb of story, clue] */
const rows = [
  ['honeytoast', 'Honey toast', 'pan', 'bread honey', 'cheerful', 'toast', '#e3b06a #f2a93a #fff1c4', 'honey', 'sweet', 'Golden toast with honey in every corner.', 'The first breakfast we ever made here.', 'bread, and something golden from the hives'],
  ['strawberryjam', 'Strawberry jam', 'jampot', 'strawberry*2 sugar', 'keeps', 'jam', '#d8323c #f0645e #fff3dc', 'berry', 'sweet', 'A jar of early summer in a gingham hat.', 'Grandma licked the spoon when nobody was looking.', 'two red berries of spring, and sugar'],
  ['radishsalad', 'Radish salad', 'bowl', 'radish #leafy', 'fresh', 'salad', '#8fc45c #e4587c #fff6ee', 'radish', '', 'Crisp, pink and a little bit cheeky.', 'Old Tansy says radishes make you brave.', 'a peppery pink root with something leafy'],
  ['potatoleeksoup', 'Potato and leek soup', 'pot', 'potato leek #milk', 'warm', 'soup', '#f3e9c0 #a9cf7a #ffffff', 'leek', 'soup', 'Smooth, pale and warm right down to your paws.', 'Old Tansy left this on the stove for us.', 'milk, a winter stalk and a good brown potato'],
  ['rhubarbcrumble', 'Rhubarb crumble', 'oven', 'rhubarb flour butter sugar', 'cheerful', 'pie', '#e6b566 #dd6782 #fff3d6', 'crumbs', 'sweet baking', 'Sharp underneath, buttery rubble on top.', 'Marla says there is something in her eye.', 'pink sour stalks under flour, butter and sugar'],
  ['gardenomelette', 'Garden omelette', 'pan', '#egg #veg #veg', 'hearty', 'omelette', '#ffd75e #7fc24a #e4523a', 'herbs', '', 'Whatever the garden had, folded in eggs.', 'Fold it quickly and nobody sees the tear.', 'an egg and any two vegetables'],
  ['tomatonoodles', 'Tomato noodles', 'pot', 'tomato flour #egg', 'hearty', 'noodles', '#f6dd9a #e4523a #4fa04f', 'basil', '', 'Wobbly home-made noodles in bright red sauce.', 'One long noodle means one long friendship.', 'noodles from flour and egg, and a red summer crop'],
  ['seasidegrill', 'Seaside grill', 'pan', '#fish sweetcorn', 'lucky', 'grill', '#e6a35c #f6cf4a #7a4a2c', 'corn', '', 'Smoky fish and sweet yellow corn.', 'It tastes like sand between your toes.', 'any fish at all, with yellow summer cobs'],
  ['blueberrypancakes', 'Blueberry pancakes', 'pan', 'blueberry flour #egg #milk', 'cheerful', 'pancakes', '#eebd6c #5a6fc4 #fff1c4', 'blueberry', 'sweet baking', 'A wobbly stack with purple puddles.', 'The first one always goes to the cook.', 'a batter of flour, egg and milk, dotted with blue'],
  ['watermelonice', 'Watermelon ice', 'bowl', 'watermelon sugar', 'cool', 'icecream', '#ef5f63 #7fc24a #ffffff', 'pips', 'sweet', 'Pink ice for very hot paws.', 'We counted the pips. Forty-one!', 'the biggest summer fruit, and sugar'],
  ['pumpkinpie', 'Pumpkin pie', 'oven', 'pumpkin flour #egg sugar', 'hearty', 'pie', '#ef8b2f #e0ae62 #fffaf0', 'cream', 'sweet baking', 'Deep orange, soft as a cushion, gone by morning.', 'We carried that pumpkin home in turns.', 'flour, egg, sugar and a big orange autumn globe'],
  ['mushroomrice', 'Mushroom rice', 'pot', '#mushroom rice butter', 'hearty', 'rice', '#f6e8c4 #b98a5c #7d9e5c', 'mushroom', '', 'Buttery rice that smells of the wood.', 'It smells like rain on leaves.', 'rice, butter and something that grows on logs'],
  ['sweetpotatowedges', 'Sweet potato wedges', 'oven', 'sweetpotato oil #herb', 'hearty', 'wedges', '#ea8a48 #c9622c #5f8a5c', 'herbs', 'baking', 'Crunchy corners, soft orange middles.', 'We raced for the crunchiest corner.', 'a sweet orange root, oil and any herb'],
  ['cranberryscones', 'Cranberry scones', 'oven', 'cranberry flour butter #milk', 'cheerful', 'scones', '#eac07a #c8323f #fff3dc', 'cranberry', 'sweet baking', 'Tall, craggy scones with sharp red jewels.', 'Jam first or butter first? We never agree.', 'sour red autumn berries, flour, butter and milk'],
  ['snowstew', 'Snow stew', 'pot', 'snowcabbage carrot potato', 'warm', 'stew', '#efe6cc #f08a3c #a9cf7a', 'carrot', 'soup', 'A thick white stew for thick white days.', 'The window steamed up and we drew faces.', 'a snowy cabbage, an orange root and a brown one'],
  ['winterberrycocoa', 'Winterberry cocoa', 'teapot', 'winterberry #milk #cocoa', 'warm', 'cocoa', '#7a4a2c #d2384f #fffaf0', 'winterberry', 'sweet drink', 'Dark cocoa with a bright red wink.', 'Two paws round the mug. Always two.', 'warm milk, cocoa and the red berries of the snow'],
  ['fisherschowder', 'Fisher’s chowder', 'pot', '#fish potato #milk', 'lucky', 'soup', '#f6ecd0 #e6a35c #7d9e5c', 'fish', 'soup', 'Creamy, chunky and good for the patient.', 'Nori says the fish listen after this.', 'any fish, a potato and plenty of milk'],
  ['mangococonutrice', 'Mango coconut rice', 'pot', 'mango coconut rice', 'cheerful', 'rice', '#fffaf0 #f5a53a #6fc28a', 'mango', 'sweet', 'Sunshine on sticky rice.', 'It is snowing outside and summer in here.', 'rice with two fruits from the glasshouse trees'],
  ['pineapplecake', 'Pineapple cake', 'oven', 'pineapple flour #egg sugar', 'cheerful', 'cake', '#f0bf5c #f7da5a #d8323c', 'pineapple', 'sweet baking', 'Upside-down cake with sticky golden rings.', 'We turned it over and held our breath.', 'flour, egg, sugar and a spiky yellow fruit'],
  ['honeycake', 'Honey cake', 'oven', 'honey flour #egg butter', 'favourite', 'cake', '#eab054 #f2a93a #fff1c4', 'honey', 'sweet baking', 'Soft, golden and made for a crowd.', 'Fig bowed to this cake. Twice.', 'flour, egg and butter, sweetened by bees'],
  ['cheesetoastie', 'Cheese toastie', 'pan', 'bread cheese', 'hearty', 'sandwich', '#dfa458 #f8c84a #fff1c4', 'cheese', '', 'Long cheesy strings, crisp brown edges.', 'The longest cheese string wins.', 'bread, and the thing Tilly dreams about'],
  ['sunflowerloaf', 'Sunflower loaf', 'oven', 'flour*2 sunflower', 'keeps', 'loaf', '#cf9148 #e8b93c #6b4a30', 'seeds', 'baking', 'A sturdy loaf with a crunchy, seedy hat.', 'Pim hid a slice and forgot where.', 'twice the flour, and seeds from a tall yellow flower'],
  ['carrotcake', 'Carrot cake', 'oven', 'carrot flour #egg sugar', 'cheerful', 'cake', '#d9913f #fff6e4 #f08a3c', 'carrot', 'sweet baking', 'Vegetables, but make it a party.', 'Cake with a carrot in it counts as dinner.', 'flour, egg, sugar and a root that rabbits love'],
  ['lavendertea', 'Lavender tea', 'teapot', 'lavender honey', 'restful', 'tea', '#d8b46a #a48ad6 #fff6e4', 'lavender', 'sweet drink', 'A purple hush in a cup.', 'Listen. Even the kettle is whispering.', 'a sleepy purple herb and a spoon of honey'],
  // ---- thirty-six more of our own
  ['peafritters', 'Pea and mint fritters', 'pan', 'peas mint flour #egg', 'fresh', 'pancakes', '#a9c85c #7fc24a #fff6e4', 'mint', '', 'Little green cakes that pop in your mouth.', 'Popping the pods took all morning.', 'flour, egg, mint and little green pearls of spring'],
  ['wildgarlictoast', 'Wild garlic toast', 'pan', 'bread wildgarlic butter', 'hearty', 'toast', '#e3b06a #86bf62 #fbe08a', 'herbs', '', 'Green butter, crunchy toast, very loud breath.', 'No hugs for an hour. All right, one hug.', 'bread, butter and smelly green leaves from the spring wood'],
  ['goldentoast', 'Golden mushroom toast', 'pan', 'bread chanterelle thyme', 'hearty', 'toast', '#e3b06a #f0ae3c #7d9e5c', 'mushroom', '', 'Summer mushrooms piled high on toast.', 'Quill drew it before he ate it.', 'bread, thyme and golden trumpets from the summer wood'],
  ['springonionpancakes', 'Spring onion pancakes', 'pan', 'springonion flour oil', 'fresh', 'pancakes', '#e9c06a #8fc45c #fff1c4', 'springonion', '', 'Flaky, salty and best torn by paw.', 'Tear it. Never cut it. That is the rule.', 'flour, oil and the quickest green crop of spring'],
  ['bubbleandsnow', 'Bubble and snow', 'pan', 'potato snowcabbage butter', 'warm', 'pancakes', '#e2b45e #d6e8bc #fff6e4', 'leaf', '', 'Plain potato, turned into crispy treasure.', 'It squeaks in the pan. Listen!', 'butter, potato and the white cabbage of winter'],
  ['plumeggybread', 'Plum eggy bread', 'pan', 'plum bread #egg', 'cheerful', 'toast', '#eebd5c #8a4f9e #fff6e4', 'plum', 'sweet', 'Soft eggy bread with sticky hot plums.', 'The plum juice got everywhere. Even ears.', 'bread dipped in egg, and purple summer fruit'],
  ['crispysardines', 'Crispy sardines', 'pan', 'sardine flour oil', 'lucky', 'grill', '#e2ad5c #9db6c8 #7fc24a', 'herbs', '', 'A crunchy silver row, straight from Shell Cove.', 'Best eaten on the pier, feet swinging.', 'flour, oil and the smallest fish of the cove'],
  ['chillicorncakes', 'Chilli corn cakes', 'pan', 'sweetcorn chilli flour', 'warm', 'pancakes', '#f2c24a #dc3a2c #7fc24a', 'chilli', '', 'Sunny little cakes with a hot secret.', 'Blow on it. No, really. Blow on it!', 'flour, yellow cobs and a hot red glasshouse pod'],
  ['creamymorels', 'Creamy morel noodles', 'pot', 'morel flour #egg #milk', 'hearty', 'noodles', '#f4e2ae #a77f58 #7d9e5c', 'mushroom', '', 'Ribbons of noodle in a woodland cream.', 'Morels look like tiny honeycombs. Or hats.', 'flour, egg, milk and the wrinkly mushroom of spring'],
  ['springrice', 'Green spring rice', 'pot', 'peas springonion rice', 'fresh', 'rice', '#f4f0cc #7fc24a #8fc45c', 'peas', '', 'A bowl as green as the first warm day.', 'The whole garden, in one small bowl.', 'rice with two green crops of spring'],
  ['pumpkinsoup', 'Pumpkin soup', 'pot', 'pumpkin #milk rosemary', 'warm', 'soup', '#f0953a #fff6e4 #5f8a5c', 'cream', 'soup', 'Velvet soup the colour of a sunset.', 'We served it in the pumpkin. Very grand.', 'milk, rosemary and a big orange autumn globe'],
  ['hedgerowcompote', 'Hedgerow compote', 'pot', 'blackberry apple sugar', 'cheerful', 'pudding', '#6e3a72 #dd4a3a #fff6e4', 'cream', 'sweet', 'Hot purple fruit, straight from the spoon.', 'Purple paws. We cannot deny it.', 'sugar, a red orchard fruit and dark berries from the wood'],
  ['snowdumplings', 'Snow mushroom dumplings', 'pot', 'snowmushroom flour #leafy', 'warm', 'dumplings', '#fbf3e2 #a9cf7a #e8d8b8', 'leaf', '', 'Plump little parcels with steam inside.', 'We folded them badly and loved them anyway.', 'flour, something leafy and the white mushroom of winter'],
  ['seaweedsoup', 'Seaweed and egg soup', 'pot', 'seaweed #egg rice', 'lucky', 'soup', '#cfe0b4 #4f8f6a #ffcf52', 'seaweed', 'soup sea', 'Silky egg ribbons in a salty green sea.', 'It tastes like a wave saying hello.', 'rice, egg and green ribbons from the shore'],
  ['cucumbermintsalad', 'Cucumber and mint salad', 'bowl', 'cucumber mint', 'cool', 'salad', '#8fcf74 #6fc28a #f6fbe8', 'mint', '', 'Cold, green and crunchier than gossip.', 'I put a slice on each eye. Lovely.', 'a long green summer crop and a cool green herb'],
  ['raspberryfool', 'Raspberry fool', 'bowl', 'raspberry #milk sugar', 'cool', 'icecream', '#f7b9c8 #e0486a #fffaf0', 'raspberry', 'sweet', 'Pink swirls, soft as a pillow.', 'Who are you calling a fool?', 'milk, sugar and soft red berries from the summer wood'],
  ['tropicalbowl', 'Glasshouse fruit salad', 'bowl', 'mango pineapple coconut', 'fresh', 'salad', '#f5a53a #f4cf4e #fbf4e4', 'coconut', 'sweet', 'Three far-away fruits in one happy bowl.', 'Close your eyes and you can hear parrots.', 'three glasshouse fruits: yellow, orange and white'],
  ['vanillaice', 'Vanilla ice cream', 'bowl', 'vanilla #milk sugar', 'cool', 'icecream', '#fbeec4 #f1dfa8 #6b4a30', 'wafer', 'sweet', 'Real vanilla, tiny black specks and all.', 'Lick fast. The sun is winning.', 'milk, sugar and a dark, sweet glasshouse pod'],
  ['hazelpesto', 'Hazelnut pesto', 'bowl', 'basil hazelnut oil', 'keeps', 'jam', '#6fae4c #b57f4a #efcf4a', 'nuts', '', 'A jar of green that makes everything better.', 'We put it on everything. Even carrots.', 'oil, basil and nuts from the autumn wood'],
  ['snowslaw', 'Crunchy snow slaw', 'bowl', 'snowcabbage carrot apple', 'fresh', 'salad', '#e4efd0 #f08a3c #dd4a3a', 'apple', '', 'Winter crunch with a sweet apple snap.', 'Crunch. Sorry. Crunch. What did you say?', 'white cabbage, an orange root and a red orchard fruit'],
  ['applepie', 'Apple pie', 'oven', 'apple*2 flour butter sugar', 'favourite', 'pie', '#e2ad5c #dd4a3a #fff1c4', 'heart', 'sweet baking', 'A proper pie with a heart cut in the lid.', 'The pastry leaf was my idea.', 'two red orchard fruits under flour, butter and sugar'],
  ['cherrytart', 'Cherry tart', 'oven', 'cherry*2 flour butter', 'cheerful', 'tart', '#e2ad5c #c92a4a #ffe9ec', 'cherry', 'sweet baking', 'Shiny red cherries in a crisp case.', 'We saw who could spit the stones furthest.', 'flour, butter and two handfuls of spring orchard fruit'],
  ['pearhazelnutcake', 'Pear and hazelnut cake', 'oven', 'pear hazelnut flour #egg', 'cheerful', 'cake', '#dca65a #c5cf5a #b57f4a', 'nuts', 'sweet baking', 'Soft pears, crunchy nuts, quiet afternoon.', 'It tastes like a blanket.', 'flour, egg, a green orchard fruit and nuts from the wood'],
  ['acornbiscuits', 'Acorn biscuits', 'oven', 'acorn flour butter', 'keeps', 'biscuits', '#d29a54 #a9763f #fff1c4', 'acorn', 'sweet baking', 'Nutty little rounds, each with a stalk.', 'Pim counted them. Then counted them again.', 'flour, butter and what squirrels bury'],
  ['chocolatecake', 'Chocolate cake', 'oven', '#cocoa flour #egg butter', 'favourite', 'cake', '#6f4327 #8a5636 #fff6e4', 'chocolate', 'sweet baking', 'Tall, dark and terribly popular.', 'A small slice. Smaller. No, bigger.', 'flour, egg, butter and something dark and sweet'],
  ['rosehipbuns', 'Rosehip buns', 'oven', 'rosehip flour honey', 'warm', 'scones', '#e3ab5c #dc4a35 #f2a93a', 'glaze', 'sweet baking', 'Sticky buns that blush.', 'Hot buns make very good paw warmers.', 'flour, honey and the red fruit of winter roses'],
  ['tomatotart', 'Tomato and basil tart', 'oven', 'tomato basil flour cheese', 'hearty', 'tart', '#e2ad5c #e4523a #4fa04f', 'basil', 'baking', 'Sweet tomatoes and melty cheese on a crisp base.', 'Eat it outside. It insists.', 'flour, cheese, a red summer crop and its best friend, basil'],
  ['herbtrout', 'Baked herb trout', 'oven', 'trout thyme butter', 'lucky', 'grill', '#d9a878 #7d9e5c #fbe08a', 'herbs', 'baking', 'Brook trout tucked up in thyme and butter.', 'The brook let us borrow this one.', 'butter, thyme and the speckled fish of the brook'],
  ['minttea', 'Fresh mint tea', 'teapot', 'mint honey', 'fresh', 'tea', '#b8d68a #6fc28a #fff6e4', 'mint', 'sweet drink', 'A green cup that wakes up your whiskers.', 'Slurping is allowed. Slurping is polite.', 'honey and the coolest green herb'],
  ['rosehiptea', 'Rosehip tea', 'teapot', 'rosehip honey', 'restful', 'tea', '#e0725a #dc4a35 #fff6e4', 'rosehip', 'sweet drink', 'Rosy, tangy and kind to tired bears.', 'My ears have gone all warm.', 'honey and the red fruit of winter roses'],
  ['elderflowercordial', 'Elderflower cordial', 'teapot', 'elderflower sugar', 'cool', 'drink', '#f3edb8 #f8f3da #8fc45c', 'elderflower', 'sweet drink', 'Summer hedges, poured over ice.', 'It tastes like a hedge in a good mood.', 'sugar and the white lace flowers of the summer wood'],
  ['primrosetea', 'Primrose tea', 'teapot', 'primrose honey', 'restful', 'tea', '#f3dc7a #f7e27a #fff6e4', 'primrose', 'sweet drink', 'Pale yellow tea for the end of the day.', 'I can hear the flowers snoring.', 'honey and the first yellow flowers of the spring wood'],
  ['chillichocolate', 'Fiery hot chocolate', 'teapot', 'chilli #cocoa #milk', 'warm', 'cocoa', '#7a4a2c #dc3a2c #fffaf0', 'chilli', 'sweet drink', 'Smooth first. Then a tiny dragon.', 'Is my fur on fire? It feels lovely.', 'milk, cocoa and a hot red glasshouse pod'],
  ['cranberrychutney', 'Cranberry and pear chutney', 'jampot', 'cranberry pear sugar', 'keeps', 'jam', '#a8323c #c5cf5a #fff1c4', 'cranberry', 'sweet', 'Sharp, sweet and very good with cheese.', 'Open in winter. Think of autumn.', 'sugar, sour red berries and a green orchard fruit'],
  ['gardencheese', 'Garden herb cheese', 'cheesecrock', '#milk #herb', 'keeps', 'cheese', '#fdf6e0 #86bf62 #f3e3b4', 'herbs', '', 'A soft white round rolled in green.', 'Tilly offered me a brass clock for it.', 'milk, and any herb you like'],
  ['honeygoatcheese', 'Honeyed goat’s cheese', 'cheesecrock', 'goatmilk honey', 'keeps', 'cheese', '#fffaf0 #f2a93a #f3e3b4', 'honey', 'sweet', 'Creamy, tangy and a little bit sticky.', 'The goat looked very proud this morning.', 'goat milk and something from the hives'],
];
export const WHERE = { pan: 'In the pan', pot: 'In the pot', bowl: 'In the bowl', teapot: 'In the teapot', oven: 'In the oven', jampot: 'In the jam pot', cheesecrock: 'In the cheese crock' };
for (const [id, name, station, ing, effect, kind, colours, topping, tags, desc, crumb, clue] of rows) {
  const slots = parse(ing), ids = slots.map((s) => s.id || LOOSE[s.tag][1]), price = priceOf(slots.reduce((n, s) => n + slotPrice(s), 0));
  const t = [...new Set([...tags.split(' ').filter(Boolean), ...tastes(ids), kind, effect === 'favourite' ? 'favourite' : '', effect === 'keeps' ? 'keeps' : ''].filter(Boolean))].join(' ');
  defineItems([[id, name, 'dish', price, 0, t, desc]]);
  ITEMS[id].art = { kind, colours: colours.split(' '), topping };
  const seasonal = ids.map(seasonOf).find(Boolean);
  RECIPES[id] = { id, name, station, slots, effect, kind, colours: colours.split(' '), topping, desc, crumb, clue: `${WHERE[station]}: ${clue}.`, seasons: seasonal || [0, 1, 2, 3], glass: ids.some((q) => (CROPS[q] || TREES[q])?.glass), price };
}
defineItems([['muddle', 'Muddle Pudding', 'dish', 20, 0, 'pudding muddle', 'Nobody knows what is in it. Nori adores it.']]);
ITEMS.muddle.art = { kind: 'muddle', colours: ['#b58a6a', '#8fc45c', '#e4587c'], topping: 'swirl' };
export const MUDDLE = { id: 'muddle', name: 'Muddle Pudding', effect: null, kind: 'muddle', desc: ITEMS.muddle.desc, crumb: 'It wobbled at me. I wobbled back.', clue: 'Anywhere: things that have never met before.' };

// ------------------------------------------------------------------ the twelve families
const T = (id, ...t) => t.some((q) => ITEMS[id].tags.includes(q));
const all = (l, ...t) => l.every((id) => T(id, ...t)), any = (l, ...t) => l.some((id) => T(id, ...t)), num = (l, ...t) => l.filter((id) => T(id, ...t)).length;
const has = (l, id) => l.includes(id);
const SAVOURY = ['veg', 'mushroom', 'fish', 'herb', 'spicy', 'egg', 'cheese', 'dairy', 'oil', 'nut', 'grain'], SUGARY = ['sugar', 'honey', 'chocolate', 'cocoa', 'vanilla'];
const savoury = (l) => all(l, ...SAVOURY) && !l.some((id) => SUGARY.includes(id));
/** Tried from top to bottom. base: ingredients that never appear in the name unless nothing else does. */
export const FAMILIES = [
  { id: 'toast', name: 'Something on toast', stations: ['pan'], effect: 'cheerful', kind: 'toast', base: ['bread'], fits: (l) => has(l, 'bread'), noun: 'Toast', desc: 'Everything is better on toast.', crumb: 'Butter side up. Every time, please.', clue: 'In the pan: bread, with anything at all on top.', eg: ['bread', 'tomato'] },
  { id: 'pancakes', name: 'Any pancakes', stations: ['pan'], effect: 'cheerful', kind: 'pancakes', base: ['flour', 'egg', 'duckegg', 'milk', 'goatmilk', 'sugar', 'butter'], fits: (l) => has(l, 'flour') && any(l, 'egg', 'milk') && any(l, 'fruit', 'veg', 'nut', 'mushroom', 'sweet', 'cocoa', 'herb', 'spice') && !any(l, 'fish'), noun: 'Pancakes', desc: 'A warm stack with a filling of your own.', crumb: 'Mine looks like a cloud. Yours looks like Alder.', clue: 'In the pan: flour, an egg or milk, and your favourite filling.', eg: ['flour', 'egg', 'raspberry'] },
  { id: 'grill', name: 'Fish and vegetable grill', stations: ['pan', 'oven'], effect: 'lucky', kind: 'grill', base: ['oil', 'butter'], fits: (l) => any(l, 'fish') && num(l, 'veg', 'mushroom') > 0 && savoury(l) && !has(l, 'flour'), noun: 'Grill', desc: 'Fresh fish and something green, hot from the grill.', crumb: 'Smoke in our fur and smiles on our faces.', clue: 'Pan or oven: any fish with any vegetable.', eg: ['perch', 'carrot'] },
  { id: 'cake', name: 'Any cake', stations: ['oven'], effect: 'cheerful', kind: 'cake', base: ['flour', 'egg', 'duckegg', 'sugar', 'butter', 'milk', 'goatmilk'], fits: (l) => has(l, 'flour') && any(l, 'egg') && any(l, 'fruit', 'nut', 'sweet', 'cocoa', 'spice') && !any(l, 'fish', 'mushroom', 'cheese'), noun: 'Cake', desc: 'A cheerful sponge with your own idea inside.', crumb: 'I only wanted to check the middle.', clue: 'In the oven: flour, an egg and something sweet.', eg: ['flour', 'egg', 'plum'] },
  { id: 'pie', name: 'Any pie or loaf', stations: ['oven'], effect: 'hearty', kind: 'pie', base: ['flour', 'butter', 'oil', 'egg', 'duckegg', 'milk', 'goatmilk', 'sugar'], fits: (l) => has(l, 'flour') && l.length > 1, noun: (l) => (any(l, 'fruit', 'veg', 'fish', 'mushroom') ? 'Pie' : 'Loaf'), desc: 'Flaky, golden and full of good things.', crumb: 'Steam came out of the little hole. Choo choo!', clue: 'In the oven: flour, with any filling you like.', eg: ['flour', 'leek'] },
  { id: 'supper', name: 'Any hot supper', stations: ['pan', 'oven'], effect: 'hearty', kind: 'skewers', base: ['oil', 'butter', 'milk', 'goatmilk'], fits: (l) => savoury(l) && !has(l, 'flour') && !has(l, 'rice') && num(l, 'veg', 'mushroom', 'egg', 'cheese', 'fish') > 0, noun: 'Supper', desc: 'A hot, honest plateful after a long day.', crumb: 'We ate it standing up. It was that good.', clue: 'Pan or oven: savoury things that like each other.', eg: ['tomato', 'potato'] },
  { id: 'ricebowl', name: 'Any rice bowl', stations: ['pot'], effect: 'hearty', kind: 'rice', base: ['rice', 'milk', 'goatmilk', 'sugar', 'butter', 'oil'], fits: (l) => has(l, 'rice') && l.some((id) => id !== 'rice'), noun: (l) => (savoury(l.filter((id) => id !== 'sugar')) && !has(l, 'sugar') ? 'Rice' : 'Rice Pudding'), desc: 'A steaming bowl with whatever you found.', crumb: 'I found a carrot shaped like a boot.', clue: 'In the pot: rice, with nearly anything.', eg: ['rice', 'carrot'] },
  { id: 'soup', name: 'Any soup', stations: ['pot'], effect: 'warm', kind: 'soup', base: ['milk', 'goatmilk', 'butter', 'oil', 'flour', 'egg', 'duckegg'], fits: (l) => savoury(l) && num(l, 'veg', 'mushroom') > 0, noun: 'Soup', desc: 'Soup is a hug you can eat with a spoon.', crumb: 'Blow, sip, sigh. That is how soup works.', clue: 'In the pot: any vegetable with something savoury.', eg: ['carrot', 'tomato'] },
  { id: 'salad', name: 'Any salad', stations: ['bowl'], effect: 'fresh', kind: 'salad', base: ['oil'], fits: (l) => any(l, 'veg', 'mushroom') && l.every((id) => T(id, 'veg', 'mushroom', 'fruit', 'herb', 'nut', 'cheese', 'oil', 'egg', 'spicy', 'bread') && !SUGARY.includes(id)), noun: 'Salad', desc: 'Crunchy, bright and picked this morning.', crumb: 'A ladybird came too. We put her back.', clue: 'In the bowl: any vegetable with other fresh things.', eg: ['tomato', 'cucumber'] },
  { id: 'sundae', name: 'Any fruit sundae', stations: ['bowl'], effect: 'cool', kind: 'icecream', base: ['milk', 'goatmilk', 'sugar', 'butter'], fits: (l) => any(l, 'fruit') && all(l, 'fruit', 'sweet', 'milk', 'nut', 'cocoa', 'spice', 'butter', 'herb', 'flower'), noun: 'Sundae', desc: 'Cold fruit, a tall glass and a long spoon.', crumb: 'Brain freeze! Worth it. Brain freeze!', clue: 'In the bowl: fruit, with something sweet or creamy.', eg: ['plum', 'milk'] },
  { id: 'tea', name: 'Any tea', stations: ['teapot'], effect: 'restful', kind: 'tea', base: ['milk', 'goatmilk', 'honey', 'sugar'], fits: (l) => any(l, 'herb', 'flower', 'fruit', 'cocoa', 'spice', 'spicy') && all(l, 'herb', 'flower', 'fruit', 'cocoa', 'spice', 'spicy', 'sweet', 'milk'), noun: (l) => (any(l, 'cocoa') ? 'Cocoa' : 'Tea'), desc: 'A pot of something warm and a quiet chair.', crumb: 'Pinky out. Oh. We do not have pinkies.', clue: 'In the teapot: herbs, flowers or fruit, any way you like.', eg: ['thyme', 'mint'] },
  { id: 'jam', name: 'Any jam', stations: ['jampot'], effect: 'keeps', kind: 'jam', base: ['sugar', 'honey'], expect: 2, fits: (l) => num(l, 'fruit') > 1 && (has(l, 'honey') || has(l, 'sugar')) && all(l, 'fruit', 'sweet', 'spice', 'spicy', 'herb', 'flower', 'nut'), noun: 'Jam', desc: 'A whole season, saved in one small jar.', crumb: 'We wrote the label in our best writing.', clue: 'In the jam pot: two lots of fruit and something sweet.', eg: ['plum', 'plum', 'sugar'] },
];
const FAM = Object.fromEntries(FAMILIES.map((f) => [f.id, f]));
export const family = (id) => FAM[id];
// ---- names such as "Perch and Sweetcorn Grill"
const SHORT = { peas: 'Pea', sunflower: 'Sunflower', mushroomlog: 'Mushroom', carp: 'Carp', trout: 'Trout', koi: 'Koi', bream: 'Bream', vanilla: 'Vanilla', duckegg: 'Duck Egg', morel: 'Morel' };
const shortName = (id) => SHORT[id] || ITEMS[id].name.replace(/(^|[ -])\w/g, (c) => c.toUpperCase());
const rank = (id) => (T(id, 'fish') ? 0 : T(id, 'mushroom') ? 1 : T(id, 'herb') ? 7 : T(id, 'veg') ? 2 : T(id, 'fruit') ? 3 : T(id, 'nut') ? 4 : T(id, 'cocoa', 'spice', 'flower') ? 5 : T(id, 'cheese', 'egg', 'honey') ? 6 : 8);
const order = (l) => l.slice().sort((a, b) => rank(a) - rank(b) || (a < b ? -1 : a > b ? 1 : 0));
const and = (a) => a.join(' and ');
function familyName(f, l) {
  const plain = l.filter((id) => !f.base.includes(id)), pool = [...new Set(plain.length ? plain : l.filter((id) => id !== f.base[0]))], noun = typeof f.noun === 'function' ? f.noun(l) : f.noun;
  const herbs = pool.filter((id) => T(id, 'herb')), mains = pool.filter((id) => !herbs.includes(id)); let show = mains.slice(0, 2), tail = '', head = '';
  if (!show.length) show = herbs.slice(0, 2); else if (herbs.length) { if (show.length === 1 && herbs.length === 1) tail = ' with ' + shortName(herbs[0]); else head = 'Herby '; }
  if (!show.length) show = [l.find((id) => id !== f.base[0]) || l[0]];
  if (plain.filter((id) => !T(id, 'herb')).length > Math.max(f.expect || 1, show.length)) head = 'Big ' + head;
  return head + and(show.map(shortName)) + ' ' + noun + tail;
}
/** Item object for a family dish id such as grill~perch~sweetcorn. */
function familyItem(id) {
  const [p, ...l] = id.split('~'), f = FAM[p]; if (!f || l.length < 2 || l.some((q) => !ITEMS[q])) return null;
  const sum = l.reduce((n, q) => n + ITEMS[q].sell, 0), shop = l.every((q) => ITEMS[q].buy > 0); let sell = priceOf(sum); if (shop) sell = Math.min(sell, l.reduce((n, q) => n + ITEMS[q].buy, 0));
  const noun = typeof f.noun === 'function' ? f.noun(l) : f.noun, sweet = l.some((q) => SUGARY.includes(q) || (T(q, 'fruit') && T(q, 'sweet'))) && !savoury(l), show = l.filter((q) => !f.base.includes(q)), tint = [...new Set(show.length ? show : l)].map((q) => TINT[q] || '#e3b06a');
  const kind = p === 'supper' ? (any(l, 'egg') ? 'omelette' : any(l, 'fish') ? 'grill' : num(l, 'root') === num(l, 'veg') && l.length > 1 && any(l, 'oil', 'butter') ? 'wedges' : 'skewers') : noun === 'Loaf' ? 'loaf' : noun === 'Cocoa' ? 'cocoa' : f.kind;
  const base = { toast: '#e3b06a', pancakes: '#eebd6c', cake: '#e6b25c', pie: '#e2ad5c', ricebowl: '#fbf6e6' }[p], colours = [...(base ? [base] : []), ...tint, '#fff6e4', '#f3e3b4'].slice(0, 3);
  const tags = [...new Set([sweet ? 'sweet' : '', ['cake', 'pie'].includes(p) || p === 'pancakes' ? 'baking' : '', p === 'soup' ? 'soup' : '', p === 'tea' ? 'drink' : '', p === 'jam' ? 'keeps' : '', ...tastes(l), kind].filter(Boolean))];
  return { id, name: familyName(f, l), cat: 'dish', sell, buy: 0, tags, desc: f.desc, family: p, parts: l, art: { kind, colours, topping: l[0] } };
}
for (const f of FAMILIES) registerResolver(f.id, familyItem);

// ------------------------------------------------------------------ matching
const NOT_FOOD = new Set(['birchbark', 'feather', 'pinecone', 'mistletoe']);
/** Can this go in a pan? */
export function edible(key) { const it = item(key); return ['crop', 'pantry', 'fish', 'herb'].includes(it.cat) || ['duckegg', 'goatmilk', 'honey'].includes(it.id) || (it.cat === 'forage' && !NOT_FOOD.has(it.id)); }
const slotFits = (s, id) => (s.id ? s.id === id : T(id, s.tag));
/** Can the ingredients fill every slot, one each? */
export function fills(slots, ids) {
  if (slots.length !== ids.length) return false;
  const go = (i, left) => { if (i === slots.length) return true; for (let k = 0; k < left.length; k++) if (slotFits(slots[i], left[k]) && left.indexOf(left[k]) === k && go(i + 1, left.filter((_, q) => q !== k))) return true; return false; };
  return go(0, ids);
}
const byStation = {}; for (const r of Object.values(RECIPES)) (byStation[r.station] ??= []).push(r);
for (const l of Object.values(byStation)) l.sort((a, b) => b.slots.filter((s) => s.id).length - a.slots.filter((s) => s.id).length);
export const recipesFor = (station) => byStation[station] || [];
/** The heart of it. keys: item keys, 2 to 5. → {type:'exact'|'family'|'muddle', id: recipe or family id, key: item id of the dish, recipe} */
export function match(station, keys) {
  const ids = keys.map(baseId);
  for (const r of recipesFor(station)) if (fills(r.slots, ids)) return { type: 'exact', id: r.id, key: r.id, recipe: r };
  for (const f of FAMILIES) if (f.stations.includes(station) && f.fits(ids)) return { type: 'family', id: f.id, key: [f.id, ...order(ids)].join('~'), recipe: f };
  return { type: 'muddle', id: 'muddle', key: 'muddle', recipe: MUDDLE };
}
/** The same things in another station: helps a player who has the right idea in the wrong pot. */
export function otherStation(station, keys) { const ids = keys.map(baseId); for (const s of ['pan', 'pot', 'bowl', 'teapot', 'oven', 'jampot', 'cheesecrock']) if (s !== station) { const r = recipesFor(s).find((q) => fills(q.slots, ids)); if (r) return r; } return null; }
/** Lovely crops make a Lovely dish: the average quality of what can have a quality. */
export function dishQuality(keys) { const l = keys.filter((k) => ['crop', 'herb', 'forage'].includes(item(k).cat)); return l.length ? Math.floor(l.reduce((n, k) => n + qualityOf(k), 0) / l.length + 0.01) : 0; }
/** Something grown, found or caught rather than bought. */
export const homemade = (key) => { const it = item(key); return !(it.buy > 0); };
/** Extra portions are for home-grown cooking: any home-grown thing in an exact recipe, or at least half the value of a family dish. */
export function stretches(m, keys) { if (m.type === 'exact') return keys.some(homemade); const v = (k) => item(k).sell, t = keys.reduce((n, k) => n + v(k), 0); return keys.filter(homemade).reduce((n, k) => n + v(k), 0) >= t * 0.5; }
/** Which recipe or family does a dish belong to? */
export function dishInfo(key) { const id = baseId(key); if (RECIPES[id]) return RECIPES[id]; const f = FAM[id.split('~')[0]]; if (f) return f; return id === 'muddle' ? MUDDLE : null; }
export const slotName = (s) => (s.id ? item(s.id).name.toLowerCase() : LOOSE[s.tag][0]);
export const slotIcon = (s) => s.id || LOOSE[s.tag][1];
export const TOTAL = Object.keys(RECIPES).length;

/** Overnight work that makes a cupboard item instead of a dish: what goes in, what comes out for each. */
export const GRIND = { wheat: ['flour', 4], sunflower: ['oil', 8], cocoa: ['chocolate', 4] };
export const CURDLE = { milk: ['cheese', 1], goatmilk: ['cheese', 1] };
