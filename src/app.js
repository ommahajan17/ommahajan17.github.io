import { PortfolioController } from './controllers/portfolioController.js';

const appRoot = document.querySelector('#app');

if (appRoot) {
  const portfolioController = new PortfolioController(appRoot);
  portfolioController.init();
  // Keep a reference available for debugging from the browser console.
  window.portfolioApp = portfolioController;
}
