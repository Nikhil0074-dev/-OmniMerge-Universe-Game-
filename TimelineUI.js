/**
 * UI/TimelineUI/TimelineUI.js
 * Renders the timeline stability meter and civilization status for Chrono mode.
 */

export class TimelineUI {
  render(container, { stability, civSummary, lastEvent }) {
    if (!civSummary) { container.innerHTML = ''; return; }
    const stabPct   = Math.round(stability * 100);
    const stabColor = stabPct >= 70 ? '#4ade80' : stabPct >= 40 ? '#f5a623' : '#ef4444';
    container.innerHTML = `
      <div class="timeline-panel">
        <div class="timeline-title">⏳ Timeline Status</div>
        <div class="civ-level">
          <span class="civ-label">Civilization</span>
          <span class="civ-name">${civSummary.levelName}</span>
        </div>
        <div class="civ-stats">
          <div>Tech: <b>${civSummary.techLevel}</b></div>
          <div>Pop: <b>${civSummary.population}</b></div>
          <div>Stability: <b style="color:${civSummary.stability>=70?'#4ade80':'#f5a623'}">${civSummary.stability}%</b></div>
        </div>
        <div class="stability-row">
          <span>Timeline</span>
          <div class="stab-bar"><div class="stab-fill" style="width:${stabPct}%;background:${stabColor}"></div></div>
          <span style="color:${stabColor}">${stabPct}%</span>
        </div>
        ${lastEvent ? `<div class="timeline-event">📜 ${lastEvent}</div>` : ''}
      </div>
    `;
  }
}
