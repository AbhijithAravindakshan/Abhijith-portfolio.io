# Abhijith A · Portfolio (React + Three.js)

A scroll-driven portfolio: a fixed 3D model of a cloud environment (identity, network,
detection and posture layers) that reacts to scrolling, plus a 3D "journey" road, project
case studies, credentials and a contact form.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Structure

```
src/
  main.jsx, App.jsx          entry and page composition
  data/                      all content (edit text here, not in components)
    profile.js  layers.js  journey.js  projects.js  credentials.js
  components/
    layout/                  TopNav, Hud, Footer
    sections/                Hero, LayerSection, Journey, Projects, Credentials, Contact
    ui/                      CopyButton, CertViewer, ProjectCase
  hooks/                     useActiveSection, useJourneyProgress, useClock, useReducedMotion
  three/                     3D scene
    CloudScene.jsx           React wrapper (canvas, lifecycle, WebGL fallback)
    createCloudScene.js      renderer, camera, scroll state and render loop
    build*.js, createTraffic.js   one module per layer / effect
    helpers.js, constants.js
  backgrounds/               animated 2D canvas backgrounds per section
    network.js (projects)  vault.js (credentials)  dusk.js (contact)
    useCanvasBackground.js, SectionBackground.jsx
  styles/                    CSS split by area, imported in order from index.css
```

## Common edits

- **Text and content:** edit the files in `src/data/`.
- **Photo:** put an image in `public/` and set `photo: '/portrait.jpg'` in `data/profile.js`.
- **Real certificates:** put files in `public/certs/` and set `file: '/certs/ceh.pdf'` on an entry in
  `data/credentials.js`. The card then shows a "View certificate" button.
- **Email address:** `data/profile.js` (`email`).

## Notes

- Three.js is pinned to `^0.160`. Color management is switched off in `createCloudScene.js` so
  colors match the original prototype.
- If WebGL is unavailable, the `no-gl` class on `<html>` shows the CSS fallback background.
- Motion respects `prefers-reduced-motion`, and background canvases pause when off screen.
- The "blocked" counter in the HUD is simulated.
