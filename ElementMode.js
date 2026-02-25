/**
 * Gameplay/ElementMode/ElementMode.js
 * Genesis Engine — the core elemental discovery mode.
 */

import { GENESIS_ELEMENTS } from './Element.js';
import { CombinationResolver } from './CombinationResolver.js';
import { MergeGraphManager } from './MergeGraphManager.js';

export class ElementMode {
  static ID       = 'genesis';
  static LABEL    = 'Genesis Engine';
  static EMOJI    = '🌍';
  static STARTERS = ['earth', 'water', 'fire', 'wind'];

  constructor(rules) {
    this.elements = GENESIS_ELEMENTS;
    this.resolver = CombinationResolver.fromArray(rules);
    this.graph    = new MergeGraphManager();
    rules.forEach(([a, b, r]) => this.graph.addRecipe(a, b, r));
    this.graph.computeDepths(ElementMode.STARTERS);
  }

  get id()       { return ElementMode.ID; }
  get label()    { return ElementMode.LABEL; }
  get emoji()    { return ElementMode.EMOJI; }
  get starters() { return ElementMode.STARTERS; }

  /** Attempt to merge two element IDs. */
  merge(idA, idB) {
    return this.resolver.resolve(idA, idB);
  }

  /** Get element data by ID. */
  getElement(id) {
    return this.elements[id] ?? null;
  }

  /** Get all elements visible to a given discovered set. */
  getVisibleElements(discovered) {
    return [...discovered].map(id => this.elements[id]).filter(Boolean);
  }

  /** Get next hint — a reachable undiscovered element. */
  getHint(discovered) {
    const reachable = this.graph.getReachableFrom(discovered);
    if (reachable.length === 0) return null;
    return reachable[Math.floor(Math.random() * Math.min(3, reachable.length))];
  }

  get totalElements() { return Object.keys(this.elements).length; }
}
