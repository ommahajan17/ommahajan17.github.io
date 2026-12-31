import { PortfolioModel } from '../../models/portfolioModel.js';
import { escapeHTML, icon, pageIntro, renderContactCta, renderTagList, sanitizeUrl } from '../components.js';
import { renderSmartMedia, renderProjectArtwork, renderMiniProjectsShowcase } from '../visuals.js';

function projectCard(project, totalProjects = PortfolioModel.getProjects('All').length, index = 0, instantReveal = false) {
  const safeRepoUrl = sanitizeUrl(project.repositoryUrl);
  const paddedTotal = String(totalProjects).padStart(2, '0');
  const contactHref = `#/contact?topic=${encodeURIComponent(project.name)}`;
  const revealClass = instantReveal ? 'reveal is-visible card-filter-in' : 'reveal';
  const delayStyle = instantReveal ? ` style="animation-delay: ${Math.min(index, 4) * 45}ms"` : '';

  return `
    <article class="project-card spot-card project-card--${escapeHTML(project.accent)} ${revealClass}"${delayStyle} data-project-card>
      <div class="project-card__media">
        ${renderSmartMedia({
          assetKey: project.assetKey,
          alt: `${project.name} preview image`,
          fallbackHtml: renderProjectArtwork(project),
          className: 'project-card__visual',
          lightbox: false
        })}
        <span class="project-media-index">${escapeHTML(project.number)} / ${paddedTotal}</span>
      </div>
      <div class="project-card__body">
        <div class="project-card__meta-row">
          <span class="badge badge--${escapeHTML(project.accent)}">${escapeHTML(project.highlight)}</span>
          <span class="meta-mono">${escapeHTML(project.period)}</span>
        </div>
        <h2>${escapeHTML(project.name)}</h2>
        <p class="project-subtitle">${escapeHTML(project.subtitle)}</p>
        <p class="project-description">${escapeHTML(project.description)}</p>
        <div class="tag-list">${renderTagList(project.stack)}</div>
        <div class="project-card__action">
          <div class="project-card__links">
            <button class="project-open-link" type="button" data-open-project="${escapeHTML(project.id)}" aria-label="View details for ${escapeHTML(project.name)}">Details ${icon('diagonal', 14)}</button>
            ${safeRepoUrl
              ? `<a class="project-repo-link" href="${escapeHTML(safeRepoUrl)}" target="_blank" rel="noopener noreferrer">Code ${icon('external', 13)}</a>`
              : `<a class="project-inquire-link" href="${escapeHTML(contactHref)}">Ask about project ${icon('arrow', 13)}</a>`}
          </div>
          <span class="project-card__categories">${project.categories.map((category) => `<span>${escapeHTML(category)}</span>`).join('')}</span>
        </div>
      </div>
    </article>`;
}

