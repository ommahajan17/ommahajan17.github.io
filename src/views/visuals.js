import { AssetService } from '../services/assetService.js';
import { escapeHTML, icon } from './components.js';

const accentColors = {
  blue: '#1d4ed8',
  teal: '#0d9488',
  emerald: '#059669',
  violet: '#6d28d9',
  amber: '#b45309'
};

export function renderSmartMedia({
  assetKey,
  alt = '',
  fallbackHtml = '',
  className = '',
  lightbox = false,
  eager = false,
  imgClass = ''
}) {
  const src = AssetService.getAssetUrl(assetKey);
  if (!src) {
    return `<div class="smart-media ${className}">${fallbackHtml}</div>`;
  }
  const safeSrc = escapeHTML(src);
  const safeAlt = escapeHTML(alt);
  const loadingAttr = eager ? 'loading="eager"' : 'loading="lazy"';
  const imgHtml = `<img class="smart-media__img ${escapeHTML(imgClass)}" src="${safeSrc}" alt="${safeAlt}" ${loadingAttr} decoding="async" data-smart-img />`;

  if (lightbox) {
    return `
      <div class="smart-media smart-media--has-photo ${className}">
        ${imgHtml}
        <button class="media-expand-btn" type="button" data-lightbox-src="${safeSrc}" data-lightbox-alt="${safeAlt}" aria-label="View full image: ${safeAlt}">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
        </button>
      </div>`;
  }
  return `<div class="smart-media smart-media--has-photo ${className}">${imgHtml}</div>`;
}

export function renderPortraitPlaceholder(profile) {
  return `
    <div class="portrait-placeholder">
      <div class="portrait-grid" aria-hidden="true"></div>
      <div class="portrait-ring portrait-ring--outer" aria-hidden="true"></div>
      <div class="portrait-ring portrait-ring--inner" aria-hidden="true"></div>
      <div class="portrait-core">
        <div class="portrait-monogram">${escapeHTML(profile.initials)}</div>
        <div class="portrait-name">${escapeHTML(profile.displayName)}</div>
        <div class="portrait-role">${escapeHTML(profile.tagline || profile.shortRole)}</div>
        <div class="portrait-stack-pills">
          <span>Java</span>
          <span>Spring Boot</span>
          <span>Flutter</span>
          <span>AI / ML</span>
        </div>
      </div>
      <div class="portrait-meta-bar">
        <span>${escapeHTML(profile.shortLocation || profile.location)}</span>
        <span>${escapeHTML(profile.coordinates?.lat || '')} · ${escapeHTML(profile.coordinates?.lng || '')}</span>
      </div>
    </div>`;
}

