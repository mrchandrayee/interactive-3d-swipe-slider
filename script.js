const slider = document.querySelector("#slider");
const slides = [...document.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".dot")];
const prev = document.querySelector("#prev");
const next = document.querySelector("#next");

let current = 0;
let startX = 0;
let pointerDown = false;
let autoplayId = null;
const AUTOPLAY_MS = 2600;

function render() {
  slides.forEach((slide, index) => {
    slide.classList.remove("active", "before", "after", "far");
    const delta = (index - current + slides.length) % slides.length;
    if (delta === 0) slide.classList.add("active");
    else if (delta === 1) slide.classList.add("after");
    else if (delta === slides.length - 1) slide.classList.add("before");
    else slide.classList.add("far");
    slide.setAttribute("aria-hidden", String(delta !== 0));
  });

  dots.forEach((dot, index) => {
    const active = index === current;
    dot.classList.toggle("active", active);
    dot.setAttribute("aria-current", active ? "true" : "false");
  });
}

function goTo(index) {
  current = (index + slides.length) % slides.length;
  render();
}

function nextSlide() { goTo(current + 1); }
function prevSlide() { goTo(current - 1); }

function stopAutoplay() {
  if (autoplayId !== null) {
    window.clearInterval(autoplayId);
    autoplayId = null;
  }
}
function startAutoplay() {
  stopAutoplay();
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    autoplayId = window.setInterval(nextSlide, AUTOPLAY_MS);
  }
}

next.addEventListener("click", () => { nextSlide(); startAutoplay(); });
prev.addEventListener("click", () => { prevSlide(); startAutoplay(); });
dots.forEach((dot, index) => dot.addEventListener("click", () => {
  goTo(index);
  startAutoplay();
}));

slider.addEventListener("pointerdown", (event) => {
  if (event.target.closest("button, a")) return;
  pointerDown = true;
  startX = event.clientX;
  slider.setPointerCapture?.(event.pointerId);
  stopAutoplay();
});
slider.addEventListener("pointerup", (event) => {
  if (!pointerDown) return;
  pointerDown = false;
  const distance = event.clientX - startX;
  if (Math.abs(distance) > 45) distance < 0 ? nextSlide() : prevSlide();
  startAutoplay();
});
slider.addEventListener("pointercancel", () => {
  pointerDown = false;
  startAutoplay();
});
slider.addEventListener("mouseenter", stopAutoplay);
slider.addEventListener("mouseleave", startAutoplay);
slider.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") nextSlide();
  if (event.key === "ArrowLeft") prevSlide();
});

render();
startAutoplay();
