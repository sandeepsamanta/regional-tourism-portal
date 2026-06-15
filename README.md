# Explore Bengal — Interactive Multi-Page Tourism Platform

A premium, fully responsive, multi-page web application designed to showcase regional tourism while providing users with functional digital tools like a dynamic client-side itinerary generator and validated booking portals. Built entirely using vanilla modern web technologies to demonstrate robust architectural foundations without the overhead of heavy frameworks.


## 📸 Key Interfaces & Visual Walkthrough

### 1. Immersive Home Hub (`index.html`)
The landing page establishes the visual design token system of the platform. It features a cinematic, fluid hero banner, structured cultural overviews, and interactive preview cards for top destinations.

<p align="center">
  <img src="assets/screenshots/home-desktop.png" alt="Desktop Landing Page Hub" width="800">
  <br>
</p>

### 2. Fluid Destinations Grid & Overlays (`destinations.html`)
Built entirely using a two-dimensional layout engine, this page showcases regional spots in a beautiful masonry style. Clicking any card intercepts default behavior to launch an optimized modal layout without page shifting.

<p align="center">
  <img src="assets/screenshots/destinations-grid.png" alt="Destinations Grid View" width="49%">
  
  <br>
  
</p>

### 3. Dynamic Smart Itinerary Engine (`planner.html`)
The core logical component of the platform. It acts as an in-browser dashboard app where users match duration bounds and vacation style checkboxes to instantly trigger array filtering models.

<p align="center">
  <img src="assets/screenshots/itinerary-planner.png" alt="Dynamic Filtering Walkthrough" width="800">
  <br>
  
</p>

### 4. Validated Booking Desk (`contact.html`)
A robust communication channel enforcing input integrity. The interface provides real-time state changes and explicit error indicators for bad formatting models before transmission.

<p align="center">
  <img src="assets/screenshots/booking-validation.png" alt="Form Validation Interface States" width="600">
  <br>
  
</p>

---

## 🛠️ Technical Highlights & Engineering Focus

This project was engineered to demonstrate core frontend proficiency, clean coding practices, and an advanced understanding of the browser environment:

* **Advanced Layout Engines:** Heavily leverages **CSS Grid** for complex, dynamic layouts (Destination cards) and **Flexbox** for linear content distributions (Navigation systems, structural forms), eliminating framework dependencies.
* **State Management & Data Flow:** Implements pure, asynchronous client-side algorithms to handle complex filtering criteria within the planner interface without requiring page refreshes.
* **Stateful UI Controls:** Handles uniform cross-page navigation continuity, persistence layer checks via `LocalStorage`, active view highlighting, and robust error prevention schemas on input models.
* **Architecture & Performance:** Structured meticulously around high-end semantic HTML5 schemas to enhance structural accessibility and SEO indices. Optimized for high Google Lighthouse performance scores.

---

## 📂 Project Architecture

```text
├── index.html               # Application Landing Hub
├── destinations.html        # Interactive Destination Showcase
├── planner.html             # Dynamic Custom Itinerary Engine
├── contact.html             # Form Validated Booking Channel
├── css/
│   ├── global.css           # Design Tokens, Shared Typography, Shared Layouts (Navbar/Footer)
│   ├── home.css             # Modular Styles for Landing Page
│   ├── destinations.css     # Grid Layout Rules & Modal Triggers
│   ├── planner.css          # Dynamic List Elements & State Selectors
│   └── contact.css          # Form Validation States & Interactive Inputs
├── js/
│   ├── main.js              # Global Controls (Mobile Navigation, Theme Control)
│   ├── planner.js           # Dynamic Logic & Filter Arrays for Itinerary Engine
│   └── validation.js        # Regex Client-Side Form Evaluation Rules
└── assets/
    ├── screenshots/         # UI Walkthrough Images and Media Assets
    ├── images/              # Compressed Web-Optimized Visual Media
    └── icons/               # Inline Vector Asset Elements (SVGs)