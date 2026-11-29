(function (global) {
  "use strict";

  var PHONE = "919116351683";

  var CATEGORIES = {
    "pokemon-booster-boxes": {
      label: "Pokémon Booster Boxes",
      href: "/category/pokemon-booster-boxes.html",
      folder: "pokemon_booster_boxes",
      brand: "Pokémon TCG"
    },
    "pokemon-loose-packs": {
      label: "Pokémon Loose Packs",
      href: "/category/pokemon-loose-packs.html",
      folder: "pokemon_loose_packs",
      brand: "Pokémon TCG"
    },
    "one-piece-booster-boxes": {
      label: "One Piece Booster Boxes",
      href: "/category/one-piece-booster-boxes.html",
      folder: "one-piece-booster-boxes.html".replace(".html", ""),
      brand: "One Piece Card Game"
    },
    "one-piece-loose-packs": {
      label: "One Piece Loose Packs",
      href: "/category/one-piece-loose-packs.html",
      folder: "one_piece_loose_packs",
      brand: "One Piece Card Game"
    },
    "blind-boxes": {
      label: "Blind Boxes",
      href: "/category/blind-boxes.html",
      folder: "blind_boxes",
      brand: "Designer Collectibles"
    }
  };
  CATEGORIES["one-piece-booster-boxes"].folder = "one_piece_booster_boxes";
  CATEGORIES["one-piece-booster-boxes"].href = "/category/one-piece-booster-boxes.html";

  function slugify(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function getItemSlug(item) {
    var code = slugify(item && item.code);
    var name = slugify(item && item.product);
    if (code && name && name.indexOf(code) !== 0) {
      return code + "-" + name;
    }
    return name || code || "product";
  }

  function parsePrice(price) {
    if (typeof price === "number" && !isNaN(price)) return price;
    var digits = String(price || "").replace(/[^0-9.]/g, "");
    var num = Number(digits);
    return isNaN(num) ? 0 : num;
  }

  function formatPrice(price) {
    var num = parsePrice(price);
    if (!num) return "";
    return "₹" + num.toLocaleString("en-IN");
  }

  function resolveImage(category, image, prefix) {
    var base = prefix || "";
    var str = String(image || "").trim();
    if (!str) return "";
    if (/^(https?:)?\/\//i.test(str) || str.indexOf("/") === 0) {
      return str;
    }
    if (str.indexOf("assets/") === 0 || str.indexOf("../") === 0) {
      return str;
    }
    var catMeta = CATEGORIES[category];
    var folder = catMeta ? catMeta.folder : category.replace(/-/g, "_");
    return base + "assets/categories/" + folder + "/" + str;
  }

  function getProductSpecs(category, item) {
    var code = String((item && item.code) || "").trim();
    var codeUpper = code.toUpperCase();
    var version = String((item && item.version) || "").trim();
    var name = String((item && item.product) || "").trim();
    var nameLower = name.toLowerCase();

    if (category === "pokemon-booster-boxes") {
      var packs = 30;
      var cards = 5;
      var editionNote = "Japanese main/subset expansion booster box.";
      var origin = "Japan";
      var seal = "Factory Shrink-Wrapped";

      if (version.toLowerCase() === "chinese") {
        packs = 18;
        cards = 4;
        origin = "China (Simplified Chinese)";
        editionNote =
          "Simplified Chinese Gem Pack series booster box with guaranteed foil hits across packs.";
      } else if (codeUpper === "M6A") {
        packs = 20;
        cards = 6;
        editionNote =
          "Japanese Pokémon TCG 30th Celebration expansion featuring all-foil cards in every pack.";
      } else if (
        codeUpper === "M2A" ||
        codeUpper === "SV8A" ||
        codeUpper === "SV4A" ||
        codeUpper === "S12A" ||
        codeUpper === "S4A" ||
        codeUpper === "SM8B"
      ) {
        packs = 10;
        cards = 10;
        editionNote =
          "Japanese High-Class Pack booster box with 10 larger 10-card packs and guaranteed Pokémon ex / V / VSTAR / GX hits.";
      } else if (codeUpper === "SM12A" || codeUpper === "S8B") {
        packs = 10;
        cards = 11;
        editionNote =
          "Japanese High-Class Pack booster box featuring 10 packs of 11 cards each (including foil/mirror highlights).";
      } else if (codeUpper === "SV11B DX" || codeUpper === "SV11W DX") {
        packs = 4;
        cards = 35;
        editionNote =
          "Japanese Deluxe booster box featuring 4 jumbo 35-card packs.";
      } else if (
        codeUpper === "SV11B" ||
        codeUpper === "SV11W" ||
        codeUpper === "SV2A" ||
        codeUpper === "S3A"
      ) {
        packs = 20;
        cards = 7;
        editionNote =
          "Japanese special expansion booster box with 20 packs of 7 cards each.";
      } else if (
        codeUpper === "S9A" ||
        codeUpper === "S10A" ||
        codeUpper === "S11A" ||
        codeUpper === "S10B"
      ) {
        packs = 20;
        cards = 6;
        editionNote =
          codeUpper === "S10B"
            ? "Japanese Pokémon GO enhanced expansion booster box with 20 packs of 6 cards each."
            : "Japanese enhanced expansion booster box with 20 packs of 6 cards each.";
      } else if (codeUpper === "S8A") {
        packs = 16;
        cards = 5;
        editionNote =
          "Japanese 25th Anniversary Collection booster box featuring 16 all-holo 5-card packs.";
      }

      var totalCards = packs * cards;
      return {
        brand: "Pokémon TCG",
        format: "Sealed Booster Box",
        origin: origin,
        seal: seal,
        packsPerBox: String(packs) + " booster packs",
        cardsPerPack: String(cards) + " cards",
        totalContents: String(totalCards) + " cards total",
        summary:
          name +
          (code ? " (" + code + ")" : "") +
          " is a factory shrink-wrapped " +
          (version ? version + " " : "") +
          "Pokémon TCG booster box containing " +
          packs +
          " packs with " +
          cards +
          " cards per pack (" +
          totalCards +
          " cards total). " +
          editionNote,
        sealCallout:
          "Only Pokémon booster boxes come factory shrink-wrapped from the manufacturer. Every box is inspected for intact shrink wrap, clean seams, and untouched corners before dispatch.",
        highlights: [
          "Factory shrink-wrapped · Authentic & unresealed",
          "Dispatches in 24–48 hrs if in stock; import orders up to 3 weeks",
          "Multi-layer bubble cushioning in rigid cartons across India"
        ],
        whatsInside: [
          packs + " factory-sealed booster packs per box",
          cards + " cards per booster pack (" + totalCards + " cards total)",
          (version || "Japanese") + " language edition",
          code ? "Official set code: " + code : "Official sealed display",
          "Original manufacturer shrink wrap intact"
        ]
      };
    }

    if (category === "pokemon-loose-packs") {
      var packCards = 5;
      var packOrigin = "Japan";
      var packSeal = "Unweighed Case Pull";
      var packDesc =
        "Pulled straight from freshly opened factory-sealed Japanese booster boxes—never weighed, scanned, or cherry-picked.";

      if (version.toLowerCase() === "english") {
        packCards = 10;
        packOrigin = "English (International)";
        packSeal = "Factory Sleeved Booster Pack";
        packDesc =
          "Factory-sealed English sleeved booster pack containing 10 cards (plus 1 Basic Energy / TCG Live code card).";
      } else if (version.toLowerCase() === "chinese") {
        packOrigin = "China (Simplified Chinese)";
        if (codeUpper.indexOf("VOL") === 0) {
          packCards = 4;
          packDesc =
            "Simplified Chinese Gem Pack loose booster pack containing 4 foil/holo-style cards, pulled fresh from sealed 18-pack Gem boxes.";
        } else {
          packCards = 5;
          packDesc =
            "Simplified Chinese standard slim booster pack containing 5 cards, pulled fresh from factory-sealed boxes.";
        }
      } else if (codeUpper === "M2A") {
        packCards = 10;
        packDesc =
          "Japanese High-Class Pack loose booster containing 10 cards, pulled fresh from sealed M2a Mega Dream ex boxes.";
      }

      return {
        brand: "Pokémon TCG",
        format:
          version.toLowerCase() === "english"
            ? "Sleeved Booster Pack"
            : "Loose Booster Pack",
        origin: packOrigin,
        seal: packSeal,
        packsPerBox: "1 individual pack",
        cardsPerPack: String(packCards) + " cards",
        totalContents: String(packCards) + " cards per pack",
        summary:
          name +
          (code && code !== "Pokemon" ? " (" + code + ")" : "") +
          " is an authentic " +
          (version ? version + " " : "") +
          "Pokémon TCG booster pack with " +
          packCards +
          " cards per pack. " +
          packDesc,
        sealCallout:
          "All loose packs are pulled directly from freshly opened factory-sealed displays in our Bengaluru hub. We never weigh, search, or filter packs.",
        highlights: [
          "Unweighed & unfiltered pulls from sealed boxes",
          "Dispatches in 24–48 hrs if in stock; import orders up to 3 weeks",
          "Ships in rigid sleeves and protective mailers across India"
        ],
        whatsInside: [
          "1 factory-sealed booster pack",
          packCards + " cards per pack",
          (version || "Japanese") + " language edition",
          "Unweighed, unsearched display pull"
        ]
      };
    }

    if (category === "one-piece-booster-boxes") {
      if (codeUpper.indexOf("ST-") === 0) {
        return {
          brand: "One Piece Card Game (Bandai)",
          format: "Starter Deck",
          origin: "Japan",
          seal: "Bandai Factory-Sealed Box",
          packsPerBox: "1 constructed deck",
          cardsPerPack: "51 deck cards + 10 DON!!",
          totalContents: "61 cards + playsheet",
          summary:
            name +
            " (" +
            code +
            ") is an official Japanese Bandai One Piece Card Game pre-constructed starter deck ready to play out of the box, containing a 51-card deck, 10 DON!! cards, and a playsheet.",
          sealCallout:
            "Bandai Japanese One Piece Card Game products ship with original factory seals and do not come shrink-wrapped.",
          highlights: [
            "Bandai factory-sealed · Ready-to-play deck",
            "Dispatches in 24–48 hrs if in stock; import orders up to 3 weeks",
            "Cushioned rigid-carton shipping across India"
          ],
          whatsInside: [
            "1 pre-constructed 51-card deck (featuring Leader & character cards)",
            "10 DON!! cards",
            "1 official playsheet / manual",
            "Japanese language edition (" + code + ")"
          ]
        };
      }

      var opPacks = 24;
      var opCards = 6;
      var opNote =
        "Standard Japanese One Piece Card Game booster display with 24 packs of 6 cards each.";

      if (codeUpper === "PRB-01" || codeUpper === "PRB-02") {
        opPacks = 10;
        opCards = 10;
        opNote =
          "Japanese Premium Booster display containing 10 larger packs of 10 cards each.";
      }

      var opTotal = opPacks * opCards;
      return {
        brand: "One Piece Card Game (Bandai)",
        format: "Sealed Booster Box",
        origin: "Japan",
        seal: "Bandai Factory-Sealed Tape (No Shrink Wrap)",
        packsPerBox: String(opPacks) + " booster packs",
        cardsPerPack: String(opCards) + " cards",
        totalContents: String(opTotal) + " cards total",
        summary:
          name +
          (code ? " (" + code + ")" : "") +
          " is a genuine Japanese Bandai One Piece Card Game booster box containing " +
          opPacks +
          " packs with " +
          opCards +
          " cards per pack (" +
          opTotal +
          " cards total). " +
          opNote,
        sealCallout:
          "Important note for collectors: Only Pokémon booster boxes come shrink-wrapped. Japanese One Piece booster boxes never come shrink-wrapped from Bandai and instead ship with original Bandai factory-sealed tape.",
        highlights: [
          "Bandai factory-sealed tape (does not come shrink-wrapped)",
          "Dispatches in 24–48 hrs if in stock; import orders up to 3 weeks",
          "Multi-layer bubble cushioning in rigid cartons across India"
        ],
        whatsInside: [
          opPacks + " factory-sealed booster packs per box",
          opCards + " cards per booster pack (" + opTotal + " cards total)",
          (version || "Japanese") + " language edition",
          code ? "Official set code: " + code : "Official Bandai display",
          "Original Bandai factory-sealed tape intact"
        ]
      };
    }

    if (category === "one-piece-loose-packs") {
      return {
        brand: "One Piece Card Game (Bandai)",
        format: "Loose Booster Pack",
        origin: "Japan",
        seal: "Unweighed Case Pull",
        packsPerBox: "1 individual pack",
        cardsPerPack: "6 cards",
        totalContents: "6 cards per pack",
        summary:
          name +
          (code ? " (" + code + ")" : "") +
          " is an authentic Japanese One Piece Card Game loose booster pack containing 6 cards, pulled directly from freshly opened Bandai booster boxes.",
        sealCallout:
          "All loose packs are pulled straight from freshly opened factory-sealed One Piece displays in our Bengaluru hub—never weighed or searched.",
        highlights: [
          "Unweighed & unfiltered pulls from Bandai displays",
          "Dispatches in 24–48 hrs if in stock; import orders up to 3 weeks",
          "Ships in rigid sleeves and protective mailers across India"
        ],
        whatsInside: [
          "1 factory-sealed Japanese booster pack",
          "6 cards per pack",
          (version || "Japanese") + " language edition",
          code ? "Set code: " + code : "Unsearched display pull"
        ]
      };
    }

    // Blind Boxes
    var isBoxSet = version.toLowerCase().indexOf("box set") !== -1;
    var brandName = code || "Designer Studio";
    var boxCount = 1;
    var seriesInfo = "Licensed designer collectible blind box figure.";

    if (codeUpper === "POPMART") {
      brandName = "Pop Mart";
      if (isBoxSet) {
        boxCount = 12;
        seriesInfo =
          "Full sealed display case containing 12 individual blind boxes (12 regular characters, with a chance to pull the secret edition).";
      } else {
        seriesInfo =
          "Single sealed blind box containing 1 random figure from the 12-figure Monsters × One Piece series (plus secret chase odds).";
      }
    } else if (codeUpper === "GONG") {
      brandName = "Pop Mart × GONG";
      if (isBoxSet) {
        boxCount = 10;
        seriesInfo =
          "Full sealed display case containing 10 individual blind boxes from the Naruto Shippuden Battle Against Akatsuki series (10 standard figures + chance at 2 secret figures).";
      } else {
        seriesInfo =
          "Single sealed blind box containing 1 random figure from the Naruto Shippuden Akatsuki series (10 standard + 2 secret editions).";
      }
    } else if (codeUpper === "MIGHTY JAXX") {
      brandName = "Mighty Jaxx";
      seriesInfo =
        "Single sealed Mighty Jaxx × One Piece blind box containing 1 random designer vinyl figure in original studio packaging.";
    }

    return {
      brand: brandName,
      format: isBoxSet ? "Full Blind Box Set" : "Single Blind Box",
      origin: "Official Studio Release",
      seal: "Licensed Studio Sealed",
      packsPerBox: boxCount === 1 ? "1 sealed blind box" : boxCount + " sealed blind boxes",
      cardsPerPack: boxCount === 1 ? "1 random figure" : "1 figure per box (" + boxCount + " total)",
      totalContents: boxCount === 1 ? "1 collectible figure" : boxCount + " collectible figures",
      summary: name + " (" + brandName + ") — " + seriesInfo,
      sealCallout:
        "All blind boxes ship in original unopened studio packaging with authentic verification markings and intact chase-rarity odds.",
      highlights: [
        "100% genuine licensed studio collectible",
        "Dispatches in 24–48 hrs if in stock; import orders up to 3 weeks",
        "Cushioned rigid-carton shipping across India"
      ],
      whatsInside: [
        boxCount === 1 ? "1 factory-sealed blind box" : boxCount + " factory-sealed blind boxes (full case)",
        boxCount === 1 ? "1 random collectible figure + character card" : boxCount + " figures total with intact secret chase odds",
        "Official " + brandName + " packaging"
      ]
    };
  }

  function buildProductUrl(category, item, prefix) {
    var base = prefix || "/";
    if (base.charAt(base.length - 1) !== "/") base += "/";
    return (
      base +
      "product/?cat=" +
      encodeURIComponent(category) +
      "&item=" +
      encodeURIComponent(getItemSlug(item))
    );
  }

  function buildWhatsAppInquireUrl(item, formattedPrice, qty) {
    var count = qty && qty > 1 ? qty : 1;
    var details = [];
    if (item && item.code) details.push(item.code);
    if (item && item.version) details.push(item.version);
    var detailText = details.length ? " (" + details.join(" · ") + ")" : "";
    var priceText = formattedPrice ? " listed at " + formattedPrice : "";
    var qtyText = count > 1 ? " (Qty: " + count + ")" : "";
    var msg =
      "Hi TCG Cartel! I'm interested in ordering *" +
      ((item && item.product) || "this item") +
      "*" +
      detailText +
      qtyText +
      priceText +
      ". Could you please confirm stock availability / turnaround time?";
    return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(msg);
  }

  global.TCGCatalog = {
    PHONE: PHONE,
    CATEGORIES: CATEGORIES,
    slugify: slugify,
    getItemSlug: getItemSlug,
    parsePrice: parsePrice,
    formatPrice: formatPrice,
    resolveImage: resolveImage,
    getProductSpecs: getProductSpecs,
    buildProductUrl: buildProductUrl,
    buildWhatsAppInquireUrl: buildWhatsAppInquireUrl
  };
})(window);
