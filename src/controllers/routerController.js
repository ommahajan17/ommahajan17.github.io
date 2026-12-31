const validRoutes = new Set(['home', 'about', 'skills', 'experience', 'projects', 'recognition', 'resume', 'contact']);

export const RouterController = {
  getCurrentRoute() {
    const hashPath = window.location.hash.replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
    return validRoutes.has(hashPath) ? hashPath : (hashPath ? '404' : 'home');
  },
  getQueryParams() {
    const queryIndex = window.location.hash.indexOf('?');
    if (queryIndex === -1) return new URLSearchParams();
    return new URLSearchParams(window.location.hash.slice(queryIndex + 1));
  },
  navigate(route, params = {}) {
    const safeRoute = validRoutes.has(route) ? route : 'home';
    const search = new URLSearchParams(params).toString();
    window.location.hash = search ? `/${safeRoute}?${search}` : `/${safeRoute}`;
  }
};
