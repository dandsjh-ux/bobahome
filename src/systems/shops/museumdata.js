// The Nook's little museum: ninety-three exhibits, each with a label in Professor Quill's own words.
import { CROPS, TREES, FISH, FORAGE, HERBS, FLOWERS, FLOWER_COLOURS } from '../../data/items.js';
import { PLOTS } from '../../world/layout.js';
export const LABELS = {
  springonion: 'First up every spring. It has never once been late.', radish: 'Small, red and cross. The perfect vegetable.', peas: 'Each pod holds a family. They all look alike.', potato: 'Found by digging. Loved by everyone. Suspicious of light.',
  strawberry: 'Wears its seeds on the outside, like brave little buttons.', rhubarb: 'A vegetable that got into the pudding by mistake and stayed.', cucumber: 'Mostly water. It is very relaxed about this.', tomato: 'I say fruit. Marla says vegetable. We no longer discuss it.',
  blueberry: 'My tongue was blue for a week. Purely for research.', sunflower: 'Turns to face the sun. I tried it too and walked into a shelf.', sweetcorn: 'Four hundred and six kernels. I counted. Twice.', watermelon: 'So heavy that Oswin built it a special shelf.',
  carrot: 'The pointy end goes down. I learned this slowly.', wheat: 'Listen closely. It sounds like the sea.', sweetpotato: 'Not a potato. It gets letters for them all the same.', mushroomlog: 'Grows on a log, thinks about nothing, tastes wonderful.',
  cranberry: 'Bounces! I dropped one on purpose. Then eleven more.', pumpkin: 'I am told it is not a chair. I disagree.', leek: 'Wears more layers than Juniper does.', winterberry: 'Bright red in white snow, so that robins can find it.',
  snowcabbage: 'Crunches exactly like a footstep in fresh snow.', pineapple: 'Armour outside, sunshine inside. I admire that in a fruit.', chilli: 'I licked it. The rest of the page is blank.', vanilla: 'A plain brown pod that smells like every birthday.',
  cherry: 'Always arrives in pairs. Never likes to travel alone.', plum: 'The colour of a very good evening.', apple: 'Has a star inside if you cut it sideways. Truly!', pear: 'Ripe for nine minutes. Be ready.', mango: 'The stone is most of it. The rest is joy.', coconut: 'It has a face. I say good night to it.', cocoa: 'Bitter beans that dream of being a drink.',
  mint: 'Sniff it. There! You are awake now.', basil: 'Tomatoes ask after it constantly.', thyme: 'I always have a little thyme. Ha! I have waited years.', rosemary: 'For remembering. I forget what, exactly.', lavender: 'Clementine gave me this. I slept through Tuesday.',
  tulip: 'A cup that only ever holds rain and bees.', daisy: 'Closes at dusk. Sensible flower.', poppy: 'Folded in the bud like a crumpled letter.', pansy: 'It looks as though it is about to say something.', rose: 'I bowed. It seemed the right thing to do.', cosmos: 'Leans on the wind and never falls over.', aster: 'The name means star. It has earned it.', snowdrop: 'Pushes up through snow with its head politely lowered.',
  minnow: 'Very small. It asked me to write “sleek”.', carp: 'Older than my desk and much calmer.', perch: 'Striped like a pair of good pyjamas.', smelt: 'Smells of cucumber. I am not making this up!', pike: 'Grinned at me. I did not grin back.', koi: 'It glows. I turned the lamp off and read by it.',
  trout: 'Has spots so the light through leaves can hide it.', catfish: 'Whiskers finer than mine. I am a little jealous.', eel: 'Tied itself in a knot. Untied itself. Took a bow.', sardine: 'Never seen alone. This one is on holiday.', bream: 'Silver as a new spoon.', puffcheek: 'It holds its breath when it is shy. So do I.',
  wildgarlic: 'You will smell this shelf before you see it.', morel: 'Looks like a sponge that went to university.', primrose: 'The first yellow of the year. I always say thank you.', birchbark: 'Peels like paper. I wrote my shopping list on it.',
  raspberry: 'Hollow, so that you can wear them on your claws.', elderflower: 'A hundred tiny stars on one umbrella.', chanterelle: 'Gold, frilly, and smells faintly of apricots.', feather: 'The jay said I could keep it. I think.',
  hazelnut: 'Pim visits this shelf daily. It is locked.', blackberry: 'It fought me. I won. My jacket did not.', penny: 'As round and brown as a good bun.', acorn: 'An oak tree, folded very small.',
  pinecone: 'Shuts when it rains. A better forecast than mine.', rosehip: 'What roses do when nobody is looking.', snowmushroom: 'Hard to find. I sat on it. That is how.', mistletoe: 'Please stop kissing under exhibit seventy.', seaweed: 'It was a nice colour when wet. Trust me.',
  cockle: 'Forty-two ribs, all perfectly spaced. Show-off.', scallop: 'It swims by clapping. By CLAPPING!', whelk: 'Hold it to your ear. That is not the sea. That is you.', seaglass: 'The sea spent fifty years rubbing off the sharp bits.', starfish: 'Five arms, no plans.', pearl: 'An oyster got a bit of sand and made the best of it.',
};
export const TALES = {
  orchard: 'A story about ladders and the last apple.', garden: 'A story about a gate that stayed locked.', bees: 'A story hummed, mostly, by bees.', stable: 'A story with a pony in it. The best kind.', workshop: 'A story about somebody who fixed things.', pond: 'A story told very quietly, beside water.',
  barn: 'A story that still smells of hay.', coop: 'A story in which a hen is right.', long: 'A story about one very long row.', stony: 'A story with heavy lifting in it.', glass: 'A story about growing the wrong thing in the right place.', bramble: 'A story with scratches.', sunny: 'A story about something enormous.', well: 'A story that goes down a long way.',
};
const kinds = (l) => l.map((id) => ({ id }));
export const WINGS = [
  { id: 'field', name: 'Fields', icon: 'carrot', things: kinds(Object.keys(CROPS)) },
  { id: 'orchard', name: 'Trees', icon: 'apple', things: kinds(Object.keys(TREES)) },
  { id: 'garden', name: 'Garden', icon: 'tulip_pink', things: [...kinds(HERBS), ...FLOWERS.map(([id, name]) => ({ id, name, pic: id + '_' + ['pink', 'white', 'red', 'purple', 'red', 'pink', 'blue', 'white'][FLOWERS.findIndex((f) => f[0] === id)], any: FLOWER_COLOURS.map(([c]) => `${id}_${c}`) }))] },
  { id: 'water', name: 'Water', icon: 'carp', things: kinds(Object.keys(FISH)) },
  { id: 'wood', name: 'Wood', icon: 'penny', things: kinds([...Object.values(FORAGE).flat(), 'seaweed']) },
  { id: 'shore', name: 'Shore', icon: 'scallop', things: kinds(['cockle', 'scallop', 'whelk', 'seaglass', 'starfish', 'pearl']) },
  { id: 'tales', name: 'Stories', icon: 'feather', things: PLOTS.filter((p) => TALES[p.id]).map((p) => ({ id: 'tale_' + p.id, tale: p.id, name: p.name })) },
];
export const TOTAL = WINGS.reduce((n, w) => n + w.things.length, 0);
/** Gifts at each step. furn: list of words to look for in the furniture catalogue; the first match is given. */
export const STEPS = [
  { n: 5, title: 'Five exhibits!', text: 'Quill gives you three ribbons and a very warm pawshake.', ribbons: 3 },
  { n: 15, title: 'Fifteen exhibits!', text: 'Quill found a sprinkler in a drawer. He thought it was a hat.', items: { sprinkler1: 1 } },
  { n: 30, title: 'Thirty exhibits!', text: 'The Nook bought a second lamp. You get the first one’s worth.', ribbons: 4, buttons: 300 },
  { n: 50, title: 'Fifty exhibits!', text: 'Quill opens the crystal cabinet and lets you choose. You choose two.', items: { crystal: 2 }, ribbons: 5 },
  { n: 80, title: 'Eighty exhibits!', text: 'There is a queue at the door. Quill has never seen a queue.', items: { sprinkler2: 1 }, ribbons: 6, buttons: 800 },
  { n: TOTAL, title: 'The museum is complete!', text: 'Every shelf is full. Quill cried on the guest book. He says thank you.', ribbons: 20, buttons: 2500, items: { pearl: 1, crystal: 2 } },
];

