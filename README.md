# Roberto Bruni — Open design and learning tools

Two reusable source-code projects developed from my creative and digital design portfolio and ROTTA, an Italian-language digital learning prototype. This repository is an early public release for people who want to experiment with accessible portfolio patterns and learning logic.

| Project | Purpose |
| --- | --- |
| [Portfolio starter](portfolio-starter/) | Framework-free, scroll-led case-study template with responsive layouts, chapter navigation, reduced-motion preferences and an image dialog. |
| [ROTTA learning core](rotta-learning-core/) | Standalone TypeScript curriculum metadata, assessment rules, prerequisite checks, progress tracking, study estimates and external certificate input validation. |

## Quick start

- Portfolio: open `portfolio-starter/index.html` in a browser. No install is required.
- ROTTA: use Node.js 24 or later, then `cd rotta-learning-core` and run `npm test` or `npm run demo`. No runtime dependencies or credentials are required.

## Project status

This is an initial public release, not a claim of an established user base. The portfolio example uses original demonstration artwork, not client material. ROTTA's full hosted application, database configuration, private assessment infrastructure and learner records are not included. The reference data and logic in this repository do not constitute a complete hosted learning platform.

Feedback and substantive contributions are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md). This code is distributed under the [MIT licence](LICENSE). Third-party websites linked in the curriculum retain their own rights and terms.
