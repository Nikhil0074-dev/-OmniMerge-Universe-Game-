/**
 * Core/MergeEngine/RuleValidator.js
 * Validates merge attempts before they are resolved.
 * Handles mode-specific rules, era-compatibility, and cooldown logic.
 */

export class RuleValidator {
  constructor(mode = 'genesis') {
    this.mode = mode;
  }

  /**
   * Validate a merge attempt.
   * @param {string} idA
   * @param {string} idB
   * @param {object} context — { discovered, chronoTimeline, civilizationData }
   * @returns {{ valid: boolean, reason: string|null }}
   */
  validate(idA, idB, context = {}) {
    // Rule 1: Both elements must be discovered
    if (!context.discovered?.has(idA)) return { valid: false, reason: `${idA} has not been discovered yet.` };
    if (!context.discovered?.has(idB)) return { valid: false, reason: `${idB} has not been discovered yet.` };

    // Rule 2: Cannot merge an element with itself (unless mode allows)
    if (idA === idB && !this._selfMergeAllowed(idA)) {
      return { valid: false, reason: 'An element cannot merge with itself.' };
    }

    // Mode-specific rules
    if (this.mode === 'chrono') {
      return this._validateChrono(idA, idB, context);
    }
    if (this.mode === 'culinary') {
      return this._validateCulinary(idA, idB, context);
    }

    return { valid: true, reason: null };
  }

  _selfMergeAllowed(id) {
    // Some elements can self-merge (slime+slime → giant_slime)
    const selfMergeAllowed = ['slime','wolf','planet','galaxy','sushi','sea_serpent','thunder_wolf'];
    return selfMergeAllowed.includes(id);
  }

  _validateChrono(idA, idB, context) {
    const { chronoArtifacts } = context;
    if (!chronoArtifacts) return { valid: true, reason: null };

    const artA = chronoArtifacts.get(idA);
    const artB = chronoArtifacts.get(idB);

    if (artA && artB) {
      const { compatible, stability } = artA.checkCompatibility(artB);
      if (!compatible && stability < 0.3) {
        return {
          valid:  false,
          reason: `⚠️ Era instability! ${artA.era} and ${artB.era} are incompatible — timeline collapse risk.`,
        };
      }
    }

    return { valid: true, reason: null };
  }

  _validateCulinary(idA, idB, context) {
    const { culinaryProfiles } = context;
    if (!culinaryProfiles) return { valid: true, reason: null };

    const profA = culinaryProfiles.get(idA);
    const profB = culinaryProfiles.get(idB);

    if (profA && profB) {
      // Check allergen conflict (warn only — don't block)
      const shared = profA.allergens.filter(a => profB.allergens.includes(a));
      if (shared.length > 0) {
        // Still valid but warn
        return { valid: true, reason: `⚠️ Allergen note: contains ${shared.join(', ')}.` };
      }
    }

    return { valid: true, reason: null };
  }
}
