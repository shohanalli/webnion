// Loader JS
window.addEventListener("load", function () {
  var loader = document.querySelector(".fullpage_loader");
  if (loader) {
    loader.style.transition = "opacity 1s ease";
    loader.style.opacity = 0;
    setTimeout(function () {
      loader.remove(); // Show the content after loader
    }, 1000); // Matches the "slow" fadeOut time (500ms)
  }
});

// ==== Sticky Menu ====
window.addEventListener("scroll", function () {
  let header = document.querySelector(".site-header");
  header.classList.toggle("scrolling", window.scrollY > 0);
});

// Sticky Header, Mobile Menu, and Search Bar Functionality
// =========== Search =============
const searchBlock = document.getElementById("search-block");
const infoMenuBlock = document.getElementById("info-menu-block");
const overlayBlock = document.querySelector(".overlay-block");
const btnOpenSearch = () => {
  searchBlock.style.transform = "translateY(0%)";
  overlayBlock.classList.remove("hidden");
};

const btnCloseSearch = () => {
  searchBlock.style.transform = "translateY(-100%)";
  overlayBlock.classList.add("hidden");
};

// =========== Overlay Menu =============
const closeUserEvent = () => {
  searchBlock.style.transform = "translateY(-100%)";
  infoMenuBlock.style.transform = "translateX(100%)";
  overlayBlock.classList.add("hidden");
};

//old header code
document.addEventListener("DOMContentLoaded", function () {
  // Sticky Header

  // ================= MOBILE MENU =================

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  let isOpen = false;

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      isOpen = !isOpen;
      if (isOpen) {
        mobileNav.classList.remove("hidden");
        mobileMenuBtn.innerHTML = '<i class="fas fa-times"></i>'; // close icon
      } else {
        mobileNav.classList.add("hidden");
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>'; // menu icon
      }
    });

    const dropdownBtns = document.querySelectorAll(".mobile-dropdown-btn");
    dropdownBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const dropdown = btn.nextElementSibling;
        dropdown.classList.toggle("hidden");
      });
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.add("hidden");
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        isOpen = false;
      });
    });
  }

  // ================= SEARCH BAR =================
  const searchTrigger = document.getElementById("searchTrigger");
  const searchBar = document.getElementById("searchBar");
  const closeSearch = document.getElementById("closeSearch");

  if (searchTrigger && searchBar && closeSearch) {
    searchTrigger.addEventListener("click", () => {
      searchBar.classList.remove("hidden");
      searchBar.classList.add("flex");
      document.body.classList.add("overflow-hidden");
      searchBar.querySelector("input").focus();
    });

    closeSearch.addEventListener("click", () => {
      searchBar.classList.add("hidden");
      searchBar.classList.remove("flex");
      document.body.classList.remove("overflow-hidden");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && searchBar.classList.contains("flex")) {
        closeSearch.click();
      }
    });
  }

  //Project Slider
  if (window.Swiper) {
    new Swiper(".project__slider", {
      loop: true,
      freeMode: true, // continuous flow, no snapping
      freeModeMomentum: false,
      slidesPerView: 4,
      spaceBetween: 28,

      autoplay: {
        delay: 0, // no waiting between slides
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
      },

      speed: 9000, // smoother + slower = premium vibe
      allowTouchMove: true,

      breakpoints: {
        320: { slidesPerView: 1, spaceBetween: 14 },
        576: { slidesPerView: 1.4, spaceBetween: 18 },
        768: { slidesPerView: 2, spaceBetween: 20 },
        1024: { slidesPerView: 3, spaceBetween: 24 },
        1280: { slidesPerView: 4, spaceBetween: 28 },
      },
    });



    // Partner Slider
    new Swiper(".partner__slider", {
      slidesPerView: 2,
      spaceBetween: 30,
      loop: true,
      keyboard: {
        enabled: true,
      },
      autoplay: {
        delay: 2000,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: ".partner__slider-next",
        prevEl: ".partner__slider-prev",
      },
      breakpoints: {
        576: {
          slidesPerView: 3,
        },
        768: {
          slidesPerView: 4,
        },
        992: {
          slidesPerView: 5,
        },
        1200: {
          slidesPerView: 6,
        },
        1400: {
          slidesPerView: 7,
        },
      },
    });

    // riview Slider
    new Swiper(".review__slider", {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      keyboard: {
        enabled: true,
      },
      autoplay: {
        delay: 2000,
        disableOnInteraction: false,
      },
      breakpoints: {
        576: {
          slidesPerView: 1,
        },
        768: {
          slidesPerView: 2,
        },
        992: {
          slidesPerView: 2,
        },
        1200: {
          slidesPerView: 3,
        },
      },
    });

    // Testimonial Slider
    new Swiper(".testimonial__slider", {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      keyboard: {
        enabled: true,
      },
      autoplay: {
        delay: 2000,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: ".testimonial__slider-next",
        prevEl: ".testimonial__slider-prev",
      },
    });
  } else {
    console.error("Swiper is not loaded.");
  }
});

