(function () {
  var grid = document.querySelector(".product-shop-grid[data-category]");
  if (!grid) return;

  var category = grid.getAttribute("data-category");
  var defaultImg = grid.getAttribute("data-default-image") || "";
  var categoryFolder = category.replace(/-/g, "_");

  function resolveImage(image) {
    if (!image) return defaultImg;
    var str = String(image).trim();
    if (!str) return defaultImg;
    if (/^(https?:)?\/\//i.test(str) || str.startsWith("/") || str.startsWith("../")) {
      return str;
    }
    return "../assets/categories/" + categoryFolder + "/" + str;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatPrice(price) {
    if (price == null || price === "") return "";
    if (typeof price === "number") {
      return "₹" + price.toLocaleString("en-IN");
    }
    var str = String(price).trim();
    if (/^\d+(\.\d+)?$/.test(str)) {
      return "₹" + Number(str).toLocaleString("en-IN");
    }
    if (str.startsWith("₹")) return escapeHtml(str);
    return "₹" + escapeHtml(str);
  }

  function versionClass(version) {
    var v = String(version || "").toLowerCase();
    if (v.indexOf("japan") !== -1) return "tcg-pill-jp";
    if (v.indexOf("chin") !== -1) return "tcg-pill-cn";
    return "tcg-pill-en";
  }

  function backTrustHtml(cat) {
    if (cat === "pokemon-booster-boxes") {
      return "<strong>Factory Shrink-Wrapped</strong>100% authentic &amp; unresealed. Message for stock check &amp; live photos.";
    }
    if (cat === "one-piece-booster-boxes") {
      return "<strong>Bandai Factory-Sealed Tape</strong>Genuine Japanese display (does not come shrink-wrapped). Ask for stock &amp; live photos.";
    }
    if (cat === "blind-boxes") {
      return "<strong>Licensed Studio Sealed</strong>100% authentic collectible with intact chase odds. Message for stock &amp; photos.";
    }
    return "<strong>Unweighed Case Pulls</strong>Pulled fresh from sealed displays. Message for stock check &amp; live photos.";
  }

  var WA_ICON =
    '<svg class="tcg-inquire-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">' +
    '<path d="M16 3C8.82 3 3 8.82 3 16c0 2.46.69 4.76 1.88 6.72L3.2 28.8l6.26-1.64A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Z" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M12.2 10.6c-.28-.62-.58-.63-.85-.64h-.72c-.25 0-.66.1-1 .47-.35.37-1.32 1.29-1.32 3.14 0 1.85 1.35 3.64 1.54 3.89.19.25 2.61 4.18 6.44 5.69 3.19 1.26 3.84 1.01 4.53.95.69-.06 2.23-.91 2.54-1.79.31-.88.31-1.63.22-1.79-.09-.16-.34-.25-.72-.44-.38-.19-2.23-1.1-2.57-1.22-.34-.13-.6-.19-.85.19-.25.38-.97 1.22-1.19 1.47-.22.25-.44.28-.82.09-.38-.19-1.59-.59-3.03-1.87-1.12-1-1.88-2.23-2.1-2.61-.22-.38-.02-.58.17-.77.17-.17.38-.44.56-.66.19-.22.25-.38.38-.63.13-.25.06-.47-.03-.66-.09-.19-.83-2.06-1.16-2.82Z" fill="currentColor"/>' +
    "</svg>";

  function buildWhatsAppUrl(item, formattedPrice) {
    var details = [];
    if (item.code) details.push(item.code);
    if (item.version) details.push(item.version);
    var detailText = details.length ? " (" + details.join(" · ") + ")" : "";
    var priceText = formattedPrice ? " listed at " + formattedPrice : "";
    var msg =
      "Hi TCG Cartel! I'm interested in ordering *" +
      (item.product || "this item") +
      "*" +
      detailText +
      priceText +
      ". Could you please confirm stock availability / turnaround time?";
    return "https://wa.me/919116351683?text=" + encodeURIComponent(msg);
  }

  fetch("../data/" + encodeURIComponent(category) + ".json")
    .then(function (res) {
      if (!res.ok) throw new Error("Failed to load " + category + ".json");
      return res.json();
    })
    .then(function (items) {
      if (!Array.isArray(items) || items.length === 0) {
        grid.innerHTML =
          '<p style="grid-column: 1 / -1; color: #64748b; padding: 24px 0;">No products added to this category yet.</p>';
        return;
      }

      var trustHtml = backTrustHtml(category);

      grid.innerHTML = items
        .map(function (item) {
          var imgSrc = escapeHtml(resolveImage(item.image));
          var code = escapeHtml(item.code || "");
          var product = escapeHtml(item.product || "");
          var version = escapeHtml(item.version || "");
          var rawPrice = formatPrice(item.price);
          var price = escapeHtml(rawPrice);
          var waHref = escapeHtml(buildWhatsAppUrl(item, rawPrice));
          var productUrl = window.TCGCatalog
            ? window.TCGCatalog.buildProductUrl(category, item, "/")
            : "#";

          var badgesHtml =
            '<div class="tcg-card-badges">' +
            (code ? '<span class="tcg-pill-code">' + code + "</span>" : "") +
            (version
              ? '<span class="tcg-pill-lang ' + versionClass(version) + '">' + version + "</span>"
              : "") +
            "</div>";

          return (
            '<div role="listitem" class="product-item w-dyn-item">' +
            '<div class="tcg-card-flip" tabindex="0" data-product-url="' + escapeHtml(productUrl) + '">' +
            '<div class="tcg-card-inner">' +
            '<div class="tcg-card-face tcg-card-front">' +
            '<div class="tcg-card-shell">' +
            '<div class="tcg-card-surface">' +
            '<div class="tcg-rarity-frame">' +
            '<div class="tcg-art-box">' +
            '<img alt="' + product + '" loading="lazy" src="' + imgSrc + '" class="tcg-art-img" />' +
            "</div>" +
            '<div class="tcg-divider"></div>' +
            badgesHtml +
            '<h6 class="tcg-card-title">' + product + "</h6>" +
            '<div class="tcg-card-price">' + price + "</div>" +
            "</div>" +
            "</div>" +
            "</div>" +
            "</div>" +
            '<div class="tcg-card-face tcg-card-back">' +
            '<div class="tcg-card-shell">' +
            '<div class="tcg-card-surface">' +
            '<div class="tcg-rarity-frame">' +
            '<div class="tcg-card-back-inner">' +
            '<div>' +
            '<div class="tcg-back-top">' +
            '<img src="../assets/logo.png" alt="TCG Cartel" class="tcg-back-brand" />' +
            (code ? '<span class="tcg-pill-code">' + code + "</span>" : "") +
            "</div>" +
            '<div class="tcg-divider"></div>' +
            "</div>" +
            '<div class="tcg-back-body">' +
            '<h6 class="tcg-card-title">' + product + "</h6>" +
            '<div class="tcg-back-note">' + trustHtml + "</div>" +
            "</div>" +
            '<div class="tcg-back-footer">' +
            '<div class="tcg-card-price">' + price + "</div>" +
            '<a href="' + waHref + '" target="_blank" rel="noopener noreferrer" aria-label="Inquire on WhatsApp about ' + product + '" class="tcg-inquire-btn">' +
            WA_ICON +
            "<span>Inquire</span>" +
            "</a>" +
            "</div>" +
            "</div>" +
            "</div>" +
            "</div>" +
            "</div>" +
            "</div>" +
            "</div>" +
            "</div>" +
            "</div>"
          );
        })
        .join("");
    })
    .catch(function (err) {
      grid.innerHTML =
        '<p style="grid-column: 1 / -1; color: #b91c1c; padding: 24px 0;">Unable to load category items. Serve this site over HTTP (e.g. Live Server or <code>python3 -m http.server</code>) so JSON files can be fetched.</p>';
      console.error(err);
    });
})();
