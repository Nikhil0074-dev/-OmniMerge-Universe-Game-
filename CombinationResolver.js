/**
 * Core/MergeEngine/CombinationResolver.js
 * Resolves merge combinations by looking up the recipe graph.
 * Bidirectional — A+B === B+A.
 */

export class CombinationResolver {
  constructor(rulesMap) {
    // rulesMap: Map<'a+b', resultId>
    this._map = rulesMap;
  }

  /**
   * Resolve a merge of two element IDs.
   * @param {string} idA
   * @param {string} idB
   * @returns {string|null} resultId or null if no recipe exists
   */
  resolve(idA, idB) {
    return this._map.get(`${idA}+${idB}`)
        || this._map.get(`${idB}+${idA}`)
        || null;
  }

  /**
   * Check if a combination exists without returning result.
   */
  canMerge(idA, idB) {
    return this.resolve(idA, idB) !== null;
  }

  /**
   * Get all recipes that produce a given element.
   * @param {string} resultId
   * @returns {Array<[string,string]>} list of [a, b] pairs
   */
  getRecipesFor(resultId) {
    const recipes = [];
    this._map.forEach((result, key) => {
      if (result === resultId) {
        const [a, b] = key.split('+');
        // Deduplicate — only add if reverse not already present
        if (!recipes.some(r => r[0] === b && r[1] === a)) {
          recipes.push([a, b]);
        }
      }
    });
    return recipes;
  }

  /**
   * Get all possible results from a given element.
   * @param {string} idA
   * @returns {Array<{with: string, result: string}>}
   */
  getAllResultsUsing(idA) {
    const results = [];
    this._map.forEach((result, key) => {
      const [a, b] = key.split('+');
      if (a === idA) results.push({ with: b, result });
      else if (b === idA) results.push({ with: a, result });
    });
    return results;
  }

  /** Total number of known recipes. */
  get totalRecipes() {
    // Divide by 2 since A+B and B+A are both stored
    return this._map.size / 2;
  }

  /**
   * Build a CombinationResolver from a flat array of [a, b, result] tuples.
   * @param {Array<[string,string,string]>} recipes
   * @returns {CombinationResolver}
   */
  static fromArray(recipes) {
    const map = new Map();
    recipes.forEach(([a, b, result]) => {
      map.set(`${a}+${b}`, result);
      map.set(`${b}+${a}`, result);
    });
    return new CombinationResolver(map);
  }
}
