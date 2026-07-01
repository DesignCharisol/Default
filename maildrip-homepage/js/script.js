/* ==========================================================================
   MailDrip Homepage — script.js
   Vanilla JS, no dependencies. Responsibilities:
     1. Header shadow on scroll
     2. Dropdown navigation (hover on desktop, click/tap everywhere,
        Escape + outside-click to close, one open at a time)
     3. Mobile drawer
     4. FAQ accordion (accessible)
     5. Scroll-reveal (IntersectionObserver)
   ========================================================================== */

(function () {
  "use strict";

  var DESKTOP = window.matchMedia("(min-width: 901px)");

  /* ------------------------------------------------------------------
     1. Header shadow
  ------------------------------------------------------------------ */
  var header = document.getElementById("site-header");

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------
     2. Dropdown navigation
  ------------------------------------------------------------------ */
  var dropItems = Array.prototype.slice.call(
    document.querySelectorAll(".nav__item--drop")
  );

  function closeDrop(item) {
    item.classList.remove("is-open");
    item.querySelector(".nav__link").setAttribute("aria-expanded", "false");
  }
  function openDrop(item) {
    dropItems.forEach(function (other) {
      if (other !== item) closeDrop(other);
    });
    item.classList.add("is-open");
    item.querySelector(".nav__link").setAttribute("aria-expanded", "true");
  }
  function closeAllDrops() {
    dropItems.forEach(closeDrop);
  }

  dropItems.forEach(function (item) {
    var trigger = item.querySelector(".nav__link");

    // Click / tap toggles (works for touch, keyboard Enter/Space, mouse)
    trigger.addEventListener("click", function () {
      item.classList.contains("is-open") ? closeDrop(item) : openDrop(item);
    });

    // Hover-intent on desktop only
    item.addEventListener("mouseenter", function () {
      if (DESKTOP.matches) openDrop(item);
    });
    item.addEventListener("mouseleave", function () {
      if (DESKTOP.matches) closeDrop(item);
    });

    // Close when focus leaves the whole item (keyboard users)
    item.addEventListener("focusout", function (event) {
      if (DESKTOP.matches && !item.contains(event.relatedTarget)) {
        closeDrop(item);
      }
    });
  });

  // Outside click closes any open panel
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".nav__item--drop")) closeAllDrops();
  });

  /* ------------------------------------------------------------------
     3. Mobile drawer
  ------------------------------------------------------------------ */
  var navToggle = document.getElementById("nav-toggle");
  var navMenu = document.getElementById("nav-menu");

  navToggle.addEventListener("click", function () {
    var isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    if (!isOpen) closeAllDrops();
  });

  // Close drawer after choosing a real link (not a dropdown toggle)
  navMenu.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      closeAllDrops();
    }
  });

  // Escape closes drawer and dropdowns
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    closeAllDrops();
    if (navMenu.classList.contains("is-open")) {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.focus();
    }
  });

  /* ------------------------------------------------------------------
     4. FAQ accordion — one panel open at a time
  ------------------------------------------------------------------ */
  var accordionItems = Array.prototype.slice.call(
    document.querySelectorAll(".accordion__item")
  );

  accordionItems.forEach(function (item) {
    var trigger = item.querySelector(".accordion__trigger");

    trigger.addEventListener("click", function () {
      var isOpen = item.classList.contains("is-open");

      accordionItems.forEach(function (other) {
        other.classList.remove("is-open");
        other
          .querySelector(".accordion__trigger")
          .setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ------------------------------------------------------------------
     5. Scroll reveal
  ------------------------------------------------------------------ */
  var revealables = document.querySelectorAll(".reveal");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealables.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealables.forEach(function (el) { observer.observe(el); });
  }

  /* ------------------------------------------------------------------
     Footer year
  ------------------------------------------------------------------ */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
