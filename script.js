
// Mobile Menu
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Current Year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Scroll Reveal Animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => {
  observer.observe(el);
});

// Typing Animation
const words = [
  "Digital Experiences",
  "Web Applications",
  "Creative Interfaces",
  "Modern Websites",
  "Full Stack Solutions"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typed = document.querySelector(".typed-word");

const typingSpeed = 50;
const deletingSpeed = 20;
const wordDelay = 1500;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typed.textContent = currentWord.substring(0, charIndex);

  let speed = isDeleting ? deletingSpeed : typingSpeed;

  if (!isDeleting && charIndex === currentWord.length) {
    speed = wordDelay;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 500;
  }

  setTimeout(typeEffect, speed);
}

if (typed) {
  typeEffect();
}
