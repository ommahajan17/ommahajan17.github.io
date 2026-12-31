import { PortfolioModel } from '../../models/portfolioModel.js';
import { escapeHTML, icon, pageIntro, renderContactCta, sectionHeading } from '../components.js';
import { renderSmartMedia, renderPortraitPlaceholder, renderAcademicChart } from '../visuals.js';

export function AboutView() {
  const profile = PortfolioModel.getProfile();
  const education = PortfolioModel.getEducation();
  const process = PortfolioModel.getProcess();
  const primaryEdu = education.find((item) => item.featured) || education[0];
  const primaryCity = primaryEdu ? primaryEdu.location.split(',')[0].trim() : '';

  return `
    <section class="page-section page-top-space">
      <div class="container">
        ${pageIntro({
          eyebrow: 'ABOUT ME',
          title: 'A little more <span class="serif-accent">about me.</span>',
          description: 'I like turning real problems into simple, dependable apps — from Java backends and mobile screens to AI and IoT projects.'
        })}
        <div class="about-layout">
          <div class="about-story card-surface reveal">
            <p class="about-lead">I'm <strong>${escapeHTML(profile.displayName)}</strong>, a final-year ${escapeHTML(primaryEdu ? primaryEdu.field : 'Computer Engineering')} student at ${escapeHTML(primaryEdu ? primaryEdu.institution : '')}${primaryCity ? `, ${escapeHTML(primaryCity)}` : ''}.</p>
            <p>${escapeHTML(profile.summary)}</p>
            <p>I enjoy backend development with Java and Spring Boot, building mobile apps with Flutter, and adding useful AI/ML features. I try to keep my code clean, simple, and easy for others to work with.</p>
            <p>Through internships at ARDE–DRDO and Incubators Systems, 20+ academic mini projects across Computer Engineering subjects through Final (4th) Year, plus research and hackathons, I've learned how to take a project from planning and database design all the way to testing and delivery.</p>
            <div class="about-facts">
              <div><small>FULL NAME</small><strong>${escapeHTML(profile.formalName || profile.displayName)}</strong></div>
              <div><small>LOCATION</small><strong>${escapeHTML(profile.location)}</strong></div>
              <div><small>DEGREE</small><strong>${escapeHTML(profile.degree)} (${escapeHTML(profile.graduation)})</strong></div>
              <div><small>CURRENT CGPA</small><strong>${escapeHTML(primaryEdu ? primaryEdu.result : '')}</strong></div>
              <div><small>EMAIL</small><a href="mailto:${escapeHTML(profile.email)}">${escapeHTML(profile.email)}</a></div>
              <div><small>PHONE</small><a href="tel:${escapeHTML(profile.phone.replace(/[^+\d]/g, ''))}">${escapeHTML(profile.phoneDisplay)}</a></div>
            </div>
            <div class="about-actions-row">
              <a class="button button--primary button--small" href="#/resume">${icon('printer', 14)} View 1-Page Resume</a>
              <a class="button button--outline button--small" href="#/projects">Explore All Projects ${icon('arrow', 14)}</a>
            </div>
          </div>

          <aside class="about-aside reveal">
            <div class="about-portrait-card">
              ${renderSmartMedia({
                assetKey: profile.assetKey,
                alt: `${profile.displayName} profile photo`,
                fallbackHtml: renderPortraitPlaceholder(profile),
                className: 'about-portrait-media',
                imgClass: 'portrait-photo',
                lightbox: true,
                eager: true
              })}
            </div>
            <div class="about-quote-card">
              <span class="quote-mark" aria-hidden="true">“</span>
              <p>Good software doesn't just work today. It stays easy to read, fix, and grow tomorrow.</p>
              <span class="quote-credit">HOW I THINK</span>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section class="page-section section-space section-tinted">
      <div class="container">
        ${sectionHeading('HOW I WORK', 'Four simple steps I follow on every project.')}
        <div class="process-grid process-grid--connected">
          ${process.map((item, idx) => `
            <article class="process-card spot-card reveal">
              <div class="process-card__head">
                <span class="process-step">${escapeHTML(item.step)}</span>
                ${idx < process.length - 1 ? `<span class="process-connector" aria-hidden="true">${icon('chevronRight', 15)}</span>` : `<span class="badge badge--emerald">Shipped</span>`}
              </div>
              <h3>${escapeHTML(item.title)}</h3>
              <p>${escapeHTML(item.description)}</p>
            </article>`).join('')}
        </div>
      </div>
    </section>

    <section class="page-section section-space">
      <div class="container">
        ${sectionHeading('EDUCATION', 'My school and college scores.')}
        <div class="about-edu-split">
          <div class="card-surface spot-card reveal viz-animate">
            <div class="panel-header">
              <div>
                <p class="panel-kicker">SCORE PROGRESSION</p>
                <h3>Academic milestones</h3>
              </div>
              <span class="badge badge--emerald">0–100 Scale</span>
            </div>
            ${renderAcademicChart(education)}
          </div>
          <div class="education-stack">
            ${education.map((item, index) => `
              <article class="education-card spot-card reveal ${item.featured ? 'education-card--featured' : ''}">
                <div class="education-card__top">
                  <span class="badge ${item.featured ? 'badge--blue' : 'badge--neutral'}">0${index + 1} · ${escapeHTML(item.period)}</span>
                  <span class="education-result">${escapeHTML(item.result)}</span>
                </div>
                <p class="education-qualification">${escapeHTML(item.qualification)}${item.field ? ` · ${escapeHTML(item.field)}` : ''}</p>
                <h3>${escapeHTML(item.institution)}</h3>
                <p class="education-location">${icon('pin', 13)} ${escapeHTML(item.location)}</p>
              </article>`).join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="page-section section-end-space">
      <div class="container">
        <div class="focus-panel reveal">
          <div>
            <p class="eyebrow"><span class="eyebrow-line"></span>FOCUS AREAS</p>
            <h2>Core interests guiding my next chapter.</h2>
          </div>
          <div class="focus-tags">${profile.focus.map((item) => `<span>${escapeHTML(item)}</span>`).join('')}</div>
        </div>
      </div>
    </section>

    <div class="container section-end-space">${renderContactCta()}</div>`;
}
