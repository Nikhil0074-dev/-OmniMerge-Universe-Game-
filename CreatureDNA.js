/**
 * Core/DataModels/CreatureDNA.js
 * Creature data model for Evolution mode.
 * Extends the Element concept with biological attributes.
 */

import { Element } from './Element.js';

export class CreatureDNA {
  constructor({ id, traits, elementAffinity, mutationChance, behaviorPattern }) {
    this.id             = id;
    this.traits         = traits;          // { strength, agility, intelligence, resilience }
    this.elementAffinity= elementAffinity; // 'fire'|'ice'|'thunder'|'water'|'shadow'|'light'
    this.mutationChance = mutationChance;  // 0–1
    this.behaviorPattern= behaviorPattern; // 'aggressive'|'defensive'|'cunning'|'chaotic'
  }

  /**
   * Combine two DNA profiles into offspring DNA.
   * @param {CreatureDNA} other
   * @returns {CreatureDNA}
   */
  combine(other) {
    const lerp = (a, b, t = 0.5) => Math.round(a * (1 - t) + b * t);
    return new CreatureDNA({
      id:             `${this.id}_${other.id}_hybrid`,
      traits: {
        strength:     lerp(this.traits.strength,     other.traits.strength),
        agility:      lerp(this.traits.agility,      other.traits.agility),
        intelligence: lerp(this.traits.intelligence, other.traits.intelligence),
        resilience:   lerp(this.traits.resilience,   other.traits.resilience),
      },
      elementAffinity: Math.random() > 0.5 ? this.elementAffinity : other.elementAffinity,
      mutationChance:  Math.max(this.mutationChance, other.mutationChance) * 0.8,
      behaviorPattern: Math.random() > 0.5 ? this.behaviorPattern : other.behaviorPattern,
    });
  }

  /** Power score — used for battle AI and rarity assessment. */
  powerScore() {
    const t = this.traits;
    return t.strength * 1.5 + t.agility * 1.2 + t.intelligence * 1.3 + t.resilience;
  }
}

// ── Evolution Mode Elements ──────────────────────────────────────────────────
const C = (id, name, emoji, rarity, desc, traits, affinity, behavior) =>
  ({ element: new Element({ id, name, emoji, category: 'creature', rarity, description: desc, mode: 'evolution' }),
     dna: new CreatureDNA({ id, traits, elementAffinity: affinity, mutationChance: 0.1, behaviorPattern: behavior }) });

