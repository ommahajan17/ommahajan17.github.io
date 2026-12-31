import { PortfolioModel } from '../models/portfolioModel.js';
import { renderSmartMedia, renderProjectArtwork } from './visuals.js';

export function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

export function sanitizeUrl(url = '') {
  if (typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : '';
  } catch {
    return '';
  }
}

const socialMeta = {
  linkedin: { label: 'LinkedIn', icon: 'linkedin' },
  github: { label: 'GitHub', icon: 'github' },
  gitlab: { label: 'GitLab', icon: 'gitlab' }
};

export function icon(name, size = 18) {
  const paths = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5m6 6-6-6 6-6"/>',
    diagonal: '<path d="M7 17 17 7M7 7h10v10"/>',
    download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4M5 20h14"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    phone: '<path d="M7 3h3l2 5-2 2a15 15 0 0 0 4 4l2-2 5 2v3c0 1.1-.9 2-2 2C10.7 19 5 13.3 5 6c0-1.7.7-3 2-3Z"/>',
    pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    palette: '<path d="M12 22a10 10 0 1 1 10-10c0 2.76-2.24 4-4.5 4H15a2 2 0 0 0-2 2v1a3 3 0 0 1-1 3Z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    code: '<path d="m8 8-4 4 4 4m8-8 4 4-4 4m-2-10-4 12"/>',
    spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>',
    external: '<path d="M14 4h6v6m-11 4L20 4M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/>',
    arrowUp: '<path d="M12 19V5m-6 6 6-6 6 6"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5v-12Z"/><path d="M4 16.5A2.5 2.5 0 0 1 6.5 14H20"/>',
    award: '<circle cx="12" cy="8" r="5"/><path d="m8.5 12-1 9 4.5-2.5 4.5 2.5-1-9"/>',
    briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12h18m-11 0v2h4v-2"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m6 0h4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18m0-18a15 15 0 0 0 0 18"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    printer: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v3m6-3v3M9 20v3m6-3v3M20 9h3m-3 6h3M1 9h3m-3 6h3"/>',
    chevronRight: '<path d="m9 6 6 6-6 6"/>',
    command: '<path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3Z"/>',
    cornerDownLeft: '<path d="m9 10-5 5 5 5"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    gitlab: '<path d="m22 13.29-3.33-10a.42.42 0 0 0-.14-.18.38.38 0 0 0-.22-.11.39.39 0 0 0-.23.07.42.42 0 0 0-.14.18l-2.26 6.67H8.32L6.1 3.26a.42.42 0 0 0-.1-.18.38.38 0 0 0-.26-.08.39.39 0 0 0-.23.07.42.42 0 0 0-.14.18L2 13.29a.74.74 0 0 0 .27.83L12 21l9.69-6.88a.71.71 0 0 0 .31-.83Z"/>'
  };
  const content = paths[name] || paths.spark;
  return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${content}</svg>`;
}

export function renderSocialButtons(className = 'social-chip-row') {
  const profile = PortfolioModel.getProfile();
  const items = Object.entries(profile.links)
    .map(([key, url]) => [key, sanitizeUrl(url)])
    .filter(([, safeUrl]) => Boolean(safeUrl))
    .map(([key, safeUrl]) => {
      const meta = socialMeta[key] || { label: key.charAt(0).toUpperCase() + key.slice(1), icon: 'external' };
      return `<a class="social-icon-btn" href="${escapeHTML(safeUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(meta.label)}" title="${escapeHTML(meta.label)}">${icon(meta.icon, 16)}<span>${escapeHTML(meta.label)}</span></a>`;
    });

  return items.length ? `<div class="${escapeHTML(className)}">${items.join('')}</div>` : '';
}

export function renderHeader(activeRoute, theme) {
  const profile = PortfolioModel.getProfile();
  const navigation = PortfolioModel.getNavigation();
  const navItems = [...navigation, { label: 'Resume', route: 'resume' }];
  const links = navItems.map((item) => `
    <a class="nav-link ${activeRoute === item.route ? 'is-active' : ''}" href="#/${item.route}" ${activeRoute === item.route ? 'aria-current="page"' : ''}>
      <span>${escapeHTML(item.label)}</span>
    </a>`).join('');

  const isWarm = theme === 'warm';
  const themeLabel = isWarm ? 'Switch to Daylight theme' : 'Switch to Warm Paper theme';
  const themeText = isWarm ? 'Warm' : 'Daylight';
  const contactActive = activeRoute === 'contact';

  return `
    <header class="site-header" id="site-header">
      <div class="header-accent-line" aria-hidden="true"></div>
      <div class="container header-inner">
        <a class="brand" href="#/home" aria-label="${escapeHTML(profile.displayName)} home">
          <span class="brand-badge" aria-hidden="true">${escapeHTML(profile.initials)}</span>
          <span class="brand-text">
            <strong>${escapeHTML(profile.displayName)}</strong>
            <small class="brand-status"><i class="brand-status-dot" aria-hidden="true"></i>${escapeHTML(profile.tagline || profile.shortRole)}</small>
          </span>
        </a>
        <nav class="primary-nav" id="primary-nav" aria-label="Primary navigation">
          ${links}
          <a class="nav-link nav-link--mobile-only ${contactActive ? 'is-active' : ''}" href="#/contact" ${contactActive ? 'aria-current="page"' : ''}>
            <span>Contact</span>
          </a>
        </nav>
        <div class="header-actions">
          <button class="cmd-trigger" type="button" data-action="open-palette" aria-label="Quick search and jump (Ctrl+K)" title="Quick Jump (Ctrl+K)">
            ${icon('search', 14)}
            <span class="cmd-trigger__label">Jump</span>
            <kbd>⌘K</kbd>
          </button>
          <button class="theme-pill" type="button" data-action="toggle-theme" aria-label="${themeLabel}" title="${themeLabel}">
            ${icon(isWarm ? 'sun' : 'palette', 14)}
            <span>${themeText}</span>
          </button>
          <span class="header-divider" aria-hidden="true"></span>
          <a class="button button--small button--primary header-cta ${contactActive ? 'is-active' : ''}" href="#/contact" ${contactActive ? 'aria-current="page"' : ''}>Contact ${icon('diagonal', 13)}</a>
          <button class="icon-button menu-toggle" type="button" data-action="toggle-menu" aria-label="Open navigation menu" aria-expanded="false" aria-controls="primary-nav">${icon('menu', 20)}</button>
        </div>
      </div>
    </header>`;
}

export function renderFooter() {
  const profile = PortfolioModel.getProfile();
  const experiences = PortfolioModel.getExperience();
  const certificatesUrl = sanitizeUrl(PortfolioModel.getCertificatesUrl());
  const currentYear = new Date().getFullYear();
  const socialLinks = Object.entries(profile.links)
    .map(([name, url]) => [name, sanitizeUrl(url)])
    .filter(([, safeUrl]) => Boolean(safeUrl))
    .map(([name, safeUrl]) => {
      const meta = socialMeta[name] || { label: name.charAt(0).toUpperCase() + name.slice(1), icon: 'external' };
      return `<a class="footer-icon-chip" href="${escapeHTML(safeUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(meta.label)}" title="${escapeHTML(meta.label)}">${icon(meta.icon, 15)}<span>${escapeHTML(meta.label)}</span></a>`;
    })
    .join('');
  const orgLinks = experiences
    .map((exp) => ({ name: exp.shortOrganization, url: sanitizeUrl(exp.organizationUrl) }))
    .filter((item) => Boolean(item.url));

  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-card">
          <div class="footer-cta-bar">
            <div class="footer-cta-bar__text">
              <span class="footer-status-pill"><i class="brand-status-dot" aria-hidden="true"></i> Open to Software Engineering Jobs</span>
              <h3>Let's build reliable software together.</h3>
            </div>
            <div class="footer-cta-bar__actions">
              <button type="button" class="button button--outline button--small footer-copy-email" data-copy="${escapeHTML(profile.email)}" data-copy-label="Email">${icon('copy', 14)} Copy Email</button>
              <a class="button button--outline button--small" href="#/resume">${icon('printer', 14)} 1-Page Resume</a>
              <a class="button button--primary button--small" href="#/contact">Contact Me ${icon('diagonal', 14)}</a>
            </div>
          </div>

          <div class="footer-main-grid">
            <div class="footer-brand-col">
              <a class="brand brand--footer" href="#/home" aria-label="${escapeHTML(profile.displayName)} home">
                <span class="brand-badge brand-badge--lg" aria-hidden="true">${escapeHTML(profile.initials)}</span>
                <span class="brand-text">
                  <strong>${escapeHTML(profile.formalName || profile.displayName)}</strong>
                  <small>${escapeHTML(profile.shortRole)} · ${escapeHTML(profile.shortLocation || profile.location)}</small>
                </span>
              </a>
              <p class="footer-note">Building backend services with Java &amp; Spring Boot, cross-platform Flutter apps, and practical AI/ML solutions.</p>
              <div class="footer-chips">
                ${socialLinks}
                ${certificatesUrl ? `<a class="footer-icon-chip" href="${escapeHTML(certificatesUrl)}" target="_blank" rel="noopener noreferrer" aria-label="View Certificates">${icon('award', 15)}<span>Certificates</span></a>` : ''}
                <button type="button" class="footer-icon-chip" data-action="print-page" aria-label="Print Resume">${icon('printer', 15)}<span>Print PDF</span></button>
              </div>
            </div>

            <div class="footer-col">
              <h4>Explore</h4>
              <nav class="footer-link-list" aria-label="Footer explore links">
                <a href="#/home">Home</a>
                <a href="#/about">About</a>
                <a href="#/skills">Skills &amp; Tools</a>
                <a href="#/experience">Experience</a>
              </nav>
            </div>

            <div class="footer-col">
              <h4>Showcase</h4>
              <nav class="footer-link-list" aria-label="Footer showcase links">
                <a href="#/projects">Projects (${String(PortfolioModel.getProjects('All').length).padStart(2, '0')})</a>
                <a href="#/recognition">Research &amp; Awards</a>
                <a href="#/resume">Resume Preview</a>
                <a href="#/contact">Contact Form</a>
              </nav>
            </div>

            <div class="footer-col">
              <h4>Connect</h4>
              <div class="footer-link-list footer-link-list--contact">
                <a href="mailto:${escapeHTML(profile.email)}">${icon('mail', 14)}<span>${escapeHTML(profile.email)}</span></a>
                <a href="tel:${escapeHTML(profile.phone.replace(/[^+\d]/g, ''))}">${icon('phone', 14)}<span>${escapeHTML(profile.phoneDisplay)}</span></a>
                <span class="footer-static-item">${icon('pin', 14)}<span>${escapeHTML(profile.location)}</span></span>
                ${orgLinks.map((org) => `<a class="footer-org-link" href="${escapeHTML(org.url)}" target="_blank" rel="noopener noreferrer">${icon('external', 13)}<span>${escapeHTML(org.name)}</span></a>`).join('')}
              </div>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© ${currentYear} ${escapeHTML(profile.formalName || profile.displayName)}. All rights reserved.</span>
          <div class="footer-bottom__right">
            <span>${escapeHTML(profile.degree)} · ${escapeHTML(profile.graduation)}</span>
            <button type="button" class="footer-top-btn" data-action="back-to-top" aria-label="Scroll back to top">${icon('arrowUp', 14)}<span>Back to top</span></button>
          </div>
        </div>
      </div>
    </footer>`;
}

