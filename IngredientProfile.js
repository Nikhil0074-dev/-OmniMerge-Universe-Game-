/**
 * Core/DataModels/IngredientProfile.js
 * Culinary mode data model — flavor chemistry and pairing compatibility.
 */

import { Element } from './Element.js';

export class IngredientProfile {
  constructor({ id, flavors, allergens = [], culturalOrigin = 'universal', heatLevel = 0, rarity = 'BASIC' }) {
    this.id            = id;
    // Flavor map: values 0–10
    this.flavors       = { sweet:0, sour:0, bitter:0, salty:0, umami:0, heat:0, ...flavors };
    this.allergens     = allergens;       // ['gluten','dairy','seafood','nuts']
    this.culturalOrigin= culturalOrigin;
    this.heatLevel     = heatLevel;       // Scoville proxy: 0–10
  }

  /**
   * Compute flavor harmony score with another ingredient.
   * Complementary flavors score higher; clashing score lower.
   * @param {IngredientProfile} other
   * @returns {number} 0–100
   */
  harmonyWith(other) {
    const complements = [['sweet','sour'],['salty','umami'],['bitter','sweet']];
    let score = 50;
    complements.forEach(([a, b]) => {
      const aStrength = this.flavors[a] + other.flavors[a];
      const bStrength = this.flavors[b] + other.flavors[b];
      if (aStrength > 0 && bStrength > 0) score += 10;
    });
    // Penalize extreme heat clash
    const heatClash = Math.abs(this.heatLevel - other.heatLevel);
    score -= heatClash * 3;
    return Math.max(0, Math.min(100, score));
  }
}

// ── Culinary Mode Elements ───────────────────────────────────────────────────
const I = (id, name, emoji, rarity, desc, category, flavors, origin = 'universal', heat = 0) =>
  ({ element: new Element({ id, name, emoji, category, rarity, description: desc, mode: 'culinary' }),
     profile: new IngredientProfile({ id, flavors, culturalOrigin: origin, heatLevel: heat }) });

