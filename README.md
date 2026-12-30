[![Azim Sarwad — Full-stack developer and AWS Certified Cloud Practitioner based in Pune, India. Open the live portfolio.](public/art/social-preview.jpg)](https://azim-sarwad-portfolio.vercel.app/)

<p align="center">
  <strong><a href="https://azim-sarwad-portfolio.vercel.app/">View portfolio</a></strong>
  &nbsp; · &nbsp; <a href="https://azim-sarwad-portfolio.vercel.app/#certifications">Certifications</a>
  &nbsp; · &nbsp; <a href="https://azim-sarwad-portfolio.vercel.app/resume.pdf">Résumé (PDF)</a>
  &nbsp; · &nbsp; <a href="https://www.linkedin.com/in/azimsarwad">LinkedIn</a>
  &nbsp; · &nbsp; <a href="mailto:sarwadazim786@gmail.com">Email</a>
</p>

# Full-stack development & cloud engineering

I’m Azim Sarwad, a full-stack developer based in Pune, India. I build web applications with React and Node.js and test how cloud infrastructure responds to failures on AWS.

## Selected work

### [Three-tier application on AWS](https://azim-sarwad-portfolio.vercel.app/projects/aws-three-tier-architecture)

I deployed a web application across two Availability Zones in Mumbai and stopped one of its two web servers. The application stayed online. The case study pairs a browser simulation of that test with screenshots of the AWS target group.

**Tools** · Amazon VPC, EC2, Application Load Balancer, nginx, Node.js, RDS MySQL

### [BrainNex](https://azim-sarwad-portfolio.vercel.app/projects/brainnex)

I built a study platform that connects AI tutoring, practice quizzes and progress tracking. The walkthrough follows a learner working through fractions and shows how quiz history informs the next study session.

**Tools** · React, Express, Claude, Firebase, Socket.IO

### [GearUp](https://azim-sarwad-portfolio.vercel.app/projects/gearup)

I built an automotive marketplace for my final-year BCA project. Buyers can search for parts and place orders. Sellers can manage listings and review incoming orders against the same catalog.

**Tools** · React, Redux Toolkit, Node.js, Express, MongoDB

## How the portfolio works

I built the site with **React, React Router and Vite**. The illustrations use the same blue ink throughout, but each one tells a different part of the story. The BrainNex book opens into flashcards. The GearUp wheel rolls into place before the shipping boxes appear.

- **Illustration.** A timing map controls when each part of the computer appears on the canvas. The certification badges use animated SVG strokes to draw the lettering and outlines in sequence.
- **Motion.** Canvas animations pause when they leave the viewport or the tab is hidden. Visitors who prefer reduced motion see the finished artwork immediately.
- **Navigation.** Each case study has its own URL. The résumé chooser offers PDFs for technical support, cloud support and cloud engineering / DevOps roles.

## Run locally

Use Node.js 24.x and npm. The portfolio runs without API keys or cloud credentials.

```sh
git clone https://github.com/Azim6917/Portfolio.git
cd Portfolio
npm ci
npm start
```

Open the local URL printed by Vite.

| Command | Purpose |
| --- | --- |
| `npm test` | Check project links, credentials, résumé files and ink timing |
| `npm run build` | Create the production site in `build/` |
| `npm run preview` | Serve the production build locally |

Vercel deploys the `main` branch. The rewrite in [vercel.json](vercel.json) lets React Router handle direct visits and reloads on project pages.

<details>
<summary><strong>Where to edit the portfolio</strong></summary>

| Area | Files |
| --- | --- |
| Project copy, links and credentials | [content.js](src/editorial/content.js) |
| Pages, navigation and résumé chooser | [Pages.jsx](src/editorial/Pages.jsx), [Layout.jsx](src/editorial/Layout.jsx) |
| Skills and certifications | [Skills.jsx](src/editorial/Skills.jsx), [Certifications.jsx](src/editorial/Certifications.jsx) |
| Ink drawings and transitions | [Art.jsx](src/editorial/Art.jsx), [ink.js](src/editorial/ink.js), [scenes.js](src/editorial/scenes.js), [Motion.jsx](src/editorial/Motion.jsx) |
| Interactive case studies | [Diagrams.jsx](src/editorial/Diagrams.jsx) |
| General and role-specific résumés | [resume.pdf](public/resume.pdf), [resumes/](public/resumes/) |

When replacing an illustration, check that its dimensions and contours still match the animation coordinates. Before publishing, test the mobile menu, reduced motion, PDF downloads and direct links to all three case studies.

</details>