export function renderProjectModal(project, index, total) {
  if (!project) return '';
  const safeRepoUrl = sanitizeUrl(project.repositoryUrl);
  const contactHref = `#/contact?topic=${encodeURIComponent(project.name)}`;
  const paddedTotal = String(total).padStart(2, '0');
  const architecture = Array.isArray(project.architecture) ? project.architecture : [];

  return `
    <div class="modal-backdrop" id="project-modal-backdrop" data-action="close-modal">
      <div class="project-modal project-modal--${escapeHTML(project.accent)}" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" tabindex="-1">
        <div class="project-modal__media">
          ${renderSmartMedia({
            assetKey: project.assetKey,
            alt: `${project.name} project preview`,
            fallbackHtml: renderProjectArtwork(project),
            className: 'project-modal__visual',
            lightbox: true,
            eager: true
          })}
          <button class="modal-close-floating" type="button" data-action="close-modal" aria-label="Close project details">${icon('close', 18)}</button>
        </div>

        <div class="project-modal__body">
          <div class="project-modal__meta">
            <span class="badge badge--${escapeHTML(project.accent)}">${escapeHTML(project.highlight)}</span>
            <span class="meta-mono">${escapeHTML(project.number)} / ${paddedTotal} · ${escapeHTML(project.period)}</span>
          </div>
          <h2 id="project-modal-title">${escapeHTML(project.name)}</h2>
          <p class="project-modal__subtitle">${escapeHTML(project.subtitle)}</p>
          <p class="project-modal__description">${escapeHTML(project.description)}</p>

          ${architecture.length ? `
            <div class="project-modal__section">
              <p class="eyebrow"><span class="eyebrow-line"></span>HOW IT IS BUILT</p>
              <div class="arch-grid">
                ${architecture.map((node, i) => `
                  <div class="arch-node">
                    <span class="arch-step">0${i + 1}</span>
                    <strong>${escapeHTML(node.layer)}</strong>
                    <span>${escapeHTML(node.tools)}</span>
                  </div>`).join('')}
              </div>
            </div>` : ''}

          <div class="project-modal__section">
            <p class="eyebrow"><span class="eyebrow-line"></span>TOOLS USED</p>
            <div class="tag-list">${renderTagList(project.stack)}</div>
          </div>

          <div class="project-modal__actions">
            ${safeRepoUrl
              ? `<a class="button button--primary" href="${escapeHTML(safeRepoUrl)}" target="_blank" rel="noopener noreferrer">View Code ${icon('external', 16)}</a>`
              : `<a class="button button--primary" href="${escapeHTML(contactHref)}" data-action="close-modal-keep-route">Ask About This Project ${icon('diagonal', 16)}</a>`}
            ${safeRepoUrl
              ? `<a class="button button--outline" href="${escapeHTML(contactHref)}" data-action="close-modal-keep-route">Ask About This Project ${icon('arrow', 16)}</a>`
              : `<button class="button button--outline" type="button" data-action="close-modal">Close</button>`}
          </div>
        </div>

        <div class="project-modal__footer">
          <button class="modal-nav-button" type="button" data-action="modal-prev" aria-label="Previous project">${icon('arrowLeft', 15)} Previous</button>
          <span class="modal-nav-index">${String(index + 1).padStart(2, '0')} of ${paddedTotal}</span>
          <button class="modal-nav-button" type="button" data-action="modal-next" aria-label="Next project">Next ${icon('arrow', 15)}</button>
        </div>
      </div>
    </div>`;
}