//accordion
document.addEventListener("DOMContentLoaded", function () {
  const accordionHeaders = document.querySelectorAll("[data-accordion]");

  accordionHeaders.forEach((header) => {
    header.addEventListener("click", function () {
      const targetId = this.getAttribute("data-accordion");
      const targetContent = document.querySelector(
        `[data-content="${targetId}"]`,
      );
      const targetIcon = this.querySelector(".accordion__icon");
      const targetItem = this.closest(".accordion__item");

      // Close all other accordion items
      accordionHeaders.forEach((otherHeader) => {
        if (otherHeader !== this) {
          const otherId = otherHeader.getAttribute("data-accordion");
          const otherContent = document.querySelector(
            `[data-content="${otherId}"]`,
          );
          const otherIcon = otherHeader.querySelector(".accordion__icon");
          const otherItem = otherHeader.closest(".accordion__item");

          otherContent.style.maxHeight = "0";
          otherIcon.style.transform = "rotate(0deg)";
          otherItem.classList.remove("accordion__item--active");
        }
      });

      // Toggle current accordion item
      if (targetItem.classList.contains("accordion__item--active")) {
        targetContent.style.maxHeight = "0";
        targetIcon.style.transform = "rotate(0deg)";
        targetItem.classList.remove("accordion__item--active");
      } else {
        targetContent.style.maxHeight = targetContent.scrollHeight + "px";
        targetIcon.style.transform = "rotate(45deg)";
        targetItem.classList.add("accordion__item--active");
      }
    });
  });
});

const faqHeaders = document.querySelectorAll(".faq-header");

faqHeaders.forEach((header) => {
  header.addEventListener("click", () => {
    const body = header.nextElementSibling;
    const icon = header.querySelector("svg");

    // Toggle body visibility
    body.classList.toggle("hidden");

    // Toggle icon rotation
    icon.classList.toggle("rotate-180");

    // Optional: Close other open FAQs
    faqHeaders.forEach((otherHeader) => {
      if (otherHeader !== header) {
        otherHeader.nextElementSibling.classList.add("hidden");
        otherHeader.querySelector("svg").classList.remove("rotate-180");
      }
    });
  });
});

// banner gsap animation
gsap.registerPlugin(ScrollTrigger);

// Timeline linked with scrollTrigger
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".hero-section", // full hero wrapper class
    start: "top 80%",
    toggleActions: "play reverse play reverse",
  },
  defaults: { ease: "power3.out", duration: 1 },
});

// Subtitle fade from top
tl.from(".hero-subtitle", {
  y: -40,
  opacity: 0,
  toggleActions: "play reverse play reverse",
})

  // Text reveal clip effect
  .from(
    ".hero-title",
    {
      opacity: 0,
      clipPath: "inset(0 0 100% 0)",
      duration: 1.2,
    },
    "-=0.5",
  )

  // Description fade up
  .from(
    ".hero-desc",
    {
      y: 40,
      opacity: 0,
    },
    "-=0.6",
  );

