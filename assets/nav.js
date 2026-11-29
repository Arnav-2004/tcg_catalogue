(function () {
  "use strict";

  function initDropdowns() {
    var dropdowns = document.querySelectorAll(".w-dropdown");
    if (!dropdowns.length) return;

    function closeDropdown(dropdown) {
      var toggle = dropdown.querySelector(".w-dropdown-toggle");
      var list = dropdown.querySelector(".w-dropdown-list");
      if (toggle) {
        toggle.classList.remove("w--open");
        toggle.setAttribute("aria-expanded", "false");
      }
      if (list) {
        list.classList.remove("w--open");
      }
      dropdown._pinnedOpen = false;
    }

    function openDropdown(dropdown) {
      dropdowns.forEach(function (other) {
        if (other !== dropdown) closeDropdown(other);
      });
      var toggle = dropdown.querySelector(".w-dropdown-toggle");
      var list = dropdown.querySelector(".w-dropdown-list");
      if (toggle) {
        toggle.classList.add("w--open");
        toggle.setAttribute("aria-expanded", "true");
      }
      if (list) {
        list.classList.add("w--open");
      }
    }

    function isOpen(dropdown) {
      var list = dropdown.querySelector(".w-dropdown-list");
      return !!(list && list.classList.contains("w--open"));
    }

    dropdowns.forEach(function (dropdown) {
      var toggle = dropdown.querySelector(".w-dropdown-toggle");
      var list = dropdown.querySelector(".w-dropdown-list");
      if (!toggle || !list) return;

      var hoverEnabled = dropdown.getAttribute("data-hover") === "true";
      var hoverCloseTimer = null;
      var openedViaHoverAt = 0;

      toggle.setAttribute("role", "button");
      toggle.setAttribute("tabindex", "0");
      toggle.setAttribute("aria-haspopup", "true");
      toggle.setAttribute("aria-expanded", "false");
      toggle.style.cursor = "pointer";

      toggle.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();

        if (isOpen(dropdown)) {
          // If hover just opened it right before the click, pin it open instead of immediately closing
          if (
            openedViaHoverAt &&
            Date.now() - openedViaHoverAt < 350 &&
            !dropdown._pinnedOpen
          ) {
            dropdown._pinnedOpen = true;
            return;
          }
          closeDropdown(dropdown);
        } else {
          dropdown._pinnedOpen = true;
          openDropdown(dropdown);
        }
      });

      toggle.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle.click();
        }
      });

      if (hoverEnabled) {
        dropdown.addEventListener("mouseenter", function () {
          if (window.innerWidth < 992) return;
          clearTimeout(hoverCloseTimer);
          if (!isOpen(dropdown)) {
            openedViaHoverAt = Date.now();
            openDropdown(dropdown);
          }
        });

        dropdown.addEventListener("mouseleave", function () {
          if (window.innerWidth < 992) return;
          if (dropdown._pinnedOpen) return;
          clearTimeout(hoverCloseTimer);
          hoverCloseTimer = setTimeout(function () {
            closeDropdown(dropdown);
          }, 150);
        });
      }
    });

    document.addEventListener("click", function (e) {
      dropdowns.forEach(function (dropdown) {
        if (!dropdown.contains(e.target)) {
          closeDropdown(dropdown);
        }
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        dropdowns.forEach(closeDropdown);
      }
    });
  }

  function initMobileNav() {
    var navs = document.querySelectorAll(".w-nav");
    navs.forEach(function (nav) {
      var button = nav.querySelector(".w-nav-button");
      var menu = nav.querySelector(".w-nav-menu");
      if (!button || !menu) return;

      button.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        var open = button.classList.toggle("w--open");
        if (open) {
          menu.setAttribute("data-nav-menu-open", "");
          menu.classList.add("w--open");
        } else {
          menu.removeAttribute("data-nav-menu-open");
          menu.classList.remove("w--open");
        }
        button.setAttribute("aria-expanded", open ? "true" : "false");
      });

      document.addEventListener("click", function (e) {
        if (!nav.contains(e.target) && button.classList.contains("w--open")) {
          button.classList.remove("w--open");
          menu.removeAttribute("data-nav-menu-open");
          menu.classList.remove("w--open");
          button.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  function initCardFlips() {
    document.addEventListener("click", function (e) {
      if (e.target.closest(".tcg-inquire-btn")) return;

      var card = e.target.closest(".tcg-card-flip");
      if (!card) return;

      var productUrl = card.getAttribute("data-product-url");
      if (productUrl && productUrl !== "#") {
        window.location.href = productUrl;
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Enter") return;
      var active = document.activeElement;
      if (active && active.classList && active.classList.contains("tcg-card-flip")) {
        var productUrl = active.getAttribute("data-product-url");
        if (productUrl && productUrl !== "#") {
          window.location.href = productUrl;
        }
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initDropdowns();
      initMobileNav();
      initCardFlips();
    });
  } else {
    initDropdowns();
    initMobileNav();
    initCardFlips();
  }
})();