export function renderProjectArtwork(project) {
  const id = project.id;
  if (id === 'pashuarogya') {
    return `
      <svg class="project-svg" viewBox="0 0 480 300" role="img" aria-label="PashuArogya livestock health AI system visual" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="paBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ecfdf5"/>
            <stop offset="100%" stop-color="#f0fdfa"/>
          </linearGradient>
        </defs>
        <rect width="480" height="300" fill="url(#paBg)"/>
        <g stroke="#059669" stroke-opacity="0.12" stroke-width="1">
          <path d="M0 60h480M0 120h480M0 180h480M0 240h480M80 0v300M160 0v300M240 0v300M320 0v300M400 0v300"/>
        </g>
        <rect x="38" y="38" width="268" height="224" rx="16" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.5"/>
        <circle cx="62" cy="62" r="4" fill="#10b981"/>
        <circle cx="76" cy="62" r="4" fill="#6ee7b7"/>
        <rect x="92" y="57" width="96" height="10" rx="5" fill="#d1fae5"/>
        <rect x="58" y="88" width="228" height="84" rx="12" fill="#f0fdf4" stroke="#d1fae5"/>
        <polyline points="72,140 104,140 118,118 134,154 150,104 166,144 182,126 198,136 226,136 244,116 266,132" fill="none" stroke="#059669" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="150" cy="104" r="5" fill="#059669"/>
        <circle cx="150" cy="104" r="10" fill="#059669" fill-opacity="0.18"/>
        <rect x="58" y="188" width="106" height="54" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>
        <text x="72" y="210" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="700" fill="#64748b">BACKEND</text>
        <text x="72" y="229" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600" fill="#0f172a">Spring Boot</text>
        <rect x="180" y="188" width="106" height="54" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>
        <text x="194" y="210" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="700" fill="#64748b">GEODATA</text>
        <text x="194" y="229" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600" fill="#059669">PostGIS</text>
        <rect x="324" y="54" width="118" height="90" rx="14" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.5"/>
        <circle cx="383" cy="92" r="22" fill="#d1fae5"/>
        <circle cx="383" cy="92" r="10" fill="#059669"/>
        <text x="383" y="131" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600" fill="#065f46">AI TRIAGE</text>
        <rect x="324" y="160" width="118" height="86" rx="14" fill="#065f46"/>
        <text x="342" y="188" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="600" fill="#a7f3d0">SERVICE</text>
        <text x="342" y="211" font-family="JetBrains Mono, monospace" font-size="14" font-weight="600" fill="#ffffff">FastAPI</text>
        <text x="342" y="230" font-family="JetBrains Mono, monospace" font-size="10" fill="#d1fae5">Python · ML</text>
      </svg>`;
  }

  if (id === 'curopilot') {
    return `
      <svg class="project-svg" viewBox="0 0 480 300" role="img" aria-label="CuroPilot emergency GPS and coordination visual" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cpBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f5f3ff"/>
            <stop offset="100%" stop-color="#eef2ff"/>
          </linearGradient>
        </defs>
        <rect width="480" height="300" fill="url(#cpBg)"/>
        <g stroke="#6d28d9" stroke-opacity="0.11" stroke-width="1">
          <path d="M0 75h480M0 150h480M0 225h480M96 0v300M192 0v300M288 0v300M384 0v300"/>
        </g>
        <rect x="36" y="36" width="272" height="228" rx="18" fill="#ffffff" stroke="#ddd6fe" stroke-width="1.5"/>
        <path d="M72 214 C118 190, 128 118, 186 122 C230 126, 232 90, 268 82" fill="none" stroke="#7c3aed" stroke-width="3.5" stroke-dasharray="8 6" stroke-linecap="round"/>
        <circle cx="72" cy="214" r="10" fill="#7c3aed" fill-opacity="0.18"/>
        <circle cx="72" cy="214" r="5" fill="#7c3aed"/>
        <circle cx="268" cy="82" r="22" fill="#ede9fe"/>
        <circle cx="268" cy="82" r="12" fill="#6d28d9"/>
        <path d="M268 76v12M262 82h12" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="58" y="56" width="128" height="36" rx="10" fill="#f5f3ff" stroke="#ddd6fe"/>
        <text x="72" y="79" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#5b21b6">LIVE GPS TRACK</text>
        <rect x="58" y="196" width="228" height="46" rx="10" fill="#faf5ff" stroke="#e9d5ff"/>
        <text x="74" y="223" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#4c1d95">AI Hospital Recommendation</text>
        <rect x="326" y="42" width="118" height="106" rx="16" fill="#4c1d95"/>
        <rect x="342" y="58" width="86" height="50" rx="8" fill="#6d28d9"/>
        <circle cx="385" cy="83" r="14" fill="#ddd6fe" fill-opacity="0.35"/>
        <polygon points="381,77 394,83 381,89" fill="#ffffff"/>
        <text x="385" y="130" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="#ede9fe">AGORA RTC</text>
        <rect x="326" y="164" width="118" height="94" rx="16" fill="#ffffff" stroke="#ddd6fe" stroke-width="1.5"/>
        <text x="342" y="194" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="700" fill="#64748b">MOBILE</text>
        <text x="342" y="216" font-family="JetBrains Mono, monospace" font-size="14" font-weight="600" fill="#0f172a">Flutter</text>
        <text x="342" y="238" font-family="JetBrains Mono, monospace" font-size="10" fill="#6d28d9">Firebase · Maps</text>
      </svg>`;
  }

  if (id === 'vortex') {
    return `
      <svg class="project-svg" viewBox="0 0 480 300" role="img" aria-label="V.O.R.T.E.X robotics and IoT rescue telemetry visual" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="vxBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fffbeb"/>
            <stop offset="100%" stop-color="#fef3c7" stop-opacity="0.55"/>
          </linearGradient>
        </defs>
        <rect width="480" height="300" fill="url(#vxBg)"/>
        <rect x="34" y="34" width="214" height="232" rx="18" fill="#ffffff" stroke="#fde68a" stroke-width="1.5"/>
        <circle cx="141" cy="142" r="76" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
        <circle cx="141" cy="142" r="50" fill="none" stroke="#f59e0b" stroke-opacity="0.4" stroke-dasharray="5 5"/>
        <circle cx="141" cy="142" r="24" fill="none" stroke="#b45309" stroke-opacity="0.45"/>
        <path d="M141 142 L198 98 A76 76 0 0 0 141 66 Z" fill="#f59e0b" fill-opacity="0.18"/>
        <circle cx="141" cy="142" r="6" fill="#b45309"/>
        <circle cx="176" cy="112" r="5" fill="#d97706"/>
        <circle cx="106" cy="166" r="4" fill="#059669"/>
        <text x="141" y="244" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="#92400e">RADAR &amp; DETECTION</text>
        <rect x="266" y="34" width="180" height="108" rx="16" fill="#ffffff" stroke="#fde68a" stroke-width="1.5"/>
        <text x="284" y="62" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="700" fill="#92400e">SENSOR STREAM</text>
        <polyline points="284,112 310,98 332,106 356,78 380,94 404,72 426,86" fill="none" stroke="#d97706" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="266" y="158" width="84" height="108" rx="16" fill="#78350f"/>
        <text x="280" y="190" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="700" fill="#fde68a">BOARD</text>
        <text x="280" y="216" font-family="JetBrains Mono, monospace" font-size="15" font-weight="600" fill="#ffffff">ESP32</text>
        <text x="280" y="242" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#fef3c7">IoT Node</text>
        <rect x="362" y="158" width="84" height="108" rx="16" fill="#ffffff" stroke="#fde68a" stroke-width="1.5"/>
        <text x="376" y="190" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="700" fill="#64748b">CTRL</text>
        <text x="376" y="216" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="600" fill="#0f172a">Flutter</text>
        <text x="376" y="242" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#b45309">Python</text>
      </svg>`;
  }

  return `
    <svg class="project-svg" viewBox="0 0 480 300" role="img" aria-label="Sahyog Setu disaster management coordination visual" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ssBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#eff6ff"/>
          <stop offset="100%" stop-color="#f8fafc"/>
        </linearGradient>
      </defs>
      <rect width="480" height="300" fill="url(#ssBg)"/>
      <g stroke="#1d4ed8" stroke-opacity="0.1" stroke-width="1">
        <path d="M0 60h480M0 120h480M0 180h480M0 240h480M80 0v300M160 0v300M240 0v300M320 0v300M400 0v300"/>
      </g>
      <rect x="38" y="38" width="404" height="224" rx="18" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.5"/>
      <rect x="38" y="38" width="404" height="44" rx="18" fill="#eff6ff"/>
      <rect x="38" y="64" width="404" height="18" fill="#eff6ff"/>
      <circle cx="62" cy="60" r="5" fill="#2563eb"/>
      <circle cx="78" cy="60" r="5" fill="#93c5fd"/>
      <rect x="96" y="54" width="128" height="12" rx="6" fill="#dbeafe"/>
      <rect x="348" y="50" width="74" height="20" rx="10" fill="#1d4ed8"/>
      <text x="385" y="64" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" fill="#ffffff">RBAC AUTH</text>
      <rect x="58" y="102" width="174" height="66" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="74" y="128" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="700" fill="#64748b">DESKTOP CLIENT</text>
      <text x="74" y="150" font-family="JetBrains Mono, monospace" font-size="14" font-weight="600" fill="#1e3a8a">Java · JavaFX</text>
      <rect x="248" y="102" width="174" height="66" rx="12" fill="#1e3a8a"/>
      <text x="264" y="128" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="700" fill="#93c5fd">STORAGE LAYER</text>
      <text x="264" y="150" font-family="JetBrains Mono, monospace" font-size="14" font-weight="600" fill="#ffffff">JDBC · SQL</text>
      <rect x="58" y="184" width="364" height="56" rx="12" fill="#f0f9ff" stroke="#bae6fd"/>
      <circle cx="84" cy="212" r="10" fill="#2563eb"/>
      <rect x="108" y="202" width="124" height="9" rx="4.5" fill="#93c5fd"/>
      <rect x="108" y="218" width="192" height="7" rx="3.5" fill="#cbd5e1"/>
      <text x="366" y="216" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="#1d4ed8">Firebase</text>
    </svg>`;
}

