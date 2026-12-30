# Azim Sarwad’s portfolio

[Production site](https://azim-sarwad-portfolio.vercel.app/) · React 18, React Router and Vite

## Run locally

Use Node.js 24.x. Run `npm ci` to install locked dependencies, then `npm start` for the development server. Run `npm test` for the content and ink-rendering checks.

`npm run build` writes the production site to `build/`. Use `npm run preview` to serve it locally. Vercel builds from source and forwards direct case-study URLs to the app through `vercel.json`.

## Editing the site

- `src/editorial/content.js` contains project details, links, credentials, and résumé choices. Place corresponding PDFs in `public/resumes/`. The general résumé remains at `public/resume.pdf`.
- `Pages.jsx`, `Skills.jsx`, and `Layout.jsx` in the same directory contain the page sections, experience entries, navigation, and résumé dialog. Contact uses a mail link and a copy button.
- `Certifications.jsx` and `certifications.css` draw the three credential illustrations. The links in `content.js` take visitors to the issuer verification pages.
- `Art.jsx` draws the illustrations in `public/art/`. The timing functions in `ink.js` follow the original art coordinates. Update those coordinates when replacing a drawing.
- `Motion.jsx` handles navigation, scroll restoration, and the pen trail. Check the site with reduced motion enabled after editing animations.
- `Diagrams.jsx` contains the interactive project examples. The AWS simulation illustrates the documented web-tier test locally without contacting AWS.

Before publishing, check the project links, phone menu, timeline, role downloads, and direct reloads of each case study.
