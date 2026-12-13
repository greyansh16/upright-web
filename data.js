/**
 * Upright Product Catalog & Specification Data
 * Central source of truth for all 5 product lines, bottle colors, base colors, designs, and smart chip specs.
 */

window.UPRIGHT_DATA = (() => {
  const BOTTLE_COLORS = [
    { id: "light-blue", name: "Light Blue", hex: "#7DD3FC", accent: "#0284C7", isDark: false },
    { id: "blue", name: "Blue", hex: "#2563EB", accent: "#1D4ED8", isDark: true },
    { id: "black", name: "Black", hex: "#18181B", accent: "#3F3F46", isDark: true },
    { id: "white", name: "White", hex: "#F8FAFC", accent: "#CBD5E1", isDark: false },
    { id: "pink", name: "Pink", hex: "#F9A8D4", accent: "#DB2777", isDark: false },
    { id: "hot-pink", name: "Hot Pink", hex: "#EC4899", accent: "#BE185D", isDark: true },
    { id: "purple", name: "Purple", hex: "#8B5CF6", accent: "#6D28D9", isDark: true },
    { id: "aquamarine", name: "Aquamarine", hex: "#2DD4BF", accent: "#0F766E", isDark: false },
    { id: "blood-red", name: "Red", hex: "#B91C1C", accent: "#7F1D1D", isDark: true },
    { id: "gray", name: "Gray", hex: "#64748B", accent: "#334155", isDark: true }
  ];

  const BASE_COLORS = [
    { id: "red", name: "Red", hex: "#DC2626", accent: "#991B1B", isDark: true },
    { id: "light-blue", name: "Light Blue", hex: "#7DD3FC", accent: "#0284C7", isDark: false },
    { id: "dark-blue", name: "Dark Blue", hex: "#1E3A8A", accent: "#172554", isDark: true },
    { id: "black", name: "Black", hex: "#18181B", accent: "#3F3F46", isDark: true },
    { id: "pink", name: "Pink", hex: "#F472B6", accent: "#DB2777", isDark: false },
    { id: "purple", name: "Purple", hex: "#8B5CF6", accent: "#6D28D9", isDark: true }
  ];

  const DESIGNS = [
    { id: "no-design", name: "Plain", badge: "Classic Solid" },
    { id: "checkered", name: "Checkered", badge: "Grid Pattern" },
    { id: "space", name: "Space", badge: "Cosmic" },
    { id: "dinosaurs", name: "Dinosaurs", badge: "Dino Era" },
    { id: "jungle-animals", name: "Jungle Animals", badge: "Safari" },
    { id: "tsunami", name: "Tsunami", badge: "Great Wave" },
    { id: "unicorns", name: "Unicorns", badge: "Mythic" },
    { id: "oceans-creatures", name: "Ocean Creatures", badge: "Deep Sea" },
    { id: "flowers", name: "Flowers", badge: "Botanical" },
    { id: "surfboard-themed", name: "Surfboard", badge: "Beach" }
  ];

  const SMART_FEATURES = [
    {
      id: "temp",
      title: "Water Temperature Tracking",
      detail: "Real-time internal thermal sensor checks your drink temperature down to the degree."
    },
    {
      id: "quantity",
      title: "Water Quantity Tracking",
      detail: "Measures every sip and logs your exact hydration volume throughout the day."
    },
    {
      id: "reminder",
      title: "Smart Drink Reminders",
      detail: "Knows when it is time to drink and gently pulses an LED ring & phone alert."
    },
    {
      id: "app",
      title: "Upright Companion Phone App",
      detail: "Syncs seamlessly via Bluetooth to display live intake, temperature, and hydration streaks."
    }
  ];

  const PRODUCTS = [
    {
      id: "normal-bottles",
      name: "Bottles",
      tagline: "Pure bottles. No accessories.",
      description:
        "Just our signature regular drink bottles—engineered with clean lines, bold colors, custom artwork designs, and the small Upright logo stamped at the bottom.",
      price: 16.99,
      hasBottle: true,
      hasBase: false,
      hasSmartChip: false,
      bottleColors: BOTTLE_COLORS.map((c) => c.id),
      bottleDesigns: DESIGNS.map((d) => d.id),
      baseColors: [],
      defaultColor: "light-blue",
      defaultDesign: "space",
      defaultBaseColor: null,
      highlights: ["10 Bottle Colors", "10 Expressive Designs", "Upright Bottom Logo (Always Included)", "No Accessories"]
    },
    {
      id: "bases",
      name: "Bases",
      tagline: "Snap-on stable cup bases.",
      description:
        "Simple, attachable and detachable little cups that fit snugly onto the bottom of any standard Upright bottle to keep it standing tall and tip-free.",
      price: 4.99,
      hasBottle: false,
      hasBase: true,
      hasSmartChip: false,
      bottleColors: [],
      bottleDesigns: [],
      baseColors: ["red", "light-blue", "dark-blue", "black", "pink", "purple"],
      defaultColor: null,
      defaultDesign: null,
      defaultBaseColor: "light-blue",
      highlights: ["6 Base Colors", "Snap-On & Detachable", "Fits Standard Upright Bottles", "Anti-Tip Cup Grip"]
    },
    {
      id: "bottle-bases",
      name: "Bottle+Bases",
      tagline: "Bottle + detachable cup base.",
      description:
        "Our signature combo pack pairing an Upright regular bottle with a matching or contrasting detachable cup base.",
      price: 20.99,
      hasBottle: true,
      hasBase: true,
      hasSmartChip: false,
      bottleColors: BOTTLE_COLORS.map((c) => c.id),
      bottleDesigns: [
        "no-design",
        "space",
        "dinosaurs",
        "tsunami",
        "unicorns",
        "oceans-creatures",
        "surfboard-themed"
      ],
      baseColors: ["light-blue", "dark-blue", "pink", "red"],
      defaultColor: "aquamarine",
      defaultDesign: "oceans-creatures",
      defaultBaseColor: "dark-blue",
      highlights: ["10 Bottle Colors", "7 Bottle Designs", "4 Detachable Base Colors", "Upright Bottom Logo (Always Included)"]
    },
    {
      id: "bottle-smartness",
      name: "Bottle+smartness",
      tagline: "Smart chip + phone app.",
      description:
        "Equipped with the Upright Smart Chip to track water temperature, measure water quantity, remind you when it is time to drink, and sync directly with our phone app.",
      price: 79.99,
      hasBottle: true,
      hasBase: false,
      hasSmartChip: true,
      bottleColors: BOTTLE_COLORS.map((c) => c.id),
      bottleDesigns: ["space", "unicorns", "tsunami"],
      baseColors: [],
      defaultColor: "blue",
      defaultDesign: "tsunami",
      defaultBaseColor: null,
      highlights: ["10 Bottle Colors", "Space, Unicorns & Tsunamis", "Temp & Quantity Sensor", "Upright Bottom Logo (Always Included)"]
    },
    {
      id: "full-pack",
      name: "Full Pack",
      tagline: "Bottle + base + smart chip.",
      description:
        "The complete Upright experience: choose your bottle color in Space, Unicorns, or Tsunamis, pair it with a detachable base cup, and get full Smart Chip + Phone App tracking.",
      price: 84.99,
      hasBottle: true,
      hasBase: true,
      hasSmartChip: true,
      bottleColors: BOTTLE_COLORS.map((c) => c.id),
      bottleDesigns: ["space", "unicorns", "tsunami"],
      baseColors: ["light-blue", "dark-blue", "pink", "red"],
      defaultColor: "purple",
      defaultDesign: "unicorns",
      defaultBaseColor: "pink",
      highlights: ["10 Bottle Colors", "Space, Unicorns & Tsunamis", "4 Detachable Base Colors", "Upright Bottom Logo (Always Included)"]
    }
  ];

  const HOLIDAY_DEAL = {
    id: "winter-holiday",
    title: "End of Year: Free Base with Any Smart Bottle",
    dateRange: "Dec 12 – Jan 2",
    description:
      "Get a detachable Base ($4.99) FREE when you buy Bottle+smartness ($79.99) — or get the Full Pack for $79.99 (normally $84.99)!"
  };

  const HOLIDAY_SCHEDULE = [
    {
      id: "winter-holiday",
      name: "End of Year",
      dateRange: "Dec 12 – Jan 2",
      headline: "Free Base with Any Smart Bottle",
      summary: "Full Pack for $79.99 (reg. $84.99) OR Bottle+smartness + 1 FREE Base.",
      rules: [
        "Option A: Full Pack discounted to $79.99 (save $5.00).",
        "Option B: Buy Bottle+smartness ($79.99) and get 1 Base ($4.99) FREE in your bag."
      ],
      ctaProduct: "full-pack",
      ctaLabel: "Shop Smart Packs"
    },
    {
      id: "valentines",
      name: "Valentine's Day",
      dateRange: "Feb 1 – Feb 14",
      headline: "Couples 2-Pack: Save $4",
      summary: "Buy any 2 Bottles or Bottle+Bases and save $4.00 per pair.",
      rules: [
        "Mix or match any 2 Bottles or Bottle+Bases in your bag.",
        "Automatically deducts $4.00 for every pair of bottles at checkout."
      ],
      ctaProduct: "bottle-bases",
      ctaLabel: "Shop Bottle+Bases"
    },
    {
      id: "earth-day",
      name: "Earth Day",
      dateRange: "Apr 15 – Apr 22",
      headline: "Buy 2 Bottles, Get 1 Base Free",
      summary: "Every 2 bottles (Bottles or Bottle+Bases) unlocks 1 Base ($4.99) FREE.",
      rules: [
        "Add any 2 Bottles or Bottle+Bases to your bag.",
        "Add a Base ($4.99) and it becomes $0.00 (FREE) automatically."
      ],
      ctaProduct: "normal-bottles",
      ctaLabel: "Shop Bottles"
    },
    {
      id: "mothers-fathers",
      name: "Mother's Day & Father's Day",
      dateRange: "May 1 – May 18 & Jun 12 – Jun 22",
      headline: "Free Spare Base with Any Bottle+smartness",
      summary: "Buy Bottle+smartness ($79.99) and get 1 extra Base ($4.99) FREE.",
      rules: [
        "Great for keeping one base at home and one at the office or car.",
        "Add Bottle+smartness + any Base to your bag—the Base is $0.00."
      ],
      ctaProduct: "bottle-smartness",
      ctaLabel: "Shop Bottle+smartness"
    },
    {
      id: "memorial-summer",
      name: "Memorial Day / Summer Kickoff",
      dateRange: "May 22 – Jul 4",
      headline: "Beach Trio: $3 Off Surfboard, Tsunami & Ocean Creatures",
      summary: "$3.00 off Bottle+Bases ($17.99) for Surfboard, Tsunami, and Ocean Creatures.",
      rules: [
        "Applies to Surfboard, Tsunami, and Ocean Creatures on Bottle+Bases.",
        "Drops price from $20.99 to $17.99 automatically."
      ],
      ctaProduct: "bottle-bases",
      ctaLabel: "Shop Summer Bottle+Bases"
    },
    {
      id: "back-to-school",
      name: "Back-to-School",
      dateRange: "Aug 1 – Sep 7",
      headline: "Desk Pack, Dorm Smart Deal & 3-Bottle Bundle",
      summary: "2 Bottle+Bases for $36.98 • Full Pack $77.99 (+$2 off Plain) • 3 Bottles $7 off.",
      rules: [
        "#1 Tip-Proof Desk Pack: Save $5.00 per pair of Bottle+Bases (2 for $36.98 patterned).",
        "#4 College Dorm Smart Deal: Full Pack for $77.99 (save $7) + $2.00 off an extra Plain bottle ($12.99).",
        "#5 3-Bottle Bundle: Save $7.00 for every 3 Bottles in your bag."
      ],
      ctaProduct: "bottle-bases",
      ctaLabel: "Shop School Gear"
    },
    {
      id: "halloween",
      name: "Halloween",
      dateRange: "Oct 20 – Oct 31",
      headline: "Dark Mode Deal: $2.50 Off Black, Purple & Red",
      summary: "$2.50 off any Black, Purple, or Red Bottle or Bottle+Bases.",
      rules: [
        "Applies automatically when you choose Black, Purple, or Red bottle color.",
        "Works on both Bottles and Bottle+Bases."
      ],
      ctaProduct: "normal-bottles",
      ctaLabel: "Shop Dark Mode Bottles"
    },
    {
      id: "black-friday",
      name: "Black Friday & Cyber Monday",
      dateRange: "Nov 20 – Dec 1",
      headline: "Full Pack + Extra FREE Base",
      summary: "Buy a Full Pack ($84.99) and get 1 extra Base ($4.99) FREE in your bag.",
      rules: [
        "Each Full Pack in your bag unlocks 1 extra standalone Base ($4.99) FREE.",
        "Add a Full Pack and pick any extra Base color—the Base drops to $0.00."
      ],
      ctaProduct: "full-pack",
      ctaLabel: "Shop Full Pack"
    }
  ];

  function getHolidayIdsForDate(now = new Date()) {
    const m = now.getMonth() + 1; // 1..12
    const d = now.getDate();
    const ids = [];
    if ((m === 12 && d >= 12) || (m === 1 && d <= 2)) ids.push("winter-holiday");
    if (m === 2 && d >= 1 && d <= 14) ids.push("valentines");
    if (m === 4 && d >= 15 && d <= 22) ids.push("earth-day");
    if ((m === 5 && d >= 1 && d <= 18) || (m === 6 && d >= 12 && d <= 22)) ids.push("mothers-fathers");
    if ((m === 5 && d >= 22) || m === 6 || (m === 7 && d <= 4)) ids.push("memorial-summer");
    if (m === 8 || (m === 9 && d <= 7)) ids.push("back-to-school");
    if (m === 10 && d >= 20 && d <= 31) ids.push("halloween");
    if ((m === 11 && d >= 20) || (m === 12 && d <= 1)) ids.push("black-friday");
    return ids;
  }

  function getHolidayIdForDate(now = new Date()) {
    const ids = getHolidayIdsForDate(now);
    return ids.length > 0 ? ids[0] : null;
  }

  function toHolidaySet(activeHoliday) {
    if (!activeHoliday) return new Set();
    if (Array.isArray(activeHoliday)) return new Set(activeHoliday);
    return new Set([activeHoliday]);
  }

  function isHolidayDealActive(now = new Date()) {
    return getHolidayIdsForDate(now).includes("winter-holiday");
  }

  function isDealEndingSoon(holidayId, now = new Date()) {
    if (!getHolidayIdsForDate(now).includes(holidayId)) return false;
    const plus4 = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 4, 12, 0, 0);
    return !getHolidayIdsForDate(plus4).includes(holidayId);
  }

  function isAnyDealEndingSoon(now = new Date()) {
    return getHolidayIdsForDate(now).some((id) => isDealEndingSoon(id, now));
  }

  function wasDealOverYesterday(now = new Date()) {
    if (getHolidayIdsForDate(now).length > 0) return false;
    const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 12, 0, 0);
    return getHolidayIdsForDate(yesterday).length > 0;
  }

  function getBottleColor(id) {
    return BOTTLE_COLORS.find((c) => c.id === id) || BOTTLE_COLORS[0];
  }

  function getBaseColor(id) {
    return BASE_COLORS.find((c) => c.id === id) || BASE_COLORS[0];
  }

  function getDesign(id) {
    return DESIGNS.find((d) => d.id === id) || DESIGNS[0];
  }

  function getProduct(id) {
    return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  }

  function getItemPrice(productId, designId, colorId = null, activeHoliday = getHolidayIdsForDate()) {
    const product = getProduct(productId);
    const activeSet = toHolidaySet(activeHoliday);
    let price = product.price;

    if (product.hasBottle && designId === "no-design") {
      price -= 2;
    }

    if (activeSet.has("back-to-school") && productId === "full-pack") {
      price = 77.99;
    } else if (activeSet.has("winter-holiday") && productId === "full-pack") {
      price = 79.99;
    }
    if (
      activeSet.has("memorial-summer") &&
      productId === "bottle-bases" &&
      ["surfboard-themed", "tsunami", "oceans-creatures"].includes(designId)
    ) {
      price -= 3;
    }
    if (
      activeSet.has("halloween") &&
      (productId === "normal-bottles" || productId === "bottle-bases") &&
      ["black", "purple", "blood-red"].includes(colorId)
    ) {
      price -= 2.5;
    }

    return Number(Math.max(0, price).toFixed(2));
  }

  /**
   * Computes per-line and bundle-level holiday savings for the shopping bag.
   */
  function evaluateCart(cart, activeHoliday = getHolidayIdsForDate()) {
    const activeSet = toHolidaySet(activeHoliday);
    let totalCount = 0;
    let smartQty = 0;
    let fullPackQty = 0;
    let normalBottlesQty = 0;
    let bottleBasesQty = 0;
    let baseQty = 0;
    let plainNormalQty = 0;

    cart.forEach((item) => {
      totalCount += item.qty;
      if (item.productId === "bottle-smartness") smartQty += item.qty;
      if (item.productId === "full-pack") fullPackQty += item.qty;
      if (item.productId === "normal-bottles") {
        normalBottlesQty += item.qty;
        if (item.designId === "no-design") plainNormalQty += item.qty;
      }
      if (item.productId === "bottle-bases") bottleBasesQty += item.qty;
      if (item.productId === "bases") baseQty += item.qty;
    });

    const regularSubtotal = cart.reduce((sum, item) => {
      const stdPrice = getItemPrice(item.productId, item.designId, item.colorId, null);
      return sum + stdPrice * item.qty;
    }, 0);

    // Free base allowance based on active holiday(s)
    let freeBaseAllowance = 0;
    if (activeSet.has("winter-holiday") || activeSet.has("mothers-fathers")) {
      freeBaseAllowance += smartQty;
    }
    if (activeSet.has("earth-day")) {
      freeBaseAllowance += Math.floor((normalBottlesQty + bottleBasesQty) / 2);
    }
    if (activeSet.has("black-friday")) {
      freeBaseAllowance += fullPackQty;
    }

    let remainingFreeBases = freeBaseAllowance;
    let lineSubtotal = 0;
    let freeBaseSavings = 0;
    let perItemHolidaySavings = 0;

    const enrichedItems = cart.map((item) => {
      const unitPrice = getItemPrice(item.productId, item.designId, item.colorId, activeHoliday);
      const stdPrice = getItemPrice(item.productId, item.designId, item.colorId, null);
      let freeUnits = 0;
      if (item.productId === "bases" && remainingFreeBases > 0) {
        freeUnits = Math.min(item.qty, remainingFreeBases);
        remainingFreeBases -= freeUnits;
        freeBaseSavings += freeUnits * unitPrice;
      }
      if (unitPrice < stdPrice) {
        perItemHolidaySavings += (stdPrice - unitPrice) * item.qty;
      }
      const lineTotal = (item.qty - freeUnits) * unitPrice;
      lineSubtotal += lineTotal;
      return { ...item, unitPrice, stdPrice, freeUnits, lineTotal };
    });

    // Multi-item bundle discounts
    let bundleDiscount = 0;
    const bundleNotes = [];

    if (activeSet.has("valentines")) {
      const pairs = Math.floor((normalBottlesQty + bottleBasesQty) / 2);
      if (pairs > 0) {
        const amt = pairs * 4;
        bundleDiscount += amt;
        bundleNotes.push(`Valentine's Couples 2-Pack (${pairs}x): -$${amt.toFixed(2)}`);
      }
    }

    if (activeSet.has("back-to-school")) {
      const deskPairs = Math.floor(bottleBasesQty / 2);
      if (deskPairs > 0) {
        const amt = deskPairs * 5;
        bundleDiscount += amt;
        bundleNotes.push(`Tip-Proof Desk Pack (${deskPairs}x 2 Bottle+Bases): -$${amt.toFixed(2)}`);
      }
      const dormPlainUnits = Math.min(fullPackQty, plainNormalQty);
      if (dormPlainUnits > 0) {
        const amt = dormPlainUnits * 2;
        bundleDiscount += amt;
        bundleNotes.push(`Dorm Smart Deal ($2 off Plain bottle): -$${amt.toFixed(2)}`);
      }
      const trios = Math.floor(normalBottlesQty / 3);
      if (trios > 0) {
        const amt = trios * 7;
        bundleDiscount += amt;
        bundleNotes.push(`3 Bottles Pack (${trios}x): -$${amt.toFixed(2)}`);
      }
    }

    const subtotal = Math.max(0, lineSubtotal - bundleDiscount);
    const totalHolidaySavings = perItemHolidaySavings + freeBaseSavings + bundleDiscount;

    return {
      totalCount,
      subtotal,
      regularSubtotal,
      totalHolidaySavings,
      freeBaseAllowance,
      baseQty,
      enrichedItems,
      bundleNotes
    };
  }

  return {
    BOTTLE_COLORS,
    BASE_COLORS,
    DESIGNS,
    SMART_FEATURES,
    PRODUCTS,
    HOLIDAY_DEAL,
    HOLIDAY_SCHEDULE,
    getHolidayIdsForDate,
    getHolidayIdForDate,
    isHolidayDealActive,
    isDealEndingSoon,
    isAnyDealEndingSoon,
    wasDealOverYesterday,
    getBottleColor,
    getBaseColor,
    getDesign,
    getProduct,
    getItemPrice,
    evaluateCart
  };
})();
