# Goa Electronic Hub - Premium 3D Electronic Store Demo

A premium frontend-only 3D website built for a local electronics store. Designed with a light, soothing, and client-friendly aesthetic, featuring smooth scroll-driven animations and 3D product visualizers.

## Tech Stack
- React (Vite)
- Tailwind CSS
- Three.js & @react-three/fiber
- Framer Motion & GSAP
- Lenis (Smooth Scrolling)

## Features
- **Cinematic 3D Hero:** Scroll-driven camera rotation and abstract glassmorphic rendering.
- **Premium Aesthetics:** Light theme, soft shadows, pastel gradients, and minimal typography.
- **Smooth Animations:** Integrated with GSAP scroll triggers and Framer Motion reveals.
- **Interactive Product Details:** 360-degree OrbitControls for product inspection.
- **WhatsApp Integration:** Direct click-to-chat links with pre-filled enquiry messages.
- **Fully Responsive:** Optimized for both mobile and desktop.

## Setup Instructions

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Local Development
1. Clone the repository or navigate into the project directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`.

### Building for Production
To create a production-ready build, run:
```bash
npm run build
```
This will output optimized static files into the `dist` directory.

## Deployment on Vercel
This project is configured out-of-the-box for Vercel deployment.
1. Push your code to a GitHub repository.
2. Log in to your [Vercel account](https://vercel.com).
3. Click **Add New** > **Project** and import your repository.
4. Vercel will automatically detect `Vite` framework settings (`npm run build` and `dist` output folder).
5. Click **Deploy**.

## 3D Models and Assets
Note: The 3D assets implemented currently utilize high-quality abstract procedural geometry using `@react-three/drei` components (`RoundedBox`, `MeshTransmissionMaterial`) to simulate premium devices. For production, replace the `<AbstractDevice />` component imports in `src/three/` with actual loaded `.glb` models using `useGLTF`.

---
*Developed as a polished, agency-quality client demo.*
