# ScottStolz.com — Tabler HTML mockup

## Workflow

1. Develop and approve working standalone HTML pages in **WisTex/mockups**.
2. Translate the approved HTML into a reusable **Hubzilla content-oriented theme**.
3. Keep **WisTex/tabler** as the upstream design-system source and **Neuhub Tab** as the existing application/sidebar-oriented theme.

## Layout basis

The page structure follows the Tabler **License** preview example in `WisTex/tabler` (`preview/pages/license.astro`): a standard page shell, responsive content container, and content cards. Unlike the License page's two-column license/sidebar arrangement, this mockup uses a **horizontal navbar**, three current-work content cards, and a short background/contact row. It is not a dashboard.

## Files

- `index.html`: working homepage prototype, using the accepted ScottStolz.com homepage copy.
- `site.css`: local visual adjustments.
- `site.js`: mockup light/dark theme toggle.

The navigation links to `projects.html`, `experience.html`, and `contact.html` are **planned pages** and are not implemented yet. The Hubzilla channel URL is a placeholder. No content is deployed.

The mockup currently loads a pinned Tabler CDN release for convenience. When converting to a Hubzilla theme, use locally packaged/build-pinned assets derived from `WisTex/tabler`; keep upstream changes separate from site-specific theme overrides.

## Status

Initial HTML mockup for review, not an approved final design.
