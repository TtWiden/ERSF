document.addEventListener("DOMContentLoaded", function() {
  var header = document.getElementById("header");
  var hamburger = document.getElementById("hamburger");
  var nav = document.getElementById("nav");

  // Move nav outside header to fix mobile stacking context issue
  // (backdrop-filter on header traps position:fixed children)
  document.body.insertBefore(nav, header.nextSibling);

  // Create overlay element for mobile nav
  var overlay = document.createElement("div");
  overlay.classList.add("nav-overlay");
  document.body.insertBefore(overlay, nav);

  // ── Hamburger menu toggle ──
  function openMenu() {
    hamburger.classList.add("active");
    hamburger.setAttribute("aria-expanded", "true");
    nav.classList.add("open");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
    overlay.classList.remove("active");
    document.body.style.overflow = "";
    // Reset all open dropdowns
    nav.querySelectorAll(".nav-dropdown.open").forEach(function(dd) {
      dd.classList.remove("open");
    });
  }

  function toggleMenu() {
    if (nav.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  hamburger.addEventListener("click", function(e) {
    e.preventDefault();
    toggleMenu();
  });

  overlay.addEventListener("click", function() {
    closeMenu();
  });

  // Mobile dropdown toggle
  var dropdownParents = nav.querySelectorAll(".nav-has-dropdown");
  dropdownParents.forEach(function(parent) {
    var parentLink = parent.querySelector(".nav-link");
    var dropdown = parent.querySelector(".nav-dropdown");

    parentLink.addEventListener("click", function(e) {
      var isMobile = window.getComputedStyle(hamburger).display !== "none";
      if (isMobile) {
        e.preventDefault();
        // Close other open dropdowns
        nav.querySelectorAll(".nav-dropdown.open").forEach(function(dd) {
          if (dd !== dropdown) dd.classList.remove("open");
        });
        dropdown.classList.toggle("open");
      } else if (parentLink.getAttribute("href") === "#") {
        // Prevent scroll-to-top on desktop for # links
        e.preventDefault();
      }
    });
  });

  // Close menu when a nav link is clicked (except dropdown parents on mobile)
  nav.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
      // Don't close if this is a dropdown parent link on mobile
      var isDropdownParent = link.closest(".nav-has-dropdown") && link.classList.contains("nav-link");
      if (isDropdownParent && window.getComputedStyle(hamburger).display !== "none") {
        return;
      }
      closeMenu();
    });
  });

  // ── Header scroll effect ──
  function handleHeaderScroll() {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // ── Smooth scroll for anchor links ──
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener("click", function(e) {
      var targetId = anchor.getAttribute("href");
      if (targetId === "#") return;

      var target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      var headerHeight = header.offsetHeight;
      var targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    });
  });

  // ── Fade-in on scroll (Intersection Observer) ──
  var fadeElements = document.querySelectorAll(".fade-in");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    fadeElements.forEach(function(el) { observer.observe(el); });
  } else {
    fadeElements.forEach(function(el) { el.classList.add("visible"); });
  }
});