export function renderLightbox(src, alt) {
  return `
    <div class="modal-backdrop lightbox-backdrop" id="lightbox-backdrop" data-action="close-lightbox">
      <div class="lightbox-dialog" role="dialog" aria-modal="true" aria-label="Image preview" tabindex="-1">
        <button class="modal-close-floating" type="button" data-action="close-lightbox" aria-label="Close image preview">${icon('close', 18)}</button>
        <img src="${escapeHTML(src)}" alt="${escapeHTML(alt)}" />
        ${alt ? `<p class="lightbox-caption">${escapeHTML(alt)}</p>` : ''}
      </div>
    </div>`;
}

export function renderCommandItems(items, activeIndex = 0) {
  if (!items.length) {
    return `<div class="palette-empty">No matches found. Try searching "WalletX", "Skills", "LinkedIn", or "Resume".</div>`;
  }
  const grouped = new Map();
  items.forEach((item, idx) => {
    if (!grouped.has(item.group)) grouped.set(item.group, []);
    grouped.get(item.group).push({ ...item, idx });
  });

  return [...grouped.entries()].map(([group, groupItems]) => `
    <div class="palette-group">
      <div class="palette-group-title">${escapeHTML(group)}</div>
      ${groupItems.map((item) => `
        <button type="button" class="palette-item ${item.idx === activeIndex ? 'is-active' : ''}" data-palette-id="${escapeHTML(item.id)}" role="option" aria-selected="${item.idx === activeIndex}">
          <span class="palette-item__icon">${icon(item.icon || 'arrow', 15)}</span>
          <span class="palette-item__copy">
            <strong>${escapeHTML(item.label)}</strong>
            ${item.hint ? `<small>${escapeHTML(item.hint)}</small>` : ''}
          </span>
          <span class="palette-item__enter">${icon('cornerDownLeft', 13)}</span>
        </button>`).join('')}
    </div>`).join('');
}

