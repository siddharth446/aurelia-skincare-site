/* ==========================================================================
   Veloura Parfums — Interactive Storefront & Visual Choreography
   ========================================================================== */
(function () {
  "use strict";

  var FRAGRANCES = [
    {
      id: "lamour",
      name: "L'Amour",
      concentration: "Eau de Parfum",
      collection: "floral",
      collectionLabel: "Floral Bouquets",
      price50: 128,
      sizes: { "30ml": 96, "50ml": 128, "100ml": 182 },
      image: "src/assets/images/veloura_prod_lamour_1795716967930.jpg",
      shortNotes: "Pink Peony · Centifolia Rose · White Amber",
      description: "Luminous pink peony meets dewy Grasse Centifolia rose, settling into a warm veil of cashmere musk and white amber.",
      topNotes: "Calabrian Bergamot, Lychee Dew, Pink Peppercorn",
      heartNotes: "Grasse Centifolia Rose, Blush Peony, Magnolia",
      baseNotes: "White Amber, Cashmere Wood, Silk Musk",
      longevity: "8–10 Hours",
      sillage: "Soft & Radiant",
      oilPct: "22% Parfum Oil"
    },
    {
      id: "rose-noir",
      name: "Rose Noir",
      concentration: "Extrait de Parfum",
      collection: "sensual",
      collectionLabel: "Warm & Sensual",
      price50: 158,
      sizes: { "30ml": 118, "50ml": 158, "100ml": 224 },
      image: "src/assets/images/veloura_prod_rosenoir_1795716968462.jpg",
      shortNotes: "Damask Rose · Saffron · Velvet Oud",
      description: "An opulent nocturne of crimson Damask rose steeped in spiced saffron, smoked labdanum, and supple aged oud.",
      topNotes: "Blood Orange, Red Saffron, Black Cardamom",
      heartNotes: "Turkish Damask Rose, Roasted Praline, Incense",
      baseNotes: "Smoked Oud, Madagascar Vanilla, Amber Resin",
      longevity: "12+ Hours",
      sillage: "Enveloping",
      oilPct: "30% Extrait Oil"
    },
    {
      id: "eau-de-lumiere",
      name: "Eau de Lumière",
      concentration: "Eau de Parfum",
      collection: "fresh",
      collectionLabel: "Fresh & Radiant",
      price50: 128,
      sizes: { "30ml": 96, "50ml": 128, "100ml": 182 },
      image: "src/assets/images/veloura_prod_lumiere_1795716968783.jpg",
      shortNotes: "Sicilian Bergamot · Neroli · Atlas Cedar",
      description: "Morning sunlight bottled: crisp Sicilian bergamot and Tunisian neroli draped over sun-warmed white cedar.",
      topNotes: "Sicilian Bergamot, Mandarin Zest, Crushed Petitgrain",
      heartNotes: "Tunisian Neroli, White Tea Blossom, Jasmine",
      baseNotes: "Atlas Cedarwood, Ambrette Seed, Clean Musk",
      longevity: "7–9 Hours",
      sillage: "Airy & Luminous",
      oilPct: "20% Parfum Oil"
    },
    {
      id: "jardin-secrete",
      name: "Jardin Secrète",
      concentration: "Eau de Parfum",
      collection: "floral",
      collectionLabel: "Floral Bouquets",
      price50: 118,
      sizes: { "30ml": 88, "50ml": 118, "100ml": 168 },
      image: "src/assets/images/veloura_prod_jardin_1795716969457.jpg",
      shortNotes: "White Peach · Night Jasmine · Orris",
      description: "Stepping behind an iron gate at dusk: velvet white peach skin, nocturnal jasmine sambac, and powdery Florentine iris.",
      topNotes: "White Peach, Pear Blossom, Green Mandarin",
      heartNotes: "Night-Blooming Jasmine, Tuberose, Florentine Orris",
      baseNotes: "Sandalwood, Benzoin Tears, Skin Musk",
      longevity: "8–10 Hours",
      sillage: "Intimate Trail",
      oilPct: "21% Parfum Oil"
    },
    {
      id: "veloura-intense",
      name: "Veloura Intense",
      concentration: "Extrait de Parfum",
      collection: "exclusive",
      collectionLabel: "Exclusive Collection",
      price50: 168,
      sizes: { "30ml": 126, "50ml": 168, "100ml": 238 },
      image: "src/assets/images/veloura_prod_intense_1795716969606.jpg",
      shortNotes: "Golden Labdanum · Bourbon Vanilla · Tonka",
      description: "Our highest concentration reserve. Aged golden amber, roasted Venezuelan tonka bean, and dark bourbon vanilla.",
      topNotes: "Saffron Threads, Bitter Almond, Davana",
      heartNotes: "Spanish Labdanum, Golden Myrrh, Cinnamon Bark",
      baseNotes: "Madagascar Bourbon Vanilla, Roasted Tonka, Patchouli",
      longevity: "14+ Hours",
      sillage: "Commanding",
      oilPct: "32% Extrait Reserve"
    }
  ];

  var JOURNAL_ARTICLES = [
    {
      meta: "Ingredients · 4 min read",
      title: "Harvesting Centifolia Roses at Dawn in Grasse",
      image: "src/assets/images/veloura_col_floral_1795716966395.jpg",
      paragraphs: [
        "Each May, for only three fleeting weeks in the hills above Grasse, harvesters walk terraced fields before sunrise with woven linen baskets. The Rosa Centifolia — known locally as the hundred-petaled rose — opens its tightest velvet folds to the morning mist.",
        "Timing is everything. Once the Mediterranean sun climbs past eight o'clock, volatile honeyed esters evaporate rapidly. Picking at first light preserves the lush, jammy brightness that defines both L'Amour and Jardin Secrète.",
        "Within two hours of harvest, petals enter copper extraction vessels where low-temperature maceration yields an absolute of extraordinary clarity and warmth."
      ]
    },
    {
      meta: "Craftsmanship · 5 min read",
      title: "Ninety Days in Dark Glass: The Quiet Art of Maceration",
      image: "src/assets/images/veloura_col_fresh_1795716967255.jpg",
      paragraphs: [
        "Just as grand cru wine needs stillness to round off its tannins, fine perfume demands patience after blending. At Veloura Parfums, we never bottle a batch the week it is compounded.",
        "Every formula rests for a minimum of ninety days in temperature-controlled dark glass vessels. During those quiet weeks, bright Calabrian citrus molecules bind slowly with heavier Madagascar vanilla and resinous labdanum.",
        "The result on skin is unmistakable: instead of harsh alcohol opening followed by a disconnected dry-down, the fragrance unfolds as one seamless silk ribbon."
      ]
    },
    {
      meta: "Rituals · 3 min read",
      title: "The Architecture of Sillage & Skin Chemistry",
      image: "src/assets/images/veloura_col_exclusive_1795716967570.jpg",
      paragraphs: [
        "The single most common mistake in fragrance wear is rubbing the wrists together after misting. Friction generates heat that fractures delicate top notes and flattens the opening chord.",
        "Instead, mist lightly onto hydrated pulse points — inner elbows, collarbone, and the nape of the neck — and let the scent settle undisturbed for thirty seconds.",
        "To deepen longevity into the evening, layer one spritz of Eau de Lumière beneath Rose Noir: bright neroli lifts the smoked Damask rose into a luminous personal signature."
      ]
    }
  ];

  var REVIEWS = [
    {
      name: "Emily R.",
      verified: "Verified Buyer · L'Amour",
      text: "Veloura Parfums is pure luxury. The scents are sophisticated, remarkably long-lasting, and absolutely mesmerizing from morning until night."
    },
    {
      name: "Sophia M.",
      verified: "Verified Buyer · Rose Noir",
      text: "The attention to detail in every heavyweight bottle is unmatched. Wearing Rose Noir feels like putting on quiet confidence and timeless elegance."
    },
    {
      name: "Lauren T.",
      verified: "Verified Buyer · Veloura Intense",
      text: "I have finally found my signature scent. Veloura Intense lasts well past twelve hours on a silk scarf and draws compliments everywhere."
    },
    {
      name: "Camille D.",
      verified: "Verified Buyer · Eau de Lumière",
      text: "Crisp, sunlit, and never sharp. Eau de Lumière smells like linen curtains in a Provence villa — effortless yet polished."
    },
    {
      name: "Nadia K.",
      verified: "Verified Buyer · Discovery Coffret",
      text: "Ordered the 5-vial coffret first and fell in love with three of them. Used my $45 credit straight away toward the 100ml Jardin Secrète."
    },
    {
      name: "Elena V.",
      verified: "Verified Buyer · Rose Noir",
      text: "Gift wrapping arrived like an heirloom treasure box. Even the glass stopper has a satisfying weight to it. Worth every penny."
    }
  ];

  /* State */
  var state = {
    filter: "all",
    wishlist: new Set(),
    bag: [
      // Empty initially, matching Bag (0) in the editorial design
    ],
    promoApplied: false,
    activeOlfactoryId: "rose-noir",
    activeTier: "top",
    reviewOffset: 0
  };

  /* Helpers */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var formatMoney = function (n) { return "$" + Number(n).toFixed(2); };

  var toastTimer = null;
  function showToast(msg) {
    var toast = $("#toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-shown");
    }, 2800);
  }

  /* ==========================================================================
     1. ANNOUNCEMENT BAR & MOBILE NAV
     ========================================================================== */
  var closeAnnounce = $("#closeAnnounce");
  if (closeAnnounce) {
    closeAnnounce.addEventListener("click", function () {
      var bar = $("#announceBar");
      if (bar) bar.style.display = "none";
    });
  }

  var mobileMenuBtn = $("#mobileMenuBtn");
  var mobileNav = $("#mobileNav");
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", function () {
      var isOpen = !mobileNav.hasAttribute("hidden");
      if (isOpen) {
        mobileNav.setAttribute("hidden", "");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      } else {
        mobileNav.removeAttribute("hidden");
        mobileMenuBtn.setAttribute("aria-expanded", "true");
      }
    });
    $$("a", mobileNav).forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.setAttribute("hidden", "");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ==========================================================================
     2. FEATURED PRODUCT GRID & FILTERING + 3D HOVER TILT
     ========================================================================== */
  function renderProducts() {
    var grid = $("#productGrid");
    if (!grid) return;

    var list = FRAGRANCES.filter(function (item) {
      if (state.filter === "all") return true;
      if (state.filter === "saved") return state.wishlist.has(item.id);
      return item.collection === state.filter;
    });

    if (list.length === 0) {
      grid.innerHTML =
        '<div class="empty-state">' +
        '<p>No saved fragrances yet. Click the heart icon on any flacon to curate your personal wishlist.</p>' +
        '<button type="button" class="btn btn--outline" id="resetFilterBtn">Show All Fragrances</button>' +
        '</div>';
      var resetBtn = $("#resetFilterBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () { setFilter("all"); });
      }
      return;
    }

    grid.innerHTML = list.map(function (item) {
      var saved = state.wishlist.has(item.id);
      return (
        '<article class="product-card" data-id="' + item.id + '">' +
          '<button type="button" class="wishlist-btn ' + (saved ? "is-saved" : "") + '" data-wish="' + item.id + '" aria-label="Save ' + item.name + '">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 20.5s-7.5-4.7-9.5-9.2C1.1 8 3 4.5 6.8 4.5c2 0 3.7 1.1 5.2 2.8 1.5-1.7 3.2-2.8 5.2-2.8 3.8 0 5.7 3.5 4.3 6.8-2 4.5-9.5 9.2-9.5 9.2Z"/></svg>' +
          '</button>' +
          '<div class="product-card__media" data-quickview="' + item.id + '">' +
            '<img src="' + item.image + '" alt="' + item.name + ' — ' + item.concentration + ' bottle" referrerpolicy="no-referrer">' +
            '<span class="product-card__sheen" aria-hidden="true"></span>' +
            '<button type="button" class="product-card__quickview" data-quickview="' + item.id + '">Inspect Notes · 50ml</button>' +
          '</div>' +
          '<div class="product-card__info">' +
            '<h3 class="product-card__title">' + item.name + '</h3>' +
            '<p class="product-card__type">' + item.concentration + '</p>' +
            '<p class="product-card__notes-line">' + item.shortNotes + '</p>' +
            '<p class="product-card__price tabular">' + formatMoney(item.price50) + '</p>' +
            '<button type="button" class="product-card__add" data-add="' + item.id + '">Add to Cart</button>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    attachCardEvents();
  }

  function attachCardEvents() {
    $$("[data-add]", $("#productGrid")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        addToBag(btn.getAttribute("data-add"), "50ml");
      });
    });

    $$("[data-wish]", $("#productGrid")).forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        toggleWishlist(btn.getAttribute("data-wish"));
      });
    });

    $$("[data-quickview]", $("#productGrid")).forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.stopPropagation();
        openQuickView(el.getAttribute("data-quickview"));
      });
    });

    // Subtle 3D tilt on pointer move
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      $$(".product-card", $("#productGrid")).forEach(function (card) {
        card.addEventListener("mousemove", function (e) {
          var rect = card.getBoundingClientRect();
          var x = (e.clientX - rect.left) / rect.width - 0.5;
          var y = (e.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = "perspective(700px) rotateY(" + (x * 4.5).toFixed(2) + "deg) rotateX(" + (-y * 4.5).toFixed(2) + "deg) translateY(-4px)";
        });
        card.addEventListener("mouseleave", function () {
          card.style.transform = "";
        });
      });
    }
  }

  function setFilter(filterKey) {
    state.filter = filterKey;
    $$(".filter-tab").forEach(function (tab) {
      var active = tab.getAttribute("data-filter") === filterKey;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    renderProducts();
  }

  $$(".filter-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      setFilter(tab.getAttribute("data-filter"));
    });
  });

  $$("[data-filter-jump]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.getAttribute("data-filter-jump");
      setFilter(target);
      var featured = $("#featured");
      if (featured) featured.scrollIntoView({ behavior: "smooth" });
    });
  });

  var viewAllBtn = $("#viewAllBtn");
  if (viewAllBtn) {
    viewAllBtn.addEventListener("click", function () {
      setFilter("all");
      showToast("Displaying the complete Veloura collection.");
    });
  }

  function toggleWishlist(id) {
    if (state.wishlist.has(id)) {
      state.wishlist.delete(id);
      showToast("Removed from saved fragrances.");
    } else {
      state.wishlist.add(id);
      var item = FRAGRANCES.find(function (f) { return f.id === id; });
      showToast((item ? item.name : "Fragrance") + " saved to your wishlist.");
    }
    var countEl = $("#wishlistCount");
    if (countEl) countEl.textContent = String(state.wishlist.size);
    renderProducts();
  }

  var wishlistFilterBtn = $("#wishlistFilterBtn");
  if (wishlistFilterBtn) {
    wishlistFilterBtn.addEventListener("click", function () {
      setFilter("saved");
      var featured = $("#featured");
      if (featured) featured.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ==========================================================================
     3. SHOPPING BAG DRAWER & CHECKOUT STATE
     ========================================================================== */
  function addToBag(id, size) {
    var existing;
    if (id === "discovery-coffret") {
      existing = state.bag.find(function (i) { return i.id === "discovery-coffret"; });
      if (existing) {
        existing.qty += 1;
      } else {
        state.bag.push({
          id: "discovery-coffret",
          name: "5-Scent Discovery Coffret",
          size: "5 × 2ml Set",
          price: 45,
          image: "src/assets/images/veloura_atelier_discovery_1795716971368.jpg",
          qty: 1
        });
      }
      updateBagUI(true);
      showToast("5-Scent Discovery Coffret added to your bag.");
      return;
    }

    var product = FRAGRANCES.find(function (f) { return f.id === id; });
    if (!product) return;
    var chosenSize = size || "50ml";
    var unitPrice = product.sizes[chosenSize] || product.price50;

    existing = state.bag.find(function (i) { return i.id === id && i.size === chosenSize; });
    if (existing) {
      existing.qty += 1;
    } else {
      state.bag.push({
        id: product.id,
        name: product.name,
        size: chosenSize + " · " + product.concentration,
        price: unitPrice,
        image: product.image,
        qty: 1
      });
    }

    updateBagUI(true);
    showToast(product.name + " (" + chosenSize + ") added to your bag.");
  }

  function updateBagUI(bump) {
    var totalQty = state.bag.reduce(function (sum, item) { return sum + item.qty; }, 0);
    var subtotal = state.bag.reduce(function (sum, item) { return sum + item.price * item.qty; }, 0);
    var discount = state.promoApplied ? subtotal * 0.2 : 0;
    var total = Math.max(0, subtotal - discount);

    var bagCount = $("#bagCount");
    if (bagCount) bagCount.textContent = String(totalQty);

    if (bump) {
      var trigger = $("#bagOpenBtn");
      if (trigger) {
        trigger.classList.remove("is-bumped");
        void trigger.offsetWidth;
        trigger.classList.add("is-bumped");
      }
    }

    var shipEl = $("#shippingProgress");
    if (shipEl) {
      var remaining = Math.max(0, 75 - total);
      var pct = Math.min(100, (total / 75) * 100);
      shipEl.innerHTML =
        (remaining === 0
          ? "<strong>Complimentary shipping unlocked</strong> — plus 2 free samples included."
          : "Add <strong>" + formatMoney(remaining) + "</strong> more for complimentary shipping.") +
        '<div class="shipping-track"><div class="shipping-fill" style="width:' + pct.toFixed(0) + '%"></div></div>';
    }

    var itemsEl = $("#bagItems");
    var footerEl = $("#bagFooter");
    if (itemsEl && footerEl) {
      if (state.bag.length === 0) {
        itemsEl.innerHTML =
          '<div class="bag-empty">' +
          '<p>Your Veloura bag is currently empty.</p>' +
          '<button type="button" class="btn btn--outline" id="bagExploreBtn">Explore Fragrances</button>' +
          '</div>';
        footerEl.style.display = "none";
        var exploreBtn = $("#bagExploreBtn");
        if (exploreBtn) {
          exploreBtn.addEventListener("click", function () {
            closeBag();
            var featured = $("#featured");
            if (featured) featured.scrollIntoView({ behavior: "smooth" });
          });
        }
      } else {
        footerEl.style.display = "block";
        itemsEl.innerHTML = state.bag.map(function (item, idx) {
          return (
            '<div class="bag-item">' +
              '<img class="bag-item__img" src="' + item.image + '" alt="' + item.name + '" referrerpolicy="no-referrer">' +
              '<div>' +
                '<div class="bag-item__top">' +
                  '<h3 class="bag-item__name">' + item.name + '</h3>' +
                  '<span class="tabular">' + formatMoney(item.price * item.qty) + '</span>' +
                '</div>' +
                '<p class="bag-item__meta">' + item.size + '</p>' +
                '<div class="bag-item__controls">' +
                  '<div class="qty-stepper">' +
                    '<button type="button" data-qty-dec="' + idx + '" aria-label="Decrease quantity">−</button>' +
                    '<span>' + item.qty + '</span>' +
                    '<button type="button" data-qty-inc="' + idx + '" aria-label="Increase quantity">+</button>' +
                  '</div>' +
                  '<button type="button" class="remove-item-btn" data-remove="' + idx + '">Remove</button>' +
                '</div>' +
              '</div>' +
            '</div>'
          );
        }).join("");

        $$("[data-qty-dec]", itemsEl).forEach(function (b) {
          b.addEventListener("click", function () {
            var i = Number(b.getAttribute("data-qty-dec"));
            if (state.bag[i].qty > 1) state.bag[i].qty -= 1;
            else state.bag.splice(i, 1);
            updateBagUI(false);
          });
        });
        $$("[data-qty-inc]", itemsEl).forEach(function (b) {
          b.addEventListener("click", function () {
            var i = Number(b.getAttribute("data-qty-inc"));
            state.bag[i].qty += 1;
            updateBagUI(false);
          });
        });
        $$("[data-remove]", itemsEl).forEach(function (b) {
          b.addEventListener("click", function () {
            var i = Number(b.getAttribute("data-remove"));
            state.bag.splice(i, 1);
            updateBagUI(false);
          });
        });
      }
    }

    var subEl = $("#bagSubtotal");
    var discRow = $("#bagDiscountRow");
    var discVal = $("#bagDiscountVal");
    var totalEl = $("#bagTotal");

    if (subEl) subEl.textContent = formatMoney(subtotal);
    if (discRow && discVal) {
      if (state.promoApplied && subtotal > 0) {
        discRow.removeAttribute("hidden");
        discVal.textContent = "-" + formatMoney(discount);
      } else {
        discRow.setAttribute("hidden", "");
      }
    }
    if (totalEl) totalEl.textContent = formatMoney(total);
  }

  function openBag() {
    var drawer = $("#bagDrawer");
    var backdrop = $("#bagBackdrop");
    if (drawer && backdrop) {
      drawer.removeAttribute("hidden");
      backdrop.removeAttribute("hidden");
      document.body.style.overflow = "hidden";
    }
  }

  function closeBag() {
    var drawer = $("#bagDrawer");
    var backdrop = $("#bagBackdrop");
    if (drawer && backdrop) {
      drawer.setAttribute("hidden", "");
      backdrop.setAttribute("hidden", "");
      document.body.style.overflow = "";
    }
  }

  var bagOpenBtn = $("#bagOpenBtn");
  var bagCloseBtn = $("#bagCloseBtn");
  var bagBackdrop = $("#bagBackdrop");
  if (bagOpenBtn) bagOpenBtn.addEventListener("click", openBag);
  if (bagCloseBtn) bagCloseBtn.addEventListener("click", closeBag);
  if (bagBackdrop) bagBackdrop.addEventListener("click", closeBag);

  /* Promo Code Handling */
  function applyPromo(codeStr) {
    var normalized = (codeStr || "").trim().toUpperCase();
    if (normalized === "VELOURA20") {
      state.promoApplied = true;
      var input = $("#bagPromoInput");
      if (input) input.value = "VELOURA20";
      updateBagUI(false);
      showToast("20% privilege discount (VELOURA20) applied to your bag.");
    } else {
      showToast("Try code VELOURA20 for 20% off your order.");
    }
  }

  var bagPromoBtn = $("#bagPromoBtn");
  if (bagPromoBtn) {
    bagPromoBtn.addEventListener("click", function () {
      var input = $("#bagPromoInput");
      applyPromo(input ? input.value : "");
    });
  }

  var applyPromoBtn = $("#applyPromoBtn");
  if (applyPromoBtn) {
    applyPromoBtn.addEventListener("click", function () {
      applyPromo("VELOURA20");
      var featured = $("#featured");
      if (featured) featured.scrollIntoView({ behavior: "smooth" });
    });
  }

  var promoCodeCopy = $("#promoCodeCopy");
  if (promoCodeCopy) {
    promoCodeCopy.addEventListener("click", function () {
      applyPromo("VELOURA20");
    });
  }

  var checkoutBtn = $("#checkoutBtn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {
      if (state.bag.length === 0) return;
      var total = $("#bagTotal") ? $("#bagTotal").textContent : "$0.00";
      var orderNum = "VP-" + Math.floor(1040 + Math.random() * 8900);
      var itemsEl = $("#bagItems");
      if (itemsEl) {
        itemsEl.innerHTML =
          '<div class="bag-empty">' +
          '<p class="eyebrow">Order Confirmed</p>' +
          '<h3 style="font-size:1.8rem;margin-bottom:0.5rem;">Merci — ' + orderNum + '</h3>' +
          '<p>Your order totaling <strong>' + total + '</strong> is being prepared in Grasse with luxury gift wrapping and two complimentary sample vials.</p>' +
          '</div>';
      }
      state.bag = [];
      state.promoApplied = false;
      var bagCount = $("#bagCount");
      if (bagCount) bagCount.textContent = "0";
      var footerEl = $("#bagFooter");
      if (footerEl) footerEl.style.display = "none";
      showToast("Order " + orderNum + " confirmed!");
    });
  }

  /* ==========================================================================
     4. INTERACTIVE OLFACTORY PYRAMID EXPLORER
     ========================================================================== */
  function renderOlfactoryExplorer() {
    var selector = $("#olfactorySelector");
    if (!selector) return;

    selector.innerHTML = FRAGRANCES.map(function (f) {
      var active = f.id === state.activeOlfactoryId;
      return (
        '<button type="button" class="olfactory-tab ' + (active ? "is-active" : "") + '" data-olf="' + f.id + '" role="tab" aria-selected="' + (active ? "true" : "false") + '">' +
        f.name +
        '</button>'
      );
    }).join("");

    $$("[data-olf]", selector).forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeOlfactoryId = btn.getAttribute("data-olf");
        renderOlfactoryExplorer();
      });
    });

    var current = FRAGRANCES.find(function (f) { return f.id === state.activeOlfactoryId; }) || FRAGRANCES[0];
    var dossier = $("#olfactoryDossier");
    if (dossier) {
      dossier.innerHTML =
        '<div class="dossier-header">' +
          '<h3>' + current.name + '</h3>' +
          '<span class="dossier-family">' + current.collectionLabel + '</span>' +
        '</div>' +
        '<p class="dossier-desc">' + current.description + '</p>' +
        '<div class="dossier-tiers">' +
          '<div class="dossier-tier ' + (state.activeTier === "top" ? "is-active" : "") + '" data-tier-card="top">' +
            '<div class="dossier-tier__top"><span class="dossier-tier__label">Top Notes · First Impression</span><span class="dossier-tier__timing">0–20 min</span></div>' +
            '<p class="dossier-tier__notes">' + current.topNotes + '</p>' +
          '</div>' +
          '<div class="dossier-tier ' + (state.activeTier === "heart" ? "is-active" : "") + '" data-tier-card="heart">' +
            '<div class="dossier-tier__top"><span class="dossier-tier__label">Heart Notes · The Soul</span><span class="dossier-tier__timing">20 min – 4 hrs</span></div>' +
            '<p class="dossier-tier__notes">' + current.heartNotes + '</p>' +
          '</div>' +
          '<div class="dossier-tier ' + (state.activeTier === "base" ? "is-active" : "") + '" data-tier-card="base">' +
            '<div class="dossier-tier__top"><span class="dossier-tier__label">Base Notes · Lasting Trail</span><span class="dossier-tier__timing">4 – 12+ hrs</span></div>' +
            '<p class="dossier-tier__notes">' + current.baseNotes + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="dossier-metrics">' +
          '<div><span class="metric-box__label">Concentration</span><span class="metric-box__val tabular">' + current.oilPct + '</span></div>' +
          '<div><span class="metric-box__label">Skin Longevity</span><span class="metric-box__val tabular">' + current.longevity + '</span></div>' +
          '<div><span class="metric-box__label">Sillage Trail</span><span class="metric-box__val">' + current.sillage + '</span></div>' +
        '</div>' +
        '<div style="display:flex;gap:0.75rem;flex-wrap:wrap;">' +
          '<button type="button" class="btn btn--primary" id="olfAddBtn">Add ' + current.name + ' (50ml · ' + formatMoney(current.price50) + ')</button>' +
          '<button type="button" class="btn btn--outline" id="olfInspectBtn">View Bottle Sizes</button>' +
        '</div>';

      $$("[data-tier-card]", dossier).forEach(function (card) {
        card.addEventListener("click", function () {
          setActiveTier(card.getAttribute("data-tier-card"));
        });
      });

      var olfAdd = $("#olfAddBtn");
      if (olfAdd) olfAdd.addEventListener("click", function () { addToBag(current.id, "50ml"); });

      var olfInspect = $("#olfInspectBtn");
      if (olfInspect) olfInspect.addEventListener("click", function () { openQuickView(current.id); });
    }

    syncPyramidSVG();
  }

  function setActiveTier(tier) {
    state.activeTier = tier;
    syncPyramidSVG();
    $$("[data-tier-card]").forEach(function (el) {
      el.classList.toggle("is-active", el.getAttribute("data-tier-card") === tier);
    });
  }

  function syncPyramidSVG() {
    $$(".pyr-tier").forEach(function (poly) {
      poly.classList.toggle("is-active", poly.getAttribute("data-tier") === state.activeTier);
    });
  }

  $$(".pyr-tier").forEach(function (poly) {
    poly.addEventListener("click", function () {
      setActiveTier(poly.getAttribute("data-tier"));
    });
  });

  /* ==========================================================================
     5. DISCOVERY COFFRET BUTTON
     ========================================================================== */
  var addDiscoveryBtn = $("#addDiscoveryBtn");
  if (addDiscoveryBtn) {
    addDiscoveryBtn.addEventListener("click", function () {
      addToBag("discovery-coffret");
    });
  }

  /* ==========================================================================
     6. QUICK-VIEW MODAL & JOURNAL READER MODAL
     ========================================================================== */
  function openModal(html) {
    var backdrop = $("#modalBackdrop");
    var content = $("#modalContent");
    if (!backdrop || !content) return;
    content.innerHTML = html;
    backdrop.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    var backdrop = $("#modalBackdrop");
    if (backdrop) backdrop.setAttribute("hidden", "");
    document.body.style.overflow = "";
  }

  var modalCloseBtn = $("#modalCloseBtn");
  var modalBackdrop = $("#modalBackdrop");
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", function (e) {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  function openQuickView(id) {
    var p = FRAGRANCES.find(function (f) { return f.id === id; });
    if (!p) return;
    var selectedSize = "50ml";

    openModal(
      '<div class="modal-pdp">' +
        '<div class="modal-pdp__img">' +
          '<img src="' + p.image + '" alt="' + p.name + '" referrerpolicy="no-referrer">' +
        '</div>' +
        '<div class="modal-pdp__body">' +
          '<p class="eyebrow">' + p.collectionLabel + ' · ' + p.concentration + '</p>' +
          '<h2 id="modalTitle">' + p.name + '</h2>' +
          '<p class="modal-pdp__price tabular" id="modalPrice">' + formatMoney(p.sizes[selectedSize]) + '</p>' +
          '<p style="color:var(--ink-muted);margin:0 0 1rem;">' + p.description + '</p>' +
          '<p style="font-size:0.74rem;letter-spacing:0.12em;text-transform:uppercase;margin:0;">Select Flacon Size</p>' +
          '<div class="size-pills" id="modalSizePills">' +
            '<button type="button" class="size-btn" data-size="30ml">30ml · Travel</button>' +
            '<button type="button" class="size-btn is-active" data-size="50ml">50ml · Signature</button>' +
            '<button type="button" class="size-btn" data-size="100ml">100ml · Atelier</button>' +
          '</div>' +
          '<div class="modal-notes-list">' +
            '<div><strong>Top</strong>' + p.topNotes + '</div>' +
            '<div><strong>Heart</strong>' + p.heartNotes + '</div>' +
            '<div><strong>Base</strong>' + p.baseNotes + '</div>' +
          '</div>' +
          '<button type="button" class="btn btn--primary btn--full" id="modalAddBtn">Add to Bag — ' + formatMoney(p.sizes[selectedSize]) + '</button>' +
        '</div>' +
      '</div>'
    );

    var modalAddBtn = $("#modalAddBtn");
    var modalPrice = $("#modalPrice");
    $$("#modalSizePills .size-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedSize = btn.getAttribute("data-size");
        $$("#modalSizePills .size-btn").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        var price = p.sizes[selectedSize];
        if (modalPrice) modalPrice.textContent = formatMoney(price);
        if (modalAddBtn) modalAddBtn.textContent = "Add to Bag — " + formatMoney(price);
      });
    });

    if (modalAddBtn) {
      modalAddBtn.addEventListener("click", function () {
        addToBag(p.id, selectedSize);
        closeModal();
        openBag();
      });
    }
  }

  /* Journal Essay Modal */
  $$(".journal-read-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var idx = Number(btn.getAttribute("data-article"));
      var art = JOURNAL_ARTICLES[idx];
      if (!art) return;
      openModal(
        '<article class="modal-article">' +
          '<p class="eyebrow">' + art.meta + '</p>' +
          '<h2 id="modalTitle">' + art.title + '</h2>' +
          '<img src="' + art.image + '" alt="' + art.title + '" referrerpolicy="no-referrer">' +
          art.paragraphs.map(function (para) {
            return '<p style="color:var(--ink-muted);margin:0 0 1rem;">' + para + '</p>';
          }).join("") +
        '</article>'
      );
    });
  });

  /* ==========================================================================
     7. LIVE SEARCH OVERLAY
     ========================================================================== */
  var searchOverlay = $("#searchOverlay");
  var searchOpenBtn = $("#searchOpenBtn");
  var searchCloseBtn = $("#searchCloseBtn");
  var searchInput = $("#searchInput");
  var searchResults = $("#searchResults");

  function renderSearch(query) {
    if (!searchResults) return;
    var q = (query || "").trim().toLowerCase();
    var matches = FRAGRANCES.filter(function (f) {
      if (!q) return true;
      var hay = (f.name + " " + f.collectionLabel + " " + f.topNotes + " " + f.heartNotes + " " + f.baseNotes).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (matches.length === 0) {
      searchResults.innerHTML = '<p style="grid-column:1/-1;color:var(--ink-muted);">No fragrances matched "' + q + '". Try Rose, Vanilla, Bergamot, or Oud.</p>';
      return;
    }

    searchResults.innerHTML = matches.map(function (m) {
      return (
        '<div class="product-card" style="cursor:pointer;" data-search-pick="' + m.id + '">' +
          '<div class="product-card__media"><img src="' + m.image + '" alt="' + m.name + '" referrerpolicy="no-referrer"></div>' +
          '<div class="product-card__info">' +
            '<h3 class="product-card__title">' + m.name + '</h3>' +
            '<p class="product-card__type">' + m.concentration + '</p>' +
            '<p class="product-card__notes-line">' + m.shortNotes + '</p>' +
            '<p class="product-card__price tabular">' + formatMoney(m.price50) + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    $$("[data-search-pick]", searchResults).forEach(function (card) {
      card.addEventListener("click", function () {
        var id = card.getAttribute("data-search-pick");
        if (searchOverlay) searchOverlay.setAttribute("hidden", "");
        document.body.style.overflow = "";
        openQuickView(id);
      });
    });
  }

  if (searchOpenBtn && searchOverlay) {
    searchOpenBtn.addEventListener("click", function () {
      searchOverlay.removeAttribute("hidden");
      document.body.style.overflow = "hidden";
      renderSearch("");
      if (searchInput) setTimeout(function () { searchInput.focus(); }, 60);
    });
  }
  if (searchCloseBtn && searchOverlay) {
    searchCloseBtn.addEventListener("click", function () {
      searchOverlay.setAttribute("hidden", "");
      document.body.style.overflow = "";
    });
  }
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderSearch(searchInput.value);
    });
  }

  /* Escape key closes overlays */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeBag();
      closeModal();
      if (searchOverlay && !searchOverlay.hasAttribute("hidden")) {
        searchOverlay.setAttribute("hidden", "");
        document.body.style.overflow = "";
      }
    }
  });

  /* ==========================================================================
     8. TESTIMONIAL CAROUSEL
     ========================================================================== */
  function renderReviews() {
    var grid = $("#testimonialGrid");
    if (!grid) return;

    var cards = [];
    for (var i = 0; i < 3; i++) {
      var rev = REVIEWS[(state.reviewOffset + i) % REVIEWS.length];
      var initials = rev.name.split(" ").map(function (w) { return w[0]; }).join("");
      cards.push(
        '<article class="review-card">' +
          '<div>' +
            '<div class="review-card__top">' +
              '<span class="review-card__quote-mark" aria-hidden="true">“</span>' +
              '<span class="review-card__stars" aria-label="5 out of 5 stars">★★★★★</span>' +
            '</div>' +
            '<p class="review-card__text">“' + rev.text + '”</p>' +
          '</div>' +
          '<div class="review-card__author">' +
            '<span class="review-card__avatar" aria-hidden="true">' + initials + '</span>' +
            '<div>' +
              '<span class="review-card__name">' + rev.name + '</span>' +
              '<span class="review-card__verified">' + rev.verified + '</span>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }
    grid.innerHTML = cards.join("");
  }

  var prevReviewBtn = $("#prevReviewBtn");
  var nextReviewBtn = $("#nextReviewBtn");
  if (prevReviewBtn) {
    prevReviewBtn.addEventListener("click", function () {
      state.reviewOffset = (state.reviewOffset - 1 + REVIEWS.length) % REVIEWS.length;
      renderReviews();
    });
  }
  if (nextReviewBtn) {
    nextReviewBtn.addEventListener("click", function () {
      state.reviewOffset = (state.reviewOffset + 1) % REVIEWS.length;
      renderReviews();
    });
  }

  /* ==========================================================================
     9. NEWSLETTER FORM
     ========================================================================== */
  var newsletterForm = $("#newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = $("#newsletterEmail");
      var email = input ? input.value.trim() : "";
      if (!email) return;
      if (input) input.value = "";
      showToast("Welcome to the Maison. Your 20% code VELOURA20 is ready.");
    });
  }

  /* ==========================================================================
     10. SCROLL REVEAL & COMPOSITOR PARALLAX
     ========================================================================== */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });

    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
  }

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducedMotion) {
    var heroImg = $(".hero__img");
    var parallaxImg = $(".parallax-img");
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var y = window.scrollY || 0;
        if (heroImg && y < 900) {
          heroImg.style.transform = "scale(1.04) translateY(" + (y * 0.08).toFixed(1) + "px)";
        }
        if (parallaxImg) {
          var rect = parallaxImg.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            var offset = (rect.top - window.innerHeight * 0.5) * -0.04;
            parallaxImg.style.transform = "scale(1.06) translateY(" + offset.toFixed(1) + "px)";
          }
        }
        ticking = false;
      });
    }, { passive: true });
  }

  /* Initialize UI */
  renderProducts();
  renderOlfactoryExplorer();
  renderReviews();
  updateBagUI(false);
})();
