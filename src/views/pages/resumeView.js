import { PortfolioModel } from '../../models/portfolioModel.js';
import { AssetService } from '../../services/assetService.js';
import { escapeHTML, icon, sanitizeUrl } from '../components.js';

function cleanDisplayUrl(url = '') {
  const safe = sanitizeUrl(url);
  if (!safe) return '';
  return safe.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
}

/**
 * Pure, print-optimized 1-page executive resume sheet rendered dynamically from PortfolioModel.
 * Used BOTH inside `@media print` (from any route!) and inside the interactive `#/resume` preview.
 */
export function renderResumeSheet() {
  const profile = PortfolioModel.getProfile();
  const skills = PortfolioModel.getSkills();
  const experiences = PortfolioModel.getExperience();
  const projects = PortfolioModel.getProjects('All');
  const education = PortfolioModel.getEducation();
  const publication = PortfolioModel.getPublication();
  const achievements = PortfolioModel.getAchievements();
  const certifications = PortfolioModel.getCertifications();
  const portraitSrc = AssetService.getAssetUrl(profile.assetKey);
  const linkedinUrl = sanitizeUrl(profile.links?.linkedin);
  const githubUrl = sanitizeUrl(profile.links?.github);
  const gitlabUrl = sanitizeUrl(profile.links?.gitlab);
  const websiteUrl = sanitizeUrl(profile.website);
  const certsUrl = sanitizeUrl(PortfolioModel.getCertificatesUrl());

  const coreProjects = projects.slice(0, 5);
  const compactProjects = projects.slice(5);

  return `
    <article class="cv-sheet" aria-label="${escapeHTML(profile.formalName || profile.displayName)} Resume">
      <header class="cv-header">
        <div class="cv-header__main">
          <h1 class="cv-name">${escapeHTML((profile.formalName || profile.displayName).toUpperCase())}</h1>
          <p class="cv-role">${escapeHTML(profile.role)}</p>
          <div class="cv-contact-line">
            <a href="mailto:${escapeHTML(profile.email)}">${escapeHTML(profile.email)}</a>
            <span>·</span>
            <a href="tel:${escapeHTML(profile.phone.replace(/[^+\d]/g, ''))}">${escapeHTML(profile.phoneDisplay)}</a>
            <span>·</span>
            <span>${escapeHTML(profile.location)}</span>
          </div>
          <div class="cv-contact-line cv-contact-line--links">
            ${websiteUrl ? `<a href="${escapeHTML(websiteUrl)}" target="_blank" rel="noopener noreferrer">Portfolio: ${escapeHTML(cleanDisplayUrl(websiteUrl))}</a>` : ''}
            ${websiteUrl && (linkedinUrl || githubUrl) ? '<span>·</span>' : ''}
            ${linkedinUrl ? `<a href="${escapeHTML(linkedinUrl)}" target="_blank" rel="noopener noreferrer">LinkedIn: ${escapeHTML(cleanDisplayUrl(linkedinUrl))}</a>` : ''}
            ${linkedinUrl && githubUrl ? '<span>·</span>' : ''}
            ${githubUrl ? `<a href="${escapeHTML(githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub: ${escapeHTML(cleanDisplayUrl(githubUrl))}</a>` : ''}
            ${gitlabUrl ? `<span>·</span><a href="${escapeHTML(gitlabUrl)}" target="_blank" rel="noopener noreferrer">GitLab: ${escapeHTML(cleanDisplayUrl(gitlabUrl))}</a>` : ''}
          </div>
        </div>
        ${portraitSrc ? `<img class="cv-photo" src="${escapeHTML(portraitSrc)}" alt="${escapeHTML(profile.displayName)}" />` : ''}
      </header>

      <section class="cv-section">
        <h2 class="cv-section-title">PROFILE</h2>
        <p class="cv-summary">${escapeHTML(profile.summary)}</p>
      </section>

      <section class="cv-section">
        <h2 class="cv-section-title">TECHNICAL SKILLS</h2>
        <div class="cv-skills-list">
          ${skills.map((group) => `
            <div class="cv-skill-row">
              <strong>${escapeHTML(group.title)}:</strong>
              <span>${group.items.map(escapeHTML).join(', ')}</span>
            </div>`).join('')}
        </div>
      </section>

      <section class="cv-section">
        <h2 class="cv-section-title">EXPERIENCE</h2>
        ${experiences.map((exp) => `
          <div class="cv-entry">
            <div class="cv-entry-head">
              <div>
                <strong class="cv-entry-title">${escapeHTML(exp.role)}</strong>
                <span class="cv-entry-org"> — ${escapeHTML(exp.organization)}</span>
              </div>
              <span class="cv-entry-meta">${escapeHTML(exp.period)} | ${escapeHTML(exp.location.split(',')[0])}</span>
            </div>
            <ul class="cv-bullets">
              ${exp.bullets.map((b) => `<li>${escapeHTML(b)}</li>`).join('')}
            </ul>
          </div>`).join('')}
      </section>

      <section class="cv-section">
        <h2 class="cv-section-title">PROJECTS</h2>
        ${coreProjects.map((proj) => {
          const repo = sanitizeUrl(proj.repositoryUrl);
          return `
            <div class="cv-entry cv-entry--compact">
              <div class="cv-entry-head">
                <div>
                  <strong class="cv-entry-title">${escapeHTML(proj.name)}</strong>
                  <span class="cv-entry-org"> — ${escapeHTML(proj.subtitle)}</span>
                  ${repo ? `<a class="cv-inline-link" href="${escapeHTML(repo)}" target="_blank" rel="noopener noreferrer">[GitHub]</a>` : ''}
                </div>
                <span class="cv-entry-meta">${escapeHTML(proj.period)}</span>
              </div>
              <p class="cv-tech-line">${proj.stack.slice(0, 8).map(escapeHTML).join(' · ')}</p>
              <p class="cv-proj-desc">${escapeHTML(proj.description)}</p>
            </div>`;
        }).join('')}
        ${compactProjects.length ? `
          <p class="cv-more-projects">
            <strong>Additional Projects:</strong>
            ${compactProjects.map((p) => {
              const repo = sanitizeUrl(p.repositoryUrl);
              const label = `${escapeHTML(p.name)} (${escapeHTML(p.stack.slice(0, 4).join(', '))})`;
              return repo
                ? `<a href="${escapeHTML(repo)}" target="_blank" rel="noopener noreferrer">${label}</a>`
                : label;
            }).join(' · ')}
            · <strong>20+ Mini Projects</strong> across B.E. Computer Engineering domains through 4th year (OOP, DSA, DBMS, OS, Networks, Web/Mobile, Software Engg, AI/ML &amp; IoT).
          </p>` : ''}
      </section>

      <section class="cv-section">
        <h2 class="cv-section-title">EDUCATION</h2>
        <div class="cv-edu-list">
          ${education.map((edu) => `
            <div class="cv-edu-row">
              <div>
                <strong>${escapeHTML(edu.qualification)}${edu.field ? ` — ${escapeHTML(edu.field)}` : ''}</strong>
                <span class="cv-edu-inst">${escapeHTML(edu.institution)}, ${escapeHTML(edu.location.split(',')[0])}</span>
              </div>
              <div class="cv-edu-right">
                <span class="cv-edu-score">${escapeHTML(edu.result)}</span>
                <span class="cv-entry-meta">${escapeHTML(edu.period)}</span>
              </div>
            </div>`).join('')}
        </div>
      </section>

      <section class="cv-section cv-section--last">
        <h2 class="cv-section-title">PUBLICATION, ACHIEVEMENTS &amp; CERTIFICATIONS</h2>
        <ul class="cv-bullets">
          <li><strong>Research Publication — ${escapeHTML(publication.journal)} (${escapeHTML(publication.period)}):</strong> Co-authored <em>"${escapeHTML(publication.title)}."</em></li>
          ${achievements.map((a) => `<li><strong>${escapeHTML(a.title)} — ${escapeHTML(a.organization)}:</strong> ${escapeHTML(a.description)}</li>`).join('')}
          <li><strong>Certifications:</strong> ${certifications.map(escapeHTML).join(', ')}${certsUrl ? ` <a class="cv-inline-link" href="${escapeHTML(certsUrl)}" target="_blank" rel="noopener noreferrer">[Certificates]</a>` : ''}</li>
        </ul>
      </section>
    </article>`;
}

export function ResumeView() {
  return `
    <section class="page-section page-top-space resume-page">
      <div class="container">
        <div class="resume-toolbar reveal">
          <div>
            <p class="eyebrow"><span class="eyebrow-line"></span>ONE-PAGE RESUME</p>
            <h1>Executive Resume <span class="serif-accent">Preview.</span></h1>
            <p class="resume-toolbar__sub">Formatted specifically to fit cleanly on <strong>one crisp A4 page</strong> when you click Save / Print as PDF.</p>
          </div>
          <div class="resume-toolbar__actions">
            <button type="button" class="button button--primary" data-action="print-page">${icon('printer', 16)} Save / Print PDF</button>
            <a href="#/home" class="button button--outline">${icon('arrowLeft', 15)} Back Home</a>
          </div>
        </div>
        <div class="resume-preview-stage reveal">
          ${renderResumeSheet()}
        </div>
      </div>
    </section>
    <div class="container section-end-space"></div>`;
}
