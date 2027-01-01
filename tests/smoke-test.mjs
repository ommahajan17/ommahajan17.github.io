import assert from 'node:assert/strict';
import fs from 'node:fs';
import { portfolio, projectFilters, navigation } from '../src/models/portfolioData.js';
import { PortfolioModel } from '../src/models/portfolioModel.js';
import { AssetService } from '../src/services/assetService.js';
import { ContactService } from '../src/services/contactService.js';
import { RouterController } from '../src/controllers/routerController.js';
import { HomeView } from '../src/views/pages/homeView.js';
import { AboutView } from '../src/views/pages/aboutView.js';
import { SkillsView, renderSkillGroups } from '../src/views/pages/skillsView.js';
import { ExperienceView } from '../src/views/pages/experienceView.js';
import { ProjectsView } from '../src/views/pages/projectsView.js';
import { RecognitionView } from '../src/views/pages/recognitionView.js';
import { ResumeView, renderResumeSheet } from '../src/views/pages/resumeView.js';
import { ContactView } from '../src/views/pages/contactView.js';
import { NotFoundView } from '../src/views/pages/notFoundView.js';
import { renderHeader, renderFooter, renderProjectModal, renderLightbox, renderCommandPalette, renderCommandItems, escapeHTML, sanitizeUrl } from '../src/views/components.js';
import { renderSmartMedia, renderDomainRadar, renderSkillDonut, renderAcademicChart, renderChronologyTimeline, renderTechMarquee, renderSystemPipeline, renderEngineerConsole } from '../src/views/visuals.js';

// Data model integrity
assert.equal(PortfolioModel.getProjects('All').length, 10, 'All ten portfolio projects should be available');
assert.equal(PortfolioModel.getExperience().length, 2, 'Both internships should be available');
assert.equal(PortfolioModel.getEducation().length, 3, 'All education records should be available');
assert.equal(PortfolioModel.getPublication().period, 'December 2026');
assert.deepEqual(PortfolioModel.getNavigation(), navigation);
assert.deepEqual(PortfolioModel.getProjectFilters(), projectFilters);
assert.equal(PortfolioModel.getProjectById('pashuarogya')?.name, 'PashuArogya');
assert.equal(PortfolioModel.getProjectById('missing-project'), null);

const skillStats = PortfolioModel.getSkillStats();
assert.equal(skillStats.totalGroups, 6);
assert.equal(skillStats.totalItems, PortfolioModel.getSkills().reduce((sum, g) => sum + g.items.length, 0));
assert.ok(SkillsView().includes('RAG Pipelines'));
assert.ok(SkillsView().includes('AI Engineering, LLMs &amp; RAG'));

const counts = PortfolioModel.getProjectCounts();
assert.equal(counts.All, 10);
for (const filter of projectFilters.slice(1)) {
  const matching = PortfolioModel.getProjects(filter);
  assert.ok(matching.length > 0, `At least one project should match filter ${filter}`);
  assert.equal(counts[filter], matching.length);
}
assert.ok(PortfolioModel.getProjects('All', 'flutter').length >= 4);
assert.equal(PortfolioModel.getProjects('All', 'esp32').length, 1);
assert.equal(PortfolioModel.getProjects('All', 'angular').length, 1);
assert.equal(PortfolioModel.getProjects('All', 'nonexistent-xyz').length, 0);

// Visualization data integrity
const domains = PortfolioModel.getDomainDistribution();
assert.equal(domains.length, 6);
domains.forEach((d) => {
  assert.ok(d.score >= 0 && d.score <= 100 && Number.isFinite(d.score), `Invalid domain score for ${d.label}`);
});
const timeline = PortfolioModel.getTimelineEntries();
assert.equal(timeline.items.length, 9);
timeline.items.forEach((item) => {
  assert.ok(item.leftPercent >= 0 && item.widthPercent > 0 && item.leftPercent + item.widthPercent <= 100.5);
});

const vizOutputs = [
  renderDomainRadar(domains),
  renderSkillDonut(PortfolioModel.getSkills()),
  renderAcademicChart(PortfolioModel.getEducation()),
  renderChronologyTimeline(timeline)
];
vizOutputs.forEach((html, i) => {
  assert.ok(!html.includes('NaN') && !html.includes('undefined'), `Visualization ${i + 1} must not contain NaN or undefined`);
});