// Parallax background effect
gsap.to("section", {
  backgroundPosition: "50% 20%",
  ease: "none",
  scrollTrigger: {
    trigger: "section",
    start: "top top",
    scrub: 2,
    toggleActions: "play reverse play reverse",
  },
});

// feature gsap animation
gsap.registerPlugin(ScrollTrigger);

gsap.from(".feature-item", {
  scrollTrigger: {
    trigger: ".feature-item",
    start: "top 85%",
    toggleActions: "play reverse play reverse",
  },
  opacity: 0,
  y: 80,
  scale: 0.9,
  duration: 1,
  ease: "power3.out",
  stagger: 0.2,
});

// service gsap animtion
gsap.registerPlugin(ScrollTrigger);

// Animate service items on scroll
gsap.from(".service-item", {
  scrollTrigger: {
    trigger: ".service-item",
    start: "top 85%", // trigger when item enters viewport
    toggleActions: "play reverse play reverse",
  },
  opacity: 0,
  y: 50,
  scale: 0.95,
  duration: 1,
  ease: "power3.out",
  stagger: 0.2,
});

// section header animtion
gsap.registerPlugin(ScrollTrigger);

const headers = document.querySelectorAll(".section-header");

headers.forEach((header) => {
  gsap.from(header.children, {
    opacity: 0,
    y: 40,
    duration: 1,
    stagger: 0.15,
    ease: "power3.out",
    scrollTrigger: {
      trigger: header,
      start: "top 80%",
      toggleActions: "restart none none reset",
      // once: false = repeat allowed
      once: false,
    },
  });
});

gsap.registerPlugin(ScrollTrigger);

gsap.from(".gsap-section span", {
  opacity: 0,
  y: 30,
  duration: 0.8,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".gsap-section",
    start: "top 80%",
  },
});

gsap.from(".gsap-section h2", {
  opacity: 0,
  scale: 0.9,
  duration: 0.9,
  ease: "power3.out",
  delay: 0.2,
  scrollTrigger: {
    trigger: ".gsap-section",
    start: "top 80%",
  },
});

gsap.from(".gsap-section p", {
  opacity: 0,
  y: 20,
  duration: 0.9,
  ease: "power3.out",
  delay: 0.35,
  scrollTrigger: {
    trigger: ".gsap-section",
    start: "top 80%",
  },
});

// crm
gsap.registerPlugin(ScrollTrigger);

// Text Animation
gsap.from(".crm-content", {
  scrollTrigger: {
    trigger: ".crm-content",
    start: "top 80%",
    toggleActions: "play reverse play reverse",
  },
  y: 50,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out",
  stagger: 0.1,
});

// List items animation (fancy stagger)
gsap.from(".crm-content ul li", {
  scrollTrigger: {
    trigger: ".crm-content ul",
    start: "top 85%",
    toggleActions: "play reverse play reverse",
  },
  x: -30,
  opacity: 0,
  duration: 0.8,
  ease: "power3.out",
  stagger: 0.15,
});

// Image Animation
gsap.from(".crm-content + div img", {
  scrollTrigger: {
    trigger: ".crm-content + div img",
    start: "top 80%",
    toggleActions: "play reverse play reverse",
  },
  x: 50,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out",
});

// review
gsap.registerPlugin(ScrollTrigger);

gsap.from(".review__slider .swiper-slide", {
  opacity: 0,
  y: 35,
  scale: 0.95,
  duration: 1.1, // speed increased (smooth + premium)
  stagger: 0.28,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".review__slider",
    start: "top 85%",
    toggleActions: "play reverse play reverse",
  },
});

// pricing
gsap.registerPlugin(ScrollTrigger);

gsap.from(".pricing-section .pricing-card", {
  opacity: 0,
  y: 90,

  duration: 1.1,
  stagger: 0.28,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".pricing-section",
    start: "top 85%",
    toggleActions: "play reverse play reverse",
  },
});

