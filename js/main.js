/* ==========================================================================
   babybot — shared interactions
   - Mobile hamburger toggle
   - Event dropdown (hover on desktop via CSS; click/keyboard here)
   - Carousels (one item at a time, arrows + dots, no auto-advance)
   No frameworks. Vanilla JS only.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------- Mobile nav toggle ---------------- */
  var navToggle = document.querySelector(".nav-toggle");
  var primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var open = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    // Close the mobile menu when a real link is followed
    primaryNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------------- Event dropdown ---------------- */
  var mqMobile = window.matchMedia("(max-width: 860px)");

  document.querySelectorAll(".dropdown-toggle").forEach(function (toggle) {
    toggle.addEventListener("click", function (e) {
      e.preventDefault();
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      closeAllDropdowns();
      toggle.setAttribute("aria-expanded", String(!expanded));
    });
  });

  // Click outside closes any open dropdown (desktop)
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-dropdown")) closeAllDropdowns();
  });

  // Escape closes dropdowns + mobile nav
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAllDropdowns();
      if (primaryNav && primaryNav.classList.contains("open")) {
        primaryNav.classList.remove("open");
        if (navToggle) {
          navToggle.setAttribute("aria-expanded", "false");
          navToggle.focus();
        }
      }
    }
  });

  function closeAllDropdowns() {
    document.querySelectorAll('.dropdown-toggle[aria-expanded="true"]').forEach(function (t) {
      t.setAttribute("aria-expanded", "false");
    });
  }

  /* ---------------- Carousels ---------------- */
  document.querySelectorAll("[data-carousel]").forEach(initCarousel);

  function initCarousel(root) {
    var track = root.querySelector(".carousel-track");
    var slides = Array.prototype.slice.call(root.querySelectorAll(".carousel-slide"));
    var prevBtn = root.querySelector(".carousel-arrow.prev");
    var nextBtn = root.querySelector(".carousel-arrow.next");
    var dotsWrap = root.querySelector(".carousel-dots");
    if (!track || slides.length === 0) return;

    var index = 0;
    var label = root.getAttribute("data-label") || "item";

    // Build dot indicators
    var dots = [];
    if (dotsWrap) {
      slides.forEach(function (_, i) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("role", "tab");
        dot.setAttribute("aria-label", "Show " + label + " " + (i + 1));
        dot.addEventListener("click", function () { goTo(i); });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = "translateX(" + (-index * 100) + "%)";
      slides.forEach(function (s, n) {
        s.setAttribute("aria-hidden", String(n !== index));
      });
      dots.forEach(function (d, n) {
        d.setAttribute("aria-selected", String(n === index));
      });
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { goTo(index - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goTo(index + 1); });

    // Keyboard arrows when the carousel has focus
    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { goTo(index - 1); }
      else if (e.key === "ArrowRight") { goTo(index + 1); }
    });

    goTo(0);
  }

  /* ---------------- Contact form (static, no backend) ---------------- */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    var status = form.querySelector(".form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (status) {
        status.textContent =
          "Thanks! This is a wireframe — the form isn't wired to a backend yet, so nothing was sent.";
        status.classList.add("show");
      }
      form.reset();
    });
  }
})();
