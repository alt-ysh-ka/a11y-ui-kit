import './styles.css';

const components = [
  {
    name: 'Button',
    status: 'Stable',
    description: 'Keyboard-friendly primary, secondary, and ghost actions with clear focus states.',
  },
  {
    name: 'Card',
    status: 'Stable',
    description: 'Responsive content container for dashboards, pricing blocks, and feature previews.',
  },
  {
    name: 'Alert',
    status: 'Beta',
    description: 'Accessible feedback messages with semantic roles and high-contrast variants.',
  },
  {
    name: 'Form Field',
    status: 'Beta',
    description: 'Labels, helper text, validation states, and predictable spacing out of the box.',
  },
];

const app = document.querySelector('#app');

app.innerHTML = `
  <header class="site-header">
    <nav class="nav container" aria-label="Main navigation">
      <a class="brand" href="#hero" aria-label="A11y UI Kit home">
        <span class="brand-mark" aria-hidden="true">A</span>
        <span>A11y UI Kit</span>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu">
        <span class="sr-only">Toggle navigation</span>
        ☰
      </button>
      <ul id="nav-menu" class="nav-menu">
        <li><a href="#components">Components</a></li>
        <li><a href="#tokens">Tokens</a></li>
        <li><a href="#contribute">Contribute</a></li>
      </ul>
    </nav>
  </header>

  <main id="main">
    <section id="hero" class="hero container">
      <div class="hero-copy">
        <p class="eyebrow">Open-source design starter</p>
        <h1>Build beautiful interfaces that are accessible by default.</h1>
        <p class="hero-text">
          A compact design system starter with tokens, components, documentation patterns,
          and a polished landing page for SaaS, dashboards, and product prototypes.
        </p>
        <div class="hero-actions">
          <a class="button button-primary" href="#components">Explore components</a>
          <a class="button button-secondary" href="https://github.com/your-name/a11y-ui-kit">Star on GitHub</a>
        </div>
      </div>
      <div class="hero-panel" aria-label="UI preview">
        <div class="window-bar" aria-hidden="true"><span></span><span></span><span></span></div>
        <article class="preview-card">
          <p class="badge">Design token</p>
          <h2>Focus Ring</h2>
          <p>Visible, consistent, and theme-ready focus states for keyboard users.</p>
          <button class="button button-primary" type="button">Try focus</button>
        </article>
      </div>
    </section>

    <section id="components" class="section container">
      <div class="section-heading">
        <p class="eyebrow">Component library</p>
        <h2>Small enough to learn, useful enough to grow.</h2>
      </div>
      <div class="component-grid">
        ${components.map(component => `
          <article class="component-card">
            <div class="card-header">
              <h3>${component.name}</h3>
              <span class="status">${component.status}</span>
            </div>
            <p>${component.description}</p>
          </article>
        `).join('')}
      </div>
    </section>

    <section id="tokens" class="section section-muted">
      <div class="container token-layout">
        <div>
          <p class="eyebrow">Design tokens</p>
          <h2>One source of truth for color, spacing, radius, and shadow.</h2>
          <p>
            Tokens make the project easy for designers and developers to extend without breaking visual consistency.
          </p>
        </div>
        <div class="token-list" aria-label="Token examples">
          <div><span>--color-primary</span><strong>#4f46e5</strong></div>
          <div><span>--space-4</span><strong>1rem</strong></div>
          <div><span>--radius-xl</span><strong>1.25rem</strong></div>
          <div><span>--shadow-soft</span><strong>0 24px 80px</strong></div>
        </div>
      </div>
    </section>

    <section id="contribute" class="section container cta">
      <p class="eyebrow">Contributors wanted</p>
      <h2>Help make accessible design easier for everyone.</h2>
      <p>Add components, improve docs, create themes, test with screen readers, or design Figma mockups.</p>
      <a class="button button-primary" href="https://github.com/your-name/a11y-ui-kit/issues/new/choose">Pick a good first issue</a>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer-inner">
      <p>Released under the MIT License.</p>
      <a href="#hero">Back to top</a>
    </div>
  </footer>
`;

const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('#nav-menu');

navToggle.addEventListener('click', () => {
  const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!isOpen));
  navMenu.classList.toggle('is-open');
});
