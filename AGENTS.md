
- Hosting: the site is published as static files to GitHub Pages; `/` is prerendered in vite.config.ts and the workflow validates index.html before deploying. Why: GitHub Pages has no server runtime.

- Localize facilitator and FAQ content through the existing i18next locale resources; this keeps both languages on the same static page without server dependencies.
- Keep the fixed navigation outside the hero and reserve anchor scroll clearance in CSS so section links remain visible without affecting static rendering.