// AssetService & smart media fallback vs live image
AssetService.setManifest({});
assert.ok(renderSmartMedia({ assetKey: 'profile', alt: 'Om', fallbackHtml: '<span>FALLBACK</span>' }).includes('FALLBACK'));
AssetService.setManifest({ profile: './assets/profile/om-portrait.jpg' });
const liveMedia = renderSmartMedia({ assetKey: 'profile', alt: 'Om portrait', fallbackHtml: '<span>FALLBACK</span>', lightbox: true });
assert.ok(liveMedia.includes('src="./assets/profile/om-portrait.jpg"'));
assert.ok(liveMedia.includes('data-lightbox-src="./assets/profile/om-portrait.jpg"'));
AssetService.setManifest({});

// All 8 views render cleanly
const pages = [
  HomeView(),
  AboutView(),
  SkillsView(),
  ExperienceView(),
  ProjectsView(),
  RecognitionView(),
  ContactView(),
  NotFoundView()
];
const requiredContent = ['PashuArogya', 'Om Mahajan', 'Spring Boot', 'ARDE', 'V.O.R.T.E.X', 'IRE Journals', 'contact-form', '404'];
const forbiddenCopy = ['undefined', 'NaN', '[object Object]', 'Repository link not provided', 'src/models/portfolioData.js'];

pages.forEach((page, index) => {
  assert.ok(page.length > 500, `Page ${index + 1} should render meaningful content`);
  assert.ok(page.includes(requiredContent[index]), `Page ${index + 1} should include ${requiredContent[index]}`);
  forbiddenCopy.forEach((phrase) => {
    assert.ok(!page.includes(phrase), `Page ${index + 1} should not expose "${phrase}"`);
  });
});

assert.ok(renderFooter().includes('https://www.linkedin.com/in/ommahajan1701'));
assert.ok(renderFooter().includes('https://github.com/ommahajan17'));
assert.ok(AboutView().includes('Om Milind Mahajan'), 'About should include full name from resume');
assert.ok(ExperienceView().includes('Aug 2026 — Jan 2027'), 'ARDE–DRDO should match latest resume dates');
assert.ok(ExperienceView().includes('Dec 2025 — May 2026'), 'Incubators Systems should match latest resume dates');
assert.ok(ProjectsView().includes('Mar 2026 — Apr 2026'), 'CuroPilot should match latest resume dates');
assert.ok(ProjectsView().includes('AI / LLM Token Optimization Project'));
const resumeSheet = renderResumeSheet();
['OM MILIND MAHAJAN', 'ommahajan1701@gmail.com', 'ommahajan17.github.io', 'linkedin.com/in/ommahajan1701', 'github.com/ommahajan17', 'WalletX', 'PashuArogya', 'ARDE', 'IRE Journals', '8.78 / 10 CGPA'].forEach((token) => {
  assert.ok(resumeSheet.includes(token), `Resume sheet should include "${token}"`);
});
assert.ok(ResumeView().includes('Save / Print PDF'));
assert.ok(fs.readFileSync('src/styles/resume.css', 'utf8').includes('@page'));
// Skills live search helper
assert.ok(renderSkillGroups(PortfolioModel.getSkills(), 'Spring').includes('is-highlighted'));
assert.ok(renderSkillGroups(PortfolioModel.getSkills(), 'zzzz-missing').includes('No skills match'));
assert.ok(renderSkillGroups(PortfolioModel.getSkills(), '', 'languages').includes('Java'));
assert.ok(!renderSkillGroups(PortfolioModel.getSkills(), '', 'languages').includes('Spring Boot'));
assert.ok(ProjectsView().includes('flagship-card'));
assert.ok(RecognitionView().includes('Copy citation'));
assert.ok(RecognitionView().includes('https://drive.google.com/drive/folders/1sWAjf0f-mlJnJefLx7BLt0M3FqeQOEt8'));
assert.ok(!RecognitionView().includes('/drive/u/1/'), 'Should use canonical shareable Drive URL without /u/1/');
assert.ok(ResumeView().includes('https://drive.google.com/drive/folders/1sWAjf0f-mlJnJefLx7BLt0M3FqeQOEt8'));
assert.ok(renderFooter().includes('https://drive.google.com/drive/folders/1sWAjf0f-mlJnJefLx7BLt0M3FqeQOEt8'));
assert.ok(ContactView().includes('Copy contact info'));
assert.ok(HomeView().includes('Open to Software Engineering Jobs'));
assert.ok(HomeView().includes('Academic &amp; Domain Mini Projects'));
assert.ok(ProjectsView().includes('20+'));
assert.ok(ResumeView().includes('20+ Mini Projects'));
assert.ok(!renderFooter().includes('Roles &amp; Internships'));

// Topic prefill & XSS escaping
const prefilledContact = ContactView({ topic: '<script>alert(1)</script>' });
assert.ok(!prefilledContact.includes('<script>alert(1)</script>'));
assert.ok(prefilledContact.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));

