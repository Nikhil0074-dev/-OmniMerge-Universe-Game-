/**
 * Core/DataModels/Element.js
 * Base data model for all elements across all game modes.
 */

export class Element {
  constructor({ id, name, emoji, category, rarity, description, mode, tags = [] }) {
    this.id           = id;
    this.name         = name;
    this.emoji        = emoji;
    this.category     = category;
    this.rarity       = rarity;
    this.description  = description;
    this.mode         = mode;
    this.tags         = tags;
    this.discoveredAt = null;
    this.mergeCount   = 0;
  }
  discover(ts = Date.now()) { this.discoveredAt = ts; }
  isDiscovered() { return this.discoveredAt !== null; }
  toJSON() { return { id: this.id, discoveredAt: this.discoveredAt, mergeCount: this.mergeCount }; }
  fromJSON(d) {
    if (d.discoveredAt) this.discoveredAt = d.discoveredAt;
    if (d.mergeCount)   this.mergeCount   = d.mergeCount;
  }
}

// ── Genesis Elements ─────────────────────────────────────────────────────────
const G = (id, name, emoji, category, rarity, description) =>
  new Element({ id, name, emoji, category, rarity, description, mode: 'genesis' });

export const GENESIS_ELEMENTS = {
  // Primal
  earth:         G('earth',        'Earth',         '🌍', 'primal',        'BASIC',     'The foundation of all matter. Solid, enduring, eternal.'),
  water:         G('water',        'Water',         '💧', 'primal',        'BASIC',     'Source of all life. Patient, formless, relentless.'),
  fire:          G('fire',         'Fire',          '🔥', 'primal',        'BASIC',     'Primordial energy. Consumes, transforms, illuminates.'),
  wind:          G('wind',         'Wind',          '💨', 'primal',        'BASIC',     'Invisible force — movement itself made manifest.'),
  // Nature
  mud:           G('mud',          'Mud',           '🟤', 'nature',        'COMMON',    'Earth and water intertwined into fertile soil.'),
  steam:         G('steam',        'Steam',         '♨️', 'nature',        'COMMON',    'Water ascends through fire\'s touch.'),
  lava:          G('lava',         'Lava',          '🌋', 'nature',        'COMMON',    'Earth melted to its molten core.'),
  smoke:         G('smoke',        'Smoke',         '🌫️', 'nature',        'COMMON',    'Fire and wind dance in dark spirals.'),
  dust:          G('dust',         'Dust',          '🌪️', 'nature',        'COMMON',    'Earth scattered to particles by wind.'),
  mist:          G('mist',         'Mist',          '🌁', 'nature',        'COMMON',    'Water and wind blur the horizon.'),
  sand:          G('sand',         'Sand',          '🏖️', 'nature',        'COMMON',    'Earth eroded to its finest grain.'),
  plant:         G('plant',        'Plant',         '🌿', 'nature',        'COMMON',    'Life emerges where earth meets water.'),
  stone:         G('stone',        'Stone',         '🪨', 'nature',        'COMMON',    'Lava hardened by time and water.'),
  cloud:         G('cloud',        'Cloud',         '☁️', 'nature',        'COMMON',    'Steam lifted high on the wings of wind.'),
  ash:           G('ash',          'Ash',           '⬛', 'nature',        'COMMON',    'All that remains when fire consumes life.'),
  salt:          G('salt',         'Salt',          '🧂', 'nature',        'COMMON',    'Water evaporated by fire leaves its mineral ghost.'),
  clay:          G('clay',         'Clay',          '🏺', 'nature',        'COMMON',    'Sand given plasticity by water.'),
  charcoal:      G('charcoal',     'Charcoal',      '◼️', 'nature',        'COMMON',    'Forest scorched without enough air to fully burn.'),
  glass:         G('glass',        'Glass',         '🪟', 'nature',        'COMMON',    'Sand transformed by fire into transparent clarity.'),
  ice:           G('ice',          'Ice',           '🧊', 'nature',        'COMMON',    'Water crystallized into solid stillness.'),
  obsidian:      G('obsidian',     'Obsidian',      '🖤', 'nature',        'UNCOMMON',  'Lava quenched instantly — nature\'s glass.'),
  geyser:        G('geyser',       'Geyser',        '💦', 'nature',        'UNCOMMON',  'Steam erupting with pressure from deep earth.'),
  swamp:         G('swamp',        'Swamp',         '🌾', 'nature',        'UNCOMMON',  'Mud and plant life tangled into dense wetland.'),
  flower:        G('flower',       'Flower',        '🌸', 'nature',        'UNCOMMON',  'Plant offering its beauty to the world.'),
  forest:        G('forest',       'Forest',        '🌲', 'nature',        'UNCOMMON',  'Many plants growing together into something greater.'),
  rain:          G('rain',         'Rain',          '🌧️', 'nature',        'UNCOMMON',  'Clouds releasing their burden back to earth.'),
  lightning:     G('lightning',    'Lightning',     '⚡', 'nature',        'UNCOMMON',  'Storm energy discharging in violent light.'),
  storm:         G('storm',        'Storm',         '⛈️', 'nature',        'UNCOMMON',  'Cloud and lightning unified into elemental fury.'),
  snow:          G('snow',         'Snow',          '❄️', 'nature',        'UNCOMMON',  'Ice carried on wind, crystalline and silent.'),
  volcano:       G('volcano',      'Volcano',       '🌋', 'nature',        'RARE',      'Where earth\'s fire breaks through the surface.'),
  tsunami:       G('tsunami',      'Tsunami',       '🌊', 'nature',        'RARE',      'Volcano\'s tremor translated into oceanic catastrophe.'),
  rainbow:       G('rainbow',      'Rainbow',       '🌈', 'nature',        'RARE',      'Rain and light conspire to reveal the spectrum.'),
  jungle:        G('jungle',       'Jungle',        '🌴', 'nature',        'RARE',      'Forest thriving in equatorial heat and rain.'),
  coral:         G('coral',        'Coral Reef',    '🪸', 'nature',        'RARE',      'Life built from plant and stone beneath the waves.'),
  aurora:        G('aurora',       'Aurora',        '🌌', 'nature',        'EPIC',      'Lightning dancing in the upper atmosphere — cosmic fire.'),
  // Science
  metal:         G('metal',        'Metal',         '⚙️', 'science',       'COMMON',    'Stone revealed its gift under fire\'s heat.'),
  brick:         G('brick',        'Brick',         '🧱', 'science',       'COMMON',    'Clay hardened by fire into a building block of civilization.'),
  energy:        G('energy',       'Energy',        '⚡', 'science',       'UNCOMMON',  'Wind and fire unified into pure usable force.'),
  electricity:   G('electricity',  'Electricity',   '🔌', 'science',       'UNCOMMON',  'Metal conducting the storm\'s power.'),
  steel:         G('steel',        'Steel',         '🔩', 'science',       'UNCOMMON',  'Metal refined with charcoal — tenfold stronger.'),
  gunpowder:     G('gunpowder',    'Gunpowder',     '💥', 'science',       'UNCOMMON',  'Charcoal and salt alchemized into explosive force.'),
  magnet:        G('magnet',       'Magnet',        '🧲', 'science',       'RARE',      'Metal reorganized by electricity into a field of attraction.'),
  semiconductor: G('semiconductor','Microchip',     '💻', 'science',       'RARE',      'Sand and electricity at microscopic scale.'),
  laser:         G('laser',        'Laser',         '🔴', 'science',       'RARE',      'Light focused by glass into coherent precision.'),
  nuclear:       G('nuclear',      'Nuclear',       '☢️', 'science',       'EPIC',      'Metal\'s deepest secret — energy from the nucleus itself.'),
  ai:            G('ai',           'Artificial Intelligence', '🤖', 'science', 'EPIC', 'Semiconductor achieving autonomous thought.'),
  quantum:       G('quantum',      'Quantum',       '🔬', 'science',       'LEGENDARY', 'Reality examined at its smallest possible scale.'),
  singularity:   G('singularity',  'Singularity',   '🌀', 'cosmos',        'MYTHIC',    'The moment AI surpasses all human intelligence.'),
  // Civilization
  shelter:       G('shelter',      'Shelter',       '🏠', 'civilization',  'COMMON',    'Stone arranged to create a boundary against the elements.'),
  tools:         G('tools',        'Tools',         '🔨', 'civilization',  'UNCOMMON',  'Metal shaped with intention — humanity\'s first superpower.'),
  village:       G('village',      'Village',       '🏘️', 'civilization',  'UNCOMMON',  'Shelters gathered into cooperative community.'),
  agriculture:   G('agriculture',  'Agriculture',   '🌾', 'civilization',  'RARE',      'Water, earth, and plant organized into reliable abundance.'),
  writing:       G('writing',      'Writing',       '📜', 'civilization',  'RARE',      'Knowledge externalized into symbol and clay.'),
  city:          G('city',         'City',          '🏙️', 'civilization',  'RARE',      'Village scaled by knowledge into dense human energy.'),
  knowledge:     G('knowledge',    'Knowledge',     '📚', 'civilization',  'RARE',      'Writing accumulated over generations.'),
  technology:    G('technology',   'Technology',    '🔭', 'civilization',  'EPIC',      'Knowledge applied systematically to solve problems.'),
  internet:      G('internet',     'Internet',      '🌐', 'civilization',  'EPIC',      'Electricity and knowledge woven into a global mind.'),
  civilization:  G('civilization', 'Civilization',  '🏛️', 'civilization',  'LEGENDARY', 'City evolved into a self-sustaining cultural organism.'),
  space_age:     G('space_age',    'Space Age',     '🚀', 'cosmos',        'LEGENDARY', 'Civilization reaching beyond its planetary cradle.'),
  dyson_sphere:  G('dyson_sphere', 'Dyson Sphere',  '⭐', 'cosmos',        'DIVINE',    'A civilization harvesting the total output of a star.'),
  // Cosmos
  light:         G('light',        'Light',         '✨', 'cosmos',        'UNCOMMON',  'Fire in its purest, fastest form.'),
  space:         G('space',        'Space',         '🌑', 'cosmos',        'RARE',      'The void between worlds — not empty but full of possibility.'),
  sun:           G('sun',          'Sun',           '☀️', 'cosmos',        'RARE',      'Fire at cosmic scale — life-giver to a solar system.'),
  moon:          G('moon',         'Moon',          '🌕', 'cosmos',        'RARE',      'Stone adrift in space, casting borrowed light.'),
  planet:        G('planet',       'Planet',        '🪐', 'cosmos',        'RARE',      'Earth on a grand cosmic scale.'),
  gravity:       G('gravity',      'Gravity',       '🌀', 'cosmos',        'EPIC',      'The curvature of space drawing matter together.'),
  galaxy:        G('galaxy',       'Galaxy',        '🌌', 'cosmos',        'EPIC',      'Hundreds of billions of stars spiraling in cosmic dance.'),
  blackhole:     G('blackhole',    'Black Hole',    '🕳️', 'cosmos',        'MYTHIC',    'Gravity so extreme that not even light escapes.'),
  universe:      G('universe',     'Universe',      '🌌', 'cosmos',        'DIVINE',    'Everything that exists — the totality of space, time, matter.'),
  // Myth
  life:          G('life',         'Life',          '🧬', 'myth',          'UNCOMMON',  'The improbable organizing force that defies entropy.'),
  spirit:        G('spirit',       'Spirit',        '👻', 'myth',          'UNCOMMON',  'Consciousness without physical form.'),
  magic:         G('magic',        'Magic',         '✨', 'myth',          'RARE',      'Energy operating outside the known laws of nature.'),
  dragon_core:   G('dragon_core',  'Dragon',        '🐉', 'myth',          'EPIC',      'Lava and storm given serpentine form and ancient wisdom.'),
  phoenix_core:  G('phoenix_core', 'Phoenix',       '🦅', 'myth',          'EPIC',      'Fire and life entwined — death is only transformation.'),
  deity:         G('deity',        'Deity',         '👁️', 'myth',          'MYTHIC',    'Magic and civilization together create gods.'),
};
