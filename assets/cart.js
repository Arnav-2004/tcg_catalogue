(function (global) {
  "use strict";

  var STORAGE_KEY = "tcg_cartel_cart_v1";
  var PHONE = "919116351683";

  function detectBasePrefix() {
    var scripts = document.querySelectorAll("script[src]");
    for (var i = 0; i < scripts.length; i++) {
      var src = scripts[i].getAttribute("src") || "";
      var idx = src.indexOf("assets/cart.js");
      if (idx !== -1) {
        return src.slice(0, idx);
      }
    }
    return "/";
  }

  var BASE_PREFIX = detectBasePrefix();

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatINR(num) {
    var val = Number(num) || 0;
    return "₹" + val.toLocaleString("en-IN");
  }

  function normalizeImageForPage(img) {
    var str = String(img || "").trim();
    if (!str) return "";
    if (/^(https?:)?\/\//i.test(str) || str.charAt(0) === "/") return str;
    if (str.indexOf("../") === 0) str = str.slice(3);
    return BASE_PREFIX + str;
  }

  function loadCart() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      // Ignore storage errors in private browsing
    }
  }

  var cartItems = loadCart();

  function getTotalCount() {
    return cartItems.reduce(function (sum, it) {
      return sum + (Number(it.qty) || 0);
    }, 0);
  }

  function getSubtotal() {
    return cartItems.reduce(function (sum, it) {
      return sum + (Number(it.priceNum) || 0) * (Number(it.qty) || 0);
    }, 0);
  }

  function buildCartWhatsAppUrl() {
    if (!cartItems.length) {
      return (
        "https://wa.me/" +
        PHONE +
        "?text=" +
        encodeURIComponent("Hi TCG Cartel! I'd like to inquire about products in your catalogue.")
      );
    }
    var lines = ["Hi TCG Cartel! I'd like to inquire about ordering these items:"];
    lines.push("");
    cartItems.forEach(function (it, idx) {
      var meta = [];
      if (it.code) meta.push(it.code);
      if (it.version) meta.push(it.version);
      var metaStr = meta.length ? " (" + meta.join(" · ") + ")" : "";
      var lineTotal = formatINR((Number(it.priceNum) || 0) * (Number(it.qty) || 0));
      lines.push(
        idx +
          1 +
          ". " +
          it.product +
          metaStr +
          " x" +
          it.qty +
          " — " +
          lineTotal
      );
    });
    lines.push("");
    lines.push("Estimated Total: " + formatINR(getSubtotal()));
    lines.push("");
    lines.push(
      "Could you please confirm stock availability / turnaround time?"
    );
    return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(lines.join("\n"));
  }

  var drawerEl = null;
  var backdropEl = null;

  var CART_ICON_SVG =
    '<svg class="tcg-cart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="9" cy="20" r="1.5" />' +
    '<circle cx="18" cy="20" r="1.5" />' +
    '<path d="M2 3h3l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h9.8a1.5 1.5 0 0 0 1.5-1.2L21.5 7H6.2" />' +
    "</svg>";

  var WA_ICON_SVG =
    '<svg class="tcg-inquire-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">' +
    '<path d="M16 3C8.82 3 3 8.82 3 16c0 2.46.69 4.76 1.88 6.72L3.2 28.8l6.26-1.64A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Z" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M12.2 10.6c-.28-.62-.58-.63-.85-.64h-.72c-.25 0-.66.1-1 .47-.35.37-1.32 1.29-1.32 3.14 0 1.85 1.35 3.64 1.54 3.89.19.25 2.61 4.18 6.44 5.69 3.19 1.26 3.84 1.01 4.53.95.69-.06 2.23-.91 2.54-1.79.31-.88.31-1.63.22-1.79-.09-.16-.34-.25-.72-.44-.38-.19-2.23-1.1-2.57-1.22-.34-.13-.6-.19-.85.19-.25.38-.97 1.22-1.19 1.47-.22.25-.44.28-.82.09-.38-.19-1.59-.59-3.03-1.87-1.12-1-1.88-2.23-2.1-2.61-.22-.38-.02-.58.17-.77.17-.17.38-.44.56-.66.19-.22.25-.38.38-.63.13-.25.06-.47-.03-.66-.09-.19-.83-2.06-1.16-2.82Z" fill="currentColor"/>' +
    "</svg>";

  function updateBadges() {
    var count = getTotalCount();
    var badges = document.querySelectorAll(".tcg-cart-count");
    badges.forEach(function (badge) {
      badge.textContent = String(count);
      badge.style.display = count > 0 ? "inline-flex" : "none";
    });
  }

  function renderDrawer() {
    if (!drawerEl) return;
    var count = getTotalCount();
    var subtotal = getSubtotal();
    var bodyEl = drawerEl.querySelector(".tcg-cart-body");
    var titleEl = drawerEl.querySelector(".tcg-cart-title");
    var footerEl = drawerEl.querySelector(".tcg-cart-footer");

    if (titleEl) {
      titleEl.textContent = "Your Cart (" + count + ")";
    }

    if (!cartItems.length) {
      if (bodyEl) {
        bodyEl.innerHTML =
          '<div class="tcg-cart-empty">' +
          '<div class="tcg-cart-empty-icon">' +
          CART_ICON_SVG +
          "</div>" +
          "<h4>Your cart is empty</h4>" +
          "<p>Browse our sealed booster boxes, loose packs, and blind boxes to add items for inquiry.</p>" +
          '<a href="/#shop-by-category" class="tcg-cart-browse-btn">Browse Categories</a>' +
          "</div>";
      }
      if (footerEl) footerEl.style.display = "none";
      updateBadges();
      return;
    }

    if (footerEl) footerEl.style.display = "block";
    if (bodyEl) {
      bodyEl.innerHTML = cartItems
        .map(function (it) {
          var meta = [];
          if (it.code) meta.push(it.code);
          if (it.version) meta.push(it.version);
          var imgSrc = escapeHtml(normalizeImageForPage(it.image));
          var url = escapeHtml(it.url || "/");
          var linePrice = formatINR((Number(it.priceNum) || 0) * (Number(it.qty) || 0));

          return (
            '<div class="tcg-cart-item" data-key="' +
            escapeHtml(it.key) +
            '">' +
            '<a href="' +
            url +
            '" class="tcg-cart-thumb-link">' +
            (imgSrc
              ? '<img src="' + imgSrc + '" alt="' + escapeHtml(it.product) + '" class="tcg-cart-thumb" />'
              : "") +
            "</a>" +
            '<div class="tcg-cart-item-info">' +
            '<a href="' +
            url +
            '" class="tcg-cart-item-title">' +
            escapeHtml(it.product) +
            "</a>" +
            (meta.length
              ? '<div class="tcg-cart-item-meta">' + escapeHtml(meta.join(" · ")) + "</div>"
              : "") +
            '<div class="tcg-cart-item-controls">' +
            '<div class="tcg-cart-qty">' +
            '<button type="button" class="tcg-cart-qty-btn" data-action="dec" aria-label="Decrease quantity">&minus;</button>' +
            '<span class="tcg-cart-qty-val">' +
            it.qty +
            "</span>" +
            '<button type="button" class="tcg-cart-qty-btn" data-action="inc" aria-label="Increase quantity">+</button>' +
            "</div>" +
            '<div class="tcg-cart-item-right">' +
            '<span class="tcg-cart-item-price">' +
            linePrice +
            "</span>" +
            '<button type="button" class="tcg-cart-remove-btn" data-action="remove" aria-label="Remove item">Remove</button>' +
            "</div>" +
            "</div>" +
            "</div>" +
            "</div>"
          );
        })
        .join("");
    }

    var totalValEl = drawerEl.querySelector(".tcg-cart-total-val");
    if (totalValEl) totalValEl.textContent = formatINR(subtotal);

    var inquireBtn = drawerEl.querySelector(".tcg-cart-inquire-btn");
    if (inquireBtn) inquireBtn.setAttribute("href", buildCartWhatsAppUrl());

    updateBadges();
  }

  function openDrawer() {
    if (!drawerEl || !backdropEl) return;
    renderDrawer();
    backdropEl.classList.add("is-open");
    drawerEl.classList.add("is-open");
    drawerEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (!drawerEl || !backdropEl) return;
    backdropEl.classList.remove("is-open");
    drawerEl.classList.remove("is-open");
    drawerEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function addItem(item, qty) {
    var addQty = Math.max(1, parseInt(qty, 10) || 1);
    var key = item.key || (item.category + "::" + item.slug);
    var existing = null;
    for (var i = 0; i < cartItems.length; i++) {
      if (cartItems[i].key === key) {
        existing = cartItems[i];
        break;
      }
    }
    if (existing) {
      existing.qty = Math.min(99, (Number(existing.qty) || 0) + addQty);
    } else {
      cartItems.push({
        key: key,
        category: item.category || "",
        slug: item.slug || "",
        code: item.code || "",
        version: item.version || "",
        product: item.product || "Product",
        priceNum: Number(item.priceNum) || 0,
        image: item.image || "",
        url: item.url || "/",
        qty: Math.min(99, addQty)
      });
    }
    saveCart(cartItems);
    openDrawer();
  }

  function updateQty(key, delta) {
    for (var i = 0; i < cartItems.length; i++) {
      if (cartItems[i].key === key) {
        var next = (Number(cartItems[i].qty) || 0) + delta;
        if (next <= 0) {
          cartItems.splice(i, 1);
        } else {
          cartItems[i].qty = Math.min(99, next);
        }
        break;
      }
    }
    saveCart(cartItems);
    renderDrawer();
  }

  function removeItem(key) {
    cartItems = cartItems.filter(function (it) {
      return it.key !== key;
    });
    saveCart(cartItems);
    renderDrawer();
  }

  function mountUI() {
    if (document.getElementById("tcg-cart-drawer")) return;

    // Desktop nav cart button inside .nav-group-right
    var navRight = document.querySelector(".navbar .nav-group-right");
    if (navRight) {
      var deskBtn = document.createElement("button");
      deskBtn.type = "button";
      deskBtn.className = "tcg-nav-cart-btn";
      deskBtn.setAttribute("aria-label", "Open shopping cart");
      deskBtn.innerHTML =
        CART_ICON_SVG + '<span class="tcg-cart-count">0</span>';
      deskBtn.addEventListener("click", openDrawer);
      navRight.appendChild(deskBtn);
    }

    // Mobile header cart button right next to hamburger
    var navGrid = document.querySelector(".navbar .navbar-grid");
    var menuBtn = document.querySelector(".navbar .menu-button");
    if (navGrid && menuBtn) {
      var mobWrap = document.createElement("div");
      mobWrap.className = "tcg-nav-mobile-actions";
      var mobBtn = document.createElement("button");
      mobBtn.type = "button";
      mobBtn.className = "tcg-nav-cart-btn tcg-nav-cart-btn-mobile";
      mobBtn.setAttribute("aria-label", "Open shopping cart");
      mobBtn.innerHTML =
        CART_ICON_SVG + '<span class="tcg-cart-count">0</span>';
      mobBtn.addEventListener("click", openDrawer);
      navGrid.insertBefore(mobWrap, menuBtn);
      mobWrap.appendChild(mobBtn);
      mobWrap.appendChild(menuBtn);
    }

    backdropEl = document.createElement("div");
    backdropEl.id = "tcg-cart-backdrop";
    backdropEl.className = "tcg-cart-backdrop";
    backdropEl.addEventListener("click", closeDrawer);

    drawerEl = document.createElement("aside");
    drawerEl.id = "tcg-cart-drawer";
    drawerEl.className = "tcg-cart-drawer";
    drawerEl.setAttribute("role", "dialog");
    drawerEl.setAttribute("aria-modal", "true");
    drawerEl.setAttribute("aria-label", "Shopping Cart");
    drawerEl.setAttribute("aria-hidden", "true");
    drawerEl.innerHTML =
      '<div class="tcg-cart-header">' +
      '<h3 class="tcg-cart-title">Your Cart (0)</h3>' +
      '<button type="button" class="tcg-cart-close" aria-label="Close cart">&times;</button>' +
      "</div>" +
      '<div class="tcg-cart-body"></div>' +
      '<div class="tcg-cart-footer">' +
      '<div class="tcg-cart-total-row">' +
      "<span>Estimated Total</span>" +
      '<strong class="tcg-cart-total-val">₹0</strong>' +
      "</div>" +
      '<p class="tcg-cart-note">GST included. Stock &amp; turnaround time confirmed directly on WhatsApp.</p>' +
      '<a href="#" target="_blank" rel="noopener noreferrer" class="tcg-cart-inquire-btn">' +
      WA_ICON_SVG +
      "<span>Inquire Now</span>" +
      "</a>" +
      "</div>";

    drawerEl
      .querySelector(".tcg-cart-close")
      .addEventListener("click", closeDrawer);

    drawerEl.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-action]");
      if (!btn) {
        if (e.target.closest(".tcg-cart-browse-btn")) {
          closeDrawer();
        }
        return;
      }
      var itemEl = btn.closest(".tcg-cart-item");
      if (!itemEl) return;
      var key = itemEl.getAttribute("data-key");
      var action = btn.getAttribute("data-action");
      if (action === "inc") updateQty(key, 1);
      else if (action === "dec") updateQty(key, -1);
      else if (action === "remove") removeItem(key);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawerEl && drawerEl.classList.contains("is-open")) {
        closeDrawer();
      }
    });

    document.body.appendChild(backdropEl);
    document.body.appendChild(drawerEl);
    renderDrawer();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountUI);
  } else {
    mountUI();
  }

  global.TCGCart = {
    addItem: addItem,
    updateQty: updateQty,
    removeItem: removeItem,
    open: openDrawer,
    close: closeDrawer,
    getTotalCount: getTotalCount,
    getSubtotal: getSubtotal
  };
})(window);