export const CULINARY_ELEMENTS = {
  // Starter Ingredients
  flour:      I('flour',      'Flour',       '🌾', 'BASIC',    'Ground grain — the blank canvas of cuisine.',          'ingredient', {sweet:1,salty:1,umami:1}),
  tomato:     I('tomato',     'Tomato',      '🍅', 'BASIC',    'A vibrant, acidic fruit beloved worldwide.',           'ingredient', {sour:6,sweet:3,umami:5}),
  cheese:     I('cheese',     'Cheese',      '🧀', 'BASIC',    'Aged and fermented dairy — complex and savory.',       'ingredient', {salty:7,umami:8,bitter:2}, 'european'),
  rice:       I('rice',       'Rice',        '🍚', 'BASIC',    'Grain of the East — neutral, versatile, essential.',   'ingredient', {sweet:2,salty:1}),
  fish:       I('fish',       'Fish',        '🐟', 'BASIC',    'Fresh from the ocean — light, clean protein.',         'ingredient', {salty:5,umami:8}, 'japanese'),
  chili:      I('chili',      'Chili',       '🌶️', 'BASIC',    'Concentrated heat in capsaicin form.',                 'ingredient', {heat:9,bitter:3}, 'mexican', 9),
  chocolate:  I('chocolate',  'Chocolate',   '🍫', 'BASIC',    'Dark, roasted cacao — deep and complex.',              'ingredient', {bitter:7,sweet:5,umami:3}),
  butter:     I('butter',     'Butter',      '🧈', 'BASIC',    'Dairy fat — the universal flavour carrier.',           'ingredient', {sweet:4,salty:3,umami:2}),
  seaweed:    I('seaweed',    'Seaweed',     '🌿', 'BASIC',    'Ocean\'s salt concentrate in plant form.',             'ingredient', {salty:8,umami:9,bitter:2}, 'japanese'),
  coconut:    I('coconut',    'Coconut',     '🥥', 'BASIC',    'Tropical fat and sweetness in one fruit.',             'ingredient', {sweet:7,salty:1}, 'tropical'),
  cream:      I('cream',      'Cream',       '🤍', 'BASIC',    'Dairy richness that softens any extreme.',             'ingredient', {sweet:5,umami:2}),
  broth:      I('broth',      'Broth',       '🍲', 'BASIC',    'Long-simmered umami depth.',                           'ingredient', {salty:6,umami:10}),
  // Prepared
  dough:      I('dough',      'Dough',       '🥐', 'COMMON',   'Flour and water — raw potential for bread.',           'ingredient', {sweet:1,salty:1}),
  // Dishes tier 1
  pizza_base: I('pizza_base', 'Pizza Base',  '🫓', 'COMMON',   'Dough shaped and layered with tomato.',                'dish',       {sour:4,salty:3,umami:4}),
  ramen_base: I('ramen_base', 'Ramen Base',  '🍜', 'COMMON',   'Dough noodles in deep broth.',                         'dish',       {salty:6,umami:9}),
  // Dishes tier 2
  pizza:      I('pizza',      'Pizza',       '🍕', 'UNCOMMON', 'Base, sauce, cheese perfected.',                       'dish',       {salty:7,umami:8,sour:3}, 'italian'),
  sushi:      I('sushi',      'Sushi',       '🍣', 'UNCOMMON', 'Rice and fish — Japanese art of simplicity.',          'dish',       {salty:5,umami:9,sour:3}, 'japanese'),
  ramen:      I('ramen',      'Ramen',       '🍜', 'RARE',     'Noodles and broth elevated to obsession.',             'dish',       {salty:7,umami:10}, 'japanese'),
  croissant:  I('croissant',  'Croissant',   '🥐', 'UNCOMMON', 'Laminated buttery dough — Viennese perfection.',       'dish',       {sweet:5,salty:3}, 'french'),
  cheese_croissant: I('cheese_croissant','Cheese Croissant','🥐','RARE','Croissant elevated by aged cheese.', 'dish',{sweet:4,salty:6,umami:6},'french'),
  // Dishes tier 3
  spicy_pizza:  I('spicy_pizza', 'Diavola Pizza', '🍕', 'RARE',   'Pizza and chili — Rome meets Mexico.', 'dish', {salty:7,umami:8,heat:6}, 'fusion'),
  spicy_ramen:  I('spicy_ramen', 'Spicy Ramen', '🌶️',  'RARE',   'Ramen pushed to the edge of tolerance.', 'dish', {salty:8,umami:10,heat:7},'japanese'),
  premium_sushi:I('premium_sushi','Premium Sushi','⭐','RARE',  'Sushi elevated by seaweed\'s ocean depth.', 'dish', {salty:6,umami:12,sour:3},'japanese'),
  spicy_cocoa:  I('spicy_cocoa', 'Aztec Cocoa', '🔥',  'RARE',   'Aztec fusion of chili and dark chocolate.', 'dish', {bitter:8,heat:7,sweet:3},'aztec'),
  rice_pudding: I('rice_pudding','Rice Pudding','🍮',  'UNCOMMON','Rice and coconut turned dessert.', 'dish', {sweet:8,umami:1},'tropical'),
  ganache:      I('ganache',     'Ganache',    '🍫',  'RARE',   'Chocolate and cream — silky, intense.', 'dish', {bitter:6,sweet:6,umami:3},'french'),
  truffle:      I('truffle',     'Chocolate Truffle','🍬','EPIC','Ganache formed into confection masterpiece.', 'dish', {bitter:5,sweet:7,umami:4},'french'),
  // Tier 4 Fusion
  fusion_platter: I('fusion_platter','Fusion Platter','🍱','EPIC','East meets West on a single plate.', 'dish', {salty:7,umami:10,sour:4},'fusion'),
  aztec_dessert:  I('aztec_dessert', 'Aztec Dessert','🌋','EPIC','Chocolate truffle with spice — ancient luxury.', 'dish', {bitter:7,sweet:6,heat:5},'aztec'),
  ultra_spice:    I('ultra_spice',   'Ultra Spice',  '🔥','LEGENDARY','Beyond what mortal tongues can bear.', 'dish', {heat:10,umami:10,bitter:5},'fusion'),
  omakase:        I('omakase',       'Omakase',      '⭐','LEGENDARY','Chef\'s trust — premium sushi and fusion united.', 'dish', {salty:6,umami:14,sour:5},'japanese'),
  culinary_masterpiece: I('culinary_masterpiece','Culinary Masterpiece','👨‍🍳','DIVINE','The pinnacle of all cuisine — every flavor in perfect accord.','dish',{sweet:10,sour:10,bitter:10,salty:10,umami:15,heat:5},'universal'),
};
