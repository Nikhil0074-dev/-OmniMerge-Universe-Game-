/**
 * Systems/UnlockSystem/UnlockSystem.js
 * Manages locked content, hint unlocks, and special reveal mechanics.
 */

export class UnlockSystem {
  constructor(settings) {
    this._unlocked           = new Set();
    this._hintCount          = 0;
    this.hintUnlockThreshold = settings.hintUnlockThreshold         ?? 5;
    this.autoHintAfter       = settings.autoHintAfterFailedMerges    ?? 5;
    this._failedAttempts     = 0;
    this._listeners          = [];
  }

  /** Track a failed merge — may trigger auto-hint. */
  onFailedMerge() {
    this._failedAttempts++;
    if (this._failedAttempts >= this.autoHintAfter) {
      this._failedAttempts = 0;
      this._emit('autoHint');
    }
  }

  /** Called on successful discovery. */
  onDiscovery(elementId) {
    this._unlocked.add(elementId);
    this._failedAttempts = 0;
  }

  /** Whether a feature/element is unlocked. */
  isUnlocked(id) { return this._unlocked.has(id); }

  /** Request a hint — costs one hint token if available. */
  requestHint(economy) {
    if (!economy.spend(economy.hintCost)) return null;
    this._hintCount++;
    return this._hintCount;
  }

  on(event, cb) { this._listeners.push({ event, cb }); }
  _emit(event, data) {
    this._listeners.filter(l => l.event === event).forEach(l => l.cb(data));
  }

  toJSON() { return { unlocked: [...this._unlocked], hintCount: this._hintCount }; }
  fromJSON(d) {
    (d.unlocked ?? []).forEach(id => this._unlocked.add(id));
    this._hintCount = d.hintCount ?? 0;
  }
}
