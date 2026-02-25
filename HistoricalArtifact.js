/**
 * Core/DataModels/HistoricalArtifact.js
 * ChronoMerge mode data model.
 * Historical artifacts, inventions, and eras with era-compatibility logic.
 */

import { Element } from './Element.js';

export class HistoricalArtifact {
  constructor({ id, era, compatibleEras = [], stabilityModifier = 1.0, civilizationImpact = 0 }) {
    this.id                  = id;
    this.era                 = era;               // 'ancient'|'medieval'|'renaissance'|'industrial'|'modern'|'future'
    this.compatibleEras      = compatibleEras;    // list of eras that merge well with this
    this.stabilityModifier   = stabilityModifier; // >1 stabilizes timeline, <1 destabilizes
    this.civilizationImpact  = civilizationImpact;// 0–100: how much it advances civ level
  }

  /**
   * Checks if two artifacts are era-compatible for merging.
   * @param {HistoricalArtifact} other
   * @returns {{ compatible: boolean, stability: number }}
   */
  checkCompatibility(other) {
    const aCompat = this.compatibleEras.includes(other.era);
    const bCompat = other.compatibleEras.includes(this.era);
    const compatible = aCompat || bCompat || this.era === other.era;
    const stability  = compatible
      ? (this.stabilityModifier * other.stabilityModifier)
      : (this.stabilityModifier * other.stabilityModifier * 0.4);
    return { compatible, stability };
  }
}

// ── Chrono Mode Elements ─────────────────────────────────────────────────────
const H = (id, name, emoji, rarity, desc, category, era, compatibleEras, stabilityMod, civImpact) =>
  ({ element:  new Element({ id, name, emoji, category, rarity, description: desc, mode: 'chrono' }),
     artifact: new HistoricalArtifact({ id, era, compatibleEras, stabilityModifier: stabilityMod, civilizationImpact: civImpact }) });

