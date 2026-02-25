/**
 * Systems/Reputation/ReputationSystem.js
 * XP and level system for the player.
 */

export class ReputationSystem {
  constructor(settings) {
    this.xp              = 0;
    this.level           = 1;
    this.levelThresholds = settings.levels ?? [0,100,250,500,1000,2000,4000,7000,12000,20000];
    this.multipliers     = settings.xpPerRarityMultiplier ?? {};
    this.baseXpPerMerge  = settings.xpPerMerge     ?? 5;
    this.xpPerDiscovery  = settings.xpPerDiscovery ?? 50;
    this._listeners      = [];
  }

  addXP(baseAmount, rarity = 'BASIC') {
    const mult   = this.multipliers[rarity] ?? 1;
    const earned = Math.round(baseAmount * mult);
    this.xp += earned;
    this._checkLevelUp();
    this._notify(earned);
    return earned;
  }

  onMerge(isDiscovery, rarity = 'BASIC') {
    return this.addXP(this.baseXpPerMerge + (isDiscovery ? this.xpPerDiscovery : 0), rarity);
  }

  _checkLevelUp() {
    while (this.level < this.levelThresholds.length &&
           this.xp >= this.levelThresholds[this.level]) {
      this.level++;
      this._notify(0, true);
    }
  }

  get xpToNextLevel() {
    const next = this.levelThresholds[this.level];
    return next ? next - this.xp : 0;
  }

  onChange(cb) { this._listeners.push(cb); }
  _notify(earned, levelUp = false) {
    this._listeners.forEach(cb => cb({ xp: this.xp, level: this.level, earned, levelUp }));
  }

  toJSON() { return { xp: this.xp, level: this.level }; }
  fromJSON(d) { if (d.xp) { this.xp = d.xp; this.level = d.level ?? 1; } }
}