// Modal & lightbox rendering
const allProjects = PortfolioModel.getProjects('All');
assert.deepEqual(allProjects.slice(0, 3).map((p) => p.name), ['PashuArogya', 'CuroPilot', 'V.O.R.T.E.X']);
assert.equal(allProjects[4].name, 'Token Optimizer');
assert.equal(allProjects[8].name, 'SocietySync');
const modalHtml = renderProjectModal(allProjects[0], 0, allProjects.length);
assert.ok(modalHtml.includes('role="dialog"'));
assert.ok(modalHtml.includes('HOW IT IS BUILT'));
assert.equal(modalHtml.includes('01 of 10'), true);
assert.ok(modalHtml.includes('#/contact?topic=PashuArogya'));
const walletModal = renderProjectModal(PortfolioModel.getProjectById('walletx'), 3, allProjects.length);
assert.ok(walletModal.includes('https://github.com/ommahajan17/WalletX'));
assert.equal(renderProjectModal(null, 0, 10), '');
assert.ok(renderLightbox('./assets/test.jpg', 'Preview "1"').includes('Preview &quot;1&quot;'));

// Header & Footer
assert.ok(renderHeader('home', 'light').includes('aria-current="page"'));
assert.ok(renderHeader('home', 'light').includes('open-palette'));
assert.ok(HomeView().includes('hero-rotating-role'));
assert.ok(HomeView().includes('data-countup="30+"'));
assert.ok(HomeView().includes('10 major · 20+ mini projects'));
assert.ok(!HomeView().includes('See all 10 projects'), 'Home should keep project count minimal');
assert.ok(!HomeView().includes('01 / 10'), 'Home cards should show 01 without repeating / 10');
assert.ok(!renderFooter().includes('Projects (10)'), 'Footer link should not repeat project count');
assert.ok(ProjectsView().includes('CodeXepert'));
assert.ok(ProjectsView().includes('SocietySync'));
assert.ok(ProjectsView().includes('Token Optimizer'));
assert.ok(HomeView().includes('marquee-track'));
assert.ok(HomeView().includes('pipeline-svg'));
assert.ok(HomeView().includes('ide-console-mount'));
assert.ok(renderSystemPipeline().includes('animateMotion'));
const ideSql = renderEngineerConsole(PortfolioModel.getProfile(), PortfolioModel.getProjects('All'), PortfolioModel.getSkills(), 'projects.sql');
assert.ok(ideSql.includes('VERIFIED') && ideSql.includes('WalletX'));
assert.ok(renderTechMarquee(['Java 21', 'Flutter']).includes('aria-hidden="true"'));
const paletteHtml = renderCommandPalette([{ id: 'p:1', group: 'Projects', label: 'WalletX', hint: 'Digital Wallet', icon: 'layers' }], 0);
assert.ok(paletteHtml.includes('role="dialog"') && paletteHtml.includes('WalletX'));
assert.ok(renderCommandItems([], 0).includes('No matches found'));
assert.ok(renderHeader('contact', 'warm').includes('header-cta is-active'));
assert.ok(renderFooter().includes(portfolio.profile.email));
assert.ok(renderFooter().includes('Print PDF'));
assert.ok(renderFooter().includes('footer-card'));
assert.ok(renderFooter().includes('https://www.incubators.town/'));
assert.ok(renderFooter().includes('indiascienceandtechnology.gov.in'));
assert.ok(ExperienceView().includes('https://www.incubators.town/'));
assert.ok(!ExperienceView().includes('linkedin.com/redir/redirect'), 'Should use clean Incubators URL without LinkedIn redirect wrapper');
assert.ok(renderHeader('resume', 'light').includes('aria-current="page"'));

// Security helpers
assert.equal(escapeHTML(`<a href="x">'&'</a>`), '&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;');
assert.equal(sanitizeUrl('https://github.com/example/repo'), 'https://github.com/example/repo');
assert.equal(sanitizeUrl('http://example.com'), 'http://example.com/');
assert.equal(sanitizeUrl('javascript:alert(1)'), '');
assert.equal(sanitizeUrl('data:text/html,<script>alert(1)</script>'), '');
assert.equal(sanitizeUrl('   '), '');

