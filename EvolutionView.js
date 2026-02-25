/**
 * UI/EvolutionView/EvolutionView.js
 * Renders the creature DNA stats panel in Evolution mode.
 */

export class EvolutionView {
  render(container, { dnaA, dnaB, pairingScore }) {
    if (!dnaA && !dnaB) { container.innerHTML = ''; return; }

    const renderDNA = (dna, label) => dna ? `
      <div class="dna-card">
        <div class="dna-label">${label}</div>
        ${Object.entries(dna.traits).map(([k,v]) => `
          <div class="trait-row">
            <span class="trait-name">${k}</span>
            <div class="trait-bar"><div class="trait-fill" style="width:${Math.min(100,v*3)}%"></div></div>
            <span class="trait-val">${v}</span>
          </div>
        `).join('')}
        <div class="dna-affinity">⚡ ${dna.elementAffinity.toUpperCase()} · ${dna.behaviorPattern.toUpperCase()}</div>
        <div class="dna-power">PWR: ${dna.powerScore()}</div>
      </div>` : '';

    const scoreColor = pairingScore >= 70 ? '#4ade80' : pairingScore >= 40 ? '#f5a623' : '#ef4444';
    container.innerHTML = `
      <div class="evo-panel">
        <div class="evo-title">🧬 Pairing Analysis</div>
        <div class="dna-grid">
          ${renderDNA(dnaA, 'Slot A')}
          ${dnaA && dnaB ? `<div class="evo-score" style="color:${scoreColor}">${pairingScore}<span>/ 100</span></div>` : ''}
          ${renderDNA(dnaB, 'Slot B')}
        </div>
      </div>
    `;
  }
}
