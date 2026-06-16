<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Snowflakes-Balloons 
Welcome to the Atmospheric Environmental Sequence Suite — a playful frontend experiment built as part of Day 1 of the 5-Day AI Agent Course.

This project was created using Google AI Studio, where I explored the power of prompt engineering to design and build an interactive application entirely through natural language instructions. Instead of manually crafting every component from scratch, I collaborated with AI as a coding partner to transform ideas into a working product.

This application simulates real-time particles to overlay gorgeous physical atmospheric occurrences—crystalline snow structures and buoyant helium balloons—directly onto your terminal display on request. The result is a visually immersive simulation featuring elegant falling snowflakes and floating balloons, powered by modern frontend technologies including React, Tailwind CSS, and animation-driven particle systems.

This project highlights how AI-assisted development can accelerate creativity, rapid prototyping, and software engineering workflows—demonstrating that with the right prompts, imagination can quickly become an interactive experience.

## 🎨 Design & Aesthetic Overview
The suite utilizes an Immersive UI Space Theme styled to fit the tone of advanced meteorological instrumentation:

The Cosmic Canvas: Standard renders are cast against deep velvet backgrounds with light-blue and violet glowing radial blurs, giving the application structural depth.

Atmospheric Grids: A subtle retro-tech matrix aligns behind active layers to track trajectories elegantly.

Aesthetic Pairings: Headings pair ultra-lightweight geometric displays with high-contrast monospace parameters, creating a balanced rhythm.

Backdrop Controls: Users can shift between three pre-calculated lighting states: Daylight, Slate Dusk, and Deep Space (Midnight) to change luminescence dynamically.

##  🧪 System Capabilities
1. Medium-Density Crystalline Descent (Snowflakes)   
Pre-calculated Density: Spawns an elegant cascade of exactly 48 medium-sized crystal snowflakes scattered across the workspace width.
Gravity Vectors: Fall paths drift downwards while simulating changing horizontal wind currents through dynamic sway algorithms.
Simulated Rotation: Each particle spins on its central axis with a unique rotation coefficient.
Duration: Runs on a high-precision countdown timer lasting exactly 5.0 seconds.

2. Buoyant Aerodynamic Lift (Balloons)
Pre-calculated Density: Launches 24 helium-gas ovals of medium size.
Upward Trajectories: Rallies from the floor to the top boundary, using custom vector sways to mimic lightweight helium floatation.
3D Gradient Depth: Rendered using complex multi-point vector paths featuring specular shine reflection caps.
Glossy Palettes: Includes random selections from sophisticated primary colors (Burgundy, Forest Emerald, Royal Indigo Blue, Warm Amethyst Rose, and Amber Gold).
Duration: Operates on a synchronous lift timer lasting exactly 5.0 seconds.

## 🛠️ Interactive Diagnostics Dashboard
Double Trigger Panels: Minimalist, responsive buttons styled as premium control switches. Includes active-state identifiers, pulsing status indicators, and hover-triggered accent glows.

Interactive Telemetry monitor:
Displays a live running countdown (down to the nearest 0.1 second).
Automatically updates a progress bar synchronized with particle physics equations.
Includes a Stop / Terminate button to clear physical layers, reset timers, and wipe standard particle states cleanly.

Persistent Analytics: Keeps running lifetime counts of all spawned particle assets, synchronized securely via client-side local storage.

Emission Journal: Keeps a historical ledger of the last 4 triggered events complete with custom timestamp entries and exact emission summaries.

Reset Capability: Includes clear options to wipe recorded local storage data safely at any time.

## 🚀 Technical Overview & Performance
WebGL & GPU Acceleration: Layout transitions and displacement translation paths utilize hardware acceleration to guarantee fluid rendering at approximately 60 FPS on both desktop and mobile devices.

Modular Codebase: Handled across standalone modules using clean typescript contracts, custom SVG icons, and standard named parameters to avoid runtime errors on any viewport resolution.


# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/78d7cf72-cf9e-42f8-9d4f-2b007bdc83ba

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
