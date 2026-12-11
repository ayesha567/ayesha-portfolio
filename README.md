# Ayesha.Design Portfolio

React (Vite) version of the portfolio design: navbar, hero, about stats, services, skills, recent work, contact and footer.

## Run it

```bash
npm install
npm run dev      # development server
npm run build    # production build in /dist
```

## Things to replace

| What | Where |
| --- | --- |
| Profile photo (currently cropped from the design screenshot, so it is low resolution) | `src/assets/profile.png` |
| Project screenshots (also cropped from the design) | `src/assets/project-1.png` to `project-3.png` |
| Project links | `projects` in `src/data/content.js` |
| Fiverr and LinkedIn URLs | `contact` in `src/data/content.js` |
| CV file for the "Download CV" button | `public/Ayesha-CV.pdf` |

All text, skill percentages, services and stats live in `src/data/content.js`, so most edits do not need touching the components.

## Structure

```
src/
  components/   Navbar, Hero, About, Services, Skills, Projects, Contact, Footer
  data/         content.js
  assets/       images
  index.css     design tokens and all styles
```
