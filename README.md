# Vayana Kriti — Digital Saree Catalogue

**THREADS • STORIES • INDIA**  
*Exploring. Celebrating. Preserving.*

A strictly frontend luxury Indian saree editorial showcase and digital catalogue built with React, TypeScript, Vite, Tailwind CSS, Motion for React (`motion/react`), Lenis smooth scrolling, Swiper.js, and Lucide icons.

---

## Tech Stack

- **React 19 + TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **Motion for React (`motion/react`)**
- **Lenis** smooth desktop scrolling
- **React Router DOM v7**
- **Swiper.js** touch carousels
- **Lucide React** icons

---

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Typecheck only:

```bash
npm run typecheck
```

---

## Customizing Brand & Catalogue Data

1. **Instagram Handle & Brand Links**  
   Edit `src/config/brand.ts` and replace `YOUR_INSTAGRAM_HANDLE` with the official Vayana Kriti Instagram username, profile URL, and `https://ig.me/m/<USERNAME>` DM link.

2. **Products & Collections**  
   Edit `src/data/products.ts` and `src/data/collections.ts` to update product names, codes, prices, fabrics, descriptions, and imagery.

3. **Photography**  
   Editorial photography assets live in `src/assets/images/` and are mapped cleanly in `src/data/media.ts`.
