import { portfolio, navigation, projectFilters } from './portfolioData.js';

export const PortfolioModel = {
  getProfile() {
    return portfolio.profile;
  },
  getStats() {
    return portfolio.stats;
  },
  getProcess() {
    return portfolio.process;
  },
  getSkills() {
    return portfolio.skills;
  },
  getSkillStats() {
    const totalGroups = portfolio.skills.length;
    const totalItems = portfolio.skills.reduce((sum, group) => sum + group.items.length, 0);
    return { totalGroups, totalItems };
  },
  getExperience() {
    return portfolio.experience;
  },
  getProjects(filter = 'All', query = '') {
    const normalizedQuery = String(query || '').trim().toLowerCase();
    return portfolio.projects.filter((project) => {
      const matchesFilter = filter === 'All' || project.categories.includes(filter);
      if (!matchesFilter) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        project.name,
        project.subtitle,
        project.description,
        project.highlight,
        ...project.categories,
        ...project.stack
      ].join(' ').toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  },
  getProjectById(id) {
    return portfolio.projects.find((project) => project.id === id) || null;
  },
  getProjectFilters() {
    return projectFilters;
  },
  getProjectCounts() {
    const counts = { All: portfolio.projects.length };
    projectFilters.slice(1).forEach((filter) => {
      counts[filter] = portfolio.projects.filter((project) => project.categories.includes(filter)).length;
    });
    return counts;
  },
  getDomainDistribution() {
    const skillCountById = Object.fromEntries(portfolio.skills.map((g) => [g.id, g.items.length]));
    const projectCounts = this.getProjectCounts();
    const allTools = new Set(portfolio.projects.flatMap((p) => p.stack.map((s) => s.toLowerCase())));
    return [
      {
        label: 'Full Stack & Web',
        shortLabel: 'Full Stack',
        score: Math.min(100, Math.round((projectCounts['Full Stack'] / portfolio.projects.length) * 50 + (skillCountById.frameworks / 10) * 50)),
        detail: `${projectCounts['Full Stack']} projects · ${skillCountById.frameworks} frameworks`,
        href: '#/projects'
      },
      {
        label: 'Mobile (Flutter)',
        shortLabel: 'Mobile',
        score: Math.min(100, Math.round((projectCounts.Mobile / portfolio.projects.length) * 90 + (allTools.has('flutter') ? 10 : 0))),
        detail: `${projectCounts.Mobile} of ${portfolio.projects.length} projects`,
        href: '#/projects'
      },
      {
        label: 'AI / LLMs & RAG',
        shortLabel: 'AI / RAG',
        score: Math.min(100, Math.round((projectCounts['AI/ML'] / portfolio.projects.length) * 55 + ((skillCountById['ai-rag'] || 0) / 9) * 55)),
        detail: `${projectCounts['AI/ML']} projects · ${skillCountById['ai-rag'] || 0} AI/RAG skills`,
        href: '#/skills'
      },
      {
        label: 'Backend & APIs',
        shortLabel: 'Backend',
        score: Math.min(100, Math.round((skillCountById.languages / 7) * 50 + 42)),
        detail: `${skillCountById.languages} languages · REST & MVC`,
        href: '#/skills'
      },
      {
        label: 'Data & Geospatial',
        shortLabel: 'Data',
        score: Math.min(100, Math.round((skillCountById['data-ai'] / 6) * 85)),
        detail: `${skillCountById['data-ai']} DB & geospatial tools`,
        href: '#/skills'
      },
      {
        label: 'IoT & Robotics',
        shortLabel: 'IoT',
        score: Math.min(100, Math.round((projectCounts.IoT / portfolio.projects.length) * 100 + 25)),
        detail: `${projectCounts.IoT} hardware-linked system`,
        href: '#/projects'
      }
    ];
  },
  getTimelineEntries() {
    // Chronological span Jun 2025 (month 0) to Dec 2026 (month 18) = 19 months total
    const parseYm = (ym) => {
      const [y, m] = ym.split('-').map(Number);
      return y * 12 + (m - 1);
    };
    const origin = parseYm('2025-06');
    const span = parseYm('2026-12') - origin + 1;

    const toBar = (start, end) => {
      const s = Math.max(0, parseYm(start) - origin);
      const e = Math.min(span, parseYm(end) - origin + 1);
      return {
        leftPercent: Number(((s / span) * 100).toFixed(2)),
        widthPercent: Number((Math.max(1, e - s) / span * 100).toFixed(2))
      };
    };

    const items = [
      ...portfolio.experience
        .filter((exp) => exp.timelineStart && exp.timelineEnd)
        .map((exp) => ({
          kind: 'Internship',
          title: `${exp.shortOrganization}`,
          subtitle: exp.role,
          period: exp.period,
          accent: exp.accent || 'blue',
          ...toBar(exp.timelineStart, exp.timelineEnd)
        })),
      ...portfolio.projects
        .filter((proj) => proj.timelineStart && proj.timelineEnd)
        .map((proj) => ({
          kind: 'Project',
          title: proj.name,
          subtitle: proj.highlight,
          period: proj.period,
          accent: proj.accent || 'emerald',
          ...toBar(proj.timelineStart, proj.timelineEnd)
        }))
    ];

    return {
      labels: ['Jun 25', 'Sep 25', 'Dec 25', 'Mar 26', 'Jun 26', 'Sep 26', 'Dec 26'],
      items
    };
  },
  getEducation() {
    return portfolio.education;
  },
  getPublication() {
    return portfolio.publication;
  },
  getAchievements() {
    return portfolio.achievements;
  },
  getCertifications() {
    return portfolio.certifications;
  },
  getCertificatesUrl() {
    return portfolio.certificatesUrl || '';
  },
  getMiniProjectsSummary() {
    return portfolio.miniProjectsSummary;
  },
  getNavigation() {
    return navigation;
  }
};