// ------------------------------------------------ one book a week
/** Story books. Three pages each, original, short enough for bedtime. */
export const BOOKS = [
  { id: 'teapot', title: 'The Teapot Who Went to Sea', by: 'A. Kettle', col: '#5E93B5', pages: ['A teapot lived on a high shelf and dreamed of waves. One night the river rose, the shelf tipped, and off she floated.', 'She met a duck, a cork and a storm. In the storm she did the only thing she knew. She kept something warm.', 'It was a very small, very wet mouse. They came home together. The teapot never minded the shelf again, because now there was somebody to tell.'] },
  { id: 'slowest', title: 'The Slowest Race', by: 'O. Tortoise', col: '#7E8F4B', pages: ['Every year the snails of Mossy Lane held a race. It took so long that they brought lunch, supper and a tent.', 'One year the leader stopped at a dandelion. “You will lose!” cried the crowd. “Look at it, though,” he said.', 'So they all looked. The race is still not finished. Everyone who was there says it was the best one.'] },
  { id: 'moonladder', title: 'A Ladder for the Moon', by: 'Fennel Dew', col: '#69549A', pages: ['The moon was lonely, so a beaver built a ladder. It had nine hundred rungs, and he measured every one.', 'At the top he found he had forgotten the biscuits. The moon laughed so hard that it went thin.', 'That is why it shrinks and grows. Every month it remembers the biscuits, and every month it feels better.'] },
  { id: 'umbrella', title: 'Mr Pom and the Borrowed Umbrella', by: 'Lettie Puddle', col: '#C4607A', pages: ['Mr Pom borrowed an umbrella and meant to give it back. But it rained on Monday, and on Tuesday, and all of June.', 'By then the umbrella had a name. It had its own hook, its own towel and a birthday.', 'So Mr Pom gave back the only fair thing. He invited its owner to live next door, and they shared the hook.'] },
  { id: 'bear', title: 'The Bear Who Could Not Whistle', by: 'M. Bramley', col: '#8F6A3C', pages: ['There was a bear who could not whistle. He tried with grass, with bottles and with his cheeks full of plums.', 'One morning his friend was lost in thick fog. He could not whistle, so he sang. He sang badly and very loudly.', 'She followed the awful noise all the way home. “Never learn to whistle,” she said. He never did.'] },
  { id: 'lamp', title: 'The Lamplighter’s Night Off', by: 'Wick Halfpenny', col: '#D9803A', pages: ['The lamplighter had not slept for a year. So the village told her to stay in bed, and said they would manage.', 'At dusk nobody could reach the lamps. So each house put a candle in the window, and the lane was brighter than ever.', 'She saw it from her pillow. In the morning she bought a shorter ladder and taught everyone how.'] },
  { id: 'sock', title: 'One Sock', by: 'J. Loom', col: '#8F78B8', pages: ['A sock lost its pair in the wash and set out to find it. It asked a glove. The glove was also looking.', 'They looked behind the stove, under the stairs and inside a cat. Weeks passed. They got quite good at looking.', 'They never found the others. But a sock and a glove hang on that line every Sunday, and nobody would call them odd.'] },
  { id: 'gardenwall', title: 'The Wall That Wanted a Door', by: 'Stone Percy', col: '#867C74', pages: ['An old wall was proud of keeping things out. It kept out goats, wind and one very determined badger.', 'Then a child sat on the far side and told it stories. The wall could not see her face. It wanted to.', 'A wall cannot walk, but it can let go of a brick. It let go of forty. Now the garden has a door, and the badger comes to tea.'] },
  { id: 'cloud', title: 'The Cloud in the Attic', by: 'Drizzle Finch', col: '#7CBFE0', pages: ['A small cloud got in through the skylight and could not get out. It rained on the photographs, then said sorry.', 'The family gave it a bucket and a nice view. On hot days it sat over their beds. Everyone slept beautifully.', 'In spring they opened the skylight. It went, and it came back every August. It always knocked first.'] },
  { id: 'soupstone', title: 'The Very Good Spoon', by: 'T. Tock', col: '#B86A86', pages: ['A mouse found a spoon and swapped it for a hat. She swapped the hat for a kite, and the kite for a boat.', 'She swapped the boat for a house, and the house for a hill with a view. She was the richest mouse alive.', 'At supper there was soup, and nothing to eat it with. She walked back down and asked, very politely, for the spoon.'] },
  { id: 'goose', title: 'The Goose Who Went North', by: 'Skein & Daughter', col: '#93405A', pages: ['All the geese flew south. One goose had left the kettle on, so she flew north instead.', 'She found the pond frozen, the reeds silver and the stars so close they hummed. Nobody had ever told her.', 'In spring she told the others. They said it sounded cold. “Yes,” said the goose, smiling. “It was the best kind.”'] },
  { id: 'button', title: 'How Buttons Became Money', by: 'Prof. Quill', col: '#6B7FA8', pages: ['Long ago the village used cheese as money. It worked well in winter and very badly in July.', 'One day a coat burst at the market. Buttons rolled everywhere. Everyone picked them up and politely queued to return them.', 'The tailor said, “Keep one each, and owe me a kindness.” They passed the kindnesses round. We have been passing them round ever since.'] },
  { id: 'echo', title: 'The Echo at Number Nine', by: 'Hollow Heath', col: '#3F8F86', pages: ['The new house had an echo. If you said “hello”, it said “hello”. If you said “go away”, it said “stay”.', 'It was not a very good echo. It said “bless you” before you sneezed. It asked how your day had been.', 'After a while the family stopped shouting to test it. They just talked. It turned out that was all it had been waiting for.'] },
  { id: 'winterbee', title: 'The Bee in the Mitten', by: 'Clover Hum', col: '#C98A1E', pages: ['A bee fell asleep in a mitten in October. In December somebody put the mitten on, very gently, and felt it buzz.', 'She wore just one mitten all winter. Her left paw was cold until March. She told everyone it was the fashion.', 'In April the bee flew out, looked at her, and did a small dance. Bees use dances to tell each other where the good things are.'] },
];
/** Cookery books lend a recipe instead. */
export const COOKBOOKS = [['One Pan, No Tears', '#C4607A'], ['Soups for Shy Evenings', '#7E8F4B'], ['The Generous Biscuit', '#D9803A'], ['Ninety Things to Do with an Egg', '#C98A1E'], ['Puddings I Have Loved', '#93405A'], ['Tea, and What Goes Beside It', '#3F8F86'], ['The Badger Bakes Again', '#8F6A3C'], ['Leftovers of Distinction', '#69549A']];