// Theme hygiene: confirm no dark/black theme remains in CSS or index.html
const tokensCss = fs.readFileSync('src/styles/tokens.css', 'utf8');
assert.ok(!tokensCss.includes("data-theme='dark'"), 'Dark theme should be removed');
const indexHtml = fs.readFileSync('index.html', 'utf8');
assert.ok(indexHtml.includes('data-theme="light"'), 'Default theme should be light');
assert.ok(indexHtml.includes('Om Mahajan — Full-Stack, Mobile &amp; AI Software Engineer'));
assert.ok(indexHtml.includes('id="bg-constellation"'));
assert.ok(indexHtml.includes('id="resume-print-root"'));
assert.ok(indexHtml.includes('manifest.webmanifest'), 'Web manifest should be linked');
assert.ok(indexHtml.includes('apple-touch-icon.png'), 'Apple touch icon should be linked');
assert.ok(indexHtml.includes('max-image-preview:large'), 'Robots meta should be configured');
const ldMatch = indexHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert.ok(ldMatch, 'JSON-LD structured data script should exist');
const ldJson = JSON.parse(ldMatch[1]);
assert.ok(Array.isArray(ldJson['@graph']) && ldJson['@graph'].length === 4, 'JSON-LD @graph should define ProfilePage, Person, ScholarlyArticle, and ItemList');
assert.equal(ldJson['@graph'][3].numberOfItems, 10, 'JSON-LD ItemList should match 10 projects');

// Router parsing
const originalWindow = globalThis.window;
let mockHash = '';
globalThis.window = {
  location: {
    get hash() { return mockHash; },
    set hash(value) { mockHash = value.startsWith('#') ? value : `#${value}`; }
  }
};
try {
  assert.equal(RouterController.getCurrentRoute(), 'home');
  window.location.hash = '#/projects';
  assert.equal(RouterController.getCurrentRoute(), 'projects');
  window.location.hash = '#/resume';
  assert.equal(RouterController.getCurrentRoute(), 'resume');
  window.location.hash = '#/contact?topic=PashuArogya';
  assert.equal(RouterController.getCurrentRoute(), 'contact');
  assert.equal(RouterController.getQueryParams().get('topic'), 'PashuArogya');
  window.location.hash = '#/does-not-exist';
  assert.equal(RouterController.getCurrentRoute(), '404');
  RouterController.navigate('contact', { topic: 'CuroPilot' });
  assert.equal(window.location.hash, '#/contact?topic=CuroPilot');
} finally {
  if (originalWindow === undefined) delete globalThis.window;
  else globalThis.window = originalWindow;
}

// ContactService validation & mailto generation
assert.deepEqual(
  ContactService.validateFields({ name: 'Om', email: 'om@example.com', message: 'Hello, let us connect soon!' }),
  {}
);
assert.ok(ContactService.validateFields({ name: 'A', email: 'bad', message: 'hi' }).name);
assert.ok(ContactService.validateFields({ name: 'A', email: 'bad', message: 'hi' }).email);
assert.ok(ContactService.validateFields({ name: 'A', email: 'bad', message: 'hi' }).message);

const mailto = ContactService.createMailtoUrl({
  name: 'Test User',
  email: 'test@example.com',
  message: 'This is a test portfolio message.',
  recipient: portfolio.profile.email
});
assert.ok(mailto.startsWith(`mailto:${portfolio.profile.email}?`));
assert.ok(mailto.includes('subject=') && mailto.includes('body='));

const gmailUrl = ContactService.createGmailComposeUrl({
  name: 'Test User',
  email: 'test@example.com',
  message: 'This is a test portfolio message.',
  recipient: portfolio.profile.email
});
assert.ok(gmailUrl.startsWith('https://mail.google.com/mail/?view=cm&fs=1&to='));
assert.ok(gmailUrl.includes(encodeURIComponent(portfolio.profile.email)));
assert.ok(gmailUrl.includes('su=') && gmailUrl.includes('body='));
assert.ok(ContactService.createFormattedMessage({ name: 'Om', email: 'a@b.com', message: 'Hello there' }).includes('Hello there'));
assert.equal(ContactService.getDeliveryMode({ formspreeEndpoint: '', web3formsAccessKey: '' }).type, 'gmail');
assert.equal(ContactService.getDeliveryMode({ formspreeEndpoint: 'https://formspree.io/f/abcd1234' }).type, 'formspree');
assert.ok(ContactView().includes('Send via Gmail'));
assert.ok(ContactView().includes('Copy Message'));
assert.ok(ContactView().includes('Instant Gmail Compose'));
assert.ok(ContactView().includes('mail.google.com/mail/?view=cm'));
assert.ok(!ContactView().includes('formsubmit.co'));
assert.ok(ContactView().includes('name="_honey"'));

console.log('All portfolio smoke tests passed.');
console.log('- Bright Daylight/Warm Paper theme verified (zero dark theme)');
console.log('- 8 views, 4 SVG visualizations, modal, lightbox & asset loader verified');
console.log('- Live project/skill search, filter counts & chronology timeline verified');
console.log('- HTML escaping, URL sanitization, routing & contact validation verified');
