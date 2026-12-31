import { PortfolioModel } from '../../models/portfolioModel.js';
import { escapeHTML, icon, pageIntro, renderContactCta, renderTagList, sanitizeUrl, sectionHeading } from '../components.js';
import { renderSmartMedia, renderChronologyTimeline } from '../visuals.js';

function getStamp(item) {
  if (item.stamp) return item.stamp;
  return item.shortOrganization
    .split(/\s+/)
    .filter((word) => /^[A-Za-z]/.test(word))
    .map((word) => word[0])
    .join('')
    .slice(0, 4)
    .toUpperCase();
}

export function ExperienceView() {
  const experiences = PortfolioModel.getExperience();
  const timeline = PortfolioModel.getTimelineEntries();

  return `
    <section class="page-section page-top-space">
      <div class="container">
        ${pageIntro({
          eyebrow: 'EXPERIENCE',
          title: 'Work <span class="serif-accent">Experience.</span>',
          description: 'My internships in Java full-stack web development, Flutter mobile apps, REST APIs, Firebase, and AI features.'
        })}

        <div class="summary-strip reveal">
          <div class="summary-chip"><strong>02</strong><span>Internships</span></div>
          <div class="summary-chip"><strong>Active</strong><span>ARDE – DRDO</span></div>
          <div class="summary-chip"><strong>5 mos</strong><span>Incubators Systems</span></div>
          <div class="summary-chip"><strong>Pune</strong><span>On-site / Hybrid</span></div>
        </div>

        <div class="reveal viz-animate">${renderChronologyTimeline(timeline)}</div>

        <div class="experience-rail-wrap">
          <div class="experience-list">
            ${experiences.map((item, index) => `
              <article class="experience-card spot-card experience-card--${escapeHTML(item.accent || 'blue')} ${item.current ? 'is-current-role' : ''} reveal">
              <div class="experience-card__top">
                <div class="experience-identity">
                  <div class="org-logo-wrap">
                    ${renderSmartMedia({
                      assetKey: item.assetKey,
                      alt: `${item.shortOrganization} logo`,
                      fallbackHtml: `<div class="org-monogram org-monogram--${escapeHTML(item.accent || 'blue')}">${escapeHTML(getStamp(item))}</div>`,
                      className: 'org-logo-media',
                      lightbox: false
                    })}
                  </div>
                  <div>
                    <div class="experience-badges">
                      <span class="badge badge--${escapeHTML(item.accent || 'blue')}">0${index + 1} · ${item.current ? 'Current Internship' : 'Internship'}</span>
                      <span class="meta-mono">${escapeHTML(item.period)}</span>
                    </div>
                    <h2>${escapeHTML(item.role)}</h2>
                    <h3>${sanitizeUrl(item.organizationUrl)
                      ? `<a class="inline-ext-link" href="${escapeHTML(sanitizeUrl(item.organizationUrl))}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.organization)} ${icon('external', 13)}</a>`
                      : escapeHTML(item.organization)}</h3>
                    <p class="experience-location">${icon('pin', 13)} ${escapeHTML(item.location)}</p>
                  </div>
                </div>
              </div>

              <ul class="experience-bullets">
                ${item.bullets.map((bullet) => `
                  <li>
                    <span class="bullet-check">${icon('check', 13)}</span>
                    <span>${escapeHTML(bullet)}</span>
                  </li>`).join('')}
              </ul>

              ${item.skillsUsed?.length ? `
                <div class="experience-tags">
                  <span class="meta-mono">AREAS &amp; TOOLS</span>
                  <div class="tag-list">${renderTagList(item.skillsUsed)}</div>
                </div>` : ''}
            </article>`).join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="page-section section-space section-tinted">
      <div class="container">
        ${sectionHeading('WORK HABITS', 'How I approach real-world tasks.')}
        <div class="work-principles">
          <div class="work-principle card-surface spot-card reveal">
            <span class="process-step">01</span>
            <h3>Plan clearly</h3>
            <p>Break big tasks into clean parts using OOP and MVC so code stays easy to read and update.</p>
          </div>
          <div class="work-principle card-surface spot-card reveal">
            <span class="process-step">02</span>
            <h3>Connect everything</h3>
            <p>Link screens, APIs, databases, and cloud services so the whole app runs smoothly end to end.</p>
          </div>
          <div class="work-principle card-surface spot-card reveal">
            <span class="process-step">03</span>
            <h3>Keep improving</h3>
            <p>Listen to feedback, fix bugs carefully, and make apps faster and simpler with every update.</p>
          </div>
        </div>
      </div>
    </section>

    <div class="container section-space section-end-space">${renderContactCta()}</div>`;
}