// ------------------------------------------------ gossip at the Long Soak
/** Two or three hints a neighbour. The first is about what they love. */
export const GOSSIP = {
  marla: ['Marla hums when there is rhubarb crumble. Actually hums.', 'Marla likes fruit and butter. She calls it “stock”.'],
  oswin: ['Give Oswin hardwood and he strokes it like a cat.', 'Oswin keeps a drawer of oak wedges. He visits it.'],
  pim: ['Pim once hid a whole sunflower loaf. Then ate the map.', 'Pim adores nuts. And seeds. And talking about them.'],
  juniper: ['Juniper sleeps on soft fluff. She says it is research.', 'Anything soft, anything shiny. That is Juniper’s heart.'],
  nori: ['Nori dreams about Muddle Pudding. The muddlier the better.', 'Nori likes fish and shells. And puddles, but those spill.'],
  clementine: ['My own favourite? Lavender tea. You are kind to ask.', 'I am fond of herbs and fruit. They float so nicely.'],
  quill: ['Quill loves anything he has never seen. Bring him something new.', 'Quill gets giddy about shells and mushrooms.'],
  tilly: ['Tilly pretends old bricks are worthless. She has forty.', 'Leave cheese near Tilly. Come back. No cheese.'],
  alder: ['Alder blushes at carrot cake. All the way up the antlers.', 'Alder likes leafy things. He says thank you to them.'],
  maple: ['Blueberry pancakes are the only thing Maple is early for.', 'Maple likes sweet things and flowers. She sneezes happily.'],
  tansy: ['Tansy has eaten radish salad every spring for ninety years.', 'Tansy likes greens and flowers. She chews both the same way.'],
  fig: ['Fig weeps for honey cake. Real tears. Well, fairly real.', 'Fig likes anything sweet or shiny. Or feathery.'],
};
export const BATH_TALK = [
  [['bo', 'My toes have gone to heaven.'], ['ba', 'Your toes are on my tail.']], [['ba', 'I can hear my fur relaxing.'], ['bo', 'It sounds like a crumpet.']], [['bo', 'Shall we live in here?'], ['ba', 'The sofa would float.']],
  [['ba', 'Count the bubbles with me.'], ['bo', 'One. Lots. Done.']], [['bo', 'If I fall asleep, hold my ear.'], ['ba', 'Which one?'], ['bo', 'The floppy one. Obviously.']], [['ba', 'Today was a good one.'], ['bo', 'It still is.']],
  [['bo', 'Do you think fish do this for fun?'], ['ba', 'I think fish do only this.']], [['ba', 'We should bring biscuits next time.'], ['bo', 'I brought one. It is soup now.']], [['bo', 'I am eighty per cent bath.'], ['ba', 'And twenty per cent yawn.']],
];
export const BATH_SEASON = [[['ba', 'A petal landed on your nose.'], ['bo', 'I am keeping it.']], [['bo', 'Look. First star.'], ['ba', 'Make a wish. Quietly.']], [['ba', 'The leaves are taking a bath too.'], ['bo', 'Shove up, leaves.']], [['bo', 'Snow on my head. Soup below.'], ['ba', 'Best weather in the world.']]];
export const TEAS = [
  { id: 'mint', name: 'Mint tea', price: 6, col: '#a9d59a', note: 'Clears the head. Clears the ears as well.', line: 'My ears feel taller.' },
  { id: 'honey', name: 'Honey and hot water', price: 8, col: '#f3c566', note: 'Simple. Golden. Good for hums.', line: 'Hmmmm. That was me. Humming.' },
  { id: 'lavender', name: 'Lavender tea', price: 10, col: '#c3aee6', note: 'Clementine’s favourite. Tastes like a nap.', line: 'I can taste purple.' },
  { id: 'rosehip', name: 'Rosehip and orange', price: 9, col: '#ef9a7c', note: 'Bright and a bit cheeky.', line: 'It is like drinking a sunrise.' },
  { id: 'cocoa', name: 'Bathside cocoa', price: 12, col: '#a8734f', note: 'With a marshmallow boat.', line: 'I ate the boat. Sorry, sailors.' },
];