export function renderCommandPalette(items, activeIndex = 0) {
  return `
    <div class="modal-backdrop palette-backdrop" id="palette-backdrop" data-action="close-palette">
      <div class="palette-dialog" role="dialog" aria-modal="true" aria-label="Quick navigation command palette" tabindex="-1">
        <div class="palette-search">
          ${icon('search', 17)}
          <input id="palette-input" type="text" placeholder="Jump to a page, project, link, or action..." autocomplete="off" spellcheck="false" aria-label="Search commands" />
          <button type="button" class="palette-esc" data-action="close-palette" aria-label="Close quick jump">ESC</button>
        </div>
        <div class="palette-results" id="palette-results" role="listbox">
          ${renderCommandItems(items, activeIndex)}
        </div>
        <div class="palette-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
          <span><kbd>↵</kbd> Open</span>
          <span><kbd>ESC</kbd> Close</span>
        </div>
      </div>
    </div>`;
}

export function pageIntro({ eyebrow, title, description }) {
  return `
    <div class="page-intro reveal">
      <p class="eyebrow"><span class="eyebrow-line"></span>${escapeHTML(eyebrow)}</p>
      <h1>${title}</h1>
      ${description ? `<p class="page-lede">${description}</p>` : ''}
    </div>`;
}

export function renderTagList(items, className = 'tag') {
  return items.map((item) => `<span class="${className}">${escapeHTML(item)}</span>`).join('');
}

export function renderContactCta() {
  return `
    <section class="closing-cta reveal">
      <div class="closing-cta__content">
        <p class="eyebrow"><span class="eyebrow-line"></span>LET'S CONNECT</p>
        <h2>Looking for a developer to <span class="text-accent">join your team?</span></h2>
        <p>Reach out about software jobs, collaborations, or a quick demo of my projects.</p>
      </div>
      <div class="closing-cta__actions">
        <a class="button button--primary" href="#/contact">Contact Me ${icon('diagonal', 16)}</a>
        <a class="button button--outline" href="#/projects">See My Projects ${icon('arrow', 16)}</a>
      </div>
    </section>`;
}

export function sectionHeading(eyebrow, title, link = '') {
  return `
    <div class="section-heading reveal">
      <div><p class="eyebrow"><span class="eyebrow-line"></span>${escapeHTML(eyebrow)}</p><h2>${title}</h2></div>
      ${link ? `<a class="text-link" href="${escapeHTML(link.href)}">${escapeHTML(link.label)} ${icon('arrow', 15)}</a>` : ''}
    </div>`;
}
