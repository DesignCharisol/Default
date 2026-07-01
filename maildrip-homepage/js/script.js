/* ==========================================================================
   MailDrip Homepage — script.js
   Minimal, dependency-free. Four responsibilities:
     1. Header shadow on scroll
     2. Mobile navigation drawer
     3. FAQ accordion (accessible)
     4. Scroll-reveal animations (IntersectionObserver)
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------
     1. Header — add a shadow once the page is scrolled
  ------------------------------------------------------------------ */
  const header = document.getElementById("site-header");

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------
     2. Mobile navigation drawer
  ------------------------------------------------------------------ */
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  // Close the drawer when a link inside it is used
  navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Close the drawer on Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.focus();
    }
  });

  /* ------------------------------------------------------------------
     3. FAQ accordion
        - one panel open at a time
        - state carried on aria-expanded + .is-open
  ------------------------------------------------------------------ */
  const accordionItems = document.querySelectorAll(".accordion__item");

  accordionItems.forEach((item) => {
    const trigger = item.querySelector(".accordion__trigger");

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");

      // Close any other open panel first
      accordionItems.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".accordion__trigger").setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ------------------------------------------------------------------
     4. Scroll-reveal
        Elements with .reveal fade/slide in the first time they enter
        the viewport. Falls back to visible-by-default when
        IntersectionObserver is unavailable or reduced motion is set.
  ------------------------------------------------------------------ */
  const revealables = document.querySelectorAll(".reveal");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || prefersReducedMotion) {
    revealables.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealables.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------
     Footer year
  ------------------------------------------------------------------ */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
