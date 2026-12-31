import { PortfolioModel } from '../../models/portfolioModel.js';
import { escapeHTML, icon, pageIntro, renderContactCta } from '../components.js';
import { renderSkillDonut } from '../visuals.js';

const groupIcons = {
  languages: 'code',
  frameworks: 'layers',
  'data-ai': 'database',
  tools: 'terminal',
  foundations: 'cpu',
  'ai-rag': 'spark'
};

export function renderSkillGroups(skills, query = '', activeGroup = 'all') {
  const normalized = String(query || '').trim().toLowerCase();
  const totalAll = skills.reduce((sum, g) => sum + g.items.length, 0);
  const filtered = skills
    .filter((group) => activeGroup === 'all' || group.id === activeGroup)
    .map((group) => {
      if (!normalized) return group;
      const matchesTitle = group.title.toLowerCase().includes(normalized) || group.description.toLowerCase().includes(normalized);
      const items = matchesTitle ? group.items : group.items.filter((item) => item.toLowerCase().includes(normalized));
      return { ...group, items };
    })
    .filter((group) => group.items.length > 0);

  if (!filtered.length) {
    return `<div class="empty-state"><h3>No skills match "${escapeHTML(query)}"</h3><p>Try searching for Java, Flutter, SQL, Spring Boot, or IoT — or reset the filter.</p></div>`;
  }

  return filtered.map((group) => {
    const sharePct = Math.round((group.items.length / totalAll) * 100);
    return `
      <article class="skill-group-card spot-card skill-group-card--${escapeHTML(group.accent || 'blue')}" id="${escapeHTML(group.id)}">
        <div class="skill-group__heading">
          <span class="skill-group-icon skill-group-icon--${escapeHTML(group.accent || 'blue')}">${icon(groupIcons[group.id] || 'layers', 19)}</span>
          <div class="skill-group__title-block">
            <div class="skill-group__meta">
              <span class="meta-mono">GROUP ${escapeHTML(group.number)} · ${sharePct}% OF TOOLKIT</span>
              <span class="badge badge--${escapeHTML(group.accent || 'blue')}">${String(group.items.length).padStart(2, '0')} Items</span>
            </div>
            <h3>${escapeHTML(group.title)}</h3>
            <p>${escapeHTML(group.description)}</p>
          </div>
        </div>
        <div class="skill-share-bar"><span class="skill-share-fill skill-share-fill--${escapeHTML(group.accent || 'blue')}" style="width:${Math.max(12, sharePct)}%"></span></div>
        <div class="skill-chip-list">
          ${group.items.map((item) => {
            const isMatch = normalized && item.toLowerCase().includes(normalized);
            return `<span class="skill-chip ${isMatch ? 'is-highlighted' : ''}">${escapeHTML(item)}</span>`;
          }).join('')}
        </div>
      </article>`;
  }).join('');
}

export function SkillsView({ query = '', activeGroup = 'all' } = {}) {
  const skills = PortfolioModel.getSkills();
  const { totalGroups, totalItems } = PortfolioModel.getSkillStats();

  return `
    <section class="page-section page-top-space">
      <div class="container">
        ${pageIntro({
          eyebrow: 'SKILLS & TOOLS',
          title: 'Skills &amp; <span class="serif-accent">Tools.</span>',
          description: 'All the programming languages, frameworks, databases, tools, and computer science basics I use to build software.'
        })}

        <div class="skills-overview-grid reveal viz-animate">
          <div class="card-surface spot-card">
            <div class="panel-header">
              <div>
                <p class="panel-kicker">BY CATEGORY</p>
                <h3>${totalItems} skills in ${totalGroups} groups</h3>
              </div>
              <span class="badge badge--teal">${totalItems} Total</span>
            </div>
            ${renderSkillDonut(skills)}
          </div>
          <div class="skills-search-panel card-surface">
            <p class="panel-kicker">FIND A SKILL</p>
            <h3>Search anything I know</h3>
            <p class="panel-subcopy">Type a language, framework, or tool below to highlight it right away. You can also click any group in the chart to jump down.</p>
            <div class="search-field">
              ${icon('search', 16)}
              <input id="skill-search" type="search" value="${escapeHTML(query)}" placeholder="Search e.g. Java, Flutter, PostGIS, Docker..." aria-label="Search skills" />
            </div>
            <div class="skills-metric-strip">
              <div><strong>0${totalGroups}</strong><span>Categories</span></div>
              <div><strong>${totalItems}</strong><span>Skills &amp; Concepts</span></div>
              <div><strong>AI / RAG</strong><span>LLM Workflows</span></div>
            </div>
          </div>
        </div>

        <div class="skill-filter-bar reveal" role="group" aria-label="Filter skill groups">
          <button type="button" class="filter-button ${activeGroup === 'all' ? 'is-active' : ''}" data-skill-group="all" aria-pressed="${activeGroup === 'all'}">All <span class="filter-count">${totalItems}</span></button>
          ${skills.map((g) => `<button type="button" class="filter-button ${activeGroup === g.id ? 'is-active' : ''}" data-skill-group="${escapeHTML(g.id)}" aria-pressed="${activeGroup === g.id}">${escapeHTML(g.title)} <span class="filter-count">${g.items.length}</span></button>`).join('')}
        </div>

        <div class="skills-groups-grid" id="skills-groups-container">
          ${renderSkillGroups(skills, query, activeGroup)}
        </div>

        <div class="info-callout reveal">
          <span class="info-callout__icon">${icon('spark', 18)}</span>
          <p>I focus on learning strong basics first (OOP, DSA, DBMS), so I can pick up any new framework or tool quickly when needed.</p>
        </div>
      </div>
    </section>

    <div class="container section-space section-end-space">${renderContactCta()}</div>`;
}
