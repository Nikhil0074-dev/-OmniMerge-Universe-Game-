/**
 * Core/AI/BehaviorSystem.js
 * Base behavior system — provides strategy recommendations per game mode.
 */

export class BehaviorSystem {
  constructor(mode) { this.mode = mode; }

  /**
   * Recommend next action based on current state.
   * @param {{ discovered: Set, graph: MergeGraphManager, score: number }} state
   * @returns {{ action: string, hint: string }}
   */
  recommend(state) {
    const { discovered, graph } = state;
    if (!graph) return { action: 'explore', hint: 'Keep merging elements to discover new ones!' };

    const reachable = graph.getReachableFrom(discovered);
    if (reachable.length === 0) {
      return { action: 'stuck', hint: 'Try all combinations — some hidden paths require unusual pairings.' };
    }

    // Prefer rarer outcomes
    const best = reachable[Math.floor(Math.random() * Math.min(3, reachable.length))];
    if (!best) return { action: 'explore', hint: 'Keep experimenting!' };

    return {
      action: 'merge',
      hint:   `Try merging to unlock something new — check your element combinations!`,
      recipe: best,
    };
  }
}
