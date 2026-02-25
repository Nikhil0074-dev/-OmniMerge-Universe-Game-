/**
 * Core/MergeEngine/DiscoverySystem.js
 * Tracks all discovered elements, emits discovery events, manages milestone rewards.
 */

export class DiscoverySystem {
  constructor() {
    this._discovered = new Map(); // id => { element, timestamp, mergeCount }
    this._listeners  = new Map(); // eventName => [callbacks]
    this._milestones = [
      { count: 10,  reward: 'Apprentice Alchemist',  emoji: '⚗️' },
      { count: 25,  reward: 'Explorer',               emoji: '🧭' },
      { count: 50,  reward: 'Sage',                   emoji: '📚' },
      { count: 75,  reward: 'Grand Discoverer',        emoji: '🌟' },
      { count: 100, reward: 'Master of Elements',     emoji: '👑' },
      { count: 130, reward: 'Cosmic Weaver',          emoji: '🌌' },
      { count: 160, reward: 'Omniscient',             emoji: '👁️' },
    ];
    this._achievedMilestones = new Set();
  }

  /**
   * Register a discovery.
   * @param {Element} element
   * @returns {{ isNew: boolean, milestone: object|null }}
   */
  discover(element) {
    const isNew = !this._discovered.has(element.id);

    if (isNew) {
      element.discover();
      this._discovered.set(element.id, { element, mergeCount: 0 });
      this._emit('discover', element);
    }

    // Increment merge count
    const record = this._discovered.get(element.id);
    record.mergeCount++;

    // Check milestones
    const milestone = this._checkMilestone();

    return { isNew, milestone };
  }

  /** Check if a new milestone has been reached. */
  _checkMilestone() {
    const count = this._discovered.size;
    for (const m of this._milestones) {
      if (count >= m.count && !this._achievedMilestones.has(m.count)) {
        this._achievedMilestones.add(m.count);
        this._emit('milestone', m);
        return m;
      }
    }
    return null;
  }

  /** Whether an element ID has been discovered. */
  has(id) { return this._discovered.has(id); }

  /** Get all discovered element IDs. */
  getDiscovered() { return [...this._discovered.keys()]; }

  /** Discovered count. */
  get count() { return this._discovered.size; }

  /** Completion percentage against a total. */
  completionPercent(total) { return Math.round(this._discovered.size / total * 1000) / 10; }

  /** Subscribe to a discovery event. */
  on(event, callback) {
    if (!this._listeners.has(event)) this._listeners.set(event, []);
    this._listeners.get(event).push(callback);
    return () => this._listeners.get(event).filter(cb => cb !== callback);
  }

  _emit(event, data) {
    (this._listeners.get(event) || []).forEach(cb => cb(data));
  }

  /** Serialize for save. */
  toJSON() {
    return {
      discovered:          [...this._discovered.keys()],
      achievedMilestones:  [...this._achievedMilestones],
    };
  }

  /** Restore from save data. */
  fromJSON(data, elementRegistry) {
    (data.discovered || []).forEach(id => {
      const el = elementRegistry.get(id);
      if (el) this._discovered.set(id, { element: el, mergeCount: 0 });
    });
    (data.achievedMilestones || []).forEach(m => this._achievedMilestones.add(m));
  }
}
