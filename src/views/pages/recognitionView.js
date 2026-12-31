import { PortfolioModel } from '../../models/portfolioModel.js';
import { escapeHTML, icon, pageIntro, renderContactCta, sanitizeUrl, sectionHeading } from '../components.js';
import { renderSmartMedia, renderPublicationCover, renderAcademicChart } from '../visuals.js';

export function RecognitionView() {
  const profile = PortfolioModel.getProfile();
  const publication = PortfolioModel.getPublication();
  const achievements = PortfolioModel.getAchievements();
  const education = PortfolioModel.getEducation();
  const certifications = PortfolioModel.getCertifications();
  const certificatesUrl = sanitizeUrl(PortfolioModel.getCertificatesUrl());
  const citationText = `${publication.authors.join(', ')}. "${publication.title}." ${publication.journal}, ${publication.period}.`;

  return `
    <section class="page-section page-top-space">
      <div class="container">
        ${pageIntro({
          eyebrow: 'RESEARCH & RECOGNITION',
          title: 'Research &amp; <span class="serif-accent">Achievements.</span>',
          description: 'My published research paper, event leadership, hackathon selection, certifications, and school/college scores.'
        })}

        <div class="summary-strip reveal">
          <div class="summary-chip"><strong>01</strong><span>Research Paper</span></div>
          <div class="summary-chip"><strong>03</strong><span>Major Honors</span></div>
          <div class="summary-chip"><strong>0${certifications.length}</strong><span>Certifications</span></div>
          <div class="summary-chip"><strong>100+</strong><span>Participants Led</span></div>
        </div>

        <article class="publication-feature card-surface spot-card reveal">
          <div class="publication-feature__media">
            ${renderSmartMedia({
              assetKey: publication.assetKey,
              alt: `${publication.title} cover`,
              fallbackHtml: renderPublicationCover(publication),
              className: 'publication-media',
              lightbox: true
            })}
          </div>
          <div class="publication-feature__content">
            <div class="publication-badges">
              <span class="badge badge--emerald">${escapeHTML(publication.journal)}</span>
              <span class="meta-mono">Published · ${escapeHTML(publication.period)}</span>
            </div>
            <h2>${escapeHTML(publication.title)}</h2>
            <p>${escapeHTML(publication.description)}</p>
            <div class="pub-actions">
              <button type="button" class="button button--outline button--small" data-copy="${escapeHTML(citationText)}" data-copy-label="Citation">${icon('copy', 14)} Copy citation</button>
            </div>
            <details class="authors-details" open>
              <summary>${icon('chevronRight', 15)} Authors (${publication.authors.length})</summary>
              <div class="author-chip-list">
                ${publication.authors.map((author) => {
                  const isSelf = author.toLowerCase() === profile.displayName.toLowerCase();
                  return `<span class="author-chip ${isSelf ? 'is-self' : ''}">${escapeHTML(author)}${isSelf ? ' <em>(Author)</em>' : ''}</span>`;
                }).join('')}
              </div>
            </details>
          </div>
        </article>
      </div>
    </section>

    <section class="page-section section-space">
      <div class="container">
        ${sectionHeading('ACHIEVEMENTS', 'Events, hackathons &amp; awards.')}
        <div class="achievements-grid">
          ${achievements.map((item) => `
            <article class="achievement-card card-surface spot-card reveal">
              <div class="achievement-media">
                ${renderSmartMedia({
                  assetKey: item.assetKey,
                  alt: `${item.organization} — ${item.title}`,
                  fallbackHtml: `
                    <div class="achievement-placeholder">
                      <span class="achievement-big-num">${escapeHTML(item.number)}</span>
                      <span class="achievement-award-icon">${icon('award', 26)}</span>
                    </div>`,
                  className: 'achievement-media-inner',
                  lightbox: true
                })}
              </div>
              <div class="achievement-card__body">
                <div class="achievement-card__top">
                  <span class="badge badge--blue">${escapeHTML(item.year || item.number)}</span>
                  <span class="meta-mono">${escapeHTML(item.organization)}</span>
                </div>
                <h3>${escapeHTML(item.title)}</h3>
                <p>${escapeHTML(item.description)}</p>
              </div>
            </article>`).join('')}
        </div>
      </div>
    </section>

    <section class="page-section section-space section-tinted">
      <div class="container">
        <div class="recognition-bottom-grid">
          <section class="card-surface reveal">
            <p class="eyebrow"><span class="eyebrow-line"></span>CERTIFICATIONS</p>
            <h2 class="panel-title">Courses &amp; certificates</h2>
            <p class="panel-subcopy">Completed an AI Masterclass and programming courses across these languages and tools.</p>
            <div class="cert-grid">
              ${certifications.map((cert) => `
                <div class="cert-tile">
                  <span class="cert-check">${icon('check', 14)}</span>
                  <strong>${escapeHTML(cert)}</strong>
                </div>`).join('')}
            </div>
            ${certificatesUrl ? `<div class="cert-action"><a class="button button--primary button--small" href="${escapeHTML(certificatesUrl)}" target="_blank" rel="noopener noreferrer">${icon('award', 15)} View All Certificates ${icon('external', 14)}</a></div>` : ''}
          </section>

          <section class="card-surface spot-card reveal viz-animate">
            <p class="eyebrow"><span class="eyebrow-line"></span>ACADEMIC SNAPSHOT</p>
            <h2 class="panel-title">Education progression</h2>
            ${renderAcademicChart(education)}
            <div class="edu-mini-list">
              ${education.map((item) => `
                <div class="edu-mini-row">
                  <div>
                    <strong>${escapeHTML(item.qualification)}</strong>
                    <span>${escapeHTML(item.institution)}</span>
                  </div>
                  <b>${escapeHTML(item.result)}</b>
                </div>`).join('')}
            </div>
          </section>
        </div>
      </div>
    </section>

    <div class="container section-space section-end-space">${renderContactCta()}</div>`;
}
