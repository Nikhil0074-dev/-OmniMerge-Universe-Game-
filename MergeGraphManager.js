/**
 * Core/MergeEngine/MergeGraphManager.js
 * Manages the dependency graph of all element relationships.
 * Enables discovery path analysis and hint generation.
 */

export class MergeGraphManager {
  constructor() {
    // Adjacency: elementId => Set<elementId> (elements this can merge with)
    this._adjacency = new Map();
    // Result map: 'a+b' => resultId
    this._results   = new Map();
    // Depth: elementId => min steps from a starter element
    this._depth     = new Map();
  }

  /**
   * Register a recipe into the graph.
   * @param {string} a
   * @param {string} b
   * @param {string} result
   */
  addRecipe(a, b, result) {
    if (!this._adjacency.has(a)) this._adjacency.set(a, new Set());
    if (!this._adjacency.has(b)) this._adjacency.set(b, new Set());
    if (!this._adjacency.has(result)) this._adjacency.set(result, new Set());

    this._adjacency.get(a).add(b);
    this._adjacency.get(b).add(a);
    this._results.set(`${a}+${b}`, result);
    this._results.set(`${b}+${a}`, result);
  }

  /**
   * Compute discovery depths using BFS from starter elements.
   * @param {string[]} starters — IDs of starting elements
   */
  computeDepths(starters) {
    this._depth = new Map();
    const queue = [...starters];
    starters.forEach(s => this._depth.set(s, 0));

    while (queue.length > 0) {
      const current = queue.shift();
      const currentDepth = this._depth.get(current);
      const neighbors = this._adjacency.get(current) || new Set();

      neighbors.forEach(neighbor => {
        const resultKey = `${current}+${neighbor}`;
        const result = this._results.get(resultKey);
        if (result && !this._depth.has(result)) {
          this._depth.set(result, currentDepth + 1);
          queue.push(result);
        }
      });
    }
  }

  /** Get discovery depth of an element (min merges from start). */
  getDepth(elementId) {
    return this._depth.get(elementId) ?? Infinity;
  }

  /**
   * Find the shortest discovery path to a target element.
   * @param {string} target
   * @param {Set<string>} discovered
   * @returns {string[]} ordered list of element IDs to merge
   */
  findPath(target, discovered) {
    // BFS backwards from target
    const visited = new Set();
    const queue   = [{ id: target, path: [target] }];

    while (queue.length) {
      const { id, path } = queue.shift();
      if (discovered.has(id)) return path.reverse();
      if (visited.has(id)) continue;
      visited.add(id);

      // Find all recipes that produce `id`
      this._results.forEach((result, key) => {
        if (result === id) {
          const [a, b] = key.split('+');
          if (!visited.has(a)) queue.push({ id: a, path: [...path, a] });
          if (!visited.has(b)) queue.push({ id: b, path: [...path, b] });
        }
      });
    }
    return [];
  }

  /**
   * Get all elements directly reachable from a discovered set.
   * @param {Set<string>} discovered
   * @returns {Array<{a:string, b:string, result:string}>}
   */
  getReachableFrom(discovered) {
    const reachable = [];
    const seen      = new Set();

    discovered.forEach(a => {
      discovered.forEach(b => {
        const key = `${a}+${b}`;
        const result = this._results.get(key);
        if (result && !discovered.has(result) && !seen.has(result)) {
          seen.add(result);
          reachable.push({ a, b, result });
        }
      });
    });

    return reachable;
  }

  /** Total elements in the graph. */
  get totalElements() { return this._adjacency.size; }

  /** Total recipes registered. */
  get totalRecipes()  { return this._results.size / 2; }
}
