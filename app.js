/**
 * Upright Web Application
 * Handles view navigation, product configurators, catalog grids, smart chip phone app telemetry, and shopping bag.
 */

(() => {
  const DATA = window.UPRIGHT_DATA;
  const GFX = window.UPRIGHT_GRAPHICS;

  const state = {
    view: "landing", // "landing" | "categories" | "product"
    productId: "normal-bottles",
    selectedColor: "light-blue",
    selectedDesign: "space",
    selectedBaseColor: "light-blue",
    baseDetached: false,
    showFitPreview: true,
    colorTabOpen: false,
    dealBannerExpanded: false,
    selectedDealOption: null, // null | "a" | "b"
    previewHolidayIds: [], // empty = real date (Dec 12 -> ["winter-holiday"])
    expandedCalendarId: null,
    // Option B & Bottle+smartness 1-click Free Base bundle state
    dealBundleDesign: "tsunami",
    dealBundleColor: "blue",
    dealBundleBaseColor: "light-blue",
    smartFreeBaseColor: "light-blue", // "none" or base color id
    // Smart chip live telemetry simulation
    smartTempF: 44,
    smartUseCelsius: false,
    smartWaterMl: 540,
    smartGoalMl: 750,
    smartReminderActive: false,
    smartMinutesLeft: 18,
    // Cart & Tip (stored in exact BigInt cents so $0.01 to $1,000,000,000,000,000.00 has zero float drift)
    cart: [],
    tipCents: 0n,
    tipInputRaw: "",
    tipPresetMode: "0", // "0" | "0.01" | "1" | "5" | "15%" | "1000000000000000" | "custom"
    tipError: "",
    checkoutStep: "bag" // "bag" | "details"
  };

  // DOM References
  const els = {
    header: document.getElementById("site-header"),
    globalPreviewBar: document.getElementById("global-preview-bar"),
    headerLogoMark: document.getElementById("header-logo-mark"),
    headerLogoBtn: document.getElementById("header-logo-btn"),
    landingShowcase: document.getElementById("landing-showcase"),
    landingLogo: document.getElementById("landing-logo"),
    browseBtn: document.getElementById("browse-btn"),
    dealsBtn: document.getElementById("deals-btn"),
    backToHomeBtn: document.getElementById("back-to-home-btn"),
    backToCategoriesBtn: document.getElementById("back-to-categories-btn"),
    dealsBackHomeBtn: document.getElementById("deals-back-home-btn"),
    dealsBrowseBtn: document.getElementById("deals-browse-btn"),
    viewLanding: document.getElementById("view-landing"),
    viewCategories: document.getElementById("view-categories"),
    viewProduct: document.getElementById("view-product"),
    viewDeals: document.getElementById("view-deals"),
    categoriesGrid: document.getElementById("categories-grid"),
    productBreadcrumb: document.getElementById("product-breadcrumb"),
    productWorkspace: document.getElementById("product-workspace"),
    dealsWorkspace: document.getElementById("deals-workspace"),
    openCartBtn: document.getElementById("open-cart-btn"),
    closeCartBtn: document.getElementById("close-cart-btn"),
    cartBackdrop: document.getElementById("cart-backdrop"),
    cartDrawer: document.getElementById("cart-drawer"),
    cartDrawerTitle: document.getElementById("cart-drawer-title"),
    cartBagView: document.getElementById("cart-bag-view"),
    cartCheckoutView: document.getElementById("cart-checkout-view"),
    cartItemsList: document.getElementById("cart-items-list"),
    cartSubtotal: document.getElementById("cart-subtotal"),
    cartTipSection: document.getElementById("cart-tip-section"),
    cartTipInput: document.getElementById("cart-tip-input"),
    cartTipError: document.getElementById("cart-tip-error"),
    cartTipRow: document.getElementById("cart-tip-row"),
    cartTipDisplay: document.getElementById("cart-tip-display"),
    cartGrandTotal: document.getElementById("cart-grand-total"),
    cartCountBadge: document.getElementById("cart-count-badge"),
    checkoutBtn: document.getElementById("checkout-btn"),
    checkoutBackBtn: document.getElementById("checkout-back-btn"),
    checkoutSubmitBtn: document.getElementById("checkout-submit-btn"),
    checkoutSummaryTotal: document.getElementById("checkout-summary-total"),
    checkoutFormError: document.getElementById("checkout-form-error"),
    coFirstName: document.getElementById("co-first-name"),
    coMiddleName: document.getElementById("co-middle-name"),
    coLastName: document.getElementById("co-last-name"),
    coPhone: document.getElementById("co-phone"),
    coEmergencyPhone: document.getElementById("co-emergency-phone"),
    coAddress: document.getElementById("co-address"),
    coTown: document.getElementById("co-town"),
    coCounty: document.getElementById("co-county"),
    coState: document.getElementById("co-state"),
    coZip: document.getElementById("co-zip"),
    coCountry: document.getElementById("co-country"),
    toastBanner: document.getElementById("toast-banner")
  };

  let toastTimer = null;

  function init() {
    els.headerLogoMark.innerHTML = GFX.renderLogoSVG({ size: 32, light: false });
    if (els.landingShowcase) {
      const flagshipPack = [
        { colorId: "blue", designId: "space", baseColorId: "red", width: 112, height: 186, cls: "showcase-flank" },
        { colorId: "purple", designId: "unicorns", baseColorId: "pink", width: 132, height: 220, cls: "showcase-hero" },
        { colorId: "aquamarine", designId: "tsunami", baseColorId: "dark-blue", width: 112, height: 186, cls: "showcase-flank" }
      ];
      els.landingShowcase.innerHTML = flagshipPack
        .map(
          (item) => `
          <div class="landing-bottle-wrap ${item.cls}">
            ${GFX.renderBottleSVG({
              colorId: item.colorId,
              designId: item.designId,
              baseColorId: item.baseColorId,
              hasSmartChip: true,
              width: item.width,
              height: item.height
            })}
          </div>
        `
        )
        .join("");
    }
    els.landingLogo.innerHTML = GFX.renderLogoSVG({ size: 84, light: true });
    renderCategoriesGrid();
    bindGlobalEvents();
    syncUI();
  }

  function bindGlobalEvents() {
    els.browseBtn.addEventListener("click", () => navigateTo("categories"));
    els.dealsBtn.addEventListener("click", () => navigateTo("deals"));
    els.headerLogoBtn.addEventListener("click", () => navigateTo("landing"));
    els.backToHomeBtn.addEventListener("click", () => navigateTo("landing"));
    els.backToCategoriesBtn.addEventListener("click", () => navigateTo("categories"));
    els.dealsBackHomeBtn.addEventListener("click", () => navigateTo("landing"));
    els.dealsBrowseBtn.addEventListener("click", () => navigateTo("categories"));

    // Header navigation pills
    document.querySelectorAll(".header-nav .nav-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const view = btn.dataset.view;
        const pid = btn.dataset.product;
        if (view === "categories" || view === "deals") {
          navigateTo(view);
        } else if (pid) {
          openProduct(pid);
        }
      });
    });

    // Cart Drawer & Escape key to close modal
    els.openCartBtn.addEventListener("click", openCart);
    els.closeCartBtn.addEventListener("click", closeCart);
    els.cartBackdrop.addEventListener("click", closeCart);
    els.checkoutBtn.addEventListener("click", () => {
      if (state.cart.length === 0 || state.tipError) return;
      state.checkoutStep = "details";
      renderCart();
      if (els.coFirstName) els.coFirstName.focus();
    });
    els.checkoutBackBtn.addEventListener("click", () => {
      state.checkoutStep = "bag";
      renderCart();
    });
    els.cartCheckoutView.addEventListener("submit", (e) => {
      e.preventDefault();
      handleCheckout();
    });
    els.cartCheckoutView.querySelectorAll("input").forEach((inp) => {
      inp.addEventListener("input", () => {
        inp.classList.remove("field-invalid");
        els.checkoutFormError.textContent = "";
        els.checkoutFormError.classList.add("hidden");
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.cartDrawer.classList.contains("hidden")) {
        closeCart();
      }
    });

    // Tip Presets & Custom Input
    document.querySelectorAll("[data-tip-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = btn.dataset.tipPreset;
        state.tipPresetMode = preset;
        state.tipError = "";

        if (preset === "0") {
          state.tipCents = 0n;
          state.tipInputRaw = "";
        } else if (preset === "15%") {
          const summary = DATA.evaluateCart(state.cart, getActiveHolidayId());
          const subCents = BigInt(Math.round(summary.subtotal * 100));
          const computed = (subCents * 15n + 50n) / 100n;
          state.tipCents = computed > 0n ? computed : 1n;
          state.tipInputRaw = formatCentsPlain(state.tipCents);
        } else {
          const parsed = parseTipToCents(preset);
          state.tipCents = parsed.cents;
          state.tipInputRaw = formatCentsPlain(parsed.cents);
        }

        els.cartTipInput.value = state.tipInputRaw;
        btn.blur();
        renderCart();
      });
    });

    els.cartTipInput.addEventListener("input", (e) => {
      state.tipPresetMode = "custom";
      state.tipInputRaw = e.target.value;
      const parsed = parseTipToCents(state.tipInputRaw);
      state.tipCents = parsed.cents;
      state.tipError = parsed.valid ? "" : parsed.error;
      renderCart();
    });
  }

  const MAX_TIP_CENTS = 100000000000000000n; // $1,000,000,000,000,000.00 (1 quadrillion dollars)

  function parseTipToCents(raw) {
    const cleaned = String(raw || "")
      .trim()
      .replace(/[$,\s]/g, "");
    if (!cleaned) {
      return { valid: true, cents: 0n, error: "" };
    }
    if (!/^(?:\d+(?:\.\d{1,2})?|\.\d{1,2})$/.test(cleaned)) {
      return {
        valid: false,
        cents: 0n,
        error: "Enter a valid amount between $0.01 and $1,000,000,000,000,000.00."
      };
    }
    const parts = cleaned.split(".");
    const wholeStr = parts[0] || "0";
    const fracStr = (parts[1] || "").padEnd(2, "0");
    const cents = BigInt(wholeStr) * 100n + BigInt(fracStr);
    if (cents === 0n) {
      return { valid: true, cents: 0n, error: "" };
    }
    if (cents < 1n || cents > MAX_TIP_CENTS) {
      return {
        valid: false,
        cents: 0n,
        error: "Tip must be between $0.01 (1 cent) and $1,000,000,000,000,000.00."
      };
    }
    return { valid: true, cents, error: "" };
  }

  function formatCents(centsBigInt) {
    const whole = centsBigInt / 100n;
    const frac = (centsBigInt % 100n).toString().padStart(2, "0");
    const wholeFormatted = whole.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return `$${wholeFormatted}.${frac}`;
  }

  function formatCentsPlain(centsBigInt) {
    const whole = centsBigInt / 100n;
    const frac = (centsBigInt % 100n).toString().padStart(2, "0");
    return `${whole.toString()}.${frac}`;
  }

  function getActiveHolidayId() {
    return state.previewHolidayIds.length > 0 ? state.previewHolidayIds : DATA.getHolidayIdsForDate();
  }

  function navigateTo(view) {
    state.view = view;
    if (view === "deals") {
      state.dealBannerExpanded = false;
      state.selectedDealOption = null;
      state.expandedCalendarId = null;
    }
    syncUI();
    window.scrollTo(0, 0);
  }

  function openProduct(productId) {
    const product = DATA.getProduct(productId);
    state.productId = product.id;
    state.selectedColor = product.defaultColor || "light-blue";
    state.selectedDesign = product.defaultDesign || "no-design";
    state.selectedBaseColor = product.defaultBaseColor || "light-blue";
    state.baseDetached = false;
    state.colorTabOpen = false;
    state.view = "product";
    syncUI();
    window.scrollTo(0, 0);
  }

  function syncUI() {
    // Toggle header & global preview banner visibility
    els.header.classList.toggle("hidden", state.view === "landing");
    const showGlobalPreview = state.view !== "landing" && state.previewHolidayIds.length > 0;
    els.globalPreviewBar.classList.toggle("hidden", !showGlobalPreview);
    if (showGlobalPreview) {
      const previewLabelsHTML = state.previewHolidayIds.map((hid) => {
        const obj = DATA.HOLIDAY_SCHEDULE.find((h) => h.id === hid);
        return obj
          ? `${escapeHTML(obj.name)} (<span class="nowrap">${escapeHTML(obj.dateRange)}</span>)`
          : escapeHTML(hid);
      });
      els.globalPreviewBar.innerHTML = `
        <div class="global-preview-inner">
          <span>Previewing Holiday Pricing: <strong>${previewLabelsHTML.join(" + ")}</strong></span>
          <button type="button" id="global-reset-preview-btn" class="btn-secondary btn-xs">Reset to Today (Dec 12)</button>
        </div>
      `;
      document.getElementById("global-reset-preview-btn").addEventListener("click", () => {
        state.previewHolidayIds = [];
        renderCategoriesGrid();
        syncUI();
      });
    } else {
      els.globalPreviewBar.innerHTML = "";
    }

    // Active view sections
    els.viewLanding.classList.toggle("active", state.view === "landing");
    els.viewLanding.classList.toggle("hidden", state.view !== "landing");

    els.viewCategories.classList.toggle("active", state.view === "categories");
    els.viewCategories.classList.toggle("hidden", state.view !== "categories");

    els.viewProduct.classList.toggle("active", state.view === "product");
    els.viewProduct.classList.toggle("hidden", state.view !== "product");

    els.viewDeals.classList.toggle("active", state.view === "deals");
    els.viewDeals.classList.toggle("hidden", state.view !== "deals");

    // Highlight active nav pill & mark Holiday Deals button if a deal ends in 3 days or less
    const endingSoon = DATA.isAnyDealEndingSoon();
    if (els.dealsBtn) {
      els.dealsBtn.classList.toggle("deal-ending-soon", endingSoon);
    }
    document.querySelectorAll(".header-nav .nav-pill").forEach((btn) => {
      const isCat = state.view === "categories" && btn.dataset.view === "categories";
      const isDeals = state.view === "deals" && btn.dataset.view === "deals";
      const isProd = state.view === "product" && btn.dataset.product === state.productId;
      const isActive = isCat || isDeals || isProd;
      btn.classList.toggle("active", isActive);
      if (btn.classList.contains("nav-pill-deal")) {
        btn.classList.toggle("deal-ending-soon", endingSoon);
      }
      if (isActive) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    if (state.view === "categories") {
      renderCategoriesGrid();
    } else if (state.view === "product") {
      renderProductWorkspace();
    } else if (state.view === "deals") {
      renderDealsView();
    }

    renderCart();
  }

  function renderCategoriesGrid() {
    els.categoriesGrid.innerHTML = DATA.PRODUCTS.map((product, index) => {
      let previewHTML = "";
      if (product.id === "bases") {
        previewHTML = GFX.renderBaseOnlySVG({
          baseColorId: product.defaultBaseColor,
          showFitPreview: true,
          width: 150,
          height: 165
        });
      } else {
        previewHTML = GFX.renderBottleSVG({
          colorId: product.defaultColor,
          designId: product.defaultDesign,
          baseColorId: product.hasBase ? product.defaultBaseColor : null,
          hasSmartChip: product.hasSmartChip,
          width: 135,
          height: 235
        });
      }

      const tagsHTML = product.highlights
        .map((h) => `<span class="spec-tag">${escapeHTML(h)}</span>`)
        .join("");

      const activeHolidayId = getActiveHolidayId();
      const effectiveBasePrice = DATA.getItemPrice(product.id, product.defaultDesign, product.defaultColor, activeHolidayId);
      const stdBasePrice = DATA.getItemPrice(product.id, product.defaultDesign, product.defaultColor, null);
      let minPrice = effectiveBasePrice;
      if (product.hasBottle) {
        product.bottleDesigns.forEach((did) => {
          product.bottleColors.forEach((cid) => {
            const p = DATA.getItemPrice(product.id, did, cid, activeHolidayId);
            if (p < minPrice) minPrice = p;
          });
        });
      }

      let priceLabel = `$${effectiveBasePrice.toFixed(2)}`;
      if (minPrice < stdBasePrice && effectiveBasePrice < stdBasePrice && product.bottleDesigns.length <= 3) {
        priceLabel = `<span class="price-strike">$${stdBasePrice.toFixed(2)}</span> $${effectiveBasePrice.toFixed(2)}`;
      } else if (minPrice < effectiveBasePrice || minPrice < stdBasePrice) {
        priceLabel = `From $${minPrice.toFixed(2)}`;
      }

      return `
        <article class="category-card" data-product-id="${product.id}" tabindex="0" role="button" aria-label="Open ${escapeHTML(product.name)}">
          <div class="category-card-top">
            <span class="category-index">0${index + 1}</span>
            <span class="category-price">${priceLabel}</span>
          </div>
          <div class="category-preview">${previewHTML}</div>
          <div class="category-body">
            <h3>${escapeHTML(product.name)}</h3>
            <p class="category-tagline">${escapeHTML(product.tagline)}</p>
            <p class="category-desc">${escapeHTML(product.description)}</p>
            <div class="category-tags">${tagsHTML}</div>
          </div>
          <div class="category-footer">
            <span class="category-cta">View ${escapeHTML(product.name)} &rarr;</span>
          </div>
        </article>
      `;
    }).join("");

    els.categoriesGrid.querySelectorAll(".category-card").forEach((card) => {
      card.addEventListener("click", () => openProduct(card.dataset.productId));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProduct(card.dataset.productId);
        }
      });
    });
  }

  function renderProductWorkspace() {
    const product = DATA.getProduct(state.productId);
    els.productBreadcrumb.innerHTML = `
      <span>Upright</span> &rsaquo; <span>5 Products</span> &rsaquo; <strong>${escapeHTML(product.name)}</strong>
    `;

    // BASES PRODUCT: Dedicated 6-color studio & cards
    if (product.id === "bases") {
      const baseObj = DATA.getBaseColor(state.selectedBaseColor);
      const cartSummary = DATA.evaluateCart(state.cart, getActiveHolidayId());
      const freeBasesWaiting = Math.max(0, cartSummary.freeBaseAllowance - cartSummary.baseQty);
      const basesPriceHTML =
        freeBasesWaiting > 0
          ? `<span class="price-strike">$${product.price}</span> <span class="deal-free-text">$0.00 FREE</span> <span class="deal-inline-tag">${freeBasesWaiting} Unlocked</span>`
          : `$${product.price}`;
      const basesAddBtnLabel =
        freeBasesWaiting > 0 ? `Add FREE Base &mdash; $0.00` : `Add to Bag &mdash; $${product.price}`;
      const studioVisualHTML = GFX.renderBaseOnlySVG({
        baseColorId: state.selectedBaseColor,
        showFitPreview: state.showFitPreview,
        width: 240,
        height: 240
      });

      const baseColorPickerHTML = `
        <div class="control-group">
          <div class="control-label-row">
            <span class="control-label">Cup Base Color</span>
          </div>
          <div class="swatch-grid">
            ${product.baseColors
              .map((bid) => {
                const b = DATA.getBaseColor(bid);
                const active = bid === state.selectedBaseColor ? "active" : "";
                return `
                  <button type="button" class="swatch-btn color-circle-btn ${active}" data-action="pick-base-color" data-base-color="${b.id}" style="background:${b.hex};" title="${escapeHTML(b.name)}" aria-label="Select base color ${escapeHTML(b.name)}"></button>
                `;
              })
              .join("")}
          </div>
        </div>
      `;

      els.productWorkspace.innerHTML = `
        <div class="studio-card">
          <div class="studio-stage">
            <div class="stage-badges">
              <span class="stage-badge">${escapeHTML(product.name)}</span>
              <span class="stage-badge subtle">Attachable &amp; Detachable Cup</span>
            </div>
            <div class="stage-canvas">${studioVisualHTML}</div>
            <div class="stage-actions">
              <button type="button" id="toggle-fit-preview-btn" class="btn-secondary btn-sm">
                ${state.showFitPreview ? "Hide Bottle Fit Outline" : "Show How It Fits Standard Bottle"}
              </button>
            </div>
          </div>

          <div class="studio-controls">
            <div class="product-header-info">
              <div class="title-price-row">
                <h2 id="product-title" class="product-title">${escapeHTML(product.name)}</h2>
                <span class="product-price-lg">${basesPriceHTML}</span>
              </div>
              <p class="product-description">${escapeHTML(product.description)}</p>
            </div>
            ${baseColorPickerHTML}

            <div class="purchase-bar">
              <div class="selected-summary">
                <span class="summary-label">Selected Configuration</span>
                <strong>${escapeHTML(baseObj.name)} Base Cup${freeBasesWaiting > 0 ? " • FREE with Holiday Deal" : ""}</strong>
              </div>
              <button type="button" id="add-configured-btn" class="btn-primary btn-add-bag">
                ${basesAddBtnLabel}
              </button>
            </div>
          </div>
        </div>
        ${renderCatalogSection(product)}
      `;

      bindProductWorkspaceEvents(product);
      return;
    }

    // BOTTLE PRODUCTS (Normal bottles, Bottle+bases, Bottle+smartness, Full pack):
    // Design-first flow -> click a design to open its Color Tab panel!
    const activeHolidayId = getActiveHolidayId();
    const activeHolidayArray = Array.isArray(activeHolidayId) ? activeHolidayId : activeHolidayId ? [activeHolidayId] : [];
    const smartFreeBaseEligible =
      (product.id === "bottle-smartness" &&
        (activeHolidayArray.includes("winter-holiday") || activeHolidayArray.includes("mothers-fathers"))) ||
      (product.id === "full-pack" && activeHolidayArray.includes("black-friday"));
    const isBlackFridayExtraBase = product.id === "full-pack" && activeHolidayArray.includes("black-friday");
    const isHalloweenDarkColorsActive =
      activeHolidayArray.includes("halloween") && (product.id === "normal-bottles" || product.id === "bottle-bases");
    const includeSmartFreeBase = smartFreeBaseEligible && state.smartFreeBaseColor && state.smartFreeBaseColor !== "none";
    const smartFreeBaseObj = includeSmartFreeBase ? DATA.getBaseColor(state.smartFreeBaseColor) : null;
    const basesProduct = DATA.getProduct("bases");

    const colorObj = DATA.getBottleColor(state.selectedColor);
    const designObj = DATA.getDesign(state.selectedDesign);
    const baseObj = product.hasBase ? DATA.getBaseColor(state.selectedBaseColor) : null;
    const activePrice = DATA.getItemPrice(product.id, state.selectedDesign, state.selectedColor, activeHolidayId);
    const stdPrice = DATA.getItemPrice(product.id, state.selectedDesign, state.selectedColor, null);
    const isPlainDiscount = state.selectedDesign === "no-design";

    const configSummaryParts = [`${designObj.name} Design`, `${colorObj.name} Bottle`, "Upright Bottom Logo"];
    if (baseObj) configSummaryParts.push(`${baseObj.name} Base Cup`);
    if (smartFreeBaseObj) {
      configSummaryParts.push(`+ ${isBlackFridayExtraBase ? "Extra " : ""}FREE ${smartFreeBaseObj.name} Base ($0.00)`);
    }
    if (product.hasSmartChip) configSummaryParts.push("Smart Hydration Chip");
    if (isPlainDiscount) configSummaryParts.push("$2 Plain Savings");
    if (activePrice < stdPrice) configSummaryParts.push("Holiday Price");

    const currentDesignIndex = product.bottleDesigns.indexOf(state.selectedDesign);
    const designSwitcherHTML =
      product.bottleDesigns.length > 1
        ? `
      <div class="control-group">
        <div class="control-label-row">
          <span class="control-label">Switch Design</span>
          <div class="design-nav-arrows">
            <button type="button" class="btn-secondary btn-xs" id="prev-design-btn" aria-label="Previous design">&larr; Prev</button>
            <button type="button" class="btn-secondary btn-xs" id="next-design-btn" aria-label="Next design">Next &rarr;</button>
          </div>
        </div>
        <div class="pill-grid compact-pills">
          ${product.bottleDesigns
            .map((did) => {
              const d = DATA.getDesign(did);
              const active = did === state.selectedDesign ? "active" : "";
              return `
                <button type="button" class="option-pill option-pill-sm ${active}" data-action="pick-design" data-design="${d.id}">
                  ${escapeHTML(d.name)}
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `
        : "";

    const smartFreeBasePickerHTML = smartFreeBaseEligible
      ? `
      <div class="control-group">
        <div class="control-label-row">
          <span class="control-label">${isBlackFridayExtraBase ? "Black Friday Deal: Include Extra FREE Base ($0.00)" : "Holiday Deal: Include FREE Base ($0.00)"}</span>
        </div>
        <div class="color-tabs-bar" role="tablist" aria-label="Free Base color tabs">
          ${basesProduct.baseColors
            .map((bid) => {
              const b = DATA.getBaseColor(bid);
              const active = bid === state.smartFreeBaseColor ? "active" : "";
              return `
                <button type="button" role="tab" aria-selected="${bid === state.smartFreeBaseColor}" class="color-tab-btn color-circle-btn ${active}" data-action="pick-smart-free-base" data-free-base="${b.id}" style="background:${b.hex};" title="${escapeHTML(b.name)}" aria-label="Free base color ${escapeHTML(b.name)}"></button>
              `;
            })
            .join("")}
          <button type="button" role="tab" aria-selected="${state.smartFreeBaseColor === "none"}" class="color-tab-btn ${state.smartFreeBaseColor === "none" ? "active" : ""}" data-action="pick-smart-free-base" data-free-base="none">
            <span>Skip Free Base</span>
          </button>
        </div>
      </div>
    `
      : "";

    const colorTabPanelHTML = state.colorTabOpen
      ? `
      <section id="color-tab-panel" class="color-tab-panel" aria-label="Choose bottle color for ${escapeHTML(designObj.name)}">
        <div class="color-tab-header">
          <div>
            <h3>${escapeHTML(designObj.name)} &mdash; Choose Your Color</h3>
            <p>Select your bottle color${product.hasBase ? " and detachable base color" : ""}.</p>
          </div>
          <button type="button" id="close-color-tab-btn" class="btn-secondary btn-sm">Close Color Tab</button>
        </div>

        <div class="color-tab-body">
          <div class="studio-stage">
            <div class="stage-badges">
              <span class="stage-badge subtle">Upright Bottom Logo (Always Included)</span>
              ${product.hasSmartChip ? '<span class="stage-badge smart">Smart Chip</span>' : ""}
            </div>
            <div class="stage-canvas">
              ${GFX.renderBottleSVG({
                colorId: state.selectedColor,
                designId: state.selectedDesign,
                baseColorId: product.hasBase ? state.selectedBaseColor : null,
                baseDetached: product.hasBase ? state.baseDetached : false,
                hasSmartChip: product.hasSmartChip,
                width: 220,
                height: 365
              })}
            </div>
            ${
              product.hasBase
                ? `
              <div class="stage-actions">
                <button type="button" id="toggle-detach-btn" class="btn-secondary btn-sm">
                  ${state.baseDetached ? "Attach Base Cup to Bottle" : "Detach Base Cup Preview"}
                </button>
              </div>
            `
                : ""
            }
          </div>

          <div class="studio-controls">
            ${designSwitcherHTML}
            <div class="control-group">
              <div class="control-label-row">
                <span class="control-label">Bottle Color Tab</span>
              </div>
              <div class="color-tabs-bar" role="tablist" aria-label="Bottle color tabs">
                ${product.bottleColors
                  .map((cid) => {
                    const c = DATA.getBottleColor(cid);
                    const active = cid === state.selectedColor ? "active" : "";
                    const isDarkDeal = isHalloweenDarkColorsActive && ["black", "purple", "blood-red"].includes(cid);
                    return `
                      <button type="button" role="tab" aria-selected="${cid === state.selectedColor}" class="color-tab-btn color-circle-btn ${active}" data-action="pick-color" data-color="${c.id}" style="background:${c.hex}; ${c.id === "white" ? "border-color:#94A3B8;" : ""}" title="${escapeHTML(c.name)}" aria-label="${escapeHTML(c.name)}${isDarkDeal ? " (-$2.50 Halloween Deal)" : ""}">
                        ${isDarkDeal ? '<span class="color-deal-tag">-$2.50</span>' : ""}
                      </button>
                    `;
                  })
                  .join("")}
              </div>
            </div>

            ${
              product.hasBase
                ? `
              <div class="control-group">
                <div class="control-label-row">
                  <span class="control-label">Detachable Base Color Tab</span>
                </div>
                <div class="color-tabs-bar" role="tablist" aria-label="Base color tabs">
                  ${product.baseColors
                    .map((bid) => {
                      const b = DATA.getBaseColor(bid);
                      const active = bid === state.selectedBaseColor ? "active" : "";
                      return `
                        <button type="button" role="tab" aria-selected="${bid === state.selectedBaseColor}" class="color-tab-btn color-circle-btn ${active}" data-action="pick-base-color" data-base-color="${b.id}" style="background:${b.hex};" title="${escapeHTML(b.name)}" aria-label="${escapeHTML(b.name)}"></button>
                      `;
                    })
                    .join("")}
                </div>
              </div>
            `
                : ""
            }

            ${smartFreeBasePickerHTML}

            <div class="purchase-bar">
              <div class="selected-summary">
                <span class="summary-label">Ready to Add</span>
                <strong>${escapeHTML(configSummaryParts.join(" • "))}</strong>
              </div>
              <button type="button" id="add-configured-btn" class="btn-primary btn-add-bag">
                Add to Bag &mdash; $${activePrice.toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      </section>
    `
      : "";

    const smartShowcaseHTML = product.hasSmartChip ? renderSmartChipSection(product) : "";
    const catalogSectionHTML = renderCatalogSection(product);
    const hasPlainOption = product.bottleDesigns.includes("no-design");
    const effectiveHeaderPrice = DATA.getItemPrice(product.id, product.defaultDesign, product.defaultColor, activeHolidayId);
    const stdHeaderPrice = DATA.getItemPrice(product.id, product.defaultDesign, product.defaultColor, null);
    let headerPriceText = `$${effectiveHeaderPrice}`;
    if (product.id === "bottle-bases" && activeHolidayArray.includes("memorial-summer")) {
      headerPriceText = `$17.99 Beach Trio &bull; $18.99 Plain &bull; $${product.price} Designs${isHalloweenDarkColorsActive ? ' <span class="deal-inline-tag">-$2.50 Dark Colors</span>' : ""}`;
    } else if (hasPlainOption) {
      const plainStdPrice = DATA.getItemPrice(product.id, "no-design", product.defaultColor, null).toFixed(2);
      headerPriceText = `$${plainStdPrice} Plain &bull; $${product.price} Designs${isHalloweenDarkColorsActive ? ' <span class="deal-inline-tag">-$2.50 Dark Colors</span>' : ""}`;
    } else if (effectiveHeaderPrice < stdHeaderPrice) {
      headerPriceText = `<span class="price-strike">$${stdHeaderPrice}</span> $${effectiveHeaderPrice} <span class="deal-inline-tag">Holiday Deal</span>`;
    }

    const smartQuickBarHTML = product.hasSmartChip
      ? `
      <div class="smart-summary-bar" aria-label="Smart Chip features overview">
        <div class="smart-summary-pills">
          <span class="stage-badge smart">Built-In Smart Chip</span>
          <span class="stage-badge subtle">Water Temp</span>
          <span class="stage-badge subtle">Water Quantity</span>
          <span class="stage-badge subtle">Drink Reminders</span>
          <span class="stage-badge subtle">Phone App</span>
        </div>
        <button type="button" id="jump-smart-demo-btn" class="btn-secondary btn-xs">
          Try Live Phone App Demo &darr;
        </button>
      </div>
    `
      : "";

    els.productWorkspace.innerHTML = `
      <div class="section-header" style="margin-bottom: 1.25rem;">
        <div class="title-price-row">
          <h2 id="product-title" class="product-title">${escapeHTML(product.name)}</h2>
          <span class="product-price-lg">${headerPriceText}</span>
        </div>
        <p class="product-description">${escapeHTML(product.description)}</p>
        ${smartQuickBarHTML}
      </div>

      ${colorTabPanelHTML}
      ${catalogSectionHTML}
      ${smartShowcaseHTML}
    `;

    bindProductWorkspaceEvents(product);
  }

  function renderSmartChipSection() {
    const colorObj = DATA.getBottleColor(state.selectedColor);
    const designObj = DATA.getDesign(state.selectedDesign);
    const tempDisplay = state.smartUseCelsius
      ? `${Math.round(((state.smartTempF - 32) * 5) / 9)}°C`
      : `${state.smartTempF}°F`;
    const tempLabel =
      state.smartTempF <= 48
        ? "Ice Cold"
        : state.smartTempF <= 65
        ? "Chilled"
        : state.smartTempF <= 80
        ? "Room Temp"
        : "Warm";
    const pct = Math.min(100, Math.round((state.smartWaterMl / state.smartGoalMl) * 100));

    return `
      <section id="smart-section" class="smart-section" aria-label="Upright Smart Chip and Phone App">
        <div class="smart-info-col">
          <div class="smart-eyebrow">Built-In Upright Smart Chip</div>
          <h3>Tracks Temperature, Quantity, Drink Time &amp; Syncs to Your Phone</h3>
          <p class="smart-lead">
            Every ${state.productId === "full-pack" ? "Full Pack" : "Bottle+smartness"} bottle integrates our sealed Smart Chip so you never guess how cold your drink is or when to take your next sip.
          </p>

          <div class="smart-features-grid">
            ${DATA.SMART_FEATURES.map(
              (f, idx) => `
              <div class="smart-feature-card">
                <span class="smart-feature-num">0${idx + 1}</span>
                <div>
                  <h4>${escapeHTML(f.title)}</h4>
                  <p>${escapeHTML(f.detail)}</p>
                </div>
              </div>
            `
            ).join("")}
          </div>

          <div class="smart-sim-controls">
            <span class="sim-title">Test Smart Chip Sensors Live:</span>
            <div class="sim-btn-row">
              <button type="button" class="btn-secondary btn-sm" id="sim-temp-toggle-btn">
                Switch °F / °C (${tempDisplay})
              </button>
              <button type="button" class="btn-secondary btn-sm" id="sim-temp-chill-btn">
                Chill Water (${state.smartUseCelsius ? "5°C" : "41°F"})
              </button>
              <button type="button" class="btn-secondary btn-sm" id="sim-sip-btn" ${state.smartWaterMl <= 0 ? "disabled" : ""}>
                ${state.smartWaterMl <= 0 ? "Bottle Empty (0 ml)" : "Take a Sip (-75 ml)"}
              </button>
              <button type="button" class="btn-secondary btn-sm" id="sim-refill-btn">
                Refill Bottle (750 ml)
              </button>
              <button type="button" class="btn-secondary btn-sm" id="sim-reminder-btn">
                ${state.smartReminderActive ? "Dismiss Drink Alert" : "Trigger Drink Alert"}
              </button>
            </div>
          </div>
        </div>

        <div class="phone-mockup-col">
          <div class="phone-frame" aria-label="Upright Companion Phone App Preview">
            <div class="phone-notch"></div>
            <div class="phone-screen">
              <div class="app-status-bar">
                <span>Upright App</span>
                <span class="bt-connected">&bull; Connected</span>
              </div>

              <div class="app-bottle-banner">
                <div>
                  <span class="app-mini-label">Synced Bottle</span>
                  <strong>${escapeHTML(colorObj.name)} &bull; ${escapeHTML(designObj.name)}</strong>
                </div>
                <span class="app-battery">94%</span>
              </div>

              ${
                state.smartReminderActive
                  ? `
                <div class="app-alert-banner">
                  <strong>Time to Drink!</strong>
                  <span>Your Upright LED ring is pulsing—take a sip to stay on pace.</span>
                </div>
              `
                  : `
                <div class="app-next-reminder">
                  <span>Next Drink Reminder</span>
                  <strong>In ${state.smartMinutesLeft} min</strong>
                </div>
              `
              }

              <div class="app-metrics-row">
                <div class="app-metric-box">
                  <span class="app-mini-label">Water Temp</span>
                  <strong class="metric-val">${tempDisplay}</strong>
                  <span class="metric-sub">${tempLabel}</span>
                </div>
                <div class="app-metric-box">
                  <span class="app-mini-label">Water Left</span>
                  <strong class="metric-val">${state.smartWaterMl} ml</strong>
                  <span class="metric-sub">${pct}% of ${state.smartGoalMl} ml</span>
                </div>
              </div>

              <div class="app-progress-wrap">
                <div class="app-progress-bar">
                  <div class="app-progress-fill" style="width:${pct}%"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderCatalogSection(product) {
    // 1. BASES CATALOG (6 color cards)
    if (product.id === "bases") {
      const cartSummary = DATA.evaluateCart(state.cart, getActiveHolidayId());
      const freeBasesWaiting = Math.max(0, cartSummary.freeBaseAllowance - cartSummary.baseQty);
      const cardsHTML = product.baseColors
        .map((bid) => {
          const b = DATA.getBaseColor(bid);
          const isSelected = bid === state.selectedBaseColor;
          return `
            <article class="catalog-card ${isSelected ? "selected" : ""}">
              <div class="catalog-card-visual">
                ${GFX.renderBaseOnlySVG({
                  baseColorId: b.id,
                  showFitPreview: state.showFitPreview,
                  width: 140,
                  height: 150
                })}
              </div>
              <div class="catalog-card-info">
                <h4>${escapeHTML(b.name)} Base Cup</h4>
                <p>Attachable &amp; detachable cup for standard bottles</p>
              </div>
              <div class="catalog-card-actions">
                <button type="button" class="btn-secondary btn-xs" data-catalog-select-base="${b.id}">
                  Preview
                </button>
                <button type="button" class="btn-primary btn-xs" data-catalog-add-base="${b.id}">
                  ${freeBasesWaiting > 0 ? "Add FREE ($0.00)" : `Add $${product.price}`}
                </button>
              </div>
            </article>
          `;
        })
        .join("");

      return `
        <section class="catalog-section" aria-label="Attachable Base Colors">
          <div class="catalog-header">
            <div>
              <h3>Attachable Base Colors</h3>
              <p>Red, Light blue, Dark blue, Black, Pink, and Purple—each snaps effortlessly onto the standard Upright bottle.</p>
            </div>
          </div>
          <div class="catalog-grid bases-grid">${cardsHTML}</div>
        </section>
      `;
    }

    // 2. BOTTLE-BASED CATALOGS: Design-first cards (click any design to open its Color Tab!)
    const allowedDesigns = product.bottleDesigns;
    const baseColorId = product.hasBase ? state.selectedBaseColor : null;

    const activeHolidayId = getActiveHolidayId();
    const cardsHTML = allowedDesigns
      .map((designId) => {
        const d = DATA.getDesign(designId);
        const isSelected = state.colorTabOpen && designId === state.selectedDesign;
        const previewColor =
          state.colorTabOpen && designId === state.selectedDesign
            ? state.selectedColor
            : product.defaultColor || "light-blue";
        const cardPrice = DATA.getItemPrice(product.id, designId, previewColor, activeHolidayId);
        const stdCardPrice = DATA.getItemPrice(product.id, designId, previewColor, null);
        const priceDisplay =
          cardPrice < stdCardPrice
            ? `<span class="price-strike">$${stdCardPrice.toFixed(2)}</span> $${cardPrice.toFixed(2)}`
            : `$${cardPrice.toFixed(2)}`;

        return `
          <article class="catalog-card design-card ${isSelected ? "selected" : ""}" data-open-design="${designId}" tabindex="0" role="button" aria-label="Choose colors for ${escapeHTML(d.name)}">
            <div class="catalog-card-visual">
              ${GFX.renderBottleSVG({
                colorId: previewColor,
                designId,
                baseColorId,
                hasSmartChip: product.hasSmartChip,
                width: 124,
                height: 215
              })}
            </div>
            <div class="category-card-top">
              <span class="design-card-badge">${escapeHTML(d.badge)}</span>
              <span class="category-price">${priceDisplay}</span>
            </div>
            <div class="catalog-card-info">
              <h4>${escapeHTML(d.name)}</h4>
              <p>${designId === "no-design" ? "Includes $2 Plain savings &bull; " : ""}Choose your bottle color${product.hasBase ? " &amp; base color" : ""}</p>
            </div>
            <div class="category-footer">
              <span class="category-cta">${isSelected ? "Editing Colors Above &uarr;" : "Click to Pick Color &rarr;"}</span>
            </div>
          </article>
        `;
      })
      .join("");

    return `
      <section class="catalog-section" aria-label="Choose a ${escapeHTML(product.name)} design">
        <div class="catalog-header">
          <div>
            <h3>Step 1: Pick a Design</h3>
            <p>Every bottle always includes the small Upright logo at the bottom. Click any design below to pick your bottle color${product.hasBase ? " and detachable base color" : ""}.</p>
          </div>
        </div>
        <div class="design-grid ${allowedDesigns.length === 7 ? "design-grid-7" : ""}">${cardsHTML}</div>
      </section>
    `;
  }

  function bindProductWorkspaceEvents(product) {
    // Swatches: bottle color
    els.productWorkspace.querySelectorAll('[data-action="pick-color"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedColor = btn.dataset.color;
        renderProductWorkspace();
      });
    });

    // Pills: design + Prev/Next arrows
    els.productWorkspace.querySelectorAll('[data-action="pick-design"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedDesign = btn.dataset.design;
        renderProductWorkspace();
      });
    });

    const prevDesignBtn = document.getElementById("prev-design-btn");
    if (prevDesignBtn) {
      prevDesignBtn.addEventListener("click", () => {
        const list = product.bottleDesigns;
        const idx = list.indexOf(state.selectedDesign);
        state.selectedDesign = list[(idx - 1 + list.length) % list.length];
        renderProductWorkspace();
      });
    }

    const nextDesignBtn = document.getElementById("next-design-btn");
    if (nextDesignBtn) {
      nextDesignBtn.addEventListener("click", () => {
        const list = product.bottleDesigns;
        const idx = list.indexOf(state.selectedDesign);
        state.selectedDesign = list[(idx + 1) % list.length];
        renderProductWorkspace();
      });
    }

    // Free base color selector inside Bottle+smartness
    els.productWorkspace.querySelectorAll('[data-action="pick-smart-free-base"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        state.smartFreeBaseColor = btn.dataset.freeBase;
        renderProductWorkspace();
      });
    });

    // Swatches: base color
    els.productWorkspace.querySelectorAll('[data-action="pick-base-color"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedBaseColor = btn.dataset.baseColor;
        renderProductWorkspace();
      });
    });

    // Toggle fit preview (Bases)
    const fitBtn = document.getElementById("toggle-fit-preview-btn");
    if (fitBtn) {
      fitBtn.addEventListener("click", () => {
        state.showFitPreview = !state.showFitPreview;
        renderProductWorkspace();
      });
    }

    // Toggle attach/detach (Bottle+bases & Full pack)
    const detachBtn = document.getElementById("toggle-detach-btn");
    if (detachBtn) {
      detachBtn.addEventListener("click", () => {
        state.baseDetached = !state.baseDetached;
        renderProductWorkspace();
      });
    }

    // Add configured item to bag (also includes free Base in 1 click if selected on Bottle+smartness)
    const addConfiguredBtn = document.getElementById("add-configured-btn");
    if (addConfiguredBtn) {
      addConfiguredBtn.addEventListener("click", () => {
        addToCart({
          productId: product.id,
          colorId: product.hasBottle ? state.selectedColor : null,
          designId: product.hasBottle ? state.selectedDesign : null,
          baseColorId: product.hasBase ? state.selectedBaseColor : null
        });

        const activeHolidayId = getActiveHolidayId();
        const activeArr = Array.isArray(activeHolidayId) ? activeHolidayId : activeHolidayId ? [activeHolidayId] : [];
        const freeBaseEligible =
          (product.id === "bottle-smartness" &&
            (activeArr.includes("winter-holiday") || activeArr.includes("mothers-fathers"))) ||
          (product.id === "full-pack" && activeArr.includes("black-friday"));
        if (freeBaseEligible && state.smartFreeBaseColor && state.smartFreeBaseColor !== "none") {
          addToCart({
            productId: "bases",
            colorId: null,
            designId: null,
            baseColorId: state.smartFreeBaseColor
          });
          showToast(
            product.id === "full-pack"
              ? `Added Full Pack + Extra FREE ${DATA.getBaseColor(state.smartFreeBaseColor).name} Base!`
              : `Added Bottle+smartness + FREE ${DATA.getBaseColor(state.smartFreeBaseColor).name} Base!`
          );
        }
      });
    }

    // Jump to Smart Chip Phone App demo button
    const jumpSmartBtn = document.getElementById("jump-smart-demo-btn");
    if (jumpSmartBtn) {
      jumpSmartBtn.addEventListener("click", () => {
        const sec = document.getElementById("smart-section");
        if (sec) {
          const headerHeight = els.header && !els.header.classList.contains("hidden") ? els.header.offsetHeight : 0;
          const top = sec.getBoundingClientRect().top + window.scrollY - headerHeight - 18;
          window.scrollTo(0, Math.max(0, top));
        }
      });
    }

    // Smart chip interactive controls
    if (product.hasSmartChip) {
      document.getElementById("sim-temp-toggle-btn").addEventListener("click", () => {
        state.smartUseCelsius = !state.smartUseCelsius;
        renderProductWorkspace();
      });
      document.getElementById("sim-temp-chill-btn").addEventListener("click", () => {
        state.smartTempF = state.smartTempF === 41 ? 58 : 41;
        renderProductWorkspace();
      });
      document.getElementById("sim-sip-btn").addEventListener("click", () => {
        state.smartWaterMl = Math.max(0, state.smartWaterMl - 75);
        state.smartReminderActive = false;
        state.smartMinutesLeft = 25;
        renderProductWorkspace();
      });
      document.getElementById("sim-refill-btn").addEventListener("click", () => {
        state.smartWaterMl = state.smartGoalMl;
        state.smartReminderActive = false;
        state.smartMinutesLeft = 30;
        renderProductWorkspace();
      });
      document.getElementById("sim-reminder-btn").addEventListener("click", () => {
        state.smartReminderActive = !state.smartReminderActive;
        renderProductWorkspace();
      });
    }

    // Close color tab button
    const closeColorTabBtn = document.getElementById("close-color-tab-btn");
    if (closeColorTabBtn) {
      closeColorTabBtn.addEventListener("click", () => {
        state.colorTabOpen = false;
        renderProductWorkspace();
      });
    }

    // Catalog quick actions (Bases)
    els.productWorkspace.querySelectorAll("[data-catalog-select-base]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedBaseColor = btn.dataset.catalogSelectBase;
        renderProductWorkspace();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
    els.productWorkspace.querySelectorAll("[data-catalog-add-base]").forEach((btn) => {
      btn.addEventListener("click", () => {
        addToCart({
          productId: "bases",
          colorId: null,
          designId: null,
          baseColorId: btn.dataset.catalogAddBase
        });
      });
    });

    // Design cards: click to open Color Tab panel
    els.productWorkspace.querySelectorAll("[data-open-design]").forEach((card) => {
      const openHandler = () => {
        state.selectedDesign = card.dataset.openDesign;
        state.colorTabOpen = true;
        renderProductWorkspace();
        const panel = document.getElementById("color-tab-panel");
        if (panel) {
          const headerHeight = els.header && !els.header.classList.contains("hidden") ? els.header.offsetHeight : 0;
          const targetTop = panel.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
          window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
        }
      };
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });
    });
  }

  function addToCart({ productId, colorId, designId, baseColorId }) {
    const product = DATA.getProduct(productId);
    const unitPrice = DATA.getItemPrice(productId, designId, colorId, getActiveHolidayId());
    const key = `${productId}|${colorId || ""}|${designId || ""}|${baseColorId || ""}`;
    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        key,
        productId,
        colorId,
        designId,
        baseColorId,
        unitPrice,
        qty: 1
      });
    }
    renderCart();
    if (state.view === "product" && state.productId === "bases") {
      renderProductWorkspace();
    }
    showToast(`Added ${product.name} to your Upright Bag`);
  }

  function renderDealsView() {
    const deal = DATA.HOLIDAY_DEAL;
    const isPreviewingOtherHoliday =
      state.previewHolidayIds.length > 0 && !state.previewHolidayIds.includes("winter-holiday");
    const isLive = DATA.isHolidayDealActive() && !isPreviewingOtherHoliday;
    const smartProd = DATA.getProduct("bottle-smartness");
    const basesProd = DATA.getProduct("bases");
    const bDesign = DATA.getDesign(state.dealBundleDesign);
    const bColor = DATA.getBottleColor(state.dealBundleColor);
    const bBase = DATA.getBaseColor(state.dealBundleBaseColor);

    const optionAPanelHTML = `
      <article id="deal-option-a-panel" class="deal-detail-panel" aria-label="Option A Details">
        <div class="deal-offer-top">
          <span class="category-index">Option A &bull; Full Pack</span>
        </div>
        <div class="deal-detail-body">
          <div class="deal-offer-visual">
            ${GFX.renderBottleSVG({
              colorId: "purple",
              designId: "unicorns",
              baseColorId: "pink",
              hasSmartChip: true,
              width: 150,
              height: 255
            })}
          </div>
          <div class="deal-detail-info">
            <div class="title-price-row">
              <h3>Full Pack &mdash; Free Base Included</h3>
              <span class="category-price"><span class="price-strike">$84.99</span> $79.99</span>
            </div>
            <p>Get the complete bottle + smart chip + detachable cup base for <strong>$79.99</strong> (save $5.00 off the regular $84.99 price) from Dec 12 &ndash; Jan 2.</p>
            <button type="button" id="deal-shop-fullpack-btn" class="btn-primary">
              ${isPreviewingOtherHoliday ? "Switch to End of Year Deal &amp; Shop Full Pack ($79.99)" : "Shop Full Pack &mdash; $79.99"}
            </button>
          </div>
        </div>
      </article>
    `;

    const optionBPanelHTML = `
      <article id="deal-option-b-panel" class="deal-detail-panel" aria-label="Option B Details">
        <div class="deal-offer-top">
          <span class="category-index">Option B &bull; 1-Click Smart Bottle + Free Base</span>
        </div>
        <div class="deal-detail-body">
          <div class="deal-offer-visual deal-pair-visual">
            ${GFX.renderBottleSVG({
              colorId: state.dealBundleColor,
              designId: state.dealBundleDesign,
              hasSmartChip: true,
              width: 132,
              height: 230
            })}
            <span class="deal-plus-sign">+</span>
            ${GFX.renderBaseOnlySVG({
              baseColorId: state.dealBundleBaseColor,
              showFitPreview: false,
              width: 115,
              height: 125
            })}
          </div>
          <div class="deal-detail-info">
            <div class="title-price-row">
              <h3>Bottle+smartness + Any Base FREE</h3>
              <span class="category-price">$79.99 + <span class="deal-free-text">FREE Base</span></span>
            </div>
            <p>Pick your smart bottle &amp; free base right here—adds <strong>${escapeHTML(bColor.name)} ${escapeHTML(bDesign.name)}</strong> ($79.99) + <strong>${escapeHTML(bBase.name)} Base</strong> ($0.00) in one click!</p>

            <div class="deal-inline-pickers">
              <div class="deal-picker-row">
                <span class="control-label">Design:</span>
                <div class="pill-grid compact-pills">
                  ${smartProd.bottleDesigns
                    .map((did) => {
                      const d = DATA.getDesign(did);
                      return `<button type="button" class="option-pill option-pill-sm ${did === state.dealBundleDesign ? "active" : ""}" data-deal-bundle-design="${d.id}">${escapeHTML(d.name)}</button>`;
                    })
                    .join("")}
                </div>
              </div>
              <div class="deal-picker-row">
                <label for="deal-bundle-color-select" class="control-label">Bottle Color:</label>
                <select id="deal-bundle-color-select" class="select-input">
                  ${smartProd.bottleColors
                    .map((cid) => {
                      const c = DATA.getBottleColor(cid);
                      return `<option value="${c.id}" ${cid === state.dealBundleColor ? "selected" : ""}>${escapeHTML(c.name)}</option>`;
                    })
                    .join("")}
                </select>
              </div>
              <div class="deal-picker-row">
                <span class="control-label">Free Base Color:</span>
                <div class="color-tabs-bar">
                  ${basesProd.baseColors
                    .map((bid) => {
                      const b = DATA.getBaseColor(bid);
                      return `
                        <button type="button" class="color-tab-btn color-tab-btn-sm color-circle-btn ${bid === state.dealBundleBaseColor ? "active" : ""}" data-deal-bundle-base="${b.id}" style="background:${b.hex};" title="${escapeHTML(b.name)}" aria-label="${escapeHTML(b.name)}"></button>
                      `;
                    })
                    .join("")}
                </div>
              </div>
            </div>

            <div class="deal-dual-actions">
              <button type="button" id="deal-add-bundle-btn" class="btn-primary">
                ${isPreviewingOtherHoliday ? "Activate End of Year Deal &amp; Add Both ($79.99)" : "Add Both to Bag &mdash; $79.99"}
              </button>
              <button type="button" id="deal-shop-smart-btn" class="btn-secondary">
                Customize Bottle+smartness &rarr;
              </button>
            </div>
          </div>
        </div>
      </article>
    `;

    const optionsSectionHTML = state.dealBannerExpanded
      ? `<div class="deal-options-stack">${optionAPanelHTML}${optionBPanelHTML}</div>`
      : "";

    const activeHolidays = getActiveHolidayId();
    const activeSet = new Set(Array.isArray(activeHolidays) ? activeHolidays : activeHolidays ? [activeHolidays] : []);
    const hasWinterHoliday = activeSet.has("winter-holiday");
    const otherLiveHolidays = DATA.HOLIDAY_SCHEDULE.filter(
      (h) => h.id !== "winter-holiday" && activeSet.has(h.id)
    );

    let winterDealHTML = "";
    if (hasWinterHoliday) {
      winterDealHTML = `
        <button type="button" id="deal-banner-toggle" class="deal-hero-banner deal-hero-clickable ${state.dealBannerExpanded ? "expanded" : ""}" aria-expanded="${state.dealBannerExpanded}">
          <div class="deal-banner-row">
            <div class="deal-banner-pic">${GFX.renderHolidayIconSVG("winter-holiday", 60)}</div>
            <div class="deal-banner-copy">
              <div class="deal-status-row">
                <span class="deal-live-badge">LIVE NOW &bull; <span class="nowrap">${escapeHTML(deal.dateRange)}</span></span>
              </div>
              <h2 id="deals-heading" class="section-title">${escapeHTML(deal.title)}</h2>
              <p class="section-desc">${escapeHTML(deal.description)}</p>
              <span class="deal-banner-cta">${state.dealBannerExpanded ? "Hide Options A &amp; B &uarr;" : "Click to View Options A &amp; B &rarr;"}</span>
            </div>
          </div>
        </button>

        ${optionsSectionHTML}
      `;
    }

    const otherLiveHTML = otherLiveHolidays
      .map((h, idx) => {
        const headingIdAttr = !hasWinterHoliday && idx === 0 ? 'id="deals-heading"' : "";
        const dateRangeHTML = h.dateRange
          .split(" & ")
          .map((part) => `<span class="nowrap">${escapeHTML(part)}</span>`)
          .join(" &amp; ");
        return `
          <article class="deal-hero-banner">
            <div class="deal-banner-row">
              <div class="deal-banner-pic">${GFX.renderHolidayIconSVG(h.id, 60)}</div>
              <div class="deal-banner-copy">
                <div class="deal-status-row">
                  <span class="deal-live-badge">LIVE NOW &bull; ${dateRangeHTML}</span>
                </div>
                <h2 ${headingIdAttr} class="section-title">${escapeHTML(h.name)}: ${escapeHTML(h.headline)}</h2>
                <p class="section-desc">${escapeHTML(h.summary)}</p>
                <ul class="calendar-rules" style="margin: 0.75rem 0 1rem;">
                  ${h.rules.map((r) => `<li>${escapeHTML(r)}</li>`).join("")}
                </ul>
                <button type="button" class="btn-primary" data-live-deal-shop="${h.ctaProduct}">
                  ${escapeHTML(h.ctaLabel)} &rarr;
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    const endedYesterday = DATA.wasDealOverYesterday();
    const emptyDealsHTML =
      !hasWinterHoliday && otherLiveHolidays.length === 0
        ? `
        <article class="deal-hero-banner">
          <div class="deal-banner-copy">
            <h2 id="deals-heading" class="section-title">${endedYesterday ? "The Deal Was Over Yesterday" : "No Holiday Deals, Sorry"}</h2>
            <p class="section-desc" style="margin-bottom: 1.1rem;">Check back soon, or explore all 5 Upright products now.</p>
            <button type="button" id="empty-deals-browse-btn" class="btn-primary">Browse All 5 Products &rarr;</button>
          </div>
        </article>
      `
        : "";

    els.dealsWorkspace.innerHTML = `${winterDealHTML}${otherLiveHTML}${emptyDealsHTML}`;

    els.dealsWorkspace.querySelectorAll("[data-live-deal-shop]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openProduct(btn.dataset.liveDealShop);
      });
    });

    const emptyBrowseBtn = document.getElementById("empty-deals-browse-btn");
    if (emptyBrowseBtn) {
      emptyBrowseBtn.addEventListener("click", () => navigateTo("categories"));
    }

    const dealBannerToggle = document.getElementById("deal-banner-toggle");
    if (dealBannerToggle) {
      dealBannerToggle.addEventListener("click", () => {
        state.dealBannerExpanded = !state.dealBannerExpanded;
        if (!state.dealBannerExpanded) {
          state.selectedDealOption = null;
        }
        renderDealsView();
      });
    }

    els.dealsWorkspace.querySelectorAll("[data-deal-option]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.dataset.dealOption;
        state.selectedDealOption = state.selectedDealOption === chosen ? null : chosen;
        renderDealsView();
      });
    });

    const closeBtn = document.getElementById("close-deal-detail-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        state.selectedDealOption = null;
        renderDealsView();
      });
    }

    const fullPackBtn = document.getElementById("deal-shop-fullpack-btn");
    if (fullPackBtn) {
      fullPackBtn.addEventListener("click", () => {
        state.previewHolidayIds = [];
        renderCategoriesGrid();
        openProduct("full-pack");
      });
    }

    const smartBtn = document.getElementById("deal-shop-smart-btn");
    if (smartBtn) {
      smartBtn.addEventListener("click", () => {
        if (isPreviewingOtherHoliday) {
          state.previewHolidayIds = [];
          renderCategoriesGrid();
        }
        openProduct("bottle-smartness");
      });
    }

    els.dealsWorkspace.querySelectorAll("[data-deal-bundle-design]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.dealBundleDesign = btn.dataset.dealBundleDesign;
        renderDealsView();
      });
    });

    const bundleColorSelect = document.getElementById("deal-bundle-color-select");
    if (bundleColorSelect) {
      bundleColorSelect.addEventListener("change", (e) => {
        state.dealBundleColor = e.target.value;
        renderDealsView();
      });
    }

    els.dealsWorkspace.querySelectorAll("[data-deal-bundle-base]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.dealBundleBaseColor = btn.dataset.dealBundleBase;
        renderDealsView();
      });
    });

    const addBundleBtn = document.getElementById("deal-add-bundle-btn");
    if (addBundleBtn) {
      addBundleBtn.addEventListener("click", () => {
        if (isPreviewingOtherHoliday) {
          state.previewHolidayIds = [];
          renderCategoriesGrid();
          syncUI();
        }
        addToCart({
          productId: "bottle-smartness",
          colorId: state.dealBundleColor,
          designId: state.dealBundleDesign,
          baseColorId: null
        });
        addToCart({
          productId: "bases",
          colorId: null,
          designId: null,
          baseColorId: state.dealBundleBaseColor
        });
        showToast("Added Smart Bottle + FREE Base ($79.99) to your Upright Bag!");
      });
    }
  }

  function renderCart() {
    const activeHolidayId = getActiveHolidayId();
    const summary = DATA.evaluateCart(state.cart, activeHolidayId);
    const subtotalCents = BigInt(Math.round(summary.subtotal * 100));

    // Keep 15% preset synced if cart items change while 15% is active
    if (state.tipPresetMode === "15%" && summary.totalCount > 0) {
      const computed = (subtotalCents * 15n + 50n) / 100n;
      state.tipCents = computed > 0n ? computed : 1n;
      state.tipInputRaw = formatCentsPlain(state.tipCents);
      if (document.activeElement !== els.cartTipInput) {
        els.cartTipInput.value = state.tipInputRaw;
      }
    }

    if (summary.totalCount === 0) {
      state.tipCents = 0n;
      state.tipInputRaw = "";
      state.tipPresetMode = "0";
      state.tipError = "";
      state.checkoutStep = "bag";
      els.cartTipInput.value = "";
    }

    const isDetailsStep = state.checkoutStep === "details" && summary.totalCount > 0;
    els.cartDrawerTitle.textContent = isDetailsStep ? "Checkout Details" : "Your Upright Bag";
    els.cartBagView.classList.toggle("hidden", isDetailsStep);
    els.cartCheckoutView.classList.toggle("hidden", !isDetailsStep);

    const activeTipCents = state.tipError ? 0n : state.tipCents;
    const grandTotalCents = subtotalCents + activeTipCents;
    const grandTotalStr = formatCents(grandTotalCents);

    els.cartCountBadge.textContent = String(summary.totalCount);
    els.cartSubtotal.textContent = formatCents(subtotalCents);
    els.cartTipDisplay.textContent = formatCents(activeTipCents);
    els.cartGrandTotal.textContent = grandTotalStr;
    els.checkoutSummaryTotal.textContent = grandTotalStr;
    els.checkoutSubmitBtn.textContent = `Complete Order — ${grandTotalStr}`;
    els.cartTipSection.classList.toggle("hidden", summary.totalCount === 0);
    els.cartTipRow.classList.toggle("hidden", summary.totalCount === 0 || activeTipCents === 0n);

    els.cartTipError.textContent = state.tipError;
    els.cartTipError.classList.toggle("hidden", !state.tipError);

    document.querySelectorAll("[data-tip-preset]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tipPreset === state.tipPresetMode);
    });

    els.checkoutBtn.disabled = summary.totalCount === 0 || Boolean(state.tipError);
    els.checkoutBtn.textContent =
      summary.totalCount === 0 ? "Proceed to Checkout" : `Proceed to Checkout — ${grandTotalStr}`;

    if (state.cart.length === 0) {
      els.cartItemsList.innerHTML = `
        <div class="cart-empty">
          <p>Your Upright bag is empty.</p>
          <span>Pick any bottle, stable base, or smart pack to get started.</span>
        </div>
      `;
      return;
    }

    const freeBaseReminderHTML =
      summary.freeBaseAllowance > summary.baseQty
        ? `
      <div class="cart-deal-nudge">
        <div>
          <strong>Holiday Deal Unlocked!</strong>
          <span>You qualify for ${summary.freeBaseAllowance - summary.baseQty} FREE Base ($4.99 value).</span>
        </div>
        <button type="button" id="cart-pick-free-base-btn" class="btn-primary btn-xs">Pick Free Base</button>
      </div>
    `
        : "";

    const bundleNotesHTML = summary.bundleNotes
      .map((note) => `<div class="cart-savings-pill">${escapeHTML(note)}</div>`)
      .join("");

    const savingsBannerHTML =
      summary.totalHolidaySavings > 0 && summary.bundleNotes.length === 0
        ? `<div class="cart-savings-pill">Holiday Deal Savings Applied: -$${summary.totalHolidaySavings.toFixed(2)}</div>`
        : summary.totalHolidaySavings > 0 && summary.bundleNotes.length > 0
        ? `<div class="cart-savings-pill">Total Holiday Savings: -$${summary.totalHolidaySavings.toFixed(2)}</div>`
        : "";

    els.cartItemsList.innerHTML =
      freeBaseReminderHTML +
      bundleNotesHTML +
      (summary.bundleNotes.length === 1 && !summary.enrichedItems.some((i) => i.freeUnits > 0 || i.unitPrice < i.stdPrice)
        ? ""
        : savingsBannerHTML) +
      summary.enrichedItems
        .map((item) => {
          const product = DATA.getProduct(item.productId);
          const details = [];
          if (item.colorId) details.push(DATA.getBottleColor(item.colorId).name);
          if (item.designId) details.push(DATA.getDesign(item.designId).name);
          if (item.baseColorId) details.push(`${DATA.getBaseColor(item.baseColorId).name} Base`);

          const thumb =
            item.productId === "bases"
              ? GFX.renderBaseOnlySVG({ baseColorId: item.baseColorId, showFitPreview: false, width: 52, height: 56 })
              : GFX.renderBottleSVG({
                  colorId: item.colorId,
                  designId: item.designId,
                  baseColorId: item.baseColorId,
                  hasSmartChip: product.hasSmartChip,
                  width: 48,
                  height: 82
                });

          const fullLine = item.stdPrice * item.qty;
          const priceHTML =
            item.lineTotal < fullLine
              ? `<span class="price-strike">$${fullLine.toFixed(2)}</span> $${item.lineTotal.toFixed(2)}`
              : `$${item.lineTotal.toFixed(2)}`;

          const dealNoteHTML =
            item.freeUnits > 0
              ? `<span class="cart-item-deal-note">Holiday Deal: ${item.freeUnits} FREE ($0.00)</span>`
              : item.unitPrice < item.stdPrice
              ? `<span class="cart-item-deal-note">Holiday Deal: -$${((item.stdPrice - item.unitPrice) * item.qty).toFixed(2)}</span>`
              : "";

          return `
            <div class="cart-item">
              <div class="cart-item-thumb">${thumb}</div>
              <div class="cart-item-info">
                <strong>${escapeHTML(product.name)}</strong>
                <span>${escapeHTML(details.join(" • "))}</span>
                ${dealNoteHTML}
                <div class="cart-item-controls">
                  <button type="button" class="qty-btn" data-cart-dec="${item.key}" aria-label="Decrease quantity">-</button>
                  <span>${item.qty}</span>
                  <button type="button" class="qty-btn" data-cart-inc="${item.key}" aria-label="Increase quantity">+</button>
                  <button type="button" class="remove-link" data-cart-rm="${item.key}">Remove</button>
                </div>
              </div>
              <div class="cart-item-price">${priceHTML}</div>
            </div>
          `;
        })
        .join("");

    const pickFreeBtn = document.getElementById("cart-pick-free-base-btn");
    if (pickFreeBtn) {
      pickFreeBtn.addEventListener("click", () => {
        closeCart();
        openProduct("bases");
      });
    }

    els.cartItemsList.querySelectorAll("[data-cart-inc]").forEach((btn) => {
      btn.addEventListener("click", () => updateQty(btn.dataset.cartInc, 1));
    });
    els.cartItemsList.querySelectorAll("[data-cart-dec]").forEach((btn) => {
      btn.addEventListener("click", () => updateQty(btn.dataset.cartDec, -1));
    });
    els.cartItemsList.querySelectorAll("[data-cart-rm]").forEach((btn) => {
      btn.addEventListener("click", () => updateQty(btn.dataset.cartRm, -999));
    });
  }

  function updateQty(key, delta) {
    const idx = state.cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    renderCart();
    if (state.view === "product" && state.productId === "bases") {
      renderProductWorkspace();
    }
  }

  function openCart() {
    els.toastBanner.classList.add("hidden");
    els.cartBackdrop.classList.remove("hidden");
    els.cartDrawer.classList.remove("hidden");
  }

  function closeCart() {
    els.cartBackdrop.classList.add("hidden");
    els.cartDrawer.classList.add("hidden");
  }

  function handleCheckout() {
    if (state.cart.length === 0 || state.tipError) return;

    const fieldChecks = [
      { el: els.coFirstName, label: "First Name" },
      { el: els.coLastName, label: "Last Name" },
      { el: els.coPhone, label: "Phone Number", type: "phone" },
      { el: els.coEmergencyPhone, label: "Emergency Phone Number", type: "phone", optional: true },
      { el: els.coAddress, label: "Address" },
      { el: els.coState, label: "State" },
      { el: els.coZip, label: "ZIP Code", type: "zip" }
    ];

    els.cartCheckoutView.querySelectorAll("input").forEach((inp) => inp.classList.remove("field-invalid"));
    let firstInvalid = null;
    let errMsg = "";

    for (const check of fieldChecks) {
      const val = check.el.value.trim();
      if (!val) {
        if (!check.optional) {
          check.el.classList.add("field-invalid");
          if (!firstInvalid) {
            firstInvalid = check.el;
            errMsg = `Please enter your ${check.label}.`;
          }
        }
        continue;
      }
      if (check.type === "phone" && val.replace(/\D/g, "").length < 7) {
        check.el.classList.add("field-invalid");
        if (!firstInvalid) {
          firstInvalid = check.el;
          errMsg = `Please enter a valid ${check.label} (at least 7 digits).`;
        }
      } else if (check.type === "zip" && !/^[A-Za-z0-9\s-]{3,12}$/.test(val)) {
        check.el.classList.add("field-invalid");
        if (!firstInvalid) {
          firstInvalid = check.el;
          errMsg = "Please enter a valid ZIP / postal code.";
        }
      }
    }

    if (firstInvalid) {
      els.checkoutFormError.textContent = errMsg;
      els.checkoutFormError.classList.remove("hidden");
      firstInvalid.focus();
      return;
    }

    const firstName = els.coFirstName.value.trim();
    const middleName = els.coMiddleName.value.trim();
    const lastName = els.coLastName.value.trim();
    const fullName = [firstName, middleName, lastName].filter(Boolean).join(" ");
    const dest = [els.coTown.value.trim(), els.coState.value.trim()].filter(Boolean).join(", ");

    const summary = DATA.evaluateCart(state.cart, getActiveHolidayId());
    const subtotalCents = BigInt(Math.round(summary.subtotal * 100));
    const grandTotalStr = formatCents(subtotalCents + state.tipCents);
    const totalItems = summary.totalCount;
    const hadTip = state.tipCents > 0n;
    const tipStr = formatCents(state.tipCents);

    state.cart = [];
    state.tipCents = 0n;
    state.tipInputRaw = "";
    state.tipPresetMode = "0";
    state.tipError = "";
    state.checkoutStep = "bag";
    els.cartTipInput.value = "";
    els.cartCheckoutView.reset();
    els.checkoutFormError.textContent = "";
    els.checkoutFormError.classList.add("hidden");
    renderCart();
    if (state.view === "product" && state.productId === "bases") {
      renderProductWorkspace();
    }
    closeCart();
    showToast(
      hadTip
        ? `Order placed for ${fullName} (${dest}) — ${totalItems} ${totalItems === 1 ? "item" : "items"}, ${tipStr} tip, Total ${grandTotalStr}!`
        : `Order placed for ${fullName} (${dest}) — ${totalItems} Upright ${totalItems === 1 ? "item" : "items"} (${grandTotalStr})!`
    );
  }

  function showToast(message) {
    els.toastBanner.textContent = message;
    els.toastBanner.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toastBanner.classList.add("hidden");
    }, 3000);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
