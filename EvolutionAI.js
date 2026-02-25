/**
 * Core/AI/EvolutionAI.js
 * Handles creature evolution scoring, battle simulation, and mutation.
 */

export class EvolutionAI {
  /**
   * Score a potential evolution pairing.
   * @param {CreatureDNA} a
   * @param {CreatureDNA} b
   * @returns {number} 0–100 compatibility score
   */
  scorePairing(a, b) {
    // Affinity bonuses
    const affinityMatrix = {
      fire:    { fire: 5, ice: -3, thunder: 3, water: -4, shadow: 2, light: 1 },
      ice:     { ice: 5, fire: -3, thunder: -1, water: 3, shadow: -2, light: 4 },
      thunder: { thunder: 5, water: 3, fire: 2, ice: -1, shadow: -1, light: 2 },
      water:   { water: 5, fire: -4, thunder: 3, ice: 3, shadow: 0, light: 2 },
      shadow:  { shadow: 5, light: -5, fire: 2, ice: 0, thunder: -1, water: 1 },
      light:   { light: 5, shadow: -5, fire: 1, ice: 4, thunder: 2, water: 2 },
    };
    const affinityBonus = (affinityMatrix[a.elementAffinity]?.[b.elementAffinity] ?? 0) * 5;

    // Behavior compatibility
    const behaviorCompat = {
      aggressive: { aggressive: 8, defensive: 3, cunning: 6, chaotic: 5 },
      defensive:  { aggressive: 3, defensive: 8, cunning: 4, chaotic: 2 },
      cunning:    { aggressive: 6, defensive: 4, cunning: 8, chaotic: 3 },
      chaotic:    { aggressive: 5, defensive: 2, cunning: 3, chaotic: 10 },
    };
    const behaviorBonus = behaviorCompat[a.behaviorPattern]?.[b.behaviorPattern] ?? 5;

    // Power balance — neither too similar nor too different
    const powerDiff   = Math.abs(a.powerScore() - b.powerScore());
    const powerPenalty= Math.min(20, powerDiff * 0.5);

    return Math.max(0, Math.min(100, 50 + affinityBonus + behaviorBonus - powerPenalty));
  }

  /**
   * Simulate a battle between two creatures.
   * @param {CreatureDNA} attacker
   * @param {CreatureDNA} defender
   * @returns {{ winner: 'attacker'|'defender', rounds: object[] }}
   */
  simulateBattle(attacker, defender) {
    let atkHP = attacker.traits.resilience * 10;
    let defHP = defender.traits.resilience * 10;
    const rounds = [];
    let round = 0;

    while (atkHP > 0 && defHP > 0 && round < 20) {
      round++;
      // Attacker strikes
      const atkDamage = Math.max(1, attacker.traits.strength - Math.floor(defender.traits.resilience * 0.3)
                        + Math.floor(Math.random() * attacker.traits.agility * 0.5));
      defHP -= atkDamage;

      // Defender counterstrikes
      const defDamage = Math.max(1, defender.traits.strength - Math.floor(attacker.traits.resilience * 0.3)
                        + Math.floor(Math.random() * defender.traits.agility * 0.3));
      atkHP -= defDamage;

      rounds.push({ round, atkDamage, defDamage, atkHP: Math.max(0,atkHP), defHP: Math.max(0,defHP) });
    }

    return { winner: atkHP > defHP ? 'attacker' : 'defender', rounds };
  }

  /**
   * Check if a creature should spontaneously mutate.
   * @param {CreatureDNA} dna
   * @returns {{ mutated: boolean, traitBoosted: string|null }}
   */
  checkMutation(dna) {
    if (Math.random() > dna.mutationChance) return { mutated: false, traitBoosted: null };
    const traits  = ['strength','agility','intelligence','resilience'];
    const boosted = traits[Math.floor(Math.random() * traits.length)];
    dna.traits[boosted] += Math.ceil(Math.random() * 3);
    return { mutated: true, traitBoosted: boosted };
  }
}