//faq
gsap.registerPlugin(ScrollTrigger);

gsap.from(".faq-item", {
  opacity: 0,
  y: 40,
  scale: 0.96,
  duration: 1.15,
  stagger: 0.22,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".faq-item",
    start: "top 85%",
    toggleActions: "play reverse play reverse",
  },
});

//contact
gsap.registerPlugin(ScrollTrigger);

// Contact Card Animation
gsap.from(".contact-card", {
  opacity: 0,
  y: 50,
  scale: 0.92,
  duration: 1.15,
  ease: "power3.out",
  stagger: 0.18,
  scrollTrigger: {
    trigger: ".contact-card",
    start: "top 85%",
    toggleActions: "play reverse play reverse",
  },
});

// blog
gsap.registerPlugin(ScrollTrigger);

// Select all blog cards
const blogCards = document.querySelectorAll(".blog-card");

// Animate cards on scroll
gsap.from(blogCards, {
  opacity: 0,
  y: 40,
  scale: 0.95,
  duration: 1.1,
  ease: "power3.out",
  stagger: 0.2,
  scrollTrigger: {
    trigger: blogCards[0], // start when first card enters viewport
    start: "top 85%",
    toggleActions: "play reverse play reverse",
  },
});

// contact
gsap.registerPlugin(ScrollTrigger);

// Animate left content in layers
gsap.from(".contact-badge", {
  opacity: 0,
  y: -20,
  duration: 0.8,
  ease: "power3.out",
  scrollTrigger: { trigger: ".contact-left", start: "top 85%" },
});

gsap.from(".contact-heading", {
  opacity: 0,
  y: -30,
  duration: 1,
  delay: 0.2,
  ease: "power3.out",
  scrollTrigger: { trigger: ".contact-left", start: "top 85%" },
});

gsap.from(".contact-bullets li", {
  opacity: 0,
  x: -40,
  duration: 0.8,
  stagger: 0.2,
  ease: "power3.out",
  scrollTrigger: { trigger: ".contact-left", start: "top 85%" },
});

gsap.from(".contact-profile", {
  opacity: 0,
  y: 20,
  scale: 0.95,
  duration: 1,
  delay: 0.6,
  ease: "power3.out",
  scrollTrigger: { trigger: ".contact-left", start: "top 85%" },
});

// Animate right form container
gsap.from(".contact-right", {
  opacity: 0,
  x: 50,
  scale: 0.95,
  duration: 1.2,
  ease: "power3.out",
  scrollTrigger: { trigger: ".contact-right", start: "top 85%" },
});

// Animate each form element staggered
const formElems = document.querySelectorAll(
  ".contact-right input, .contact-right textarea, .contact-right button, .contact-right .budget-buttons",
);

gsap.from(formElems, {
  opacity: 0,
  y: 20,
  scale: 0.95,
  stagger: 0.15,
  duration: 0.8,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".contact-right",
    start: "top 80%",
  },
});

//footer
gsap.registerPlugin(ScrollTrigger);

// Animate footer columns
gsap.from("#footer .footer-item", {
  opacity: 0,
  y: 50,
  duration: 1,
  stagger: 0.2,
  ease: "power3.out",
  scrollTrigger: {
    trigger: "#footer .footer__top",
    start: "top 90%",
    toggleActions: "play reverse play reverse",
  },
});

// Animate newsletter form
gsap.from("#footer .footer-form", {
  opacity: 0,
  y: 50,
  duration: 1,
  delay: 0.4,
  ease: "power3.out",
  scrollTrigger: {
    trigger: "#footer .footer-form",
    start: "top 95%",
    toggleActions: "play reverse play reverse",
  },
});

// Animate social icons
gsap.from("#footer .footer-social a", {
  opacity: 0,
  y: 20,
  duration: 0.8,
  stagger: 0.15,
  ease: "back.out(1.5)",
  scrollTrigger: {
    trigger: "#footer .footer-social",
    start: "top 95%",
    toggleActions: "play reverse play reverse",
  },
});
