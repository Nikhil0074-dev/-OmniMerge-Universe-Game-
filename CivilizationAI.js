/**
 * Core/AI/CivilizationAI.js
 * Simulates civilization growth events based on discovered elements.
 */

export class CivilizationAI {
  constructor(civData) {
    this.civ = civData;
  }

  /**
   * Process a new discovery and generate a world event.
   * @param {object} artifact
   * @returns {{ event: string, impact: string }}
   */
  processDiscovery(artifact) {
    this.civ.applyDiscovery(artifact);
    return this._generateEvent(artifact);
  }

  _generateEvent(artifact) {
    const level    = this.civ.level;
    const events   = {
      0: ['Hunter-gatherer tribes form around campfires.',   'Cave paintings record the first stories.'],
      1: ['Clay pots enable food storage — starvation recedes.','The wheel transforms trade routes.'],
      2: ['Iron weapons rewrite the balance of power.','Philosophers debate the nature of reality.'],
      3: ['Great empires rise, connecting distant cultures.','Roman roads span a continent.'],
      4: ['Cathedrals pierce the sky.', 'Crusaders carry ideas across civilizations.'],
      5: ['Artists reimagine the human form.', 'Printing press ignites a revolution in thought.'],
      6: ['Factories reshape the landscape forever.', 'Steam ships shrink the ocean.'],
      7: ['Cities glow with electric light.', 'Radio carries voices across continents.'],
      8: ['Satellites orbit a networked Earth.', 'AI processes more data than all libraries combined.'],
      9: ['First colony established on Mars.', 'Faster-than-light communication theorized.'],
      10:['Civilization taps stellar energy.', 'Post-scarcity achieved for all sentient life.'],
    };
    const pool = events[Math.min(10, level)] || ['Civilization advances.'];
    return {
      event:  pool[Math.floor(Math.random() * pool.length)],
      impact: artifact ? `+${artifact.civilizationImpact} civilization progress` : '',
    };
  }

  /**
   * Check for a civilization crisis (political instability).
   * @returns {{ crisis: boolean, description: string }}
   */
  checkForCrisis() {
    if (this.civ.politicalStability < 30) {
      return { crisis: true,  description: '⚠️ Political instability threatens the civilization!' };
    }
    if (this.civ.politicalStability < 60) {
      return { crisis: false, description: '⚡ Tensions rising — merges needed to stabilize.' };
    }
    return { crisis: false, description: '' };
  }
}
