/**
 * Gameplay/CulinaryMode/CulinaryMode.js
 * Fusion Kitchen — ingredient merging with flavor chemistry.
 */

import { CULINARY_ELEMENTS } from './IngredientProfile.js';
import { CombinationResolver } from './CombinationResolver.js';
import { MergeGraphManager } from './MergeGraphManager.js';
import { CUSTOMER_ARCHETYPES } from './CustomerAI.js';

export class CulinaryMode {
  static ID       = 'culinary';
  static LABEL    = 'Fusion Kitchen';
  static EMOJI    = '🍳';
  static STARTERS = ['flour','tomato','cheese','rice','fish','chili','chocolate','butter','broth'];

  constructor(rules) {
    this.ingredients   = CULINARY_ELEMENTS;
    this.resolver      = CombinationResolver.fromArray(rules);
    this.graph         = new MergeGraphManager();
    this.customers     = [...CUSTOMER_ARCHETYPES];
    this.activeCustomer= this.customers[0];
    rules.forEach(([a, b, r]) => this.graph.addRecipe(a, b, r));
    this.graph.computeDepths(CulinaryMode.STARTERS);
  }

  get id()       { return CulinaryMode.ID; }
  get label()    { return CulinaryMode.LABEL; }
  get emoji()    { return CulinaryMode.EMOJI; }
  get starters() { return CulinaryMode.STARTERS; }

  merge(idA, idB) { return this.resolver.resolve(idA, idB); }

  getElement(id)  { return this.ingredients[id]?.element ?? null; }
  getProfile(id)  { return this.ingredients[id]?.profile ?? null; }

  serveToCustomer(dishId) {
    const profile = this.getProfile(dishId);
    if (!profile || !this.activeCustomer) return null;
    const result = this.activeCustomer.evaluateDish(profile);
    // Rotate customer
    this.activeCustomer = this.customers[Math.floor(Math.random() * this.customers.length)];
    return result;
  }

  getFlavorsHarmony(idA, idB) {
    const pA = this.getProfile(idA);
    const pB = this.getProfile(idB);
    if (!pA || !pB) return 50;
    return pA.harmonyWith(pB);
  }

  getHint(discovered) {
    const reachable = this.graph.getReachableFrom(discovered);
    return reachable.length > 0
      ? reachable[Math.floor(Math.random() * Math.min(3, reachable.length))]
      : null;
  }

  get totalElements() { return Object.keys(this.ingredients).length; }
}
