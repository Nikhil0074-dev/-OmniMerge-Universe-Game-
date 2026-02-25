/**
 * Systems/Timeline/TimelineSystem.js
 * Manages alternate timeline branches for ChronoMerge mode.
 */

export class TimelineSystem {
  constructor(settings) {
    this.stability      = 1.0;
    this.branches       = [];
    this.currentBranch  = 'main';
    this.maxBranches    = settings.maxBranches       ?? 8;
    this.decayRate      = settings.stabilityDecayRate ?? 0.05;
  }

  /**
   * Record a merge event on the timeline.
   * @param {{ a: string, b: string, result: string, stabilityMod: number }} merge
   */
  recordMerge({ a, b, result, stabilityMod = 1.0 }) {
    this.stability = Math.min(1.0, this.stability * stabilityMod);

    if (this.stability < 0.3 && this.branches.length < this.maxBranches) {
      // Timeline fractures — create an alternate branch
      this.branches.push({
        id:        `branch_${this.branches.length + 1}`,
        createdAt: Date.now(),
        origin:    `${a}+${b}=${result}`,
        stability: this.stability,
      });
    }

    return { stability: this.stability, branch: this.currentBranch };
  }

  /** Gradually restore stability over time. */
  tick() {
    this.stability = Math.min(1.0, this.stability + 0.01);
  }

  get isUnstable() { return this.stability < 0.5; }

  toJSON() { return { stability: this.stability, branches: this.branches }; }
  fromJSON(d) { this.stability = d.stability ?? 1.0; this.branches = d.branches ?? []; }
}
