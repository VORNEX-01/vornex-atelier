# VORNEX Atelier

An interactive digital fashion experience built around a real-time 3D wardrobe. Explore nine procedural garments on a virtual atelier rail, bring individual pieces forward, rotate them, switch colourways and inspect their details.

VORNEX Atelier is a VORNEX-branded adaptation and visual refinement of the original **FERROVA** project by **Dhia Saied**. The upstream project and its original authorship are credited below.

## Experience

- **Interactive 3D wardrobe** — browse a collection of nine garments on a continuous rail.
- **Procedural garment geometry** — garments are assembled in code from digital pattern pieces; no external garment model files are required.
- **Fabric materials** — generated textile textures and material properties distinguish jersey, knit, oxford, denim, silk, wool and leather.
- **Garment motion** — pieces respond to rail movement with pendulum-like sway and settling.
- **Inspection mode** — bring a garment forward, rotate it, and inspect its description and specifications.
- **Live colourways and sizes** — change garment colours and select sizes in the detail panel.
- **Interactive bag demo** — add selected pieces to an in-memory bag counter. This is a front-end interaction, not a checkout or payment service.
- **Scroll-driven camera** — move between the rail, material details, collection overview and closing scene.
- **Responsive experience** — touch gestures, mobile layout, device-aware rendering quality and reduced-motion support.
- **Resilient loading** — progressive preparation, shader pre-compilation, a loading safety timeout and a graceful fallback when WebGL is unavailable.

## Technology

| Area | Stack |
| --- | --- |
| UI | React 19 |
| Build tooling | Vite 6 |
| 3D rendering | Three.js, React Three Fiber, Drei |
| Animation | GSAP, ScrollTrigger, @gsap/react |
| Smooth scrolling | Lenis |
| State | Zustand |
| Geometry | Delaunator |
| Styling | CSS, responsive layouts |
| Typography | Instrument Serif, Manrope |

## Run locally

### Requirements

- Node.js 20 or a compatible current LTS release
- npm
- A modern browser with WebGL support

### Install

```bash
git clone https://github.com/VORNEX-01/vornex-atelier.git
cd vornex-atelier
npm install
```

### Development

```bash
npm run dev
```

Vite starts the local development server at `http://localhost:5173`.

### Production build

```bash
npm run build
```

The production-ready files are generated in `dist/`.

### Preview the production build

```bash
npm run preview
```

## Netlify deployment

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Publish directory | `dist` |
| Base directory | Leave empty |

No environment variables or backend services are required for the current demo.

## Controls

| Input | Action |
| --- | --- |
| Drag / swipe the rail | Browse garments |
| Click a garment | Open its detail view |
| Drag an inspected garment | Rotate it |
| Arrow keys | Move through the rail or inspected pieces |
| Enter | Inspect the centred garment |
| Escape | Close inspection and return to the rail |
| Header navigation | Jump between page sections |

## Project structure

```text
vornex-atelier/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── components/
    │   ├── Header.jsx
    │   ├── Hero.jsx
    │   ├── Craft.jsx
    │   ├── Collection.jsx
    │   ├── Outro.jsx
    │   ├── Loader.jsx
    │   ├── RailHUD.jsx
    │   ├── InspectPanel.jsx
    │   ├── Toast.jsx
    │   └── Cursor.jsx
    ├── data/
    │   └── garments.js
    ├── lib/
    │   ├── preload.js
    │   ├── scroll.js
    │   ├── useKeyboard.js
    │   ├── useMediaQuery.js
    │   ├── useReveal.js
    │   └── useSmoothScroll.js
    ├── store/
    │   └── useCloset.js
    ├── styles/
    │   └── global.css
    └── three/
        ├── Experience.jsx
        ├── CameraRig.jsx
        ├── Garment.jsx
        ├── Hanger.jsx
        ├── Lights.jsx
        ├── Rail.jsx
        ├── RailControls.jsx
        ├── Room.jsx
        ├── railState.js
        ├── geometry/
        │   ├── garmentFactory.js
        │   ├── pillow.js
        │   └── shapes.js
        └── materials/
            └── fabric.js
```

## Architecture notes

- React components provide the interface and interact with the shared Zustand store.
- React Three Fiber owns the 3D scene, while Three.js handles geometry, materials, lighting and rendering.
- Garment meshes and textile textures are generated procedurally and prepared before the main scene is revealed.
- Per-frame rail, camera and garment motion use mutable scene state rather than triggering React renders on every frame.
- GSAP and ScrollTrigger coordinate transitions and camera movement; Lenis provides smooth scrolling.
- Adaptive rendering lowers pixel ratio and scene quality when performance drops, with a more conservative starting profile on touch devices.

## Demo scope

This repository contains a client-side interactive concept. The bag is held in browser memory and is not connected to inventory, user accounts, a backend, checkout or payment processing. Product names, descriptions, specifications and prices are demonstration content.

## Credits and rights

The original project was published as **FERROVA** by **Dhia Saied**:

- Original repository: https://github.com/dhiasaied/FERROVA-

This VORNEX repository contains adaptation, interface branding, presentation and refinement work based on that upstream project. Original authorship of the upstream work remains with its original author.

The upstream repository does not include an open-source license and its README states that all rights are reserved. This repository does not grant a license to upstream code or assets. Permission from the original author may be required for redistribution or other uses beyond the rights otherwise available.

---

**VORNEX** — Digital experiences, engineered with detail.
