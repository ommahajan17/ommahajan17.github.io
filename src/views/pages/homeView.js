import { PortfolioModel } from '../../models/portfolioModel.js';
import { escapeHTML, icon, renderTagList, renderContactCta, renderSocialButtons, sectionHeading } from '../components.js';
import { renderSmartMedia, renderPortraitPlaceholder, renderProjectArtwork, renderDomainRadar, renderTechMarquee, renderSystemPipeline, renderEngineerConsole, renderMiniProjectsShowcase } from '../visuals.js';

function featuredProjectCard(project, totalProjects) {
  const paddedTotal = String(totalProjects).padStart(2, '0');
  return `
    <article class="project-card spot-card project-card--${escapeHTML(project.accent)} reveal" data-project-card>
      <div class="project-card__media">
        ${renderSmartMedia({
          assetKey: project.assetKey,
          alt: `${project.name} preview`,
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
        <h3>${escapeHTML(project.name)}</h3>
        <p class="project-subtitle">${escapeHTML(project.subtitle)}</p>
        <p class="project-description">${escapeHTML(project.description)}</p>
        <div class="tag-list">${renderTagList(project.stack.slice(0, 5))}</div>
      </div>
      <div class="project-card__footer">
        <span class="meta-mono">${escapeHTML(project.categories.join(' · '))}</span>
        <button class="project-open-link" type="button" data-open-project="${escapeHTML(project.id)}" aria-label="View details for ${escapeHTML(project.name)}">Details ${icon('diagonal', 14)}</button>
      </div>
    </article>`;
}