export function renderDomainRadar(domains) {
  const cx = 210;
  const cy = 165;
  const maxR = 104;
  const count = domains.length;
  const angleAt = (i) => ((Math.PI * 2 * i) / count) - Math.PI / 2;

  const rings = [0.33, 0.66, 1].map((level) => {
    const pts = domains.map((_, i) => {
      const a = angleAt(i);
      return `${(cx + Math.cos(a) * maxR * level).toFixed(1)},${(cy + Math.sin(a) * maxR * level).toFixed(1)}`;
    }).join(' ');
    return `<polygon points="${pts}" class="radar-ring" />`;
  }).join('');

  const axes = domains.map((_, i) => {
    const a = angleAt(i);
    const x = (cx + Math.cos(a) * maxR).toFixed(1);
    const y = (cy + Math.sin(a) * maxR).toFixed(1);
    return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" class="radar-axis" />`;
  }).join('');

  const polygonPts = domains.map((d, i) => {
    const a = angleAt(i);
    const r = maxR * (Math.max(15, d.score) / 100);
    return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
  }).join(' ');

  const dotsAndLabels = domains.map((d, i) => {
    const a = angleAt(i);
    const r = maxR * (Math.max(15, d.score) / 100);
    const dx = (cx + Math.cos(a) * r).toFixed(1);
    const dy = (cy + Math.sin(a) * r).toFixed(1);
    const lx = (cx + Math.cos(a) * (maxR + 30)).toFixed(1);
    const ly = (cy + Math.sin(a) * (maxR + 22) + 4).toFixed(1);
    const anchor = Math.cos(a) > 0.25 ? 'start' : Math.cos(a) < -0.25 ? 'end' : 'middle';
    return `
      <circle cx="${dx}" cy="${dy}" r="5" class="radar-dot"><title>${escapeHTML(d.label)}: ${escapeHTML(d.detail)}</title></circle>
      <text x="${lx}" y="${ly}" text-anchor="${anchor}" class="radar-label">${escapeHTML(d.shortLabel)}</text>`;
  }).join('');

  return `
    <div class="radar-wrap">
      <svg class="radar-svg" viewBox="0 0 420 330" role="img" aria-label="Engineering domain coverage radar chart">
        <defs>
          <linearGradient id="radarFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1d4ed8" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#0d9488" stop-opacity="0.24"/>
          </linearGradient>
        </defs>
        ${rings}
        ${axes}
        <polygon points="${polygonPts}" fill="url(#radarFill)" class="radar-area" />
        ${dotsAndLabels}
      </svg>
    </div>`;
}

