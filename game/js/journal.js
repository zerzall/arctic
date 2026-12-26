// Her journal: every place worth finding, a riddle for those she has not seen, and for the others a picture she took there,
// a few words, and the keepsake she brought away. It is kept in the browser, so it is still there the next day.
import { clamp } from './world.js';

const KEY = 'starbough-journal', $ = id => document.getElementById(id);

/** name: [what is said of it before she has been there, what she writes of it, what she brings home]. In the order of the pages. */
const CHAPTERS = {
  'Highbough': {
    'Highbough': ['Cross any bridge from the landing deck.', 'A whole town that never touches the ground. Everyone waves.', 'A coil of honest rope'],
    'The Town Hall': ['In the middle of town, up a few steps, under the bell.', 'There is a map on the table. They all drew it together.', 'A brass bell clapper'],
    'The Great Library': ['The long bridge from the hearth deck goes into the biggest tree in town.', 'Three floors of books inside a living tree. It smells of rain and paper.', 'A pressed leaf bookmark'],
    'The Quiet Room': ['Under the library there is a room that is on no map. One of the shelves has a draught behind it.', 'Somebody read here for years and told nobody.', 'A key without a door'],
    'The Mosque of Highbough': ['Step aboard the Lacewing at the landing, or take the lift at the end of the highest bridge, to where the clouds stop.', 'Cedar, coloured glass and quiet. I stayed longer than I meant to.', 'A string of olive-wood beads'],
  },
  'Under the boughs': {
    'Underbough Glade': ['Walk down the ramp until your feet find grass.', 'Looking up, the town is only lanterns between the leaves.', 'A lantern seed'],
    'Lantern bridge': ['Where the first path meets the wide river.', 'High in the middle, so that boats can pass. I waited for one.', 'A smooth river stone'],
    'The Rootwell': ['The library has a cellar the size of a chapel, and its door is among the roots.', 'The oldest roots in town, and they are still growing.', 'A knot of old root'],
    'The Threeways Tree': ['One trunk, three doors, north of the glade on the eastern path.', 'You go in by one door and always leave by another.', 'A three-sided acorn'],
    'The Hollow Way': ['The western path does not go round this tree. It goes through.', 'My steps sounded as if somebody walked beside me.', 'A curl of silver bark'],
    'The Elder Tree': ['East, where the short path ends. It was old when the others were seeds.', 'I put my hand on it. It was warm.', 'A drop of amber'],
    'Silverveil Falls': ['Follow the sound of water north until you cannot hear yourself.', 'It turns to mist before it lands.', 'A bottle of falling water'],
  },
  'Off the path': {
    'The Listening Stones': ['Seven of them, west of the river. Stand close to each one.', 'Seven stones, seven notes. I did not imagine it.', 'A humming pebble'],
    'The Field of Wishes': ['In the west, small lights hang over the grass. Each belongs to somebody.', 'I added one. I will not write down what it was.', 'An unlit wish'],
    'The Fallen Giant': ['Far in the west a tree lay down, and now the path runs along the inside of it.', 'Longer inside than it looks from outside.', 'A ring of a thousand years'],
    'Gloamcap Hollow': ['Go east where it stays dark at noon. The mushrooms see to the light.', 'They dimmed when I spoke and came back when I was still.', 'A glowing gill'],
    'The Winding Tree': ['In the east a hollow tree has a stair inside. Climb until there is a balcony.', 'I lost count of the steps, then of the turns.', 'A stair nail, worn thin'],
  },
  'Stone and water': {
    'Emberdeep': ['Take the bridge from the garden deck into the mountain, and follow the music.', 'Lamps, spice and drums, with a whole mountain for a roof.', 'A pinch of ember spice'],
    'The Singing Stone': ['Deep in the cave town the crystals stand in a circle and hold one note.', 'The band tunes to it. So does everybody else.', 'A sliver of crystal'],
    'The Violet Grotto': ['Behind the cave town a passage climbs. Take the side that glows.', 'Violet all the way down, like standing in dusk.', 'A violet shard'],
    'The Falls Lookout': ['A passage out of the mountain ends in daylight and spray.', 'The falls from the side, close enough to touch the wind.', 'A feather, still wet'],
    'The Broken Ring': ['There is a ring of stone in the lake. You will need a boat.', 'It is the top of something, and the rest is under the water.', 'A green copper coin'],
    'The Drowned Hall': ['At the Broken Ring the stairs do not stop at the water.', 'Dry, blue and very quiet. Fish go by above the ceiling.', 'A bell that rings under water'],
    'The Fallen Moon': ['Something round came down in the far north-west wood, and the trees grew back round it.', 'Warm on one side. It only opens for the dark.', 'A flake of moon'],
    'The Room of Stars': ['Come back to the Fallen Moon by night, and bring something to join the stars with.', 'Whoever lived here missed the sky, so they made one.', 'A star chart that moves'],
  },
  'Up and up': {
    'The Skymother': ['North, near the falls, stands the greatest tree of all. There is a way in at her foot.', 'I could not see the top, even from inside.', 'A cone as big as a drum'],
    'The Falls Window': ['Climb inside the Skymother until there is an opening full of spray.', 'The whole waterfall in one round window.', 'A rainbow in a jar'],
    'The Long Bough': ['High in the Skymother one branch goes out over everything. Walk to its end.', 'It sways a little. I sat down for the last part.', 'A leaf longer than my arm'],
    'The Breathing Hollow': ['Drop a feather at the foot of one hollow tree and it falls upwards.', 'The tree breathes out, and up you go.', 'A feather that will not fall'],
    'The Painted Room': ['Half way up the breathing tree, step out of the light.', 'Handprints from floor to ceiling, and one the size of mine.', 'A pot of old blue paint'],
    'The Nest Above the Clouds': ['Let the light in the Breathing Hollow carry you all the way.', 'Only sky, and the ringed giant, and me.', 'A shell from a very large egg'],
  },
  'Pearlwater': {
    'Pearlwater': ['Not in the valley at all. The Swallow on the landing deck knows the way.', 'Sand, and no trees over my head. I had forgotten how big the sky is.', 'A pocketful of white sand'],
    'The Listening Shell': ['Out at Pearlwater, a shell the size of a house lies on the beach. Step inside and be quiet.', 'It does not sound like the sea. It sounds like someone remembering it.', 'A curl of mother-of-pearl'],
    'The Snailshell Light': ['The lighthouse at Pearlwater was grown, not built. The way up goes round the outside.', 'Three times round and there is only blue.', 'A spare lamp wick'],
    'The Sea Door': ['On the west beach of Pearlwater the waves have cut a door in the rock.', 'I walked through it both ways, to be sure.', 'A stone with a hole in it'],
    'The Starfish Pools': ['Out on the western rocks at Pearlwater the sea leaves its small things behind. Go back at night.', 'A whole town in each one, and nobody minds the tide.', 'A star that let go by itself'],
    'Old Puffer': ['Stand on the eastern rocks at Pearlwater and count to thirteen.', 'It got me. Everyone on the island says it always does.', 'A very wet sock'],
    'The Last Palm': ['From the north-east tip of Pearlwater a bar of sand runs out under the water. It is only knee deep.', 'One tree, one island, and exactly enough shade for me.', 'A coconut that rattles'],
  },
};
/** Which places each of the townspeople can tell her about. */
export const KNOWS = {
  Osk: ['Highbough', 'Pearlwater', 'The Town Hall', 'Underbough Glade'], Maren: ['The Great Library', 'The Elder Tree', 'The Skymother'], Ilva: ['Emberdeep', 'Gloamcap Hollow', 'The Rootwell'], Dorrin: ['Underbough Glade', 'Lantern bridge', 'The Broken Ring'],
  Sefa: ['The Listening Stones', 'The Winding Tree', 'The Hollow Way'], Teo: ['The Breathing Hollow', 'The Nest Above the Clouds', 'The Fallen Moon'], Fenna: ['The Town Hall', 'The Threeways Tree', 'Silverveil Falls'], Odo: ['Emberdeep', 'The Mosque of Highbough', 'The Singing Stone'],
  Alder: ['The Fallen Moon', 'The Room of Stars', 'The Broken Ring', 'The Fallen Giant'], Wren: ['The Hollow Way', 'The Field of Wishes'], Pela: ['The Mosque of Highbough', 'Silverveil Falls'], Juno: ['The Painted Room', 'The Threeways Tree'],
  Halden: ['The Quiet Room', 'The Rootwell'], Nell: ['The Quiet Room', 'The Skymother', 'The Falls Window'], Pim: ['Lantern bridge', 'The Elder Tree', 'The Great Library'], Sorrel: ['The Field of Wishes', 'The Listening Stones'], Bram: ['The Long Bough', 'The Nest Above the Clouds'],
  Lio: ['The Fallen Giant', 'The Listening Stones', 'The Hollow Way'], Isa: ['The Drowned Hall', 'The Broken Ring'], Nadim: ['The Nest Above the Clouds', 'The Long Bough'], Samira: ['Silverveil Falls', 'The Falls Window'], Hollis: ['The Singing Stone', 'The Violet Grotto', 'The Falls Lookout'], Ansa: ['The Falls Lookout', 'The Violet Grotto'],
  Wenna: ['The Listening Shell', 'Old Puffer', 'The Snailshell Light', 'The Last Palm', 'The Starfish Pools', 'The Sea Door'], Joss: ['The Violet Grotto', 'Gloamcap Hollow'], Oona: ['The Singing Stone'], Tolly: ['The Falls Lookout', 'The Winding Tree'], Tamsin: ['Highbough', 'The Great Library'], Aurelia: ['Silverveil Falls', 'The Field of Wishes'],
};
/** What her finds are worth: how many it takes, and what comes to her. */
export const GIFTS = [[1, 'A glow moth joins you. Ask people for hints, and it will lead the way.'], [10, 'A second moth joins you, a blue one.'], [20, 'Two more moths have come. At night you hardly need a lamp.'], [38, 'All your moths have turned to gold.']];

