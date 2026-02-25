/**
 * Core/DataModels/CivilizationData.js
 * Civilization state model — grows as civilizations are discovered.
 */

export class CivilizationData {
  constructor() {
    this.level         = 0;      // 0–10 civilization tier
    this.techLevel     = 0;      // accumulated tech from discoveries
    this.culturalScore = 0;
    this.economicPower = 0;
    this.politicalStability = 100; // 0–100
    this.population    = 0;
    this.history       = [];     // array of { event, timestamp }
  }

  /** Apply impact of discovering a new artifact/invention. */
  applyDiscovery(artifact) {
    const impact = artifact?.civilizationImpact || 0;
    this.techLevel     += impact;
    this.culturalScore += Math.round(impact * 0.6);
    this.economicPower += Math.round(impact * 0.8);
    this.level          = Math.min(10, Math.floor(this.techLevel / 100));
    this.population     = Math.round(100 * Math.pow(2, this.level));
    this.history.push({ event: `Discovered: ${artifact?.id}`, techGain: impact, timestamp: Date.now() });
  }

  /** Apply timeline instability from incompatible era merges. */
  applyInstability(amount) {
    this.politicalStability = Math.max(0, this.politicalStability - amount * 10);
  }

  /** Summarize current civilization state. */
  getSummary() {
    const labels = ['Stone Age','Bronze Age','Iron Age','Classical','Medieval','Renaissance',
                    'Industrial','Modern','Information','Space Age','Kardashev I'];
    return {
      levelName:  labels[this.level] || 'Unknown',
      level:      this.level,
      techLevel:  this.techLevel,
      population: this.population.toLocaleString(),
      stability:  this.politicalStability,
    };
  }
}