export function renderSkillDonut(skills) {
  const total = skills.reduce((sum, g) => sum + g.items.length, 0);
  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  const segments = skills.map((group) => {
    const share = group.items.length / total;
    const dash = Math.max(0, share * circumference - 4);
    const color = accentColors[group.accent] || accentColors.blue;
    const segment = `<circle cx="96" cy="96" r="${radius}" fill="none" stroke="${color}" stroke-width="20" stroke-dasharray="${dash.toFixed(2)} ${circumference.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" stroke-linecap="butt"><title>${escapeHTML(group.title)}: ${group.items.length} items</title></circle>`;
    offset += share * circumference;
    return segment;
  }).join('');

  const legend = skills.map((group) => {
    const color = accentColors[group.accent] || accentColors.blue;
    const pct = Math.round((group.items.length / total) * 100);
    return `
      <button type="button" class="donut-legend-item" data-scroll-target="${escapeHTML(group.id)}">
        <span class="donut-swatch" style="background:${color}"></span>
        <span class="donut-legend-name">${escapeHTML(group.title)}</span>
        <span class="donut-legend-val">${group.items.length} <em>(${pct}%)</em></span>
      </button>`;
  }).join('');

  return `
    <div class="donut-card">
      <div class="donut-visual">
        <svg viewBox="0 0 192 192" class="donut-svg" role="img" aria-label="Skills distribution across ${skills.length} categories">
          <circle cx="96" cy="96" r="${radius}" fill="none" stroke="var(--surface-muted)" stroke-width="20" />
          <g transform="rotate(-90 96 96)">${segments}</g>
        </svg>
        <div class="donut-center">
          <strong>${total}</strong>
          <span>TOTAL SKILLS</span>
        </div>
      </div>
      <div class="donut-legend">${legend}</div>
    </div>`;
}