export function createJournal(names, { onOpen, onLead, moths }) {
  const pages = Object.entries(CHAPTERS).map(([title, list]) => [title, Object.entries(list).map(([name, [riddle, words, thing]]) => ({ name, riddle, words, thing }))]);
  const by = new Map(pages.flatMap(([, list]) => list).map(p => [p.name, p]));
  for (const name of names) if (!by.has(name)) { const p = { name, riddle: 'Nobody has said much about this one.', words: '', thing: 'A small stone' }; by.set(name, p); pages.at(-1)[1].push(p); }
  const book = { found: {}, told: {}, lead: null }; // found: name -> { shot, at }; told: name -> who gave the hint
  try { const kept = JSON.parse(localStorage.getItem(KEY)); if (kept?.found) Object.assign(book, kept); } catch { /* a new book, then */ }
  for (const n of Object.keys(book.found)) if (!by.has(n)) delete book.found[n];
  if (book.lead && (!by.has(book.lead) || book.found[book.lead])) book.lead = null;
  function keep() {
    try { localStorage.setItem(KEY, JSON.stringify(book)); } catch {
      try { localStorage.setItem(KEY, JSON.stringify({ ...book, found: Object.fromEntries(Object.entries(book.found).map(([n, f]) => [n, { at: f.at }])) })); } catch { /* no room at all: it lasts as long as the page */ }
    }
  }
  const many = () => Object.keys(book.found).length, all = by.size;
  const make = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  const count = () => { $('count').textContent = `${many()} of ${all} places found`; };

  function page(p) {
    const got = book.found[p.name], who = book.told[p.name], e = make('li', '', got ? 'got' : '');
    const plate = make('div', '', 'plate');
    if (got?.shot) { const i = new Image(); i.src = got.shot; i.alt = `${p.name}, as she saw it`; plate.append(i); } else plate.append(make('span', got ? '✦' : '?'));
    const text = make('div');
    text.append(make('h3', got || who ? p.name : 'Not found yet'), make('p', got ? p.words : p.riddle));
    if (got) text.append(make('p', p.thing, 'thing'));
    else if (who) {
      text.append(make('p', `${who} told you about it.`, 'thing'));
      const b = make('button', book.lead === p.name ? 'The moth is leading' : 'Follow the moth'); b.setAttribute('aria-pressed', String(book.lead === p.name));
      b.addEventListener('click', () => { lead(book.lead === p.name ? null : p.name); fill(); });
      text.append(b);
    }
    e.append(plate, text);
    return e;
  }
  function fill() {
    const n = many(), next = GIFTS.find(([k]) => n < k), body = $('pages');
    $('sum').textContent = `${n} of ${all} places found. ${next ? `${next[0] - n} more until the next gift.` : 'You have been everywhere.'}`;
    body.replaceChildren(...pages.map(([title, list]) => {
      const part = make('section'), ul = make('ul');
      part.append(make('h2', `${title}, ${list.filter(p => book.found[p.name]).length} of ${list.length}`), ul);
      ul.append(...list.map(page));
      return part;
    }));
  }
  let open = false;
  function show(on) {
    if (on === open) return;
    open = on;
    if (on) { fill(); $('pages').scrollTop = 0; }
    document.body.classList.toggle('reading', on);
    $('journal').inert = !on;
    onOpen(on);
    if (on) $('shut').focus({ preventScroll: true });
  }
  function lead(name) { book.lead = name; keep(); onLead(name); }
  $('journal').inert = true;
  $('shut').addEventListener('click', () => show(false));
  for (const id of ['book', 'count']) $(id).addEventListener('click', () => show(!open));
  count();
  moths(many()); onLead(book.lead);

  let shoot = null, wait = 0;
  const small = document.createElement('canvas'); small.width = 360; small.height = 270;
  return {
    get open() { return open; }, show, lead, known: () => Object.keys(book.found), page: name => by.get(name), led: () => book.lead,
    /** She has found a place. Gives back what to say about it. */
    find(name) {
      if (book.found[name] || !by.has(name)) return null;
      book.found[name] = { at: Date.now() };
      shoot = name; wait = 1.1;
      if (book.lead === name) lead(null);
      keep(); count(); moths(many());
      const gift = GIFTS.find(([k]) => k === many());
      return { thing: by.get(name).thing, gift: gift?.[1], done: many() === all };
    },
    /** Take the picture that is due, just after one has been drawn. */
    after(canvas, dt, may) {
      if (!shoot || (wait -= dt) > 0 || !may) return;
      const w = canvas.width, h = canvas.height, cut = Math.min(w, h * 4 / 3), high = cut * 3 / 4;
      try {
        small.getContext('2d').drawImage(canvas, (w - cut) / 2, clamp((h - high) * 0.42, 0, h), cut, high, 0, 0, small.width, small.height);
        if (book.found[shoot]) { book.found[shoot].shot = small.toDataURL('image/jpeg', 0.74); keep(); }
      } catch { /* no picture, but the page is there */ }
      shoot = null;
    },
    /** Something `who` can tell her: a place she has not found, from those they know of, or any other. */
    hint(who, knows = []) {
      const open_ = n => by.has(n) && !book.found[n], own = knows.filter(open_), fresh = own.filter(n => !book.told[n]);
      const rest = [...by.keys()].filter(n => open_(n) && !book.told[n]), pick = fresh[0] || (own.length ? own[Math.floor(Math.random() * own.length)] : rest[Math.floor(Math.random() * rest.length)] || [...by.keys()].find(open_));
      if (!pick) return null;
      book.told[pick] ||= who;
      lead(pick);
      return by.get(pick);
    },
  };
}
