/**
 * Gameplay/EvolutionMode/EvolutionMode.js
 * Mythic Evolution — creature DNA merging mode.
 */

import { EVOLUTION_CREATURES } from './CreatureDNA.js';
import { CombinationResolver } from './CombinationResolver.js';
import { MergeGraphManager } from './MergeGraphManager.js';

import { EvolutionAI } from './EvolutionAI.js';

export class EvolutionMode {
  static ID       = 'evolution';
  static LABEL    = 'Mythic Evolution';
  static EMOJI    = '🐉';
  static STARTERS = ['slime', 'wolf', 'serpent', 'bird'];

  constructor(rules) {
    this.creatures = EVOLUTION_CREATURES;
    this.resolver  = CombinationResolver.fromArray(rules);
    this.graph     = new MergeGraphManager();
    this.ai        = new EvolutionAI();
    rules.forEach(([a, b, r]) => this.graph.addRecipe(a, b, r));
    this.graph.computeDepths(EvolutionMode.STARTERS);
  }

  get id()       { return EvolutionMode.ID; }
  get label()    { return EvolutionMode.LABEL; }
  get emoji()    { return EvolutionMode.EMOJI; }
  get starters() { return EvolutionMode.STARTERS; }

  merge(idA, idB) { return this.resolver.resolve(idA, idB); }

  getElement(id) {
    return this.creatures[id]?.element ?? null;
  }

  getDNA(id) {
    return this.creatures[id]?.dna ?? null;
  }

  getPairingScore(idA, idB) {
    const dnaA = this.getDNA(idA);
    const dnaB = this.getDNA(idB);
    if (!dnaA || !dnaB) return 50;
    return this.ai.scorePairing(dnaA, dnaB);
  }

  getHint(discovered) {
    const reachable = this.graph.getReachableFrom(discovered);
    return reachable.length > 0
      ? reachable[Math.floor(Math.random() * Math.min(3, reachable.length))]
      : null;
  }

  get totalElements() { return Object.keys(this.creatures).length; }
}
