/**
 * Core/AI/CustomerAI.js
 * Simulates customer behavior in Culinary mode.
 */

export class CustomerAI {
  constructor({ id, name, emoji, patience, preferences, allergies = [], culturalBackground = 'universal' }) {
    this.id                 = id;
    this.name               = name;
    this.emoji              = emoji;
    this.patience           = patience;     // 1–10; decreases each turn
    this.preferences        = preferences;  // flavor profile { sweet, sour, salty, umami, heat }
    this.allergies          = allergies;
    this.culturalBackground = culturalBackground;
    this.satisfaction       = 0;
    this.currentPatience    = patience;
  }

  /**
   * Evaluate a served dish and return a satisfaction score.
   * @param {IngredientProfile} dishProfile
   * @returns {{ score: number, review: string }}
   */
  evaluateDish(dishProfile) {
    // Check allergens — instant fail
    const containsAllergen = dishProfile.allergens?.some(a => this.allergies.includes(a));
    if (containsAllergen) return { score: 0, review: '😡 I\'m allergic to this!' };

    // Flavor match
    let score = 0;
    Object.keys(this.preferences).forEach(flavor => {
      const pref  = this.preferences[flavor];
      const actual= dishProfile.flavors[flavor] || 0;
      const diff  = Math.abs(pref - actual);
      score += Math.max(0, 10 - diff * 1.5);
    });

    score = Math.round(score / Object.keys(this.preferences).length);

    // Cultural compatibility
    if (this.culturalBackground !== 'universal' && dishProfile.culturalOrigin === this.culturalBackground) {
      score = Math.min(100, score + 15);
    }

    const review = score >= 80 ? this._pickReview('great')
                 : score >= 50 ? this._pickReview('okay')
                 : this._pickReview('bad');

    this.satisfaction = score;
    return { score, review };
  }

  _pickReview(tier) {
    const reviews = {
      great: ['🌟 Outstanding!','👨‍🍳 Chef\'s kiss!','💯 Perfect!','🔥 Incredible!'],
      okay:  ['😊 Not bad!','👍 Decent!','🤔 Could be better.','😐 It\'ll do.'],
      bad:   ['😒 Disappointing.','👎 Not for me.','💀 What is this?!','🤢 Barely edible.'],
    };
    const pool = reviews[tier];
    return pool[Math.floor(Math.random() * pool.length)];
  }

  /** Decrease patience by 1. Returns whether customer has left. */
  tick() {
    this.currentPatience--;
    return this.currentPatience <= 0;
  }
}

// Pre-defined customer archetypes
export const CUSTOMER_ARCHETYPES = [
  new CustomerAI({ id:'gourmand',    name:'The Gourmand',    emoji:'🧑‍🍳', patience:8, preferences:{sweet:3,sour:4,salty:7,umami:9,heat:2}, culturalBackground:'french' }),
  new CustomerAI({ id:'spice_king',  name:'Spice King',      emoji:'🌶️',   patience:7, preferences:{sweet:1,sour:2,salty:6,umami:5,heat:10}, allergies:['dairy'] }),
  new CustomerAI({ id:'sweet_tooth', name:'Sweet Tooth',     emoji:'🍬',   patience:9, preferences:{sweet:10,sour:3,salty:2,umami:1,heat:0} }),
  new CustomerAI({ id:'foodie',      name:'The Foodie',      emoji:'📸',   patience:5, preferences:{sweet:5,sour:5,salty:5,umami:8,heat:4} }),
  new CustomerAI({ id:'purist',      name:'The Purist',      emoji:'🇯🇵',   patience:6, preferences:{sweet:2,sour:3,salty:5,umami:10,heat:1}, culturalBackground:'japanese' }),
];
