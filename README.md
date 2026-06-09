# A11y UI Kit

![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)
![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)
![accessibility](https://img.shields.io/badge/accessibility-first-purple.svg)
![status](https://img.shields.io/badge/status-alpha-orange.svg)

**A11y UI Kit** is an open-source design system starter for building accessible, beautiful, and consistent web interfaces. It includes design tokens, responsive UI components, a polished landing page, and contribution-friendly project structure.

> Perfect for designers learning code, frontend developers building portfolio projects, and teams that need a small accessible UI foundation.

## Preview

![Hero screenshot](./assets/screenshots/hero-placeholder.png)
![Components screenshot](./assets/screenshots/components-placeholder.png)

## Why this project exists

Many UI kits look good but treat accessibility as an afterthought. A11y UI Kit starts with keyboard navigation, visible focus states, semantic HTML, readable contrast, and token-based styling.

## Features

- Accessible landing page template
- Design tokens for color, spacing, radius, and shadows
- Responsive navigation with ARIA attributes
- Component showcase cards
- Clear focus states and skip link
- Beginner-friendly codebase
- GitHub issue templates and CI workflow

## Tech stack

- HTML
- CSS custom properties
- Vanilla JavaScript
- Vite
- ESLint + Prettier

## Getting started

```bash
git clone https://github.com/your-name/a11y-ui-kit.git
cd a11y-ui-kit
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Project structure

```txt
a11y-ui-kit/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   ├── component_request.md
│   │   └── documentation.md
│   └── workflows/
│       └── ci.yml
├── assets/
│   └── screenshots/
│       ├── hero-placeholder.png
│       └── components-placeholder.png
├── src/
│   ├── main.js
│   └── styles.css
├── .gitignore
├── CONTRIBUTING.md
├── LICENSE
├── README.md
├── index.html
└── package.json
```

## Good first contributions

- Add a dark theme
- Add a modal component
- Improve color contrast tests
- Create Figma component mockups
- Add component documentation pages
- Test with screen readers

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request.

1. Fork the repository
2. Create a branch: `git checkout -b feature/my-feature`
3. Make your changes
4. Run `npm run lint` and `npm run build`
5. Open a pull request

## Accessibility checklist

- Use semantic HTML before adding ARIA
- Keep all interactive elements keyboard accessible
- Provide visible focus states
- Maintain readable color contrast
- Test responsive layouts
- Respect reduced-motion preferences when adding animation

## License

MIT © Contributors
## Why this project matters

Many beginner developers can build a page, but they often struggle with creating interfaces that are clean, reusable, responsive, and accessible.

A11y UI Kit solves this problem by providing a simple open-source starter kit for building accessible web interfaces.

This project helps developers:

- build interfaces faster
- learn accessibility practices
- reuse clean UI patterns
- contribute to open source
- improve real-world frontend skills

Accessibility is not optional — it is a basic requirement for modern web interfaces.              
