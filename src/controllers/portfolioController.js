import { PortfolioModel } from '../models/portfolioModel.js';
import { RouterController } from './routerController.js';
import { ThemeService } from '../services/themeService.js';
import { AssetService } from '../services/assetService.js';
import { ContactService } from '../services/contactService.js';
import { ConstellationCanvas } from '../services/constellationCanvas.js';
import { renderHeader, renderFooter, renderProjectModal, renderLightbox, renderCommandPalette, renderCommandItems, escapeHTML, sanitizeUrl, icon } from '../views/components.js';
import { renderEngineerConsole } from '../views/visuals.js';
import { HomeView } from '../views/pages/homeView.js';
import { AboutView } from '../views/pages/aboutView.js';
import { SkillsView, renderSkillGroups } from '../views/pages/skillsView.js';
import { ExperienceView } from '../views/pages/experienceView.js';
import { ProjectsView, projectCard } from '../views/pages/projectsView.js';
import { RecognitionView } from '../views/pages/recognitionView.js';
import { ResumeView, renderResumeSheet } from '../views/pages/resumeView.js';
import { ContactView } from '../views/pages/contactView.js';
import { NotFoundView } from '../views/pages/notFoundView.js';

const routeViews = {
  home: HomeView,
  about: AboutView,
  skills: SkillsView,
  experience: ExperienceView,
  projects: ProjectsView,
  recognition: RecognitionView,
  resume: ResumeView,
  contact: ContactView,
  '404': NotFoundView
};

export class PortfolioController {
  constructor(root) {
    this.root = root;
    this.theme = ThemeService.getInitialTheme();
    this.projectFilter = 'All';
    this.projectQuery = '';
    this.projectLayout = 'grid';
    this.skillQuery = '';
    this.skillGroup = 'all';
    this.currentRoute = null;
    this.activeProjectId = null;
    this.lightboxOpen = false;
    this.paletteOpen = false;
    this.paletteActiveIndex = 0;
    this.paletteItems = [];
    this.lastModalTrigger = null;
    this.lastPaletteTrigger = null;
    this.lastLightboxTrigger = null;
    this.hasRendered = false;
    this.hasAttemptedSubmit = false;
    this.isSubmitting = false;
    this.revealObserver = null;
    this.countObserver = null;
    this.toastTimer = null;
    this.roleTimer = null;
    this.clockTimer = null;
    this.ideTab = 'Profile.java';
    this.constellation = null;
    this.portraitFrame = null;
    this.activeMagnetBtn = null;
    this.copyTimers = new WeakMap();
    this.onHashChange = this.render.bind(this);
    this.onDocumentClick = this.handleClick.bind(this);
    this.onDocumentSubmit = this.handleSubmit.bind(this);
    this.onDocumentInput = this.handleInput.bind(this);
    this.onDocumentBlur = this.handleBlur.bind(this);
    this.onPointerMove = this.handleSpotlightMove.bind(this);
    this.onPointerOut = this.handleMagneticLeave.bind(this);
    this.onPortraitMove = this.handlePortraitTilt.bind(this);
    this.onPortraitLeave = this.resetPortraitTilt.bind(this);
    this.onMediaError = this.handleMediaError.bind(this);
    this.onKeyDown = this.handleKeyDown.bind(this);
    this.onScroll = this.handleScroll.bind(this);
  }

