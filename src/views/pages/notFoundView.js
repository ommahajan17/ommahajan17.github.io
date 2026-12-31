import { icon } from '../components.js';

export function NotFoundView() {
  return `
    <section class="page-section page-top-space not-found-page">
      <div class="container">
        <div class="not-found-card card-surface reveal">
          <span class="not-found-code">404</span>
          <p class="eyebrow eyebrow--center"><span class="eyebrow-line"></span>PAGE NOT FOUND</p>
          <h1>This page wandered <span class="serif-accent">off-route.</span></h1>
          <p>The link you opened doesn't match any section in this portfolio. Head back home or explore the projects showcase.</p>
          <div class="not-found-actions">
            <a class="button button--primary" href="#/home">Back to home ${icon('arrow', 16)}</a>
            <a class="button button--outline" href="#/projects">Explore projects ${icon('diagonal', 16)}</a>
          </div>
        </div>
      </div>
    </section>`;
}
