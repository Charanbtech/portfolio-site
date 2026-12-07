# Charan B · XR Developer Portfolio

Personal portfolio of **Charan B**, an XR developer from Tamil Nadu working across virtual and mixed reality, computer vision and deep learning.

**Live site:** https://charan-b-portfolio.vercel.app/

## What's on the site

| Section | What it shows |
| --- | --- |
| Hero | Name typewriter, cut-out portrait with a colour wipe, focus tags |
| About | A pinned, scroll-driven camera that moves between the intro, the portrait and the description |
| What I do | Three skill areas: Unity & XR, AI & Vision, Full-Stack & Edge |
| Career | Internships at IITM Pravartak and iGradAI Labs, plus education, on a scroll-drawn timeline |
| Work | Featured projects with illustrated covers; the full list lives at `/myworks` with category filters |
| Certificates | Credentials and highlights |
| Contact | Email, GitHub, LinkedIn, Instagram and a downloadable resume |

A full-screen menu gives numbered links to every section, with a preview image for each.

## Projects featured

- **VMARCH** · VR casualty care trainer based on the MARCH protocol
- **VR Knee Surgery** · surgical simulator with live joint-angle measurement
- **Aegis XR** · immersive VR rehabilitation system
- **Gesture-Controlled Lamp Lighting** · webcam hand tracking in Unity
- **[Thozhan](https://github.com/Charanbtech/Thozhan)** · offline Tanglish voice assistant
- **[IWI](https://github.com/Charanbtech/IWI-Intelligent-Wearable-Interfaces)** · gesture-to-speech wearable glove
- **Temporal Gesture Intelligence Engine** · bidirectional sign language framework
- **[PriceHawk](https://github.com/Charanbtech/PriceHawk)** · AI deal tracker and price forecasting
- **Telugu NLP Data Augmentation** · low-resource NER and POS pipeline
- **NavRakshak AI** · smart tourist safety system

## Tech stack

- **Framework:** React 18, TypeScript, Vite 5
- **Animation:** GSAP 3 with ScrollTrigger, Lenis smooth scrolling
- **Routing:** React Router
- **Hosting:** Vercel, with Vercel Analytics

Project covers are hand-coded SVG illustrations in `public/images/covers/`.

## Run it locally

Requires Node.js 18 or newer.

```bash
git clone https://github.com/Charanbtech/Portfolio.git
cd Portfolio
npm install
npm run dev
```

The dev server starts at http://localhost:5173/.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server, reachable on your local network |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
  config.ts          All site content: bio, experience, projects, skills, contact links
  components/        One component per section, styles in components/styles/
  components/utils/  Shared scroll and text-animation helpers
  pages/MyWorks.tsx  The full project list at /myworks
public/
  images/            Portraits and project covers
  resume.pdf
```

To change text, projects or links, edit `src/config.ts`; the sections read from it.

## Performance notes

- Smooth scrolling and animations run on a single clock, so scroll-linked motion stays in step with the page.
- Scroll effects animate only transform and opacity.
- Looping animations pause when their section is off screen.
- Motion is reduced for visitors who have reduced motion turned on.

## Contact

- Email: charanbsd25@gmail.com
- LinkedIn: [charanbsd25](https://www.linkedin.com/in/charanbsd25/)
- GitHub: [Charanbtech](https://github.com/Charanbtech)