export const CHRONO_ELEMENTS = {
  // Starter Artifacts
  wheel:          H('wheel',         'Wheel',           '⚙️', 'BASIC',    'The first great invention — motion mastered.',                  'artifact','ancient',    ['ancient','medieval'],        1.2, 15),
  printing_press: H('printing_press','Printing Press',  '📰', 'BASIC',    'Gutenberg\'s gift — knowledge democratized.',                   'artifact','renaissance',['renaissance','medieval','enlightenment'],1.3,35),
  steam_engine:   H('steam_engine',  'Steam Engine',    '🚂', 'BASIC',    'Industrial Revolution ignited in iron and coal.',               'artifact','industrial', ['industrial','renaissance'],  1.1, 40),
  internet:       H('internet',      'Internet',        '🌐', 'BASIC',    'Humanity\'s global mind — all knowledge connected.',            'artifact','modern',     ['modern','information'],      1.2, 45),
  // Tier 1 Items
  axle:           H('axle',          'Axle',            '🔩', 'BASIC',    'Wheel\'s partner — rotational force transferred.',             'artifact','ancient',    ['ancient'],                   1.1, 8),
  paper:          H('paper',         'Paper',           '📄', 'COMMON',   'Thought given portable form.',                                  'artifact','ancient',    ['ancient','medieval','renaissance'],1.2,10),
  horse:          H('horse',         'Horse',           '🐎', 'BASIC',    'Nature\'s engine — speed and power before steam.',              'artifact','ancient',    ['ancient','medieval'],        1.1, 12),
  coal:           H('coal',          'Coal',            '⚫', 'BASIC',    'Compressed time — ancient carbon fuel.',                        'artifact','industrial', ['industrial'],                1.0, 5),
  knowledge:      H('knowledge',     'Knowledge',       '📚', 'COMMON',   'Accumulated human understanding.',                              'artifact','universal',  ['ancient','medieval','renaissance','enlightenment','industrial','modern'],1.5,20),
  art:            H('art',           'Art',             '🎨', 'COMMON',   'Humanity\'s creative soul made visible.',                       'artifact','ancient',    ['ancient','renaissance','modern'],1.2,15),
  science:        H('science',       'Science',         '🔭', 'UNCOMMON', 'Systematic interrogation of nature.',                           'artifact','enlightenment',['enlightenment','industrial','modern'],1.4,30),
  atomic:         H('atomic',        'Atomic Theory',   '⚛️', 'RARE',    'Matter understood at its smallest scale.',                      'artifact','modern',     ['modern','information'],      1.1, 35),
  ai:             H('ai',            'Artificial Intelligence','🤖','EPIC','Machine surpassing human cognition.',                           'invention','information',['modern','information','future'],1.0,55),
  vr:             H('vr',            'Virtual Reality', '🥽', 'RARE',    'Synthetic experience indistinguishable from real.',              'invention','modern',    ['modern','information'],      1.1, 20),
  space_travel:   H('space_travel',  'Space Travel',    '🚀', 'RARE',    'Humanity breaking free of planetary gravity.',                   'invention','modern',    ['modern','future'],           1.3, 40),
  // Tier 2 — Compound Items
  cart:           H('cart',          'Cart',            '🛒', 'COMMON',   'Wheel and axle united into the first vehicle.',                 'invention','ancient',   ['ancient','medieval'],        1.2, 18),
  chariot:        H('chariot',       'Chariot',         '🏎️', 'UNCOMMON', 'Cart and horse — ancient battlefield supremacy.',              'invention','ancient',   ['ancient','medieval'],        1.2, 22),
  book:           H('book',          'Book',            '📖', 'UNCOMMON', 'Printing press and paper — knowledge preserved.',               'invention','renaissance',['renaissance','enlightenment','modern'],1.4,25),
  library:        H('library',       'Library',         '🏛️', 'RARE',    'Books accumulated into civilization\'s memory.',                'invention','ancient',   ['ancient','renaissance','modern'],1.5,35),
  locomotive:     H('locomotive',    'Locomotive',      '🚂', 'RARE',    'Steam engine and coal — industrial velocity.',                  'invention','industrial', ['industrial','modern'],       1.2, 40),
  electric_train: H('electric_train','Electric Train',  '🚄', 'RARE',    'Locomotive evolved on electricity\'s power.',                   'invention','modern',    ['modern','information'],      1.3, 35),
  // Tier 3 — Eras
  renaissance:    H('renaissance',   'Renaissance',     '🎨', 'RARE',    'Rebirth of art, science, and human dignity.',                   'era','renaissance',     ['ancient','enlightenment'],   1.4, 40),
  enlightenment:  H('enlightenment', 'Enlightenment',   '💡', 'RARE',    'Reason and science rising over superstition.',                  'era','enlightenment',   ['renaissance','industrial'],  1.4, 45),
  industrial:     H('industrial',    'Industrial Age',  '🏭', 'RARE',    'Steam and steel transforming society.',                         'era','industrial',      ['enlightenment','modern'],    1.3, 45),
  information:    H('information',   'Information Age', '💾', 'EPIC',    'Data becomes the new oil of civilization.',                     'era','information',     ['modern','future'],           1.2, 50),
  // Tier 4 — Compound Results
  global_knowledge:H('global_knowledge','Global Knowledge Network','📡','LEGENDARY','Printing press and internet — all human thought connected.','invention','future',['modern','future'],1.5,70),
  smart_industry: H('smart_industry','Smart Industry',  '🏭', 'MYTHIC',  'Steam engine and AI — machines thinking for themselves.',       'invention','future',   ['modern','future'],           1.0, 75),
  immersive_museum:H('immersive_museum','Immersive Museum','🏛️','EPIC',  'Renaissance art reborn in virtual reality.',                    'invention','future',   ['future'],                    1.3, 45),
  scientific_revolution:H('scientific_revolution','Scientific Revolution','🔭','RARE','Science and enlightenment reshaping the world.', 'era','enlightenment',   ['industrial'],                1.4, 50),
  nuclear_age:    H('nuclear_age',   'Nuclear Age',     '☢️', 'EPIC',    'Atomic power unleashed — progress and peril.',                  'era','modern',         ['information'],               0.9, 55),
  information_age:H('information_age','Information Age','💻', 'EPIC',    'Nuclear power and AI — civilization at the edge.',              'era','information',     ['future'],                    1.1, 60),
  age_of_reason:  H('age_of_reason', 'Age of Reason',   '💡', 'EPIC',    'Renaissance and Enlightenment fused into clarity.',             'era','enlightenment',   ['industrial'],                1.5, 55),
  industrial_revolution:H('industrial_revolution','Industrial Revolution','⚙️','LEGENDARY','Age of Reason meets Industrial — society transformed.','era','industrial',['modern'],1.3,65),
  hyperloop:      H('hyperloop',     'Hyperloop',       '🚄', 'LEGENDARY','Electric train evolved with AI guidance — near-teleportation.',  'invention','future',  ['future'],                    1.4, 50),
  modern_era:     H('modern_era',    'Modern Era',      '🌐', 'LEGENDARY','Industrial revolution + information age — our world now.',      'era','modern',         ['future'],                    1.3, 70),
  automated_civilization:H('automated_civilization','Automated Civilization','🤖','MYTHIC','Global knowledge and smart industry — AI runs everything.','era','future',['future'],1.0,85),
  type1_civilization:H('type1_civilization','Type I Civilization','⭐','DIVINE','Automated society conquering space travel — Kardashev Scale mastered.','era','future',[],2.0,100),
};
