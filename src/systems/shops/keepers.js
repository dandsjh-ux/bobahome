// The look, voice and buying habits of every shop. Lines are twelve words or fewer.
import { item, hasTag, baseId } from '../../data/items.js';
const cat = (k) => item(k).cat, any = (k, ...t) => t.some((q) => hasTag(k, q));
const DISH = ['dish', 'drink', 'food', 'meal', 'preserve', 'bake'];
export const isDish = (k) => DISH.includes(cat(k)) || any(k, 'dish');
const DRESS = new Set(['key']);
/** Never offered for sale over a counter. */
export const canSell = (k) => item(k).sell > 0 && !DRESS.has(cat(k)) && !hasTag(k, 'key');

export const SHOPDATA = {
  market: {
    name: 'Night market', keeper: 'fig', acc: '#8A5AA8', acc2: '#4B3672', tint: '#F1E6F6', deco: 'stars', emblem: 'lantern',
    buys: (k) => ['dish', 'food', 'fruit', 'fish'].includes(cat(k)) || any(k, 'sweet'), buysText: 'The market buys anything good to eat, especially on a stick.',
    hello: { any: ['Step up, step up! Supper on a stick!', 'Everything tastes better after dark.', 'Mind the moths. They were here first.', 'A lantern for the lady? A lantern for the gentleman?', 'I also take applause.'], summer: ['Warm night, cold ice. Perfect harmony!'], evening: ['The night is young! I am nearly as young!'] },
    bought: ['Magnificent choice!', 'The crowd goes wild!', 'Bravo! Enjoy it under the stars.'], sold: ['Sold! Take a bow!', 'It will be gone in one song.'], away: 'Back after this song!',
  },
  bakery: {
    acc: '#C4607A', acc2: '#93405A', tint: '#FBE6E3', deco: 'gingham', emblem: 'bun',
    buys: (k) => isDish(k) || any(k, 'fruit', 'grain', 'egg', 'dairy', 'milk', 'honey', 'baking', 'bread'), buysText: 'Marla buys dishes, fruit, grain, eggs, milk and honey.',
    hello: {
      any: ['Wipe your paws. Then come in properly.', 'You look hungry. You always look hungry.', 'Bread is on the left. Compliments go on the right.', 'Stand up straight. The buns are watching.', 'I kept a warm one back. Tell nobody.', 'Quick now, the oven will not wait. Neither will I.', 'Flour, sugar, sense. I sell two of those.'],
      morning: ['Up early? Good. The bread is still singing.', 'First loaf out at four. I have been waiting.'], evening: ['Nearly closing. Take the last bun and hush.', 'The ovens are cooling. So am I. Come in.'],
      wet: ['Shake yourself outside. This is a dry shop.', 'Rain makes good soup weather. Get some bread.'], snow: ['Shut that door! You will chill the dough.', 'Snow on your ears again. Come by the oven.'],
      spring: ['Rhubarb is up. I am almost cheerful.'], summer: ['Too hot to bake. I baked anyway.'], autumn: ['Pumpkins everywhere. I count that as good manners.'], winter: ['Eat more in winter. That is not advice, it is rules.'],
    },
    bought: ['Sensible. Eat it while it is warm.', 'Good choice. I would have told you otherwise.', 'There. Do not squash it on the way home.', 'Hm. You have taste. Do not let it spread.'],
    sold: ['Clean, ripe, honest. I will take it.', 'That will be a pie by four o’clock.', 'Not bad. That is high praise from me.'], poor: ['Short of buttons? Sell me some fruit instead.', 'Come back later. The bun will wait. Probably.'],
    away: 'Gone to shout at the miller. Leave buttons in the jar.', closed: 'The dough is asleep and so am I.',
  },
  thatch: {
    acc: '#8F6A3C', acc2: '#6A4B27', tint: '#F6E9D0', deco: 'planks', emblem: 'mallet',
    buys: (k) => cat(k) === 'material' || any(k, 'wood'), buysText: 'Oswin buys wood, stone, ore and anything you can build with.',
    hello: {
      any: ['Welcome. The door is ninety centimetres wide. I checked.', 'Measure twice. Then measure me a cup of tea.', 'I have drawn your house again. From memory.', 'Mind the shavings. They are sorted by size.', 'A good beam never argues. I like beams.', 'You are four minutes early. Or I am late.', 'I dreamt about dovetail joints. Lovely night.'],
      morning: ['Good morning. The spirit level is in a good mood.'], evening: ['I work best at night. Fewer elbows about.'],
      wet: ['Good rain. It tests the roofs for me.'], snow: ['Eleven centimetres of snow. Twelve by lunch.'],
      spring: ['Wood swells in spring. So does ambition.'], summer: ['Dry timber, long evenings. Perfect building weather.'], autumn: ['Autumn wood is the straightest. I love autumn.'], winter: ['Winter is for joinery. And thick socks.'],
    },
    bought: ['Sound stuff. I tapped every piece.', 'Counted twice. It is all there.', 'Carry it level, please.'], sold: ['Excellent grain. I will put it to use.', 'Weighed it. Weighed it again. Agreed.'], poor: ['No hurry. The plans will keep.', 'A little short. Buttons, I mean. Not you.'],
    away: 'On a roof. Prices are pencilled on the wall.', closed: 'Tools down at eight. Even hammers need rest.',
  },
  seed: {
    acc: '#D9803A', acc2: '#A85A20', tint: '#FBEBD2', deco: 'leaves', emblem: 'sprout',
    buys: (k) => (cat(k) === 'crop' && !any(k, 'sapling')) || cat(k) === 'seed' || cat(k) === 'flower' || any(k, 'nut') || k === 'compost', buysText: 'Pim buys every crop, plus seeds, nuts and flowers.',
    hello: {
      any: ['Hello-hello-hello! Seeds? Seeds! Yes! Seeds!', 'I hid the good ones. I forget where. Look about!', 'Plant it, water it, eat it, plant it again!', 'Two jars fell. Now it is a mystery mix!', 'I can talk faster if you are in a hurry.', 'Did you see a walnut? No? Forget I asked.', 'Everything here wants to be bigger. Like me!'],
      morning: ['Best planting hour! Go go go! Buy first, then go!'], evening: ['I have had eleven acorn coffees. Hello!'],
      wet: ['Free watering! The sky is doing our jobs!'], snow: ['Leeks love this! I do not love this! Brrr!'],
      spring: ['Spring! Spring! It is actually spring!'], summer: ['Sunflowers! Taller than Alder! Nearly!'], autumn: ['Nut season. I am trying to stay calm.'], winter: ['Winter seeds are tough. Tiny. Tough. Like me!'],
    },
    bought: ['Yes! Good! Water them! Tell me everything!', 'In the ground by lunch! I believe in you!', 'Lovely lovely lovely. Off you go. Come back!'], sold: ['Look at that! LOOK at it! Wow!', 'I will not eat it all. I will eat some.'], poor: ['Oh! Not enough! Radishes are cheap! Try radishes!'],
    away: 'Looking for a thing I hid. Help yourself!', closed: 'Shh. The seeds are asleep. I am not.',
  },
  woolly: {
    acc: '#8F78B8', acc2: '#69549A', tint: '#EFE7F7', deco: 'knit', emblem: 'yarn',
    buys: (k) => any(k, 'soft') || k === 'fluff' || k === 'wool' || cat(k) === 'flower' || k === 'feather', buysText: 'Juniper buys wool, soft fluff, feathers and flowers for dye.',
    hello: {
      any: ['That scarf is brave. I mean that kindly. Mostly.', 'I dreamt you wore yellow. We must talk.', 'Colours are only feelings that sat still.', 'You have good shoulders. Your sleeves disagree.', 'Touch everything. The wool gets lonely.', 'I would not wear it. But you might.', 'Two bears, one jumper. I have seen it work.'],
      morning: ['The light is honest now. Sorry in advance.'], evening: ['Everything looks better by lamplight. Even stripes.'],
      wet: ['Wet fur and wool. Hm. Drip over there.'], snow: ['At last. Proper scarf weather.'],
      spring: ['Blossom pink is back. I never left it.'], summer: ['Straw hats. Because the sun has no taste.'], autumn: ['Rust, plum, moss. The trees copied me.'], winter: ['Wear two. Nobody ever regretted a second jumper.'],
    },
    bought: ['It chose you. I only watched.', 'Yes. Now you look like yourself.', 'Better. Much better. I am being generous.'], sold: ['So soft. I may need a moment.', 'This will be a sleeve by Tuesday.'], poor: ['Wool is patient. So am I.'],
    away: 'Asleep in the yarn. Please choose quietly.', closed: 'The needles are resting. So are my eyes.',
  },
  dock: {
    acc: '#3F8F86', acc2: '#2A6A64', tint: '#DFF1EE', deco: 'waves', emblem: 'float',
    buys: (k) => cat(k) === 'fish' || cat(k) === 'shell' || any(k, 'fish', 'sea', 'shell'), buysText: 'Nori buys every fish and shell at full price.',
    hello: {
      any: ['Ribbit! I mean, good day! Ribbit!', 'The water says hello. It says it wetly.', 'Fish of the day? All of them!', 'Mind the puddle. That one is mine.', 'I smell pudding. Is it a muddled one?', 'No bait needed. Our fish are just nosy.', 'Sit, dangle your feet, forget the time.'],
      morning: ['Trout rise early. So do I. We gossip.'], evening: ['Dusk! The big ones are putting their teeth in.'],
      wet: ['RAIN! Is it not PERFECT?', 'Best day of the week! Drip drip drip!'], snow: ['Cut a round hole. Sing into it. Fish come.'],
      spring: ['Tadpoles everywhere. I know them all by name.'], summer: ['Warm mud between the toes. Bliss.'], autumn: ['Eels in the rain. Wriggly poetry.'], winter: ['Ice! Water that has decided to stay!'],
    },
    bought: ['Strong as a lily stem! Stronger!', 'Lovely stuff! Get it wet soon!'], sold: ['Ooh, a wiggly one! Paid in full!', 'What a beauty! Straight on the ice!', 'I will tell the others you said hello.'], poor: ['Catch one fish. Sell me one fish. Easy!'],
    away: 'Under the dock. Shout loudly. Or splash.', closed: 'Listening to the frogs. Some are cousins.',
  },
  soak: {
    acc: '#5E93B5', acc2: '#3F6C8C', tint: '#E1EFF6', deco: 'bubbles', emblem: 'steam',
    buys: (k) => any(k, 'herb', 'honey') || k === 'honey' || (isDish(k) && any(k, 'tea', 'restful', 'drink')) || k === 'elderflower' || k === 'rosehip', buysText: 'Clementine buys herbs, honey, elderflower and rosehips for the tea.',
    hello: {
      any: ['Mm. You made it. No rush now.', 'The water is warm. It is always warm.', 'Put your worries in the basket. I wash them.', 'Somebody sneezed last spring. Nothing else has happened.', 'Breathe in. Now breathe out. Very good.', 'Time is only hot water with a clock on.', 'A bird sat on me this morning. We both enjoyed it.'],
      morning: ['Early steam is the softest steam.'], evening: ['Lamps lit. Water glowing. Stay a while.'],
      wet: ['Rain on hot water. The best music there is.'], snow: ['Snow on your nose, warm to your toes.'],
      spring: ['Petals in the pool again. I leave them.'], summer: ['Hot bath, hot day. Trust me. It works.'], autumn: ['A leaf floated by. I named it Gerald.'], winter: ['Winter is why hot water was invented.'],
    },
    bought: ['Slowly now. It is not a race.', 'Mm. Good.'], sold: ['Smells like a quiet afternoon.', 'The teapot thanks you.'], poor: ['Buttons come. Buttons go. Steam is free.'],
    away: 'In the pool. The jar knows the prices.', closed: 'The water is resting. It was a long day.',
  },
  nook: {
    acc: '#6B7FA8', acc2: '#4A5C82', tint: '#EAE6D8', deco: 'paper', emblem: 'book',
    buys: (k) => cat(k) === 'forage' || any(k, 'mushroom') || k === 'wildseeds', buysText: 'Quill buys anything found in the wood, for his studies.',
    hello: {
      any: ['Ah! Bears! Or is it Thursday? Both, perhaps!', 'Mind the pile. And that pile. And the pile.', 'I had a question for you! It has gone.', 'My glasses! Have you seen them? Ah. On my nose.', 'Everything is interesting if you squint!', 'I have named a beetle after you. Small, but noble.', 'Knowledge! Also biscuits. The biscuits are older.'],
      morning: ['Good evening! No? Morning? Splendid either way!'], evening: ['Reading by lamp again. One more chapter. Or nine.'],
      wet: ['Snails today! Forty-one so far! Record!'], snow: ['No two snowflakes match. I am still checking.'],
      spring: ['Morels! Primroses! I must sit down!'], summer: ['A jay dropped a feather and an opinion.'], autumn: ['Penny buns under the oaks! Run! Carefully!'], winter: ['Pine cones close in the damp. Clever things!'],
    },
    bought: ['Marvellous! Write that down! I will write it down!'], sold: ['Oh, look at its little gills!', 'Superb! I shall label it at once!', 'I have never seen this one! Since Tuesday!'], poor: ['Learning is free! Late fees are also free!'],
    away: 'Following a beetle. Back by the end of it.', closed: 'The books are dreaming. Please turn pages softly.',
  },
  curios: {
    acc: '#B86A86', acc2: '#8C4763', tint: '#F8E6EA', deco: 'stars', emblem: 'key',
    buys: (k) => any(k, 'shiny') || ['oldbrick', 'seaglass', 'pearl', 'starfish', 'crystal', 'feather', 'acorn'].includes(baseId(k)) || cat(k) === 'gift', buysText: 'Tilly buys old bricks, shiny things and presents nobody wanted.',
    hello: {
      any: ['Down here. No, lower. Hello.', 'Look with your eyes. Buy with your buttons.', 'It is not old. It is experienced.', 'That chair belonged to a duke. Or a duck.', 'I never cheat. I round up very neatly.', 'Is that cheese I smell? Just asking.', 'Small shop. Small keeper. Enormous bargains.'],
      morning: ['First customer gets my second-best smile.'], evening: ['Late buyers pay the same. I tried otherwise.'],
      wet: ['Umbrellas are extra. Everything is extra.'], snow: ['Stamp your feet. Not near the teacups.'],
      spring: ['Spring cleaning! Theirs, not mine. Hence the stock.'], summer: ['Everything must go! Eventually. At full price.'], autumn: ['A squirrel tried to sell me my own nuts.'], winter: ['Gifts for everybody. Prices for you.'],
    },
    bought: ['Sold! No, wait. Yes. Sold.', 'It will look taller at your house.', 'A pleasure. Do not count your change.'], sold: ['Hm. I suppose. I LOVE it. I suppose.', 'Into the good drawer with you.'], poor: ['No buttons? We could discuss cheese.'],
    away: 'Inside the clock. Do not wind it.', closed: 'Shut. The mouse needs her four hours.',
  },
  barnyard: {
    acc: '#7E8F4B', acc2: '#5A6A31', tint: '#EEF1DA', deco: 'hay', emblem: 'horseshoe',
    buys: (k) => cat(k) === 'animal' || any(k, 'leafy', 'root', 'grain') || k === 'egg' || k === 'milk' || k === 'feed', buysText: 'Alder buys eggs, milk, wool, leafy greens, roots and grain.',
    hello: {
      any: ['Oh. Hello. I will just stand behind this post.', 'Um. You can come in. If you like.', 'The hens said you were kind. So.', 'Sorry. My antlers are in the bunting again.', 'I practised a greeting. This is not it.', 'They like slow hands. Yours are good.', 'I made a bench. It is for you. Bye.'],
      morning: ['Everyone is fed. I had some too. By accident.'], evening: ['They sleep standing up. I do as well.'],
      wet: ['The ducks are very happy. That helps.'], snow: ['I knitted the goat a hat. She ate it.'],
      spring: ['Lambs. I cried a bit. Only a lot.'], summer: ['Too bright. I found a good shadow.'], autumn: ['Carrots are in. I may be smiling.'], winter: ['Deep straw. Warm noses. I like winter.'],
    },
    bought: ['Oh. Thank you. They will thank you too.', 'That is a good amount. Well done.'], sold: ['They grew that? You must be gentle.', 'Thank you. I will share it out.'], poor: ['Pay when you can. Oh. I am told not.'],
    away: 'Behind the barn. Too many people today.', closed: 'They are asleep. I am whispering this sign.',
  },
  post: {
    acc: '#C0563A', acc2: '#8F3A24', tint: '#FBE9DE', deco: 'airmail', emblem: 'stamp',
    buys: (k) => cat(k) === 'flower' || cat(k) === 'gift' || (isDish(k) && any(k, 'keeps', 'jam', 'preserve')), buysText: 'Maple buys flowers, jams and little gifts to send on.',
    hello: {
      any: ['Sorry! Sorry I am late! Wait, I am here!', 'Is it still today? Oh good. Sorry!', 'Your letter is on top! Or underneath! Sorry!', 'I ran the whole way. Twice. Forgot the bag.', 'Stamps, string, apologies. What do you need?', 'I sorted everything by smell this morning!', 'That parcel was not leaking when I got it.'],
      morning: ['Morning post! Yesterday’s morning, but still!'], evening: ['Last collection was at five! Sorry! Quick!'],
      wet: ['Only a little soggy! The ink runs. So do I!'], snow: ['I sledged the parcels! Then I sledged into the well!'],
      spring: ['Seed packets rattle all the way up the lane!'], summer: ['Postcards! Everyone is somewhere lovely! Except me!'], autumn: ['I raced a leaf. The leaf won.'], winter: ['Mittens on. Now I cannot open anything.'],
    },
    bought: ['It is on its way! Nearly! Almost!', 'Tomorrow morning! I promise! Probably seven!'], sold: ['How lovely! Somebody will cry! Nicely!'], poor: ['Oh no, sorry! Is it my fault? Sorry!'],
    away: 'Out delivering! Sorry! Back soon! Sorry!', closed: 'Closed! Sorry! Post goes in the slot! Sorry!',
  },
};
/** Pick a line that suits the hour and weather, never the same twice running. n: how often this shop was greeted. */
export function greeting(G, id, n) {
  const h = SHOPDATA[id].hello, t = G.time, extra = [...(h[['spring', 'summer', 'autumn', 'winter'][t.season]] || []), ...(t.min < 600 ? h.morning || [] : t.min > 1050 ? h.evening || [] : []), ...(t.wet ? h.wet || [] : t.weather === 'snow' ? h.snow || [] : [])];
  if (n % 2 && extra.length) return extra[Math.floor(n / 2) % extra.length];
  return h.any[Math.floor(n / 2) % h.any.length];
}
