/**
 * Systems/Economy/EconomySystem.js
 * Manages gold, spending, and economic events across all modes.
 */

export class EconomySystem {
  constructor(settings) {
    this.gold            = settings.startingGold       ?? 100;
    this.goldPerMerge    = settings.goldPerMerge        ?? 2;
    this.goldPerDiscovery= settings.goldPerDiscovery    ?? 25;
    this.hintCost        = settings.hintCost            ?? 10;
    this._listeners      = [];
  }

  onMerge(isDiscovery) {
    this.earn(this.goldPerMerge + (isDiscovery ? this.goldPerDiscovery : 0));
  }

  earn(amount) {
    this.gold += amount;
    this._notify('earn', amount);
  }

  spend(amount) {
    if (this.gold < amount) return false;
    this.gold -= amount;
    this._notify('spend', amount);
    return true;
  }

  canAfford(cost) { return this.gold >= cost; }

  onChange(cb) { this._listeners.push(cb); }
  _notify(type, amount) { this._listeners.forEach(cb => cb({ type, amount, balance: this.gold })); }

  toJSON() { return { gold: this.gold }; }
  fromJSON(d) { if (d.gold) this.gold = d.gold; }
}