export function renderAcademicChart(education) {
  const ordered = [...education].reverse();
  const colors = ['#0d9488', '#2563eb', '#1d4ed8'];
  return `
    <div class="academic-chart">
      <div class="academic-bars">
        ${ordered.map((item, idx) => `
          <div class="academic-bar-col">
            <span class="academic-bar-value">${escapeHTML(item.result)}</span>
            <div class="academic-bar-track">
              <div class="academic-bar-fill" style="height:${item.scorePercent}%; --bar-color:${colors[idx % colors.length]}"></div>
            </div>
            <strong class="academic-bar-label">${escapeHTML(item.shortLabel || item.qualification)}</strong>
            <span class="academic-bar-period">${escapeHTML(item.period)}</span>
          </div>`).join('')}
      </div>
      <p class="chart-footnote">B.E. CGPA (8.78 / 10) plotted on a 0–100 scale alongside HSC &amp; SSC percentages.</p>
    </div>`;
}

export function renderChronologyTimeline(timeline) {
  return `
    <div class="gantt-card">
      <div class="gantt-header">
        <div>
          <p class="eyebrow">CHRONOLOGICAL OVERVIEW</p>
          <h3>Internships &amp; Projects (Jun 2025 — Dec 2026)</h3>
        </div>
        <div class="gantt-legend">
          <span><i class="gantt-dot gantt-dot--blue"></i> Internship</span>
          <span><i class="gantt-dot gantt-dot--emerald"></i> Project</span>
        </div>
      </div>
      <div class="gantt-scroll">
        <div class="gantt-grid">
          <div class="gantt-axis-row">
            <span class="gantt-label-col"></span>
            <div class="gantt-axis-labels">
              ${timeline.labels.map((label) => `<span>${escapeHTML(label)}</span>`).join('')}
            </div>
          </div>
          ${timeline.items.map((item) => `
            <div class="gantt-row">
              <div class="gantt-label-col">
                <strong>${escapeHTML(item.title)}</strong>
                <span>${escapeHTML(item.kind)} · ${escapeHTML(item.period)}</span>
              </div>
              <div class="gantt-track">
                <span class="gantt-bar gantt-bar--${escapeHTML(item.accent)}" style="left:${item.leftPercent}%; width:${item.widthPercent}%" title="${escapeHTML(item.title)} (${escapeHTML(item.period)})"></span>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </div>`;
}

export function renderPublicationCover(publication) {
  const year = (publication.period.match(/\b\d{4}\b/) || [''])[0];
  return `
    <div class="paper-cover">
      <div class="paper-cover__sheet">
        <div class="paper-cover__badge">${escapeHTML(publication.journal.toUpperCase())}</div>
        <h4>${escapeHTML(publication.title)}</h4>
        <div class="paper-cover__rule"></div>
        <p>${publication.authors.slice(0, 3).map(escapeHTML).join(', ')} et al.</p>
        <div class="paper-cover__footer">
          <span>RESEARCH PAPER</span>
          <span>${escapeHTML(year || publication.period)}</span>
        </div>
      </div>
    </div>`;
}

export function renderPuneMapCard(profile) {
  return `
    <div class="map-card">
      <div class="map-grid" aria-hidden="true"></div>
      <div class="map-pin-wrap" aria-hidden="true">
        <span class="map-pulse"></span>
        <span class="map-pin"></span>
      </div>
      <div class="map-card__info">
        <small>BASE LOCATION</small>
        <strong>${escapeHTML(profile.location)}</strong>
        <span>${escapeHTML(profile.coordinates?.lat || '')} · ${escapeHTML(profile.coordinates?.lng || '')}</span>
      </div>
    </div>`;
}

export function renderTechMarquee(items) {
  const row = items.map((item) => `<span class="marquee-pill"><i></i>${escapeHTML(item)}</span>`).join('');
  return `
    <div class="marquee-wrap" aria-label="Core technologies used">
      <div class="marquee-track">
        <div class="marquee-group">${row}</div>
        <div class="marquee-group" aria-hidden="true">${row}</div>
      </div>
    </div>`;
}

export function renderSystemPipeline() {
  return `
    <div class="pipeline-card spot-card reveal viz-animate">
      <div class="panel-header">
        <div>
          <p class="panel-kicker">LIVE SYSTEM ARCHITECTURE FLOW</p>
          <h3>How I design end-to-end software</h3>
        </div>
        <span class="badge badge--emerald"><i class="live-pulse-dot" aria-hidden="true"></i> Active Flow</span>
      </div>
      <div class="pipeline-scroll">
        <svg class="pipeline-svg" viewBox="0 0 980 230" role="img" aria-label="Animated full-stack architecture diagram from client apps to Spring Boot API, database, and AI services" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="pipeBlue" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#1d4ed8"/>
              <stop offset="100%" stop-color="#0d9488"/>
            </linearGradient>
            <linearGradient id="pipeTeal" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#0d9488"/>
              <stop offset="100%" stop-color="#059669"/>
            </linearGradient>
            <linearGradient id="pipeViolet" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#1d4ed8"/>
              <stop offset="100%" stop-color="#6d28d9"/>
            </linearGradient>
            <path id="path-1" d="M 186 115 L 258 115"/>
            <path id="path-2" d="M 418 115 L 490 115"/>
            <path id="path-3" d="M 650 96 C 694 96, 704 62, 748 62"/>
            <path id="path-4" d="M 650 134 C 694 134, 704 168, 748 168"/>
            <path id="path-ret" d="M 748 74 C 698 74, 690 108, 650 108 L 490 124 L 258 124 L 186 124"/>
          </defs>

          <!-- Background Grid -->
          <g stroke="#e2e8f0" stroke-width="1" stroke-dasharray="4 6" opacity="0.6">
            <path d="M20 55h940M20 115h940M20 175h940"/>
          </g>

          <!-- Connection Wires -->
          <use href="#path-1" fill="none" stroke="url(#pipeBlue)" stroke-width="2.5" stroke-dasharray="6 5" class="wire-dash"/>
          <use href="#path-2" fill="none" stroke="url(#pipeBlue)" stroke-width="2.5" stroke-dasharray="6 5" class="wire-dash"/>
          <use href="#path-3" fill="none" stroke="url(#pipeTeal)" stroke-width="2.5" stroke-dasharray="6 5" class="wire-dash"/>
          <use href="#path-4" fill="none" stroke="url(#pipeViolet)" stroke-width="2.5" stroke-dasharray="6 5" class="wire-dash"/>

          <!-- Animated Data Packets -->
          <circle r="5.5" fill="#1d4ed8">
            <animateMotion dur="2.1s" repeatCount="indefinite"><mpath href="#path-1"/></animateMotion>
          </circle>
          <circle r="5.5" fill="#0d9488">
            <animateMotion dur="2.1s" begin="0.7s" repeatCount="indefinite"><mpath href="#path-2"/></animateMotion>
          </circle>
          <circle r="5" fill="#059669">
            <animateMotion dur="2.4s" begin="0.3s" repeatCount="indefinite"><mpath href="#path-3"/></animateMotion>
          </circle>
          <circle r="5" fill="#6d28d9">
            <animateMotion dur="2.6s" begin="1.1s" repeatCount="indefinite"><mpath href="#path-4"/></animateMotion>
          </circle>

          <!-- Node 1: Clients -->
          <g transform="translate(26, 67)">
            <rect width="160" height="96" rx="16" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.8"/>
            <rect x="16" y="14" width="44" height="18" rx="9" fill="#eff6ff"/>
            <text x="38" y="26" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" fill="#1d4ed8">01 UI</text>
            <text x="16" y="54" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" fill="#0f172a">Client Apps</text>
            <text x="16" y="73" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#475569">Flutter · React</text>
          </g>

          <!-- Node 2: API & Auth -->
          <g transform="translate(258, 67)">
            <rect width="160" height="96" rx="16" fill="#ffffff" stroke="#99f6e4" stroke-width="1.8"/>
            <rect x="16" y="14" width="52" height="18" rx="9" fill="#f0fdfa"/>
            <text x="42" y="26" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" fill="#0d9488">02 API</text>
            <text x="16" y="54" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" fill="#0f172a">REST &amp; Auth</text>
            <text x="16" y="73" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#475569">Spring Boot · JWT</text>
          </g>

          <!-- Node 3: Core Logic -->
          <g transform="translate(490, 67)">
            <rect width="160" height="96" rx="16" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
            <rect x="16" y="14" width="58" height="18" rx="9" fill="#1d4ed8"/>
            <text x="45" y="26" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" fill="#ffffff">03 CORE</text>
            <text x="16" y="54" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" fill="#0f172a">Service Logic</text>
            <text x="16" y="73" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#1e40af">OOP · ACID Locks</text>
          </g>

          <!-- Node 4A: Database -->
          <g transform="translate(748, 22)">
            <rect width="206" height="80" rx="15" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.8"/>
            <circle cx="28" cy="40" r="14" fill="#ecfdf5"/>
            <circle cx="28" cy="40" r="6" fill="#059669"/>
            <text x="52" y="34" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">Data &amp; Ledger</text>
            <text x="52" y="53" font-family="JetBrains Mono, monospace" font-size="10" fill="#059669">PostgreSQL · PostGIS</text>
          </g>

          <!-- Node 4B: AI & IoT -->
          <g transform="translate(748, 128)">
            <rect width="206" height="80" rx="15" fill="#ffffff" stroke="#ddd6fe" stroke-width="1.8"/>
            <circle cx="28" cy="40" r="14" fill="#f5f3ff"/>
            <circle cx="28" cy="40" r="6" fill="#6d28d9"/>
            <text x="52" y="34" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">AI &amp; Connected IoT</text>
            <text x="52" y="53" font-family="JetBrains Mono, monospace" font-size="10" fill="#6d28d9">FastAPI · RAG · ESP32</text>
          </g>
        </svg>
      </div>
    </div>`;
}

export function getConsoleSnippets(profile, projects, skills) {
  const totalSkills = skills.reduce((sum, g) => sum + g.items.length, 0);
  return {
    'Profile.java': {
      lang: 'java',
      raw: `public record SoftwareEngineer(\n  String name,\n  String base,\n  String education,\n  double cgpa,\n  String[] focus,\n  boolean openToJobs\n) {\n  public static SoftwareEngineer current() {\n    return new SoftwareEngineer(\n      "${profile.formalName || profile.displayName}",\n      "${profile.location}",\n      "${profile.degree} (${profile.graduation})",\n      8.78,\n      new String[] { "Java / Spring Boot", "Flutter", "AI / RAG" },\n      true\n    );\n  }\n}`,
      html: `<span class="tok-kw">public record</span> <span class="tok-type">SoftwareEngineer</span>(
  <span class="tok-type">String</span> name,
  <span class="tok-type">String</span> base,
  <span class="tok-type">String</span> education,
  <span class="tok-kw">double</span> cgpa,
  <span class="tok-type">String</span>[] focus,
  <span class="tok-kw">boolean</span> openToJobs
) {
  <span class="tok-kw">public static</span> <span class="tok-type">SoftwareEngineer</span> <span class="tok-fn">current</span>() {
    <span class="tok-kw">return new</span> <span class="tok-type">SoftwareEngineer</span>(
      <span class="tok-str">"${escapeHTML(profile.formalName || profile.displayName)}"</span>,
      <span class="tok-str">"${escapeHTML(profile.location)}"</span>,
      <span class="tok-str">"${escapeHTML(profile.degree)} (${escapeHTML(profile.graduation)})"</span>,
      <span class="tok-num">8.78</span>,
      <span class="tok-kw">new</span> <span class="tok-type">String</span>[] { <span class="tok-str">"Java / Spring Boot"</span>, <span class="tok-str">"Flutter"</span>, <span class="tok-str">"AI / RAG"</span> },
      <span class="tok-kw">true</span>
    );
  }
}`
    },
    'projects.sql': {
      lang: 'sql',
      raw: `SELECT name, period, highlight\nFROM om_portfolio.projects\nWHERE status = 'VERIFIED'\nORDER BY id ASC;\n\n-- Returns ${projects.length} rows:\n${projects.map((p) => `-- ${p.number} | ${p.name} (${p.period})`).join('\n')}`,
      html: `<span class="tok-kw">SELECT</span> name, period, highlight
<span class="tok-kw">FROM</span> <span class="tok-type">om_portfolio.projects</span>
<span class="tok-kw">WHERE</span> status = <span class="tok-str">'VERIFIED'</span>
<span class="tok-kw">ORDER BY</span> id <span class="tok-kw">ASC</span>;

<span class="tok-com">-- Returns ${projects.length} verified projects:</span>
${projects.map((p) => `<span class="tok-com">-- ${escapeHTML(p.number)} | ${escapeHTML(p.name)} (${escapeHTML(p.period)})</span>`).join('\n')}`
    },
    'skills.json': {
      lang: 'json',
      raw: JSON.stringify({
        totalSkills,
        languages: skills[0]?.items || [],
        frameworks: (skills[1]?.items || []).slice(0, 6),
        databases: (skills[2]?.items || []).slice(0, 4),
        aiRag: (skills[5]?.items || []).slice(0, 4)
      }, null, 2),
      html: `{
  <span class="tok-key">"totalSkills"</span>: <span class="tok-num">${totalSkills}</span>,
  <span class="tok-key">"languages"</span>: [${(skills[0]?.items || []).map((s) => `<span class="tok-str">"${escapeHTML(s)}"</span>`).join(', ')}],
  <span class="tok-key">"frameworks"</span>: [${(skills[1]?.items || []).slice(0, 6).map((s) => `<span class="tok-str">"${escapeHTML(s)}"</span>`).join(', ')}],
  <span class="tok-key">"databases"</span>: [${(skills[2]?.items || []).slice(0, 4).map((s) => `<span class="tok-str">"${escapeHTML(s)}"</span>`).join(', ')}],
  <span class="tok-key">"aiRag"</span>: [${(skills[5]?.items || []).slice(0, 4).map((s) => `<span class="tok-str">"${escapeHTML(s)}"</span>`).join(', ')}]
}`
    }
  };
}

export function renderEngineerConsole(profile, projects, skills, activeTab = 'Profile.java') {
  const snippets = getConsoleSnippets(profile, projects, skills);
  const safeTab = snippets[activeTab] ? activeTab : 'Profile.java';
  const current = snippets[safeTab];
  const lines = current.html.split('\n');

  return `
    <div class="ide-card spot-card reveal">
      <div class="ide-topbar">
        <div class="ide-dots" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="ide-tabs" role="tablist" aria-label="Developer profile code tabs">
          ${Object.keys(snippets).map((tab) => `
            <button type="button" role="tab" aria-selected="${tab === safeTab}" class="ide-tab ${tab === safeTab ? 'is-active' : ''}" data-ide-tab="${escapeHTML(tab)}">${escapeHTML(tab)}</button>`).join('')}
        </div>
        <button type="button" class="ide-copy-btn" data-copy="${escapeHTML(current.raw)}" data-copy-label="Code snippet" aria-label="Copy code snippet">Copy</button>
      </div>
      <div class="ide-body" role="tabpanel">
        <pre class="ide-code"><code>${lines.map((line, i) => `<span class="ide-line"><span class="ide-ln" aria-hidden="true">${i + 1}</span><span class="ide-src">${line}</span></span>`).join('')}</code></pre>
      </div>
      <div class="ide-statusbar">
        <span><i class="live-pulse-dot" aria-hidden="true"></i> READY</span>
        <span>${escapeHTML(current.lang.toUpperCase())} · UTF-8</span>
        <span>${escapeHTML(profile.email)}</span>
      </div>
    </div>`;
}

export function renderMiniProjectsShowcase(summary) {
  if (!summary) return '';
  return `
    <section class="mini-showcase spot-card reveal viz-animate" aria-label="20+ Mini Projects Across Computer Engineering Domains">
      <div class="mini-showcase__header">
        <div>
          <p class="eyebrow"><span class="eyebrow-line"></span>B.E. COMPUTER ENGINEERING · SYLLABUS TO 4TH YEAR</p>
          <h2><span class="mini-count-badge">${escapeHTML(summary.count)}</span> ${escapeHTML(summary.headline)}</h2>
          <p class="mini-showcase__sub">${escapeHTML(summary.description)}</p>
        </div>
        <span class="badge badge--emerald">All Core Domains Covered</span>
      </div>

      <div class="mini-stage-rail" aria-label="4-year progression">
        ${summary.stages.map((stage, idx) => `
          <div class="mini-stage mini-stage--${escapeHTML(stage.accent)}">
            <span class="mini-stage__year">${escapeHTML(stage.year)}</span>
            <strong>${escapeHTML(stage.label)}</strong>
            ${idx < summary.stages.length - 1 ? `<span class="mini-stage__arrow" aria-hidden="true">${icon('chevronRight', 14)}</span>` : ''}
          </div>`).join('')}
      </div>

      <div class="mini-domain-grid">
        ${summary.domains.map((domain) => `
          <div class="mini-domain-tile mini-domain-tile--${escapeHTML(domain.accent)}">
            <span class="mini-domain-icon mini-domain-icon--${escapeHTML(domain.accent)}">${icon(domain.icon, 17)}</span>
            <div>
              <strong>${escapeHTML(domain.title)}</strong>
              <span>${escapeHTML(domain.note)}</span>
            </div>
          </div>`).join('')}
      </div>
    </section>`;
}