export function HomeView() {
  const profile = PortfolioModel.getProfile();
  const stats = PortfolioModel.getStats();
  const allProjects = PortfolioModel.getProjects('All');
  const featuredProjects = allProjects.slice(0, 3);
  const experiences = PortfolioModel.getExperience();
  const publication = PortfolioModel.getPublication();
  const domains = PortfolioModel.getDomainDistribution();
  const skills = PortfolioModel.getSkills();
  const miniSummary = PortfolioModel.getMiniProjectsSummary();
  const initialRole = profile.rotatingRoles?.[0] || profile.role;
  const marqueeItems = [
    'Java 21', 'Spring Boot', 'Angular', 'TypeScript', 'Flutter', 'Dart',
    'LLMs & RAG', 'Vector Search', 'Prompt Engineering', 'AI Agents', 'Gemini API',
    'PostgreSQL', 'MySQL', 'Supabase', 'Flyway', 'Spring Security', 'Hibernate',
    'Python', 'FastAPI', 'React', 'Firebase', 'PostGIS', 'REST APIs', 'ESP32 & IoT'
  ];

  return `
    <section class="hero-section page-section">
      <div class="hero-grid-pattern" aria-hidden="true"></div>
      <div class="container hero-layout">
        <div class="hero-copy">
          <div class="availability-pill reveal">
            <span class="availability-dot"></span>
            <span>${escapeHTML(profile.availability)}</span>
          </div>
          <h1 class="hero-title reveal">Hi, I'm Om Mahajan.<br />I turn real problems<br />into <span class="serif-accent">working</span> software.</h1>
          <p class="hero-rotating-line reveal"><span class="rotating-dot" aria-hidden="true"></span><span>Focused on:</span> <strong id="hero-rotating-role">${escapeHTML(initialRole)}</strong></p>
          <p class="hero-description reveal">${escapeHTML(profile.summary)}</p>
          <div class="hero-actions reveal">
            <a class="button button--primary" href="#/projects">View My Projects ${icon('diagonal', 16)}</a>
            <a class="button button--outline" href="#/resume">${icon('printer', 15)} Resume &amp; PDF</a>
            <a class="button button--ghost" href="#/contact">Contact Me ${icon('arrow', 15)}</a>
          </div>
          <div class="hero-meta reveal">
            <span>${icon('pin', 15)} ${escapeHTML(profile.shortLocation || profile.location)}</span>
            <span class="meta-separator"></span>
            <span>${escapeHTML(profile.degree)} · Class of ${escapeHTML(profile.graduation)}</span>
          </div>
          <div class="hero-socials reveal">${renderSocialButtons('social-chip-row')}</div>
        </div>

        <div class="hero-media-col reveal">
          <div class="hero-portrait-frame" id="hero-portrait-frame">
            <div class="portrait-glare" aria-hidden="true"></div>
            ${renderSmartMedia({
              assetKey: profile.assetKey,
              alt: `${profile.displayName} portrait`,
              fallbackHtml: renderPortraitPlaceholder(profile),
              className: 'hero-portrait-media',
              imgClass: 'portrait-photo',
              lightbox: true,
              eager: true
            })}
          </div>
          <div class="hero-badge-strip">
            <div class="hero-credential-chip">
              <span class="float-badge-icon float-badge-icon--blue">${icon('briefcase', 15)}</span>
              <div><strong>ARDE – DRDO</strong><span>Software Intern</span></div>
            </div>
            <div class="hero-credential-chip">
              <span class="float-badge-icon float-badge-icon--emerald">${icon('book', 15)}</span>
              <div><strong>${escapeHTML(publication.journal)}</strong><span>Published Research</span></div>
            </div>
          </div>
        </div>
      </div>

      <div class="container hero-stats-wrap reveal">
        <div class="hero-stats-grid">
          ${stats.map((stat) => `
            <div class="kpi-card spot-card">
              <strong data-countup="${escapeHTML(stat.value)}">${escapeHTML(stat.value)}</strong>
              <span class="kpi-label">${escapeHTML(stat.label)}</span>
              ${stat.sublabel ? `<small>${escapeHTML(stat.sublabel)}</small>` : ''}
            </div>`).join('')}
        </div>
      </div>
    </section>

    <section class="marquee-band" aria-label="Technology stack overview">
      ${renderTechMarquee(marqueeItems)}
    </section>

    <section class="page-section section-space">
      <div class="container">
        ${sectionHeading('FEATURED PROJECTS', 'Apps and systems I\'ve built.', { href: '#/projects', label: `See all ${allProjects.length} projects` })}
        <div class="project-grid project-grid--home">${featuredProjects.map((project) => featuredProjectCard(project, allProjects.length)).join('')}</div>
        ${renderMiniProjectsShowcase(miniSummary)}
      </div>
    </section>

    <section class="page-section section-space section-tinted">
      <div class="container">
        ${sectionHeading('ENGINEERING WORKSPACE', 'Code, architecture &amp; live system flow.', { href: '#/skills', label: 'See all skills' })}
        <div class="engineer-showcase">
          <div id="ide-console-mount">${renderEngineerConsole(profile, allProjects, skills, 'Profile.java')}</div>
          ${renderSystemPipeline()}
        </div>
      </div>
    </section>

    <section class="page-section section-space">
      <div class="container">
        ${sectionHeading('SKILLS OVERVIEW', 'What I work with most.', { href: '#/skills', label: 'See all skills' })}
        <div class="radar-section-grid">
          <div class="radar-panel spot-card reveal viz-animate">
            <div class="panel-header">
              <div>
                <p class="panel-kicker">MY FOCUS AREAS</p>
                <h3>Based on my projects &amp; skills</h3>
              </div>
              <span class="badge badge--blue">6 Areas</span>
            </div>
            ${renderDomainRadar(domains)}
          </div>
          <div class="domain-bars-panel spot-card reveal viz-animate">
            <div class="domain-bar-list">
              ${domains.map((domain) => `
                <a class="domain-bar-row" href="${escapeHTML(domain.href)}">
                  <div class="domain-bar-head">
                    <strong>${escapeHTML(domain.label)}</strong>
                    <span>${escapeHTML(domain.detail)}</span>
                  </div>
                  <div class="domain-bar-track">
                    <div class="domain-bar-fill" style="width:${domain.score}%"></div>
                  </div>
                </a>`).join('')}
            </div>
            <div class="capability-mini-grid">
              <div class="capability-mini"><span>${icon('terminal', 17)}</span><strong>Backend &amp; APIs</strong><small>Java · Spring Boot · FastAPI</small></div>
              <div class="capability-mini"><span>${icon('globe', 17)}</span><strong>Web &amp; Mobile</strong><small>Flutter · React · Firebase</small></div>
              <div class="capability-mini"><span>${icon('cpu', 17)}</span><strong>AI / RAG &amp; IoT</strong><small>LLMs · RAG · ESP32</small></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="page-section section-space">
      <div class="container">
        ${sectionHeading('EXPERIENCE & RESEARCH', 'Internships and published paper.', { href: '#/experience', label: 'Full timeline' })}
        <div class="home-exp-research-grid">
          <div class="home-experience-list">
            ${experiences.map((item, index) => `
              <a class="home-experience-row spot-card reveal" href="#/experience">
                <div class="home-experience-index">0${index + 1}</div>
                <div class="home-experience-main">
                  <div class="home-exp-org">${escapeHTML(item.shortOrganization)}</div>
                  <h3>${escapeHTML(item.role)}</h3>
                  <p>${escapeHTML(item.period)} · ${escapeHTML(item.location)}</p>
                </div>
                <span class="row-arrow" aria-hidden="true">${icon('chevronRight', 18)}</span>
              </a>`).join('')}
          </div>
          <a class="research-card spot-card reveal" href="#/recognition">
            <div class="research-card__top">
              <span class="badge badge--emerald">PUBLISHED · ${escapeHTML(publication.period.toUpperCase())}</span>
              <span class="research-card__icon">${icon('book', 20)}</span>
            </div>
            <h3>${escapeHTML(publication.title)}</h3>
            <p>Co-authored research paper in <strong>${escapeHTML(publication.journal)}</strong> about using AI to check livestock health and track diseases early.</p>
            <span class="text-link">Read paper details ${icon('arrow', 14)}</span>
          </a>
        </div>
      </div>
    </section>

    <section class="page-section section-end-space">
      <div class="container">${renderContactCta()}</div>
    </section>`;
}
