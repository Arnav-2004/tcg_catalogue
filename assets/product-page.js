(function () {
  "use strict";

  var root = document.getElementById("tcg-pdp-root");
  if (!root || !window.TCGCatalog) return;

  var cat = new URLSearchParams(window.location.search).get("cat") || "";
  var itemParam = new URLSearchParams(window.location.search).get("item") || "";
  var catMeta = window.TCGCatalog.CATEGORIES[cat];

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function versionPillClass(version) {
    var v = String(version || "").toLowerCase();
    if (v.indexOf("japan") !== -1) return "tcg-pill-jp";
    if (v.indexOf("chin") !== -1) return "tcg-pill-cn";
    return "tcg-pill-en";
  }

  var WA_ICON =
    '<svg class="tcg-inquire-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">' +
    '<path d="M16 3C8.82 3 3 8.82 3 16c0 2.46.69 4.76 1.88 6.72L3.2 28.8l6.26-1.64A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Z" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M12.2 10.6c-.28-.62-.58-.63-.85-.64h-.72c-.25 0-.66.1-1 .47-.35.37-1.32 1.29-1.32 3.14 0 1.85 1.35 3.64 1.54 3.89.19.25 2.61 4.18 6.44 5.69 3.19 1.26 3.84 1.01 4.53.95.69-.06 2.23-.91 2.54-1.79.31-.88.31-1.63.22-1.79-.09-.16-.34-.25-.72-.44-.38-.19-2.23-1.1-2.57-1.22-.34-.13-.6-.19-.85.19-.25.38-.97 1.22-1.19 1.47-.22.25-.44.28-.82.09-.38-.19-1.59-.59-3.03-1.87-1.12-1-1.88-2.23-2.1-2.61-.22-.38-.02-.58.17-.77.17-.17.38-.44.56-.66.19-.22.25-.38.38-.63.13-.25.06-.47-.03-.66-.09-.19-.83-2.06-1.16-2.82Z" fill="currentColor"/>' +
    "</svg>";

  function renderNotFound() {
    root.innerHTML =
      '<div class="tcg-pdp-empty">' +
      "<h2>Product not found</h2>" +
      "<p>The product you requested could not be found. Explore our categories below.</p>" +
      '<a href="/#shop-by-category" class="button w-button">Browse Categories &rarr;</a>' +
      "</div>";
  }

  if (!catMeta || !itemParam) {
    renderNotFound();
    return;
  }

  fetch("../data/" + encodeURIComponent(cat) + ".json")
    .then(function (res) {
      if (!res.ok) throw new Error("Failed to load category data");
      return res.json();
    })
    .then(function (items) {
      if (!Array.isArray(items)) {
        renderNotFound();
        return;
      }

      var target = null;
      for (var i = 0; i < items.length; i++) {
        if (window.TCGCatalog.getItemSlug(items[i]) === itemParam) {
          target = items[i];
          break;
        }
      }
      if (!target && /^\d+$/.test(itemParam)) {
        target = items[Number(itemParam)] || null;
      }

      if (!target) {
        renderNotFound();
        return;
      }

      var specs = window.TCGCatalog.getProductSpecs(cat, target);
      var priceStr = window.TCGCatalog.formatPrice(target.price);
      var priceNum = window.TCGCatalog.parsePrice(target.price);
      var imgSrc = window.TCGCatalog.resolveImage(cat, target.image, "../");
      var slug = window.TCGCatalog.getItemSlug(target);
      var productUrl = window.TCGCatalog.buildProductUrl(cat, target, "/");

      document.title = target.product + " - TCG Cartel";

      var isBlindBox = cat === "blind-boxes";
      var specRows = [
        ["Brand", specs.brand],
        target.code ? [isBlindBox ? "Studio" : "Set Code", target.code] : null,
        target.version ? [isBlindBox ? "Edition" : "Language", target.version] : null,
        ["Format", specs.format],
        [isBlindBox ? "Boxes Included" : "Packs per Box", specs.packsPerBox],
        [isBlindBox ? "Items per Box" : "Cards per Pack", specs.cardsPerPack],
        ["Total Contents", specs.totalContents],
        ["Seal / Packaging", specs.seal],
        ["Origin", specs.origin],
        ["Ships From", "Bengaluru, India"]
      ].filter(Boolean);

      root.innerHTML =
        '<nav class="tcg-pdp-breadcrumb" aria-label="Breadcrumb">' +
        '<a href="/">Home</a>' +
        '<span aria-hidden="true">/</span>' +
        '<a href="' + escapeHtml(catMeta.href) + '">' + escapeHtml(catMeta.label) + "</a>" +
        '<span aria-hidden="true">/</span>' +
        "<span>" + escapeHtml(target.product) + "</span>" +
        "</nav>" +
        '<div class="tcg-pdp-hero-grid">' +
        '<div class="tcg-pdp-art-card">' +
        '<img src="' + escapeHtml(imgSrc) + '" alt="' + escapeHtml(target.product) + '" class="tcg-pdp-art-img" />' +
        "</div>" +
        '<div class="tcg-pdp-summary">' +
        '<div class="tcg-pdp-pills">' +
        '<span class="tcg-pdp-cat-pill">' + escapeHtml(catMeta.label) + "</span>" +
        (target.code ? '<span class="tcg-pill-code">' + escapeHtml(target.code) + "</span>" : "") +
        (target.version
          ? '<span class="tcg-pill-lang ' + versionPillClass(target.version) + '">' + escapeHtml(target.version) + "</span>"
          : "") +
        "</div>" +
        '<h1 class="tcg-pdp-title">' + escapeHtml(target.product) + "</h1>" +
        '<div class="tcg-pdp-price-block">' +
        '<div class="tcg-pdp-price">' + escapeHtml(priceStr) + "</div>" +
        '<div class="tcg-pdp-tax">Inclusive of all taxes (GST included)</div>' +
        "</div>" +
        '<div class="tcg-pdp-actions">' +
        '<div class="tcg-pdp-qty">' +
        '<button type="button" class="tcg-pdp-qty-btn" id="tcg-pdp-dec" aria-label="Decrease quantity">&minus;</button>' +
        '<input type="number" id="tcg-pdp-qty-input" class="tcg-pdp-qty-input" value="1" min="1" max="99" aria-label="Quantity" />' +
        '<button type="button" class="tcg-pdp-qty-btn" id="tcg-pdp-inc" aria-label="Increase quantity">+</button>' +
        "</div>" +
        '<button type="button" id="tcg-pdp-add-btn" class="tcg-pdp-add-btn">Add to Cart</button>' +
        "</div>" +
        '<a href="' + escapeHtml(window.TCGCatalog.buildWhatsAppInquireUrl(target, priceStr, 1)) + '" target="_blank" rel="noopener noreferrer" id="tcg-pdp-wa-link" class="tcg-pdp-wa-link">' +
        WA_ICON +
        "<span>Inquire directly on WhatsApp</span>" +
        "</a>" +
        '<ul class="tcg-pdp-highlights">' +
        specs.highlights
          .map(function (h) {
            return (
              '<li><span class="tcg-pdp-check" aria-hidden="true">&#10003;</span><span>' +
              escapeHtml(h) +
              "</span></li>"
            );
          })
          .join("") +
        "</ul>" +
        "</div>" +
        "</div>" +
        '<div class="tcg-pdp-details-grid">' +
        '<div class="tcg-pdp-details-col">' +
        '<div class="tcg-pdp-eyebrow">About This Product</div>' +
        '<h2 class="tcg-pdp-section-title">The details</h2>' +
        '<p class="tcg-pdp-desc">' + escapeHtml(specs.summary) + "</p>" +
        '<div class="tcg-pdp-callout">' +
        "<strong>Collector &amp; Seal Verification</strong>" +
        "<p>" + escapeHtml(specs.sealCallout) + "</p>" +
        "</div>" +
        '<div class="tcg-pdp-eyebrow" style="margin-top: 28px;">What\'s Inside</div>' +
        '<ul class="tcg-pdp-inside-list">' +
        specs.whatsInside
          .map(function (line) {
            return "<li>" + escapeHtml(line) + "</li>";
          })
          .join("") +
        "</ul>" +
        "</div>" +
        '<div class="tcg-pdp-specs-card">' +
        '<div class="tcg-pdp-eyebrow">Specs</div>' +
        '<dl class="tcg-pdp-specs-list">' +
        specRows
          .map(function (row) {
            return (
              '<div class="tcg-pdp-spec-row">' +
              "<dt>" + escapeHtml(row[0]) + "</dt>" +
              "<dd>" + escapeHtml(row[1]) + "</dd>" +
              "</div>"
            );
          })
          .join("") +
        "</dl>" +
        "</div>" +
        "</div>";

      var qtyInput = document.getElementById("tcg-pdp-qty-input");
      var decBtn = document.getElementById("tcg-pdp-dec");
      var incBtn = document.getElementById("tcg-pdp-inc");
      var addBtn = document.getElementById("tcg-pdp-add-btn");
      var waLink = document.getElementById("tcg-pdp-wa-link");

      function syncQty(nextVal) {
        var val = Math.max(1, Math.min(99, parseInt(nextVal, 10) || 1));
        qtyInput.value = String(val);
        if (waLink) {
          waLink.setAttribute(
            "href",
            window.TCGCatalog.buildWhatsAppInquireUrl(target, priceStr, val)
          );
        }
        return val;
      }

      decBtn.addEventListener("click", function () {
        syncQty((parseInt(qtyInput.value, 10) || 1) - 1);
      });

      incBtn.addEventListener("click", function () {
        syncQty((parseInt(qtyInput.value, 10) || 1) + 1);
      });

      qtyInput.addEventListener("change", function () {
        syncQty(qtyInput.value);
      });

      addBtn.addEventListener("click", function () {
        var qty = syncQty(qtyInput.value);
        if (window.TCGCart) {
          window.TCGCart.addItem(
            {
              key: cat + "::" + slug,
              category: cat,
              slug: slug,
              code: target.code || "",
              version: target.version || "",
              product: target.product,
              priceNum: priceNum,
              image: window.TCGCatalog.resolveImage(cat, target.image, ""),
              url: productUrl
            },
            qty
          );
        }
      });
    })
    .catch(function (err) {
      console.error(err);
      renderNotFound();
    });
})();
