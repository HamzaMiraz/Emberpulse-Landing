# EmberPulse – SMM Panel Landing Page

Landing page built from the Inforisen frontend intern task Figma design.

## Tech stack

- **React 19** + **Vite**
- **Framer Motion** for scroll reveals, the tab/accordion transitions, the sliders and the parallax hero
- Plain CSS (one stylesheet, CSS variables for the design tokens)
- Fonts: Geist, Geist Mono, Poetsen One, Inter (Google Fonts)

## Features

- Layout follows the 1920px Figma frame, scaled into a 1400px content container
- Fully responsive: desktop, tablet (≤1100px / ≤900px) and mobile (≤640px)
- Sticky glass header with a mobile burger menu
- Animated stat counters (count up when they scroll into view)
- Platform tabs in the services section switch the content with a slide transition
- Floating payment logos on the orbit rings
- Key features slider with prev/next and dots (cards per view change with the screen size)
- Accordions for "Who can benefit" and the FAQ
- Auto-playing testimonial carousel with a clickable progress bar (pauses on hover)
- Countries timeline that draws itself on scroll
- Hover effects on every card and button, a scroll progress bar, and support for `prefers-reduced-motion`

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/   one file per page area (Header, Hero, Services, Features, Social, Footer...)
  data.js       all the text content and lists
  index.css     styles + responsive breakpoints
public/images/  images exported from the Figma file
```
