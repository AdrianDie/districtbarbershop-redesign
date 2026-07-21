// Ekte anmeldelser hentet fra Google-anmeldelser og Timma-booking for District Barbershop
const REVIEWS = [
  {
    name: "Mustafa",
    quote: "Desidert beste frisør i Oslo, fikk den beste herreklipp. Anbefales på det sterkeste."
  },
  {
    name: "Simon B.",
    quote: "Super professional barber, did a great job on my beard and my hair as well. These guys go the extra mile, highly recommend it!"
  },
  {
    name: "Benjamin M.",
    quote: "Svært ryddig, strukturert og profesjonell. Han tar seg tid til å forstå hva jeg ønsker, og leverer alltid med høy presisjon og kvalitet."
  },
  {
    name: "Daniel T.",
    quote: "Veldig fornøyd med klippen. God service, hyggelig å prate med og utfører klippen på en særdeles god måte."
  },
  {
    name: "Hans Eric S.",
    quote: "Perfect fade, nice vibes. Recomended!!"
  },
  {
    name: "Ole K.",
    quote: "Beste på løkka."
  }
];

function renderReviews() {
  const grid = document.getElementById("reviewsGrid");
  if (!grid) return;
  grid.innerHTML = REVIEWS.map(r => `
    <div class="review-card reveal">
      <div class="review-stars">★★★★★</div>
      <p class="review-quote">"${r.quote}"</p>
      <div class="review-name">${r.name}</div>
    </div>
  `).join("");
}

function setupHeroVideo() {
  const btn = document.getElementById("heroVideoBtn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const wrapper = btn.parentElement;
    wrapper.innerHTML = `
      <video controls autoplay playsinline preload="none" poster="assets/video-poster.png">
        <source src="assets/hero-video.mp4" type="video/mp4">
      </video>
    `;
  });
}

function setupMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const close = document.getElementById("menuClose");
  const menu = document.getElementById("mobileMenu");
  if (!toggle || !menu) return;

  const open = () => {
    menu.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
  };
  const shut = () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", open);
  close.addEventListener("click", shut);
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", shut));
}

function setupReveal() {
  const targets = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || typeof gsap === "undefined") {
    targets.forEach(el => { el.style.opacity = 1; el.style.transform = "none"; });
    return;
  }

  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  targets.forEach((el, i) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: "expo.out",
      delay: (i % 4) * 0.06,
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true
      }
    });
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());
}

function setupHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const onScroll = () => {
    header.style.background = window.scrollY > 20
      ? "rgba(13, 13, 13, 0.92)"
      : "rgba(13, 13, 13, 0.72)";
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

document.addEventListener("DOMContentLoaded", () => {
  renderReviews();
  setupHeroVideo();
  setupMobileMenu();
  setupReveal();
  setupHeaderScroll();
});
