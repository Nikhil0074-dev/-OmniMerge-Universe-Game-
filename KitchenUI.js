/**
 * UI/KitchenUI/KitchenUI.js
 * Renders customer panel and flavor harmony meter for Culinary mode.
 */

export class KitchenUI {
  render(container, { customer, harmonyScore, lastReview }) {
    if (!customer) { container.innerHTML = ''; return; }
    const harmonyColor = harmonyScore >= 70 ? '#4ade80' : harmonyScore >= 40 ? '#f5a623' : '#ef4444';
    container.innerHTML = `
      <div class="kitchen-panel">
        <div class="customer-card">
          <div class="cust-emoji">${customer.emoji}</div>
          <div class="cust-info">
            <div class="cust-name">${customer.name}</div>
            <div class="cust-patience">Patience: ${'⬛'.repeat(customer.currentPatience)}${'⬜'.repeat(10-customer.currentPatience)}</div>
          </div>
        </div>
        ${harmonyScore !== null ? `
          <div class="harmony-meter">
            <div class="harmony-label">Flavor Harmony</div>
            <div class="harmony-bar">
              <div class="harmony-fill" style="width:${harmonyScore}%;background:${harmonyColor}"></div>
            </div>
            <div class="harmony-val" style="color:${harmonyColor}">${harmonyScore}%</div>
          </div>` : ''}
        ${lastReview ? `<div class="last-review">${lastReview}</div>` : ''}
      </div>
    `;
  }
}
