# Rajasekar G — Interactive Developer Island Portfolio

A React + Three.js portfolio built around the supplied Developer Island reference. The reference image is included only as a design reference; it is **not** used as the website background. The island, roads, buildings, avatar, vehicles, water and environment are live 3D scene objects.

## Run locally

Requires Node.js 20+ (Node 22 recommended).

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

## Updated exploration behaviour

- The introduction and technology stack live in a separate left-side hero column; they do not cover the island scene.
- The **Free Explore** button has been removed. Visitors can still rotate and zoom the 3D world with pointer/touch controls when no guided tour is running.
- Click the RG avatar or **Explore My World** to start the guided tour.
- The avatar walks at a faster, consistent speed to a stopping point in front of each building. The follow camera stays farther back with a shallower angle to keep the character and destination visible without sudden zooming.
- When the avatar reaches a destination, a readable case-study panel opens as a top-right overlay within the 3D world viewport. It stays above the scene, scrolls internally when needed, and does not overlap the avatar head or scroll the webpage.
- **Next location** sends the avatar to the next building. Previous, pause/resume and end-tour controls are included.
- Clicking a building label or a top navigation item opens its information in a modal over the world; it does not jump the page to the lower content sections.
- The **+ more** button under My Tech Stack expands the complete technology list in the hero column.

## Portfolio content

- About and professional summary
- TRAKR smartwatch, IoT, GPS, Airtel SIM, CRM and replacement-workflow case study
- Book My Nurse healthcare platform
- Secure Offline Location Tracking (GPS and LoRa)
- Arduino Keyboard Door Lock prototype
- ResQ Consultants professional experience
- RAXTECH embedded hardware internship
- Technical skills across frontend, backend, database, messaging, IoT, infrastructure and programming
- Education, NIMATRONICS academic presentation and languages
- Contact details, LinkedIn, GitHub and resume download

## Environment and performance

- Day/night lighting toggle with a coordinated warm-gold / charcoal palette and readable contrast across every section, navigation item, card and modal
- Transparent Canvas background and an irregular extruded terrain silhouette to avoid a rectangular scene boundary or obvious circular platform
- Moving cars and boats, airplane, balloon, animated water and waterfall
- Ambient audio toggle (synthesized low-volume tone; not a recorded soundtrack)
- Reduced device pixel ratio, lighter shadow map, fewer particles and lower geometry detail to improve frame rate
- Responsive mobile layout with touch-friendly controls and compact tour cards
- Consistent card sizing, safe text wrapping and popup stacking across desktop and mobile

The scene is procedurally modeled. It is a genuine interactive 3D environment, but it is not yet a photorealistic Blender/GLB production with a professionally rigged avatar. High-detail custom GLB architecture and character assets can be added later.

## GitHub Pages

1. Create a GitHub repository and push this project to its `main` branch.
2. In repository **Settings → Pages**, choose **GitHub Actions** as the source.
3. The included `.github/workflows/deploy.yml` installs dependencies, builds the Vite app and deploys `dist` to Pages.

## Accuracy and privacy

Project descriptions are based on the professional information supplied in the conversation. No Alto project details, unverified achievements, customer data, device identifiers, internal endpoints or production credentials are included. Verify all public-facing project descriptions and add only sanitized screenshots before publishing.
