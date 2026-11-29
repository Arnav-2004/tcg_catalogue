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
    if (v.indexOf("japan") !== -1) return "badge-jp";
    if (v.indexOf("chin") !== -1) return "badge-cn";
    return "badge-en";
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

      grid.innerHTML = items
        .map(function (item) {
          var imgSrc = escapeHtml(resolveImage(item.image));
          var code = escapeHtml(item.code || "");
          var product = escapeHtml(item.product || "");
          var version = escapeHtml(item.version || "");
          var price = formatPrice(item.price);

          return (
            '<div role="listitem" class="product-item w-dyn-item">' +
            '<div class="product-thumbnail-wrapper w-inline-block tcg-product-card">' +
            '<div class="tcg-product-thumb-box">' +
            '<img alt="' + product + '" loading="lazy" src="' + imgSrc + '" class="product-thumbnail tcg-product-thumb" />' +
            "</div>" +
            '<div class="product-info">' +
            '<div class="tcg-product-meta">' +
            (code ? '<span class="tcg-badge tcg-badge-code">' + code + "</span>" : "") +
            (version
              ? '<span class="tcg-badge ' + versionClass(version) + '">' + version + "</span>"
              : "") +
            "</div>" +
            "<h6>" + product + "</h6>" +
            '<div class="product-price">' + price + "</div>" +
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
