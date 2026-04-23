// ===============================
// BURGER MENU TOGGLE
// ===============================
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

burger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  burger.classList.toggle("toggle");
});


// ===============================
// AUTO CLOSE MENU (MOBILE)
// ===============================
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    burger.classList.remove("toggle");
  });
});


// ===============================
// SCROLL ANIMATION (FADE-IN)
// ===============================
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.2
});

cards.forEach(card => {
  observer.observe(card);
});


// ===============================
// PAUSE ALL VIDEOS WHEN SCROLLING AWAY
// ===============================
const iframes = document.querySelectorAll("iframe");

window.addEventListener("scroll", () => {
  iframes.forEach(frame => {
    const rect = frame.getBoundingClientRect();

    // If video is out of view → reload to stop it
    if (rect.bottom < 0 || rect.top > window.innerHeight) {
      frame.src = frame.src;
    }
  });
});


// ===============================
// OPTIONAL: HOVER PLAY EFFECT (VISUAL)
// ===============================
cards.forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.classList.add("hovered");
  });

  card.addEventListener("mouseleave", () => {
    card.classList.remove("hovered");
  });
});


// ===============================
// SMOOTH SCROLL FOR CTA BUTTONS
// ===============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});