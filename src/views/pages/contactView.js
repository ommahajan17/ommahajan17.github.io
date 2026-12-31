import { PortfolioModel } from '../../models/portfolioModel.js';
import { ContactService } from '../../services/contactService.js';
import { escapeHTML, icon, pageIntro, sanitizeUrl } from '../components.js';
import { renderPuneMapCard } from '../visuals.js';

export function ContactView({ topic = '' } = {}) {
  const profile = PortfolioModel.getProfile();
  const phoneHref = profile.phone.replace(/[^+\d]/g, '');
  const gmailDirectUrl = ContactService.createGmailComposeUrl({ recipient: profile.email });
  const deliveryMode = ContactService.getDeliveryMode(profile);
  const isLiveApi = deliveryMode.isLiveApi;
  const linkedinUrl = sanitizeUrl(profile.links?.linkedin);
  const githubUrl = sanitizeUrl(profile.links?.github);
  const gitlabUrl = sanitizeUrl(profile.links?.gitlab);
  const profileCards = [
    { key: 'linkedin', label: 'LINKEDIN', text: 'Connect on LinkedIn', url: linkedinUrl, cls: 'linkedin' },
    { key: 'github', label: 'GITHUB', text: 'View GitHub repositories', url: githubUrl, cls: 'github' },
    { key: 'gitlab', label: 'GITLAB', text: 'View GitLab projects', url: gitlabUrl, cls: 'gitlab' }
  ].filter((item) => Boolean(item.url));
  const cleanTopic = String(topic || '').trim().slice(0, 80);
  const firstName = profile.displayName.split(' ')[0];
  const prefilledMessage = cleanTopic
    ? `Hi ${firstName}, I'd love to talk about ${cleanTopic} and learn more about how you built it.`
    : '';
  const quickTopics = ['Hiring / Role', 'Project Collaboration', 'Project Walkthrough', 'Technical Chat'];

  return `
    <section class="page-section page-top-space contact-page">
      <div class="container">
        ${pageIntro({
          eyebrow: 'CONTACT',
          title: 'Get in <span class="serif-accent">touch.</span>',
          description: 'Reach out anytime for software engineering jobs, team collaborations, or a quick walkthrough of my projects.'
        })}

        <div class="contact-status-bar spot-card reveal">
          <div class="contact-status-bar__left">
            <span class="availability-pill availability-pill--compact"><span class="availability-dot"></span> Open to Software Engineering Jobs</span>
            <span class="contact-status-meta">${icon('pin', 14)} <span id="contact-live-time">${escapeHTML(profile.shortLocation || profile.location)} · IST (UTC+5:30)</span></span>
            <span class="contact-status-meta">${icon('spark', 14)} Java · Full-Stack · Flutter · AI / RAG</span>
          </div>
          <button type="button" class="button button--outline button--small contact-copy-all" data-copy="${escapeHTML(`${profile.displayName} | ${profile.email} | ${profile.phoneDisplay} | ${profile.links?.linkedin || ''} | ${profile.links?.github || ''}`)}" data-copy-label="Contact card">${icon('copy', 14)} Copy contact info</button>
        </div>

        <div class="contact-layout">
          <div class="contact-info-column">
            <div class="contact-panel-label">DIRECT CHANNELS</div>

            <div class="contact-detail-row contact-detail-row--email reveal">
              <a class="contact-detail-card spot-card" href="${escapeHTML(gmailDirectUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Compose email to ${escapeHTML(profile.email)} in Gmail">
                <span class="contact-detail-icon contact-detail-icon--blue">${icon('mail', 20)}</span>
                <span><small>EMAIL · OPENS GMAIL</small><strong>${escapeHTML(profile.email)}</strong></span>
                <span class="contact-card-arrow">${icon('external', 15)}</span>
              </a>
              <button class="copy-button" type="button" data-copy="${escapeHTML(profile.email)}" data-copy-label="Email" aria-label="Copy email address" title="Copy email">${icon('copy', 15)}</button>
            </div>

            <div class="contact-detail-row reveal">
              <a class="contact-detail-card spot-card" href="tel:${escapeHTML(phoneHref)}">
                <span class="contact-detail-icon contact-detail-icon--teal">${icon('phone', 20)}</span>
                <span><small>PHONE</small><strong>${escapeHTML(profile.phoneDisplay)}</strong></span>
                <span class="contact-card-arrow">${icon('diagonal', 15)}</span>
              </a>
              <button class="copy-button" type="button" data-copy="${escapeHTML(profile.phoneDisplay)}" data-copy-label="Phone number" aria-label="Copy phone number" title="Copy phone number">${icon('copy', 15)}</button>
            </div>

            ${profileCards.length ? `
              <div class="contact-social-grid reveal">
                ${profileCards.map((item) => `
                  <a class="contact-detail-card contact-detail-card--social spot-card contact-detail-card--${item.cls}" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">
                    <span class="contact-detail-icon contact-detail-icon--${item.cls}">${icon(item.key, 19)}</span>
                    <span><small>${item.label}</small><strong>${escapeHTML(item.key === 'linkedin' ? 'in/ommahajan1701' : item.key === 'github' ? '@ommahajan17' : item.text)}</strong></span>
                    <span class="contact-card-arrow">${icon('external', 14)}</span>
                  </a>`).join('')}
              </div>` : ''}

            <div class="reveal">${renderPuneMapCard(profile)}</div>

            <div class="contact-focus-card card-surface reveal">
              <div class="contact-focus-card__head">
                <small>ROLES &amp; COLLABORATION</small>
                <span class="badge badge--emerald">On-site · Hybrid · Remote</span>
              </div>
              <div class="contact-focus-pills">
                <span>${icon('code', 13)} Java &amp; Spring Boot</span>
                <span>${icon('layers', 13)} Full-Stack Web</span>
                <span>${icon('globe', 13)} Flutter Mobile</span>
                <span>${icon('spark', 13)} AI / LLMs &amp; RAG</span>
              </div>
            </div>
          </div>

          <form class="contact-form card-surface spot-card reveal" id="contact-form" novalidate>
            <div class="contact-form__top">
              <span class="badge badge--emerald"><i class="live-pulse-dot" aria-hidden="true"></i> ${isLiveApi ? 'Live Direct Delivery' : 'Instant Gmail Compose'}</span>
              <span class="meta-mono">* Required</span>
            </div>
            <h2>Send a message</h2>
            <p class="form-subtitle">${isLiveApi
              ? 'Messages deliver directly to Om\'s inbox — no desktop mail app needed.'
              : 'Write your message below and click <strong>Send via Gmail</strong> — it opens Gmail Web pre-filled immediately (no desktop mail app needed).'}</p>

            <input type="text" name="_honey" tabindex="-1" autocomplete="off" class="sr-honeypot" aria-hidden="true" />

            <div class="quick-topics" role="group" aria-label="Quick message topics">
              ${quickTopics.map((item) => `<button type="button" class="quick-topic-btn" data-quick-topic="${escapeHTML(item)}" aria-pressed="false">${escapeHTML(item)}</button>`).join('')}
            </div>

            ${cleanTopic ? `<div class="contact-topic-banner" id="contact-topic-banner"><span>Enquiring about <strong>${escapeHTML(cleanTopic)}</strong></span><button type="button" data-action="clear-topic" aria-label="Clear topic">${icon('close', 13)}</button></div>` : ''}

            <div class="form-row-2">
              <label class="form-field">
                <span>Your name <b>*</b></span>
                <input type="text" name="name" placeholder="Jane Doe" autocomplete="name" required minlength="2" maxlength="80" />
                <small class="field-error" data-error-for="name"></small>
              </label>
              <label class="form-field">
                <span>Email address <b>*</b></span>
                <input type="email" name="email" placeholder="you@company.com" autocomplete="email" required maxlength="120" />
                <small class="field-error" data-error-for="email"></small>
              </label>
            </div>
            <label class="form-field">
              <span class="form-field__label-row">
                <span>Message <b>*</b></span>
                <em class="char-count" id="message-count">${prefilledMessage.length} / 2000</em>
              </span>
              <textarea id="contact-message" name="message" rows="6" placeholder="Tell me about the role, project, or idea you'd like to discuss..." required minlength="10" maxlength="2000">${escapeHTML(prefilledMessage)}</textarea>
              <small class="field-error" data-error-for="message"></small>
            </label>

            <div class="form-actions-row">
              <button class="button button--primary button--submit" type="submit" id="contact-submit-btn">${isLiveApi ? `Send Message ${icon('arrow', 16)}` : `${icon('mail', 15)} Send via Gmail ${icon('external', 14)}`}</button>
              <button class="button button--outline" type="button" data-action="copy-draft-message">${icon('copy', 15)} Copy Message</button>
            </div>
            <div class="form-alt-links">
              <a href="mailto:${escapeHTML(profile.email)}" class="form-alt-link">Use desktop mail app (mailto)</a>
              <span aria-hidden="true">·</span>
              <button type="button" class="form-alt-link form-alt-btn" data-copy="${escapeHTML(profile.email)}" data-copy-label="Email">Copy email address</button>
            </div>
            <p class="form-privacy-note">${isLiveApi
              ? `Delivered directly to <strong>${escapeHTML(profile.email)}</strong>, or use Gmail Web anytime.`
              : `Opens Gmail Web pre-filled for <strong>${escapeHTML(profile.email)}</strong> — nothing is stored on any third-party server.`}</p>
            <div class="form-status-panel" id="form-status" role="status" aria-live="polite"></div>
          </form>
        </div>
      </div>
    </section>

    <div class="container section-space section-end-space"></div>`;
}