  async init() {
    ThemeService.apply(this.theme);
    document.addEventListener('click', this.onDocumentClick);
    document.addEventListener('submit', this.onDocumentSubmit);
    document.addEventListener('input', this.onDocumentInput);
    document.addEventListener('focusout', this.onDocumentBlur);
    document.addEventListener('error', this.onMediaError, true);
    if (window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.addEventListener('pointermove', this.onPointerMove, { passive: true });
      document.addEventListener('pointerout', this.onPointerOut, { passive: true });
    }
    window.addEventListener('hashchange', this.onHashChange);
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('keydown', this.onKeyDown);

    await AssetService.loadManifest();
    const bgCanvas = document.querySelector('#bg-constellation');
    if (bgCanvas) {
      this.constellation = new ConstellationCanvas(bgCanvas);
      this.constellation.start();
    }
    if (!window.location.hash) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#/home`);
    }
    this.render();
  }

  destroy() {
    document.removeEventListener('click', this.onDocumentClick);
    document.removeEventListener('submit', this.onDocumentSubmit);
    document.removeEventListener('input', this.onDocumentInput);
    document.removeEventListener('focusout', this.onDocumentBlur);
    document.removeEventListener('error', this.onMediaError, true);
    document.removeEventListener('pointermove', this.onPointerMove);
    document.removeEventListener('pointerout', this.onPointerOut);
    window.removeEventListener('hashchange', this.onHashChange);
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('keydown', this.onKeyDown);
    if (this.revealObserver) this.revealObserver.disconnect();
    if (this.countObserver) this.countObserver.disconnect();
    window.clearTimeout(this.toastTimer);
    window.clearInterval(this.roleTimer);
    window.clearInterval(this.clockTimer);
    if (this.constellation) this.constellation.destroy();
    this.detachPortraitTilt();
    this.closePalette();
    this.closeLightbox();
    this.closeModal(false);
    document.body.classList.remove('menu-open', 'modal-open');
  }

  render() {
    const route = RouterController.getCurrentRoute();
    const params = RouterController.getQueryParams();
    const routeChanged = this.hasRendered && route !== this.currentRoute;
    this.currentRoute = route;
    this.hasAttemptedSubmit = false;

    if (route !== 'projects') {
      this.projectFilter = 'All';
      this.projectQuery = '';
    }
    if (route !== 'skills') {
      this.skillQuery = '';
      this.skillGroup = 'all';
    }
    if (this.paletteOpen) this.closePalette();
    if (this.lightboxOpen) this.closeLightbox();
    if (this.activeProjectId) this.closeModal(false);
    window.clearInterval(this.roleTimer);
    window.clearInterval(this.clockTimer);

    const View = routeViews[route] || NotFoundView;
    const topic = route === 'contact' ? (params.get('topic') || '').trim().slice(0, 80) : '';
    const pageMarkup = route === 'projects'
      ? View({ activeFilter: this.projectFilter, query: this.projectQuery, layout: this.projectLayout })
      : route === 'skills'
        ? View({ query: this.skillQuery, activeGroup: this.skillGroup })
        : route === 'contact'
          ? View({ topic })
          : View();

    this.detachPortraitTilt();
    this.activeMagnetBtn = null;
    this.root.innerHTML = `
      ${renderHeader(route, this.theme)}
      <main id="main-content" class="page-content" tabindex="-1">
        <div class="page-transition" id="page-transition">${pageMarkup}</div>
      </main>
      ${renderFooter()}
      <button class="back-to-top" type="button" data-action="back-to-top" aria-label="Back to top">
        <svg class="progress-ring" viewBox="0 0 48 48" aria-hidden="true">
          <defs>
            <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#1d4ed8"/>
              <stop offset="100%" stop-color="#0d9488"/>
            </linearGradient>
          </defs>
          <circle class="progress-ring__track" cx="24" cy="24" r="21" />
          <circle class="progress-ring__fill" id="scroll-ring-fill" cx="24" cy="24" r="21" stroke-dasharray="131.95" stroke-dashoffset="131.95" />
        </svg>
        ${icon('arrowUp', 17)}
      </button>
    `;

    document.title = this.getPageTitle(route);
    this.syncDocumentMeta(route);
    this.syncPrintSheet();
    this.observeReveals();
    this.observeCountUps();
    this.startRoleRotator();
    this.startLiveClock();
    this.attachPortraitTilt();
    this.updateMessageCount();
    this.closeMenu();

    if (routeChanged) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      const main = this.root.querySelector('#main-content');
      if (main) main.focus({ preventScroll: true });
    }
    this.handleScroll();
    this.hasRendered = true;
  }

  getPageTitle(route) {
    const profile = PortfolioModel.getProfile();
    const titles = {
      home: `${profile.displayName} — ${profile.role}`,
      about: `About — ${profile.displayName}`,
      skills: `Skills & Toolkit — ${profile.displayName}`,
      experience: `Experience — ${profile.displayName}`,
      projects: `Projects — ${profile.displayName}`,
      recognition: `Research & Recognition — ${profile.displayName}`,
      resume: `Resume — ${profile.displayName}`,
      contact: `Contact — ${profile.displayName}`,
      '404': `Page Not Found — ${profile.displayName}`
    };
    return titles[route] || titles['404'];
  }

  getPageDescription(route) {
    const descriptions = {
      home: 'Om Milind Mahajan — Full-Stack, Mobile & AI Software Engineer from Pune, India. Java & Spring Boot backends, Angular, Flutter apps, LLMs & RAG pipelines, PostgreSQL, and IoT systems.',
      about: 'Learn about Om Milind Mahajan, final-year B.E. Computer Engineering student at Zeal College of Engineering & Research (8.78 CGPA), internships, workflow, and academic journey.',
      skills: 'Explore 47 technical skills across 6 categories: Java, Python, Dart, TypeScript, Spring Boot, Angular, Flutter, PostgreSQL, MySQL, PostGIS, LLMs, RAG Pipelines, and AI Agents.',
      experience: 'Software engineering internship timeline featuring ARDE–DRDO (Java Full Stack Developer Intern) and Incubators Systems (Flutter & AI Software Developer Intern).',
      projects: 'Explore 10 major projects (PashuArogya, CuroPilot, V.O.R.T.E.X, WalletX, Token Optimizer, CodeXepert, Civic Connect, Sahyog Setu, SocietySync, Todo App) plus 20+ academic mini projects.',
      recognition: 'Co-authored IRE Journals research paper on PashuArogya, Smart India Hackathon 2025 selection, Zeal Avishkar 2026 leadership, Prompt Engineering 2nd place, and certifications.',
      resume: 'Executive one-page A4 resume preview and PDF export for Om Milind Mahajan — Full-Stack, Mobile & AI Software Engineer.',
      contact: 'Contact Om Milind Mahajan in Pune, India for software engineering jobs, project collaborations, or technical walkthroughs via email, phone, LinkedIn, or GitHub.',
      '404': 'The requested page could not be found in Om Mahajan\'s portfolio.'
    };
    return descriptions[route] || descriptions.home;
  }

  syncDocumentMeta(route) {
    const title = this.getPageTitle(route);
    const description = this.getPageDescription(route);
    const setMeta = (selector, content) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
  }

  handleMediaError(event) {
    const target = event.target;
    if (!(target instanceof HTMLImageElement) || !target.hasAttribute('data-smart-img')) return;
    target.style.display = 'none';
    const wrapper = target.closest('.smart-media');
    if (wrapper) {
      wrapper.classList.remove('smart-media--has-photo');
      wrapper.classList.add('smart-media--fallback');
      const expandBtn = wrapper.querySelector('.media-expand-btn');
      if (expandBtn) expandBtn.remove();
    }
  }

  handleKeyDown(event) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (this.paletteOpen) this.closePalette();
      else this.openPalette();
      return;
    }

    if (this.paletteOpen) {
      if (event.key === 'Escape') {
        event.preventDefault();
        this.closePalette(true);
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (this.paletteItems.length) {
          this.paletteActiveIndex = (this.paletteActiveIndex + 1) % this.paletteItems.length;
          this.refreshPaletteList();
        }
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (this.paletteItems.length) {
          this.paletteActiveIndex = (this.paletteActiveIndex - 1 + this.paletteItems.length) % this.paletteItems.length;
          this.refreshPaletteList();
        }
      } else if (event.key === 'Enter') {
        const chosen = this.paletteItems[this.paletteActiveIndex];
        if (chosen) {
          event.preventDefault();
          this.executePaletteItem(chosen.id);
        }
      }
      return;
    }

    if (event.key === 'Escape') {
      if (this.lightboxOpen) {
        event.preventDefault();
        this.closeLightbox();
        return;
      }
      if (this.activeProjectId) {
        event.preventDefault();
        this.closeModal(true);
        return;
      }
      const nav = this.root.querySelector('#primary-nav');
      if (nav && nav.classList.contains('is-open')) {
        event.preventDefault();
        this.closeMenu();
        const button = this.root.querySelector('[data-action="toggle-menu"]');
        if (button) button.focus();
      }
      return;
    }

    if (!this.activeProjectId || this.lightboxOpen) return;

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.stepModalProject(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.stepModalProject(1);
    } else if (event.key === 'Tab') {
      this.trapModalFocus(event);
    }
  }

  handleClick(event) {
    if (event.target.id === 'palette-backdrop') {
      this.closePalette(true);
      return;
    }
    if (event.target.id === 'lightbox-backdrop') {
      this.closeLightbox();
      return;
    }
    if (event.target.id === 'project-modal-backdrop') {
      this.closeModal(true);
      return;
    }

    const paletteBtn = event.target.closest('[data-palette-id]');
    if (paletteBtn) {
      event.preventDefault();
      this.executePaletteItem(paletteBtn.dataset.paletteId);
      return;
    }

    const lightboxBtn = event.target.closest('[data-lightbox-src]');
    if (lightboxBtn) {
      event.preventDefault();
      this.openLightbox(lightboxBtn.dataset.lightboxSrc, lightboxBtn.dataset.lightboxAlt || '', lightboxBtn);
      return;
    }

    const projectTrigger = event.target.closest('[data-open-project]');
    if (projectTrigger) {
      event.preventDefault();
      this.openModal(projectTrigger.dataset.openProject, projectTrigger);
      return;
    }

    const copyButton = event.target.closest('[data-copy]');
    if (copyButton) {
      event.preventDefault();
      this.copyText(copyButton.dataset.copy || '', copyButton);
      return;
    }

    const quickTopicBtn = event.target.closest('[data-quick-topic]');
    if (quickTopicBtn) {
      event.preventDefault();
      this.applyQuickTopic(quickTopicBtn.dataset.quickTopic || '');
      return;
    }

    const scrollTargetBtn = event.target.closest('[data-scroll-target]');
    if (scrollTargetBtn) {
      const targetEl = this.root.querySelector(`#${CSS.escape(scrollTargetBtn.dataset.scrollTarget)}`);
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const layoutButton = event.target.closest('[data-project-layout]');
    if (layoutButton) {
      this.projectLayout = layoutButton.dataset.projectLayout === 'list' ? 'list' : 'grid';
      this.updateProjectGrid();
      return;
    }

    const ideTabBtn = event.target.closest('[data-ide-tab]');
    if (ideTabBtn) {
      event.preventDefault();
      this.switchIdeTab(ideTabBtn.dataset.ideTab || 'Profile.java');
      return;
    }

    const skillGroupBtn = event.target.closest('[data-skill-group]');
    if (skillGroupBtn) {
      this.skillGroup = skillGroupBtn.dataset.skillGroup || 'all';
      this.updateSkillGroups();
      return;
    }

    const filterButton = event.target.closest('[data-project-filter]');
    if (filterButton) {
      this.projectFilter = filterButton.dataset.projectFilter || 'All';
      this.updateProjectGrid();
      return;
    }

    const actionElement = event.target.closest('[data-action]');
    if (actionElement) {
      const action = actionElement.dataset.action;
      if (action === 'toggle-theme') this.toggleTheme();
      if (action === 'open-palette') this.openPalette();
      if (action === 'close-palette') this.closePalette(true);
      if (action === 'toggle-menu') this.toggleMenu();
      if (action === 'back-to-top') window.scrollTo({ top: 0, behavior: 'smooth' });
      if (action === 'print-page') {
        this.syncPrintSheet();
        window.print();
      }
      if (action === 'close-lightbox') this.closeLightbox();
      if (action === 'close-modal') this.closeModal(true);
      if (action === 'close-modal-keep-route') this.closeModal(false);
      if (action === 'modal-prev') this.stepModalProject(-1);
      if (action === 'modal-next') this.stepModalProject(1);
      if (action === 'clear-topic') this.clearContactTopic();
      if (action === 'open-gmail-draft') this.openGmailDraft();
      if (action === 'copy-draft-message') this.copyDraftMessage(actionElement);
      if (action === 'reset-project-filters') {
        this.projectFilter = 'All';
        this.projectQuery = '';
        const input = this.root.querySelector('#project-search');
        if (input) input.value = '';
        this.updateProjectGrid();
      }
      return;
    }

    const routeLink = event.target.closest('a[href^="#/"]');
    if (routeLink) this.closeMenu();
  }

  handleInput(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    if (target.id === 'palette-input') {
      this.filterPalette(target.value);
      return;
    }
    if (target.id === 'project-search') {
      this.projectQuery = target.value;
      this.updateProjectGrid();
      return;
    }
    if (target.id === 'skill-search') {
      this.skillQuery = target.value;
      this.updateSkillGroups();
      return;
    }
    if (target.id === 'contact-message') {
      this.updateMessageCount();
    }
    const form = target.closest('#contact-form');
    if (form && (this.hasAttemptedSubmit || target.getAttribute('aria-invalid') === 'true')) {
      this.validateSingleField(form, target.getAttribute('name'));
    }
  }

  handleBlur(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const form = target.closest('#contact-form');
    if (!form) return;
    const name = target.getAttribute('name');
    if (name && target.value.trim().length > 0) {
      this.validateSingleField(form, name);
    }
  }

  async handleSubmit(event) {
    if (event.target.id !== 'contact-form') return;
    event.preventDefault();
    if (this.isSubmitting) return;

    this.hasAttemptedSubmit = true;
    const form = event.target;
    const fields = this.getFormFields(form);

    const errors = ContactService.validateFields(fields);
    this.clearFieldErrors(form);
    if (Object.keys(errors).length) {
      Object.entries(errors).forEach(([field, message]) => this.showFieldError(form, field, message));
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const submitBtn = form.querySelector('#contact-submit-btn');
    const status = form.querySelector('#form-status');
    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
    const profile = PortfolioModel.getProfile();
    const recipient = profile.email;
    const mode = ContactService.getDeliveryMode(profile);
    const gmailUrl = ContactService.createGmailComposeUrl({ ...fields, recipient });
    const mailtoUrl = ContactService.createMailtoUrl({ ...fields, recipient });
    const formattedText = ContactService.createFormattedMessage(fields);

    // Instant reliable mode: open Gmail Web Compose immediately with zero broken network errors.
    if (!mode.isLiveApi) {
      const popup = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      if (status) {
        status.className = 'form-status-panel is-visible is-success';
        status.innerHTML = `
          <div class="form-status-head">${icon('check', 16)}<strong>${popup ? 'Gmail opened with your message!' : 'Message ready to send in Gmail!'}</strong></div>
          <p>${popup
            ? `Review your pre-filled draft in the new Gmail tab and click <strong>Send</strong> to deliver it straight to <strong>${escapeHTML(recipient)}</strong>.`
            : `Click <strong>Open Pre-Filled Gmail</strong> below (your browser blocked the automatic tab), or copy the message in one click.`}</p>
          <div class="form-status-actions">
            <a class="button button--primary button--small" href="${escapeHTML(gmailUrl)}" target="_blank" rel="noopener noreferrer">${icon('mail', 14)} Open Pre-Filled Gmail</a>
            <button type="button" class="button button--outline button--small" data-copy="${escapeHTML(formattedText)}" data-copy-label="Message">${icon('copy', 14)} Copy Message</button>
            <a class="button button--ghost button--small" href="${escapeHTML(mailtoUrl)}">Mail app</a>
          </div>`;
      }
      this.showToast(popup ? 'Gmail compose opened in a new tab' : 'Click Open Pre-Filled Gmail to send');
      return;
    }

    this.isSubmitting = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add('is-loading');
      submitBtn.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span> Sending...';
    }
    if (status) {
      status.className = 'form-status-panel is-visible is-pending';
      status.innerHTML = '<strong>Sending your message...</strong><span>Connecting securely to deliver to ' + escapeHTML(recipient) + '.</span>';
    }

    const result = await ContactService.sendMessage({ ...fields, profile });

    this.isSubmitting = false;
    if (submitBtn && document.body.contains(submitBtn)) {
      submitBtn.disabled = false;
      submitBtn.classList.remove('is-loading');
      submitBtn.innerHTML = originalBtnHtml;
    }

    if (!document.body.contains(form)) return;

    if (result.ok) {
      const sentTime = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }).format(new Date()).toUpperCase();
      if (status) {
        status.className = 'form-status-panel is-visible is-success';
        status.innerHTML = `
          <div class="form-status-head">${icon('check', 16)}<strong>Message sent successfully!</strong><span class="meta-mono">${escapeHTML(sentTime)} IST</span></div>
          <p>${escapeHTML(result.message)} Thank you, <strong>${escapeHTML(fields.name)}</strong> — Om will reply to <strong>${escapeHTML(fields.email)}</strong>.</p>`;
      }
      form.reset();
      form.querySelectorAll('[data-quick-topic]').forEach((btn) => {
        btn.classList.remove('is-active');
        btn.setAttribute('aria-pressed', 'false');
      });
      this.updateMessageCount();
      this.hasAttemptedSubmit = false;
      this.showToast('Message sent to Om Mahajan');
      return;
    }

    if (status) {
      status.className = 'form-status-panel is-visible is-warning';
      status.innerHTML = `
        <div class="form-status-head">${icon('mail', 16)}<strong>Send straight via Gmail instead</strong></div>
        <p>${escapeHTML(result.message)} Your message is preserved below — send it immediately in Gmail or copy it in one click.</p>
        <div class="form-status-actions">
          <a class="button button--primary button--small" href="${escapeHTML(gmailUrl)}" target="_blank" rel="noopener noreferrer">${icon('mail', 14)} Open Pre-Filled Gmail</a>
          <button type="button" class="button button--outline button--small" data-copy="${escapeHTML(formattedText)}" data-copy-label="Message">${icon('copy', 14)} Copy Message</button>
          <a class="button button--ghost button--small" href="${escapeHTML(mailtoUrl)}">Mail app</a>
        </div>`;
    }
    this.showToast('Click Open Pre-Filled Gmail to send');
  }

  copyDraftMessage(button) {
    const form = this.root.querySelector('#contact-form');
    const fields = form ? this.getFormFields(form) : {};
    const text = fields.message
      ? ContactService.createFormattedMessage(fields)
      : PortfolioModel.getProfile().email;
    const prevLabel = button.dataset.copyLabel;
    button.dataset.copyLabel = fields.message ? 'Message draft' : 'Email';
    this.copyText(text, button).finally(() => {
      if (prevLabel !== undefined) button.dataset.copyLabel = prevLabel;
    });
  }

  openGmailDraft() {
    const form = this.root.querySelector('#contact-form');
    const recipient = PortfolioModel.getProfile().email;
    const fields = form ? this.getFormFields(form) : {};
    const url = ContactService.createGmailComposeUrl({ ...fields, recipient });
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.href = url;
    }
    this.showToast('Opened Gmail compose in a new tab');
  }

  getFormFields(form) {
    const formData = new FormData(form);
    return {
      name: String(formData.get('name') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      message: String(formData.get('message') || '').trim(),
      honey: String(formData.get('_honey') || '').trim()
    };
  }

  validateSingleField(form, fieldName) {
    if (!fieldName) return;
    const fields = this.getFormFields(form);
    const errors = ContactService.validateFields(fields);
    const input = form.querySelector(`[name="${fieldName}"]`);
    const errorEl = form.querySelector(`[data-error-for="${fieldName}"]`);
    if (errors[fieldName]) {
      if (input) input.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = errors[fieldName];
    } else {
      if (input) input.removeAttribute('aria-invalid');
      if (errorEl) errorEl.textContent = '';
    }
  }

  applyQuickTopic(topic) {
    const textarea = this.root.querySelector('#contact-message');
    const firstName = PortfolioModel.getProfile().displayName.split(' ')[0];
    if (!textarea || !topic) return;
    const templates = {
      'Hiring / Role': `Hi ${firstName}, I'd love to speak with you about a software engineering opportunity and share details about the role.`,
      'Project Collaboration': `Hi ${firstName}, I'm reaching out about a potential project collaboration and would love to connect.`,
      'Project Walkthrough': `Hi ${firstName}, I'd appreciate a quick demo or architecture walkthrough of one of your portfolio projects.`,
      'Technical Chat': `Hi ${firstName}, I came across your portfolio and would enjoy connecting for a technical conversation.`
    };
    textarea.value = templates[topic] || `Hi ${firstName}, I'd love to connect regarding ${topic}.`;
    this.root.querySelectorAll('[data-quick-topic]').forEach((btn) => {
      const isActive = btn.dataset.quickTopic === topic;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
    this.updateMessageCount();
    textarea.focus();
  }

  updateMessageCount() {
    const textarea = this.root.querySelector('#contact-message');
    const counter = this.root.querySelector('#message-count');
    if (textarea && counter) counter.textContent = `${textarea.value.length} / 2000`;
  }

  clearContactTopic() {
    const banner = this.root.querySelector('#contact-topic-banner');
    if (banner) banner.remove();
    const textarea = this.root.querySelector('#contact-message');
    if (textarea) {
      textarea.value = '';
      this.updateMessageCount();
      textarea.focus();
    }
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#/contact`);
  }

  clearFieldErrors(form) {
    form.querySelectorAll('[data-error-for]').forEach((element) => { element.textContent = ''; });
    form.querySelectorAll('[aria-invalid="true"]').forEach((element) => element.removeAttribute('aria-invalid'));
    const status = form.querySelector('#form-status');
    if (status) {
      status.innerHTML = '';
      status.className = 'form-status-panel';
    }
  }

  showFieldError(form, field, message) {
    const input = form.querySelector(`[name="${field}"]`);
    const error = form.querySelector(`[data-error-for="${field}"]`);
    if (input) input.setAttribute('aria-invalid', 'true');
    if (error) error.textContent = message;
  }

  async copyText(text, button) {
    if (!text) return;
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      helper.remove();
    }

    if (!copied) {
      this.showToast('Unable to copy automatically');
      return;
    }

    const label = button.dataset.copyLabel || 'Value';
    this.showToast(`${label} copied to clipboard`);
    button.classList.add('is-copied');
    const originalHtml = button.dataset.originalHtml || button.innerHTML;
    button.dataset.originalHtml = originalHtml;
    const hasVisibleLabel = Boolean(button.textContent.trim());
    button.innerHTML = hasVisibleLabel ? `${icon('check', 14)} Copied!` : icon('check', 15);
    const prevTimer = this.copyTimers.get(button);
    if (prevTimer) window.clearTimeout(prevTimer);
    const timer = window.setTimeout(() => {
      button.classList.remove('is-copied');
      button.innerHTML = button.dataset.originalHtml;
    }, 1800);
    this.copyTimers.set(button, timer);
  }

  openModal(projectId, trigger = null) {
    const allProjects = PortfolioModel.getProjects('All');
    const index = allProjects.findIndex((item) => item.id === projectId);
    if (index === -1) return;
    this.activeProjectId = projectId;
    if (trigger) this.lastModalTrigger = trigger;
    this.renderModal(allProjects[index], index, allProjects.length);
  }

  stepModalProject(delta) {
    if (!this.activeProjectId) return;
    const allProjects = PortfolioModel.getProjects('All');
    const currentIndex = allProjects.findIndex((item) => item.id === this.activeProjectId);
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + delta + allProjects.length) % allProjects.length;
    this.activeProjectId = allProjects[nextIndex].id;
    this.renderModal(allProjects[nextIndex], nextIndex, allProjects.length);
  }

  renderModal(project, index, total) {
    const existing = document.querySelector('#project-modal-backdrop');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', renderProjectModal(project, index, total));
    document.body.classList.add('modal-open');
    const dialog = document.querySelector('#project-modal-backdrop [role="dialog"]');
    if (dialog) requestAnimationFrame(() => dialog.focus());
  }

  closeModal(restoreFocus = true) {
    const existing = document.querySelector('#project-modal-backdrop');
    if (existing) existing.remove();
    if (!this.lightboxOpen) document.body.classList.remove('modal-open');
    this.activeProjectId = null;
    if (restoreFocus && this.lastModalTrigger && document.body.contains(this.lastModalTrigger)) {
      this.lastModalTrigger.focus();
    }
    this.lastModalTrigger = null;
    this.lastPaletteTrigger = null;
    this.lastLightboxTrigger = null;
  }

  openLightbox(src, alt, trigger = null) {
    const existing = document.querySelector('#lightbox-backdrop');
    if (existing) existing.remove();
    if (trigger) this.lastLightboxTrigger = trigger;
    document.body.insertAdjacentHTML('beforeend', renderLightbox(src, alt));
    document.body.classList.add('modal-open');
    this.lightboxOpen = true;
    const dialog = document.querySelector('#lightbox-backdrop [role="dialog"]');
    if (dialog) requestAnimationFrame(() => dialog.focus());
  }

  closeLightbox() {
    const existing = document.querySelector('#lightbox-backdrop');
    if (existing) existing.remove();
    this.lightboxOpen = false;
    if (!this.activeProjectId && !this.paletteOpen) document.body.classList.remove('modal-open');
    if (this.lastLightboxTrigger && document.body.contains(this.lastLightboxTrigger)) {
      this.lastLightboxTrigger.focus();
    }
    this.lastLightboxTrigger = null;
  }

  buildPaletteCommands() {
    const profile = PortfolioModel.getProfile();
    const navigation = PortfolioModel.getNavigation();
    const projects = PortfolioModel.getProjects('All');
    const commands = [
      ...navigation.map((item) => ({
        id: `route:${item.route}`,
        group: 'Pages',
        label: item.label,
        hint: `#/${item.route}`,
        icon: item.route === 'home' ? 'spark' : item.route === 'projects' ? 'layers' : item.route === 'skills' ? 'code' : item.route === 'experience' ? 'briefcase' : item.route === 'recognition' ? 'award' : 'pin',
        run: () => RouterController.navigate(item.route)
      })),
      {
        id: 'route:resume',
        group: 'Pages',
        label: 'One-Page Resume',
        hint: 'Preview or save crisp A4 PDF',
        icon: 'printer',
        run: () => RouterController.navigate('resume')
      },
      {
        id: 'route:contact',
        group: 'Pages',
        label: 'Contact',
        hint: 'Send a message or copy email',
        icon: 'mail',
        run: () => RouterController.navigate('contact')
      },
      ...projects.map((p) => ({
        id: `project:${p.id}`,
        group: 'Projects',
        label: p.name,
        hint: p.subtitle,
        icon: 'layers',
        run: () => this.openModal(p.id)
      })),
      {
        id: 'action:theme',
        group: 'Quick Actions',
        label: this.theme === 'warm' ? 'Switch to Daylight theme' : 'Switch to Warm Paper theme',
        hint: 'Theme toggle',
        icon: this.theme === 'warm' ? 'sun' : 'palette',
        run: () => this.toggleTheme()
      },
      {
        id: 'action:copy-email',
        group: 'Quick Actions',
        label: 'Copy Email Address',
        hint: profile.email,
        icon: 'copy',
        run: () => {
          const dummy = document.createElement('button');
          dummy.dataset.copyLabel = 'Email';
          this.copyText(profile.email, dummy);
        }
      },
      {
        id: 'action:print',
        group: 'Quick Actions',
        label: 'Save / Print 1-Page Resume PDF',
        hint: 'A4 executive layout',
        icon: 'printer',
        run: () => {
          this.syncPrintSheet();
          window.print();
        }
      }
    ];

    const linkedin = sanitizeUrl(profile.links?.linkedin);
    if (linkedin) {
      commands.push({
        id: 'link:linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        hint: linkedin.replace(/^https?:\/\//, ''),
        icon: 'linkedin',
        run: () => window.open(linkedin, '_blank', 'noopener,noreferrer')
      });
    }
    const github = sanitizeUrl(profile.links?.github);
    if (github) {
      commands.push({
        id: 'link:github',
        group: 'Links',
        label: 'Open GitHub Profile',
        hint: github.replace(/^https?:\/\//, ''),
        icon: 'github',
        run: () => window.open(github, '_blank', 'noopener,noreferrer')
      });
    }
    const certificates = sanitizeUrl(PortfolioModel.getCertificatesUrl());
    if (certificates) {
      commands.push({
        id: 'link:certificates',
        group: 'Links',
        label: 'View All Certificates',
        hint: 'Google Drive folder',
        icon: 'award',
        run: () => window.open(certificates, '_blank', 'noopener,noreferrer')
      });
    }
    return commands;
  }

  openPalette() {
    this.closeMenu();
    if (this.activeProjectId) this.closeModal(false);
    this.lastPaletteTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    this.allPaletteCommands = this.buildPaletteCommands();
    this.paletteItems = this.allPaletteCommands;
    this.paletteActiveIndex = 0;
    const existing = document.querySelector('#palette-backdrop');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', renderCommandPalette(this.paletteItems, 0));
    document.body.classList.add('modal-open');
    this.paletteOpen = true;
    const input = document.querySelector('#palette-input');
    if (input) requestAnimationFrame(() => input.focus());
  }

  filterPalette(query = '') {
    const q = query.trim().toLowerCase();
    this.paletteItems = q
      ? this.allPaletteCommands.filter((item) => `${item.label} ${item.hint || ''} ${item.group}`.toLowerCase().includes(q))
      : this.allPaletteCommands;
    this.paletteActiveIndex = 0;
    this.refreshPaletteList();
  }

  refreshPaletteList() {
    const list = document.querySelector('#palette-results');
    if (!list) return;
    list.innerHTML = renderCommandItems(this.paletteItems, this.paletteActiveIndex);
    const active = list.querySelector('.palette-item.is-active');
    if (active) active.scrollIntoView({ block: 'nearest' });
  }

  executePaletteItem(id) {
    const item = this.allPaletteCommands?.find((entry) => entry.id === id);
    this.closePalette(false);
    if (item && typeof item.run === 'function') item.run();
  }

  closePalette(restoreFocus = false) {
    const existing = document.querySelector('#palette-backdrop');
    if (existing) existing.remove();
    this.paletteOpen = false;
    if (!this.activeProjectId && !this.lightboxOpen) document.body.classList.remove('modal-open');
    if (restoreFocus && this.lastPaletteTrigger && document.body.contains(this.lastPaletteTrigger)) {
      this.lastPaletteTrigger.focus();
    }
    this.lastPaletteTrigger = null;
  }

  handleSpotlightMove(event) {
    const el = event.target instanceof Element ? event.target : null;
    if (!el) return;
    const target = el.closest('.spot-card');
    if (target) {
      const rect = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${(event.clientX - rect.left).toFixed(1)}px`);
      target.style.setProperty('--my', `${(event.clientY - rect.top).toFixed(1)}px`);
    }
    const magBtn = el.closest('.button--primary');
    if (magBtn && !magBtn.disabled) {
      if (this.activeMagnetBtn && this.activeMagnetBtn !== magBtn) {
        this.activeMagnetBtn.style.removeProperty('transform');
      }
      const r = magBtn.getBoundingClientRect();
      const dx = Math.max(-4, Math.min(4, ((event.clientX - (r.left + r.width / 2)) / r.width) * 8));
      const dy = Math.max(-3, Math.min(3, ((event.clientY - (r.top + r.height / 2)) / r.height) * 6));
      magBtn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      this.activeMagnetBtn = magBtn;
    } else if (this.activeMagnetBtn) {
      this.activeMagnetBtn.style.removeProperty('transform');
      this.activeMagnetBtn = null;
    }
  }

  handleMagneticLeave(event) {
    if (!this.activeMagnetBtn) return;
    const related = event.relatedTarget;
    if (!(related instanceof Element) || !this.activeMagnetBtn.contains(related)) {
      this.activeMagnetBtn.style.removeProperty('transform');
      this.activeMagnetBtn = null;
    }
  }

  startLiveClock() {
    const el = this.root.querySelector('#contact-live-time');
    if (!el) return;
    const renderTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }).format(new Date()).toUpperCase();
        const city = PortfolioModel.getProfile().shortLocation || 'Pune, India';
        el.textContent = `${formatted} IST · ${city}`;
      } catch {
        // Fallback keeps static label rendered by ContactView.
      }
    };
    renderTime();
    this.clockTimer = window.setInterval(renderTime, 30000);
  }

  startRoleRotator() {
    const el = this.root.querySelector('#hero-rotating-role');
    const roles = PortfolioModel.getProfile().rotatingRoles || [];
    if (!el || roles.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let idx = 0;
    this.roleTimer = window.setInterval(() => {
      el.classList.add('is-swapping');
      window.setTimeout(() => {
        idx = (idx + 1) % roles.length;
        el.textContent = roles[idx];
        el.classList.remove('is-swapping');
      }, 240);
    }, 3200);
  }

  switchIdeTab(tab) {
    this.ideTab = tab;
    const mount = this.root.querySelector('#ide-console-mount');
    if (!mount) return;
    mount.innerHTML = renderEngineerConsole(
      PortfolioModel.getProfile(),
      PortfolioModel.getProjects('All'),
      PortfolioModel.getSkills(),
      tab
    );
    const card = mount.querySelector('.ide-card');
    if (card) card.classList.add('is-visible');
  }

  attachPortraitTilt() {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const frame = this.root.querySelector('#hero-portrait-frame');
    if (!frame) return;
    this.portraitFrame = frame;
    frame.addEventListener('pointermove', this.onPortraitMove);
    frame.addEventListener('pointerleave', this.onPortraitLeave);
  }

  detachPortraitTilt() {
    if (!this.portraitFrame) return;
    this.portraitFrame.removeEventListener('pointermove', this.onPortraitMove);
    this.portraitFrame.removeEventListener('pointerleave', this.onPortraitLeave);
    this.portraitFrame = null;
  }

  handlePortraitTilt(event) {
    if (!this.portraitFrame) return;
    const rect = this.portraitFrame.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rx = ((0.5 - py) * 10).toFixed(2);
    const ry = ((px - 0.5) * 12).toFixed(2);
    this.portraitFrame.style.setProperty('--prx', `${rx}deg`);
    this.portraitFrame.style.setProperty('--pry', `${ry}deg`);
    this.portraitFrame.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    this.portraitFrame.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    this.portraitFrame.classList.add('is-tilting');
  }

  resetPortraitTilt() {
    if (!this.portraitFrame) return;
    this.portraitFrame.classList.remove('is-tilting');
    this.portraitFrame.style.removeProperty('--prx');
    this.portraitFrame.style.removeProperty('--pry');
    this.portraitFrame.style.removeProperty('--gx');
    this.portraitFrame.style.removeProperty('--gy');
  }

  syncPrintSheet() {
    const mount = document.querySelector('#resume-print-root');
    if (mount) mount.innerHTML = renderResumeSheet();
  }

  observeCountUps() {
    if (this.countObserver) this.countObserver.disconnect();
    const counters = this.root.querySelectorAll('[data-countup]');
    if (!counters.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const animateValue = (el) => {
      const finalText = String(el.dataset.countup || el.textContent).trim();
      const match = finalText.match(/^(\d+(?:\.\d+)?)(.*)$/);
      if (!match) return;
      const numericPart = match[1];
      const suffix = match[2] || '';
      const numeric = parseFloat(numericPart);
      if (Number.isNaN(numeric)) return;
      const isDecimal = numericPart.includes('.');
      const decimals = isDecimal ? numericPart.split('.')[1].length : 0;
      const padWidth = !isDecimal && numericPart.startsWith('0') ? numericPart.length : 0;
      const start = performance.now();
      const duration = 850;
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = numeric * eased;
        const formatted = isDecimal
          ? current.toFixed(decimals)
          : String(Math.round(current)).padStart(padWidth, '0');
        el.textContent = `${formatted}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = finalText;
      };
      requestAnimationFrame(tick);
    };

    this.countObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateValue(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach((el) => this.countObserver.observe(el));
  }

  trapModalFocus(event) {
    const dialog = document.querySelector('#project-modal-backdrop [role="dialog"]');
    if (!dialog) return;
    const focusables = [...dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')];
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  toggleTheme() {
    this.theme = this.theme === 'light' ? 'warm' : 'light';
    ThemeService.apply(this.theme);
    const button = this.root.querySelector('[data-action="toggle-theme"]');
    if (button) {
      const isWarm = this.theme === 'warm';
      const label = isWarm ? 'Switch to Daylight Crisp theme' : 'Switch to Warm Paper theme';
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
      button.innerHTML = `${icon(isWarm ? 'sun' : 'palette', 15)}<span>${isWarm ? 'Warm' : 'Daylight'}</span>`;
    }
    this.showToast(`${this.theme === 'warm' ? 'Warm Paper' : 'Daylight Crisp'} theme enabled`);
  }

  toggleMenu() {
    const nav = this.root.querySelector('#primary-nav');
    const button = this.root.querySelector('[data-action="toggle-menu"]');
    if (!nav || !button) return;
    const isOpen = nav.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(isOpen));
    button.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    button.innerHTML = icon(isOpen ? 'close' : 'menu', 20);
    document.body.classList.toggle('menu-open', isOpen);
  }

  closeMenu() {
    const nav = this.root.querySelector('#primary-nav');
    const button = this.root.querySelector('[data-action="toggle-menu"]');
    if (nav) nav.classList.remove('is-open');
    if (button) {
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-label', 'Open navigation menu');
      button.innerHTML = icon('menu', 20);
    }
    document.body.classList.remove('menu-open');
  }

  updateProjectGrid() {
    const grid = this.root.querySelector('#projects-grid');
    if (!grid) return;
    const projects = PortfolioModel.getProjects(this.projectFilter, this.projectQuery);
    const totalProjects = PortfolioModel.getProjects('All').length;
    grid.className = this.projectLayout === 'list' ? 'projects-list projects-list--rows' : 'projects-list';
    grid.innerHTML = projects.length
      ? projects.map((project, index) => projectCard(project, totalProjects, index, true)).join('')
      : '<div class="empty-state"><h3>No matching projects</h3><p>Try clearing the search query or selecting another area filter.</p></div>';

    this.root.querySelectorAll('[data-project-filter]').forEach((button) => {
      const active = button.dataset.projectFilter === this.projectFilter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    this.root.querySelectorAll('[data-project-layout]').forEach((button) => {
      const active = button.dataset.projectLayout === this.projectLayout;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const count = this.root.querySelector('.project-result-count');
    if (count) count.textContent = `Showing ${projects.length} of ${totalProjects} project${totalProjects === 1 ? '' : 's'}`;
    const toolbarRight = this.root.querySelector('.project-toolbar__right');
    if (toolbarRight) {
      const existingClear = toolbarRight.querySelector('[data-action="reset-project-filters"]');
      const active = this.projectFilter !== 'All' || Boolean(this.projectQuery.trim());
      if (active && !existingClear) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'clear-filters-btn';
        btn.dataset.action = 'reset-project-filters';
        btn.textContent = 'Clear filters';
        toolbarRight.prepend(btn);
      } else if (!active && existingClear) {
        existingClear.remove();
      }
    }
  }

  updateSkillGroups() {
    const container = this.root.querySelector('#skills-groups-container');
    if (!container) return;
    const skills = PortfolioModel.getSkills();
    container.innerHTML = renderSkillGroups(skills, this.skillQuery, this.skillGroup);
    this.root.querySelectorAll('[data-skill-group]').forEach((button) => {
      const active = button.dataset.skillGroup === this.skillGroup;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  observeReveals() {
    if (this.revealObserver) this.revealObserver.disconnect();
    const targets = this.root.querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((target) => target.classList.add('is-visible'));
      return;
    }
    this.revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' });
    targets.forEach((target, index) => {
      target.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 45}ms`);
      this.revealObserver.observe(target);
    });
  }

  handleScroll() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
    const progressBar = document.querySelector('#scroll-progress');
    if (progressBar) progressBar.style.width = `${progress}%`;
    const header = this.root.querySelector('#site-header');
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
    const topButton = this.root.querySelector('.back-to-top');
    if (topButton) topButton.classList.toggle('is-visible', window.scrollY > 600);
    const ringFill = this.root.querySelector('#scroll-ring-fill');
    if (ringFill) {
      const circumference = 131.95;
      ringFill.setAttribute('stroke-dashoffset', (circumference * (1 - progress / 100)).toFixed(2));
    }
  }

  showToast(message) {
    const region = document.querySelector('#toast-region');
    if (!region) return;
    region.innerHTML = `<div class="toast-message"><span class="toast-check">${icon('check', 14)}</span><span>${escapeHTML(message)}</span></div>`;
    region.classList.add('is-visible');
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => region.classList.remove('is-visible'), 2400);
  }
}