export function ProjectsView({ activeFilter = 'All', query = '', layout = 'grid' } = {}) {
  const projectFilters = PortfolioModel.getProjectFilters();
  const counts = PortfolioModel.getProjectCounts();
  const totalProjects = counts.All;
  const projects = PortfolioModel.getProjects(activeFilter, query);
  const miniSummary = PortfolioModel.getMiniProjectsSummary();

  const allProjects = PortfolioModel.getProjects('All');
  const flagship = allProjects[0];
  const flagshipRepo = flagship ? sanitizeUrl(flagship.repositoryUrl) : '';
  const hasFiltersActive = activeFilter !== 'All' || Boolean(String(query || '').trim());

  const segmentSum = projectFilters.slice(1).reduce((sum, f) => sum + (counts[f] || 0), 0);
  const segColors = {
    'Full Stack': '#1d4ed8',
    Backend: '#0f172a',
    'AI/ML': '#059669',
    Mobile: '#6d28d9',
    IoT: '#b45309'
  };

  return `
    <section class="page-section page-top-space">
      <div class="container">
        ${pageIntro({
          eyebrow: 'PROJECTS',
          title: 'My <span class="serif-accent">Projects.</span>',
          description: 'Full-stack apps, Flutter mobile projects, AI/ML tools, and IoT robotics I have built for college, research, and teams.'
        })}

        ${flagship ? `
          <article class="flagship-card spot-card reveal">
            <div class="flagship-card__media">
              ${renderSmartMedia({
                assetKey: flagship.assetKey,
                alt: `${flagship.name} flagship project preview`,
                fallbackHtml: renderProjectArtwork(flagship),
                className: 'flagship-visual',
                lightbox: true,
                eager: true
              })}
            </div>
            <div class="flagship-card__body">
              <div class="project-card__meta-row">
                <span class="badge badge--${escapeHTML(flagship.accent)}">★ Flagship Project · ${escapeHTML(flagship.period)}</span>
                <span class="meta-mono">${escapeHTML(flagship.categories.join(' · '))}</span>
              </div>
              <h2>${escapeHTML(flagship.name)} — ${escapeHTML(flagship.subtitle)}</h2>
              <p>${escapeHTML(flagship.description)}</p>
              <div class="flagship-arch-pills">
                ${(flagship.architecture || []).map((a) => `<span><strong>${escapeHTML(a.layer)}:</strong> ${escapeHTML(a.tools)}</span>`).join('')}
              </div>
              <div class="flagship-actions">
                <button type="button" class="button button--primary button--small" data-open-project="${escapeHTML(flagship.id)}">Inspect Architecture ${icon('diagonal', 14)}</button>
                ${flagshipRepo
                  ? `<a class="button button--outline button--small" href="${escapeHTML(flagshipRepo)}" target="_blank" rel="noopener noreferrer">${icon('github', 15)} Source Code</a>`
                  : `<a class="button button--outline button--small" href="#/contact?topic=${encodeURIComponent(flagship.name)}">${icon('mail', 15)} Ask About Project</a>`}
              </div>
            </div>
          </article>` : ''}

        <div class="coverage-card card-surface reveal">
          <div class="coverage-head">
            <span class="panel-kicker">DOMAIN COVERAGE ACROSS ${totalProjects} PROJECTS</span>
            <div class="coverage-legend">
              ${projectFilters.slice(1).map((f) => `<span><i style="background:${segColors[f] || '#1d4ed8'}"></i>${escapeHTML(f)} (${counts[f] || 0})</span>`).join('')}
            </div>
          </div>
          <div class="coverage-bar" role="img" aria-label="Project coverage across Full Stack, Backend, AI/ML, Mobile, and IoT">
            ${projectFilters.slice(1).map((f) => {
              const pct = segmentSum > 0 ? ((counts[f] || 0) / segmentSum) * 100 : 25;
              return `<span style="width:${pct.toFixed(1)}%; background:${segColors[f] || '#1d4ed8'}" title="${escapeHTML(f)}: ${counts[f] || 0} projects"></span>`;
            }).join('')}
          </div>
        </div>

        <div class="project-toolbar reveal">
          <div class="project-toolbar__left">
            <div class="search-field search-field--compact">
              ${icon('search', 15)}
              <input id="project-search" type="search" value="${escapeHTML(query)}" placeholder="Search project or tech..." aria-label="Search projects" />
            </div>
            <div class="project-filters" role="group" aria-label="Filter projects">
              ${projectFilters.map((filter) => `
                <button type="button" class="filter-button ${activeFilter === filter ? 'is-active' : ''}" data-project-filter="${escapeHTML(filter)}" aria-pressed="${activeFilter === filter}">
                  <span>${escapeHTML(filter)}</span>
                  <span class="filter-count">${counts[filter] ?? 0}</span>
                </button>`).join('')}
            </div>
          </div>
          <div class="project-toolbar__right">
            ${hasFiltersActive ? `<button type="button" class="clear-filters-btn" data-action="reset-project-filters">Clear filters</button>` : ''}
            <span class="project-result-count">Showing ${projects.length} of ${totalProjects} projects</span>
            <div class="layout-toggle" role="group" aria-label="Toggle layout">
              <button type="button" class="layout-btn ${layout !== 'list' ? 'is-active' : ''}" data-project-layout="grid" aria-pressed="${layout !== 'list'}" aria-label="Grid view" title="Grid view">${icon('grid', 15)}</button>
              <button type="button" class="layout-btn ${layout === 'list' ? 'is-active' : ''}" data-project-layout="list" aria-pressed="${layout === 'list'}" aria-label="List view" title="List view">${icon('list', 15)}</button>
            </div>
          </div>
        </div>

        <div class="projects-list ${layout === 'list' ? 'projects-list--rows' : ''}" id="projects-grid">
          ${projects.length
            ? projects.map((project, index) => projectCard(project, totalProjects, index, false)).join('')
            : '<div class="empty-state"><h3>No matching projects</h3><p>Try clearing the search query or selecting another area filter.</p></div>'}
        </div>

        <div class="info-callout reveal">
          <span class="info-callout__icon">${icon('layers', 18)}</span>
          <p>Click <strong>Details</strong> on any card to see how it is built and all the tools used. Want a demo or code walkthrough? <a href="#/contact">Send me a message</a>.</p>
        </div>

        ${renderMiniProjectsShowcase(miniSummary)}
      </div>
    </section>

    <div class="container section-space section-end-space">${renderContactCta()}</div>`;
}

export { projectCard };
