# ScottStolz.com — Tabler HTML mockups

## Workflow

1. Develop and test the working HTML site in **WisTex/mockups**.
2. Refine layouts, copy and navigation in ordinary HTML.
3. Adapt the approved HTML into a reusable Hubzilla content theme.

The layout takes its content-page cues from `WisTex/tabler/preview/pages/license.astro`, replacing the dashboard/sidebar pattern with horizontal navigation. **Neuhub Tab** remains the existing application-oriented theme; this is a separate content-oriented direction.

## Pages

- `index.html` — homepage
- `projects.html` — approved projects overview
- `catalyst.html` — approved WisTex Catalyst project page
- `kims.html` — approved WisTex KIMS project page
- `cms.html` — approved WisTex CMS project page
- `experience.html` — approved Professional Experience page
- `contact.html` — basic contact page (contact address agreed; Hubzilla channel link pending)

Shared `site.css` and `site.js` provide layout refinements and mockup-only theme switching.

## Testing

Open `index.html` in a browser, or serve this folder using any local static web server. All internal page links work locally. The Hubzilla channel URL is deliberately not invented; it remains a placeholder on the homepage and explanatory text on the contact page.

The HTML currently references pinned Tabler CDN assets and therefore needs an internet connection. Before Hubzilla conversion, use locally built assets from `WisTex/tabler`.

## Source and editorial boundaries

Project and Professional Experience content was copied from the approved public-copy sections of the private WisTex Strategy working branch, excluding internal notes. The homepage follows the accepted working draft and may change during layout testing. The Contact page is a simple new mockup and has not been separately reviewed. No Principles page, About page, or article feed is included.

## Status

HTML mockups committed for user testing and modification; not deployed or converted to Hubzilla.