export const EVOLUTION_CREATURES = {
  // Starters
  slime:          C('slime',         'Slime',           '🟢', 'BASIC',    'Base of all life — adaptable, humble.',                       {strength:2,agility:3,intelligence:1,resilience:5}, 'water',  'defensive'),
  wolf:           C('wolf',          'Wolf',            '🐺', 'BASIC',    'Pack hunter, untamed and fierce.',                            {strength:6,agility:7,intelligence:5,resilience:4}, 'shadow', 'aggressive'),
  serpent:        C('serpent',       'Serpent',         '🐍', 'BASIC',    'Ancient cold-blooded predator.',                              {strength:5,agility:6,intelligence:4,resilience:5}, 'shadow', 'cunning'),
  bird:           C('bird',          'Bird',            '🐦', 'BASIC',    'Wings for freedom. Eyes that miss nothing.',                  {strength:3,agility:9,intelligence:5,resilience:3}, 'light',  'cunning'),
  // Tier 1
  giant_slime:    C('giant_slime',   'Giant Slime',     '🟩', 'COMMON',   'Two slimes merged into unstoppable mass.',                    {strength:5,agility:2,intelligence:2,resilience:9}, 'water',  'defensive'),
  fire_wolf:      C('fire_wolf',     'Fire Wolf',       '🔥', 'UNCOMMON', 'Wolf infused with volcanic fire.',                            {strength:8,agility:7,intelligence:5,resilience:5}, 'fire',   'aggressive'),
  frost_wolf:     C('frost_wolf',    'Frost Wolf',      '❄️', 'UNCOMMON', 'Wolf whose breath freezes stone.',                            {strength:7,agility:7,intelligence:6,resilience:6}, 'ice',    'aggressive'),
  thunder_wolf:   C('thunder_wolf',  'Thunder Wolf',    '⚡', 'UNCOMMON', 'Wolf that runs at lightning speed.',                          {strength:7,agility:10,intelligence:6,resilience:5}, 'thunder','aggressive'),
  lava_slime:     C('lava_slime',    'Lava Slime',      '🌋', 'UNCOMMON', 'Giant slime absorbs lava, becomes molten.',                   {strength:7,agility:2,intelligence:3,resilience:10},'fire',   'defensive'),
  thunder_bird:   C('thunder_bird',  'Thunder Bird',    '⚡', 'RARE',     'Bird and lightning merged into aerial fury.',                  {strength:6,agility:12,intelligence:7,resilience:5}, 'thunder','aggressive'),
  firebird:       C('firebird',      'Firebird',        '🔥', 'RARE',     'Bird whose feathers are living flames.',                      {strength:7,agility:11,intelligence:6,resilience:4}, 'fire',   'aggressive'),
  sea_serpent:    C('sea_serpent',   'Sea Serpent',     '🌊', 'RARE',     'Serpent evolved to rule the ocean depths.',                   {strength:8,agility:7,intelligence:6,resilience:8}, 'water',  'cunning'),
  fire_serpent:   C('fire_serpent',  'Fire Serpent',    '🐉', 'RARE',     'Serpent whose scales conduct volcanic heat.',                  {strength:8,agility:6,intelligence:7,resilience:7}, 'fire',   'cunning'),
  // Tier 2
  chimera:        C('chimera',       'Chimera',         '🦁', 'EPIC',     'Multiple beasts merged into one horrifying form.',            {strength:10,agility:8,intelligence:7,resilience:8}, 'shadow','chaotic'),
  elder_chimera:  C('elder_chimera', 'Elder Chimera',   '👁️', 'LEGENDARY','Ancient chimera that has absorbed a thousand battles.',       {strength:14,agility:10,intelligence:12,resilience:12},'shadow','chaotic'),
  inferno_drake:  C('inferno_drake', 'Inferno Drake',   '🔥', 'EPIC',     'Fire wolf and firebird fused into winged hellfire.',          {strength:12,agility:11,intelligence:8,resilience:9}, 'fire',  'aggressive'),
  phoenix_egg:    C('phoenix_egg',   'Phoenix Egg',     '🥚', 'RARE',     'The rebirth vessel of an ancient fire spirit.',               {strength:1,agility:1,intelligence:10,resilience:15}, 'fire',  'defensive'),
  // Tier 3
  storm_dragon:   C('storm_dragon',  'Storm Dragon',    '🐲', 'LEGENDARY','Mastery of thunder and sea — apex aerial predator.',          {strength:15,agility:13,intelligence:12,resilience:12},'thunder','aggressive'),
  elder_dragon:   C('elder_dragon',  'Elder Dragon',    '🐉', 'LEGENDARY','Inferno drake evolved to absolute dominance.',                {strength:16,agility:12,intelligence:14,resilience:13},'fire', 'cunning'),
  frost_phoenix:  C('frost_phoenix', 'Frost Phoenix',   '🦋', 'MYTHIC',   'Phoenix reborn in ice — death and eternity merged.',          {strength:14,agility:15,intelligence:16,resilience:14},'ice',  'chaotic'),
  leviathan:      C('leviathan',     'Leviathan',       '🌊', 'MYTHIC',   'Two sea serpents merged — the ocean given will.',             {strength:18,agility:9,intelligence:14,resilience:18},'water', 'aggressive'),
  fenrir:         C('fenrir',        'Fenrir',          '🐺', 'MYTHIC',   'Thunder wolves merged into the legendary world-ender.',       {strength:17,agility:16,intelligence:13,resilience:16},'thunder','chaotic'),
  // Apex
  celestial_wyrm: C('celestial_wyrm','Celestial Wyrm',  '🌌', 'MYTHIC',   'Dragon that ascended beyond the mortal plane.',              {strength:20,agility:17,intelligence:18,resilience:18},'light', 'chaotic'),
  ouroboros:      C('ouroboros',     'Ouroboros',       '🔄', 'DIVINE',   'Serpent devouring its own tail — infinite, eternal.',         {strength:25,agility:25,intelligence:25,resilience:25},'shadow','chaotic'),
  ragnarok_beast: C('ragnarok_beast','Ragnarök Beast',  '⚡', 'DIVINE',   'Fenrir and Ouroboros — the end and the cycle.',              {strength:30,agility:28,intelligence:22,resilience:28},'thunder','chaotic'),
};
