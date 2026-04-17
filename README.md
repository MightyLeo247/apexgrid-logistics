# ApexGrid Logistics | Front-End Architecture

**Live Demo:** [Click here to view live website](https://mightyleo247.github.io/apexgrid-logistics/)

## Overview
ApexGrid is a fully responsive, single-page logistics platform designed to demonstrate modern front-end architecture without reliance on heavy frameworks. The goal was to build a highly optimized, accessible, and scalable web interface tailored for the freight and delivery industry.

## Technical Stack
* **HTML5:** Semantic structure for accessibility and SEO.
* **CSS3:** Custom variable system, CSS Grid/Flexbox, and fluid typography (`clamp()`).
* **Vanilla JavaScript (ES6+):** DOM manipulation, asynchronous state simulation, and dynamic calculations.
* **Deployment:** GitHub Pages

## Core Engineering Features

### 1. Dynamic Freight Calculator
Engineered a JavaScript-based pricing engine that captures user inputs (weight, distance, service tier), processes the algorithmic logic, and dynamically updates the DOM with formatted currency (via the `Intl.NumberFormat` API) without triggering a page reload.

### 2. Scalable Design System
Instead of hardcoding styles, the project utilizes a strict CSS variable root (`:root`). This ensures UI consistency across the minimalist, corporate aesthetic (deep blues, crisp whites) and makes future theme implementations (like dark mode) seamless. 

### 3. Asynchronous Tracking Simulation
Developed a functional tracking UI that intercepts form submission, prevents default browser behavior, handles user input validation, and utilizes `setTimeout` to simulate network latency and asynchronous API loading states.

### 4. Hardware-Accelerated Animations
Implemented the `IntersectionObserver` API for scroll-triggered metric counters. This ensures JavaScript only executes when elements enter the viewport, optimizing browser performance and memory usage.

## Responsive Strategy
The layout shifts fluidly from a multi-column desktop grid to a mobile-optimized stacked view using modern CSS Grid auto-fitting, paired with a custom JavaScript-toggled mobile navigation menu.

## How to Run Locally
1. Clone the repository: git clone https://github.com/MightyLeo247/apexgrid-logistics.git
2. Open the directory: `cd apexgrid-logistics`
3. Launch with a local server (e.g., VS Code Live Server) to prevent local CORS restrictions on standard file protocols.

