/**
 * Gameplay/TimeTravelMode/TimeTravelMode.js
 * ChronoMerge — historical artifact merging with timeline stability.
 */

import { CHRONO_ELEMENTS } from './HistoricalArtifact.js';
import { CombinationResolver } from './CombinationResolver.js';
import { MergeGraphManager } from './MergeGraphManager.js';
import { CivilizationData } from './CivilizationData.js';
import { CivilizationAI } from './CivilizationAI.js';
import { TimelineSystem } from './TimelineSystem.js';

export class TimeTravelMode {
  static ID       = 'chrono';
  static LABEL    = 'ChronoMerge';
  static EMOJI    = '⏳';
  static STARTERS = ['wheel','printing_press','steam_engine','internet'];

  constructor(rules, settings) {
    this.artifacts   = CHRONO_ELEMENTS;
    this.resolver    = CombinationResolver.fromArray(rules);
    this.graph       = new MergeGraphManager();
    this.civData     = new CivilizationData();
    this.civAI       = new CivilizationAI(this.civData);
    this.timeline    = new TimelineSystem(settings.timeline ?? {});
    rules.forEach(([a, b, r]) => this.graph.addRecipe(a, b, r));
    this.graph.computeDepths(TimeTravelMode.STARTERS);
  }

  get id()       { return TimeTravelMode.ID; }
  get label()    { return TimeTravelMode.LABEL; }
  get emoji()    { return TimeTravelMode.EMOJI; }
  get starters() { return TimeTravelMode.STARTERS; }

  merge(idA, idB) {
    const resultId = this.resolver.resolve(idA, idB);
    if (!resultId) return null;

    const artA = this.artifacts[idA]?.artifact;
    const artB = this.artifacts[idB]?.artifact;
    const stabilityMod = artA && artB ? artA.checkCompatibility(artB).stability : 1.0;
    this.timeline.recordMerge({ a: idA, b: idB, result: resultId, stabilityMod });

    return resultId;
  }

  getElement(id)   { return this.artifacts[id]?.element ?? null; }
  getArtifact(id)  { return this.artifacts[id]?.artifact ?? null; }

  processDiscovery(id) {
    const artifact = this.getArtifact(id);
    return artifact ? this.civAI.processDiscovery(artifact) : null;
  }

  get civSummary()       { return this.civData.getSummary(); }
  get timelineStability(){ return this.timeline.stability; }

  getHint(discovered) {
    const reachable = this.graph.getReachableFrom(discovered);
    return reachable.length > 0
      ? reachable[Math.floor(Math.random() * Math.min(3, reachable.length))]
      : null;
  }

  get totalElements() { return Object.keys(this.artifacts).length; }
}
