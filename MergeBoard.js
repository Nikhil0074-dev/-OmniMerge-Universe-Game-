/**
 * UI/MergeBoard/MergeBoard.js
 * Renders and manages the central merge board — drag/drop, slots, result display.
 */

export class MergeBoard {
  constructor(container, { onMerge, onSlotChange }) {
    this.container   = container;
    this.onMerge     = onMerge;
    this.onSlotChange= onSlotChange;
    this.slotA       = null;
    this.slotB       = null;
    this._render();
    this._bindEvents();
  }

  _render() {
    this.container.innerHTML = `
      <div class="mb-header">
        <span class="mb-title">⚗️ Merge Laboratory</span>
        <span class="mb-hint">Drag elements into slots or click them from the library</span>
      </div>
      <div class="mb-slots">
        <div class="mb-slot" id="slot-a" data-slot="a">
          <div class="slot-inner">
            <span class="slot-emoji" id="slot-a-emoji">?</span>
            <span class="slot-name" id="slot-a-name"></span>
            <span class="slot-placeholder">Drop here</span>
          </div>
          <button class="slot-clear" id="clear-a" title="Clear slot">✕</button>
        </div>
        <div class="mb-plus">+</div>
        <div class="mb-slot" id="slot-b" data-slot="b">
          <div class="slot-inner">
            <span class="slot-emoji" id="slot-b-emoji">?</span>
            <span class="slot-name" id="slot-b-name"></span>
            <span class="slot-placeholder">Drop here</span>
          </div>
          <button class="slot-clear" id="clear-b" title="Clear slot">✕</button>
        </div>
      </div>
      <button class="mb-btn" id="merge-btn" disabled>⚗️ MERGE</button>
      <div class="mb-result" id="result-area"></div>
    `;
  }

  _bindEvents() {
    this.container.querySelector('#merge-btn').addEventListener('click', () => {
      if (this.slotA && this.slotB) this.onMerge(this.slotA, this.slotB);
    });

    ['a','b'].forEach(s => {
      const slot = this.container.querySelector(`#slot-${s}`);
      slot.addEventListener('dragover', e => { e.preventDefault(); slot.classList.add('drag-over'); });
      slot.addEventListener('dragleave', ()  => slot.classList.remove('drag-over'));
      slot.addEventListener('drop', e => {
        e.preventDefault();
        slot.classList.remove('drag-over');
        const id = e.dataTransfer.getData('text/plain');
        if (id) this.fillSlot(s, id);
      });
      this.container.querySelector(`#clear-${s}`).addEventListener('click', () => this.clearSlot(s));
    });
  }

  /** Fill a slot with an element. */
  fillSlot(slot, id, element) {
    if (slot === 'a') this.slotA = id;
    else              this.slotB = id;
    if (element) this._updateSlotDOM(slot, element);
    this._updateMergeBtn();
    this.onSlotChange?.({ slot, id });
  }

  _updateSlotDOM(slot, element) {
    const slotEl  = this.container.querySelector(`#slot-${slot}`);
    slotEl.classList.add('filled');
    this.container.querySelector(`#slot-${slot}-emoji`).textContent = element.emoji;
    this.container.querySelector(`#slot-${slot}-name`).textContent  = element.name;
    slotEl.querySelector('.slot-placeholder').style.display = 'none';
    slotEl.querySelector('.slot-clear').style.display       = 'block';
  }

  clearSlot(slot) {
    if (slot === 'a') this.slotA = null;
    else              this.slotB = null;

    const slotEl  = this.container.querySelector(`#slot-${slot}`);
    slotEl.classList.remove('filled');
    this.container.querySelector(`#slot-${slot}-emoji`).textContent = '?';
    this.container.querySelector(`#slot-${slot}-name`).textContent  = '';
    slotEl.querySelector('.slot-placeholder').style.display = 'block';
    slotEl.querySelector('.slot-clear').style.display       = 'none';
    this.hideResult();
    this._updateMergeBtn();
  }

  clearAll() { this.clearSlot('a'); this.clearSlot('b'); }

  _updateMergeBtn() {
    this.container.querySelector('#merge-btn').disabled = !(this.slotA && this.slotB);
  }

  /** Show successful merge result. */
  showResult({ element, rarity, isNew, extraInfo = '' }) {
    const rarityClass = rarity.toLowerCase();
    this.container.querySelector('#result-area').innerHTML = `
      <div class="result-card result-${rarityClass} show">
        ${isNew ? '<div class="result-badge">✨ NEW DISCOVERY!</div>' : ''}
        <div class="result-emoji">${element.emoji}</div>
        <div class="result-name r-${rarityClass}">${element.name}</div>
        <div class="result-rarity r-${rarityClass}">⬥ ${rarity} ⬥</div>
        <div class="result-desc">${element.description}</div>
        ${extraInfo ? `<div class="result-extra">${extraInfo}</div>` : ''}
        <div class="result-actions">
          <button class="action-btn primary" id="use-a">→ Slot A</button>
          <button class="action-btn secondary" id="use-b">→ Slot B</button>
        </div>
      </div>
    `;

    // Bind use-result buttons
    const area = this.container.querySelector('#result-area');
    area.querySelector('#use-a')?.addEventListener('click', () => {
      this.fillSlot('a', element.id, element);
    });
    area.querySelector('#use-b')?.addEventListener('click', () => {
      this.fillSlot('b', element.id, element);
    });
  }

  /** Show failed merge. */
  showNoResult() {
    this.container.querySelector('#result-area').innerHTML = `
      <div class="no-result show"><span class="nr-icon">💨</span>No known combination — keep exploring!</div>
    `;
    // Shake the merge button
    const btn = this.container.querySelector('#merge-btn');
    btn.style.animation = 'none';
    void btn.offsetWidth;
    btn.style.animation = 'shake 0.4s';
  }

  hideResult() {
    this.container.querySelector('#result-area').innerHTML = '';
  }
}
