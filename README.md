# Interactive 3D Swipe Slider

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/interactive-3d-swipe-slider/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A complete runnable recreation of the 11.07-second screen recording.

## Slides visible in the video

1. **Creative** — purple gradient, "Transform your ideas into stunning digital experiences."
2. **Design** — pink/red gradient, "Create modern interfaces with smooth animations and meaningful interactions."
3. **Technology** — blue gradient, "Powerful technology bringing your digital products to life."
4. **Innovation** — green gradient, "Push boundaries with creative ideas, innovation and technology."
5. **Experience** — orange/red gradient, "Every interaction should feel smooth, natural and memorable."

## CSS extracted from the visible screen

The code panel clearly shows the slider container declarations below (minor whitespace normalized):

```css
.slider {
  position: relative;
  width: min(1100px, 94vw);
  height: min(680px, 86vh);
  min-height: 500px;
  border-radius: 32px;
  overflow: hidden;
  background: #111827;
  box-shadow:
    0 40px 100px rgba(0,0,0,.55),
    inset 0 0 0 1px rgba(255,255,255,.08);
  perspective: 1400px;
  isolation: isolate;
  user-select: none;
  touch-action: pan-y;
}
```

## Functionality reconstructed

- Five colour-gradient feature cards.
- 3D perspective and side-card depth / rotation.
- Automatic slide progression.
- Previous / next buttons.
- Pagination dots.
- Touch swipe and mouse drag.
- Keyboard arrow navigation.
- Pauses autoplay while hovered or dragged.
- Responsive layout and reduced-motion support.

## Run locally

No dependencies or build step required.

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Project structure

```text
interactive-3d-swipe-slider/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Accuracy note

The title, five slide names, visible descriptions, colours, slider dimensions, shadow, perspective and interaction cues are read from the recording. The full slide markup, CSS transforms, controls, swipe handling and autoplay are a working reconstruction, not the original creator's verbatim source repository.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
