const IMG = {
  hero: "./images/01-hero-spread.jpg",
  bucket: "./images/02-fiery-crunch-bucket.jpg",
  zinger: "./images/03-supreme-crunch-fillet.jpg",
  macchiato: "./images/04-iced-caramel-macchiato.jpg",
  smash: "./images/05-smoky-bronco-double-smash.jpg",
  matcha: "./images/06-matcha-and-croissant.jpg",
  fries: "./images/07-skillet-loaded-ranch-fries.jpg",
  wings: "./images/08-honey-buffalo-wings.jpg",
  shake: "./images/09-midnight-brownie-shake.jpg",
};

const WING_META = {
  kfc: {
    label: "KFC-Style Crunch",
    short: "Crunch",
    color: "text-rose-400 bg-rose-500/15 border-rose-500/25",
    dot: "bg-rose-500",
  },
  starbucks: {
    label: "Starbucks-Style Cafe",
    short: "Roast & Brew",
    color: "text-emerald-400 bg-emerald-500/15 border-emerald-500/25",
    dot: "bg-emerald-500",
  },
  howdy: {
    label: "Howdy-Style Grill",
    short: "Flame & Saddle",
    color: "text-amber-400 bg-amber-500/15 border-amber-500/25",
    dot: "bg-amber-500",
  },
};

const CATEGORIES = [
  { id: "all", label: "All Items" },
  { id: "kfc", label: "KFC-Style Crunch" },
  { id: "starbucks", label: "Starbucks-Style Cafe" },
  { id: "howdy", label: "Howdy-Style Grill" },
  { id: "sides", label: "Sides & Wings" },
  { id: "drinks", label: "Shakes & Bakery" },
];

const MENU_ITEMS = [
  {
    id: "kfc-bucket",
    name: "Fiery Crunch Bucket",
    wing: "kfc",
    categories: ["kfc"],
    price: 2150,
    rating: 4.9,
    prep: "18 min",
    calories: "1,420 kcal",
    spice: "Spicy",
    badge: "Best Seller",
    img: IMG.bucket,
    desc: "9 pieces of hand-breaded golden extra-crispy chicken marinated overnight in 11 secret herbs & red chili, served with herb coleslaw and signature chili dip.",
    sizes: [
      { label: "6 Pieces", delta: -550 },
      { label: "9 Pieces", delta: 0 },
      { label: "12 Pieces Feast", delta: 650 },
    ],
    addons: [
      { label: "Extra Chili Garlic Dip", price: 120 },
      { label: "Creamy Coleslaw Cup", price: 180 },
      { label: "4 Dinner Rolls", price: 240 },
      { label: "1.5L Chilled Soda", price: 290 },
    ],
  },
  {
    id: "kfc-zinger",
    name: "Supreme Crunch Fillet",
    wing: "kfc",
    categories: ["kfc"],
    price: 890,
    rating: 4.8,
    prep: "12 min",
    calories: "680 kcal",
    spice: "Medium",
    badge: "Fan Favorite",
    img: IMG.zinger,
    desc: "Towering whole-muscle spicy crispy chicken fillet crowned with melted aged cheddar, crisp iceberg lettuce, dill pickles, and smoky spicy mayo on a toasted brioche bun.",
    sizes: [
      { label: "Single Fillet", delta: 0 },
      { label: "Combo (+ Fries & Drink)", delta: 390 },
      { label: "Double Stack", delta: 420 },
    ],
    addons: [
      { label: "Extra Cheddar Slice", price: 110 },
      { label: "Jalapeno Coins", price: 90 },
      { label: "Spicy Chipotle Dip", price: 120 },
    ],
  },
  {
    id: "sbux-macchiato",
    name: "Iced Caramel Macchiato",
    wing: "starbucks",
    categories: ["starbucks", "drinks"],
    price: 720,
    rating: 4.9,
    prep: "5 min",
    calories: "260 kcal",
    spice: "Sweet & Bold",
    badge: "Cafe Signature",
    img: IMG.macchiato,
    desc: "Chilled velvety milk and vanilla bean syrup layered with a double ristretto shot of dark-roast Arabica espresso and drizzled in golden buttery caramel.",
    sizes: [
      { label: "Tall (12 oz)", delta: -110 },
      { label: "Grande (16 oz)", delta: 0 },
      { label: "Venti (20 oz)", delta: 140 },
    ],
    addons: [
      { label: "Extra Espresso Shot", price: 160 },
      { label: "Oat Milk Swap", price: 180 },
      { label: "Salted Caramel Cold Foam", price: 150 },
      { label: "Whipped Cream Swirl", price: 100 },
    ],
  },
  {
    id: "howdy-smash",
    name: "Smoky Bronco Double Smash",
    wing: "howdy",
    categories: ["howdy"],
    price: 1380,
    rating: 4.9,
    prep: "15 min",
    calories: "940 kcal",
    spice: "Smoky",
    badge: "Chef's Pick",
    img: IMG.smash,
    desc: "Two flame-grilled prime beef smash patties seared with crisp lace edges, double American cheese, caramelized onions, crunchy onion rings, and hickory BBQ glaze.",
    sizes: [
      { label: "Single Patty", delta: -380 },
      { label: "Double Smash", delta: 0 },
      { label: "Triple Monster", delta: 450 },
    ],
    addons: [
      { label: "Smoked Beef Rasher", price: 210 },
      { label: "Garlic Herb Mayo", price: 110 },
      { label: "Crispy Onion Rings (4 pcs)", price: 240 },
    ],
  },
  {
    id: "sbux-matcha",
    name: "Ceremonial Matcha & Croissant",
    wing: "starbucks",
    categories: ["starbucks", "drinks"],
    price: 980,
    rating: 4.7,
    prep: "6 min",
    calories: "490 kcal",
    spice: "Earthy & Smooth",
    badge: "Morning Pairing",
    img: IMG.matcha,
    desc: "Hand-whisked vibrant Uji matcha poured over chilled milk and crystal ice, paired with a freshly baked flaky all-butter French croissant.",
    sizes: [
      { label: "Matcha Only (Grande)", delta: -310 },
      { label: "Latte + Croissant Set", delta: 0 },
      { label: "Venti + Warm Croissant", delta: 150 },
    ],
    addons: [
      { label: "Honey Vanilla Drizzle", price: 90 },
      { label: "Almond Milk Swap", price: 180 },
      { label: "Chocolate Dipper", price: 130 },
    ],
  },
  {
    id: "howdy-fries",
    name: "Skillet Loaded Ranch Fries",
    wing: "howdy",
    categories: ["howdy", "sides", "kfc"],
    price: 860,
    rating: 4.8,
    prep: "11 min",
    calories: "760 kcal",
    spice: "Mild Kick",
    badge: "Shareable",
    img: IMG.fries,
    desc: "Golden crinkle-cut fries smothered in molten cheddar sauce, crispy diced chicken tenders, pickled green jalapenos, fresh chives, and cracked-pepper ranch.",
    sizes: [
      { label: "Regular Skillet", delta: 0 },
      { label: "Jumbo Party Pan", delta: 440 },
    ],
    addons: [
      { label: "Extra Crispy Chicken", price: 250 },
      { label: "Double Cheese Pull", price: 170 },
      { label: "Extra Jalapenos", price: 80 },
    ],
  },
  {
    id: "kfc-wings",
    name: "Honey Buffalo Glazed Wings",
    wing: "kfc",
    categories: ["kfc", "sides", "howdy"],
    price: 920,
    rating: 4.8,
    prep: "14 min",
    calories: "620 kcal",
    spice: "Hot & Tangy",
    badge: "Crispy Hit",
    img: IMG.wings,
    desc: "8 plump crispy wings lacquered in fiery honey-buffalo glaze, finished with toasted white sesame seeds, green scallions, and cool creamy blue cheese dip.",
    sizes: [
      { label: "6 Pieces", delta: -210 },
      { label: "8 Pieces", delta: 0 },
      { label: "16 Pieces Platter", delta: 740 },
    ],
    addons: [
      { label: "Extra Blue Cheese Dip", price: 140 },
      { label: "Nashville Hot Dust", price: 90 },
      { label: "Celery & Ranch Side", price: 160 },
    ],
  },
  {
    id: "howdy-shake",
    name: "Midnight Brownie Fudge Shake",
    wing: "howdy",
    categories: ["howdy", "drinks", "starbucks"],
    price: 780,
    rating: 4.9,
    prep: "5 min",
    calories: "580 kcal",
    spice: "Indulgent",
    badge: "Sweet Finish",
    img: IMG.shake,
    desc: "Thick hand-spun Belgian dark chocolate gelato milkshake crowned with whipped cream peaks, warm dark fudge drip, and fudgy brownie chunks.",
    sizes: [
      { label: "Classic Tall", delta: 0 },
      { label: "Mega Jar", delta: 240 },
    ],
    addons: [
      { label: "Espresso Shot (Affogato)", price: 160 },
      { label: "Extra Brownie Chunks", price: 140 },
      { label: "Roasted Hazelnut Syrup", price: 110 },
    ],
  },
  {
    id: "sbux-bundle",
    name: "Sunset Crunch & Brew Box",
    wing: "starbucks",
    categories: ["kfc", "starbucks", "howdy"],
    price: 2690,
    rating: 5.0,
    prep: "18 min",
    calories: "2,100 kcal",
    spice: "Balanced",
    badge: "Value Trio",
    img: IMG.hero,
    desc: "The ultimate CraveYard platter combining a smoky double smash burger, basket of golden fried chicken, chili dip, and a tall iced caramel macchiato.",
    sizes: [
      { label: "For 2 Guests", delta: 0 },
      { label: "Family Pack (For 4)", delta: 2100 },
    ],
    addons: [
      { label: "Add Loaded Fries", price: 590 },
      { label: "Extra Iced Macchiato", price: 580 },
    ],
  },
];

const DINING_ZONES = [
  {
    id: "ember",
    name: "Ember Grill Hall",
    desc: "Lively booth seating near the open flame kitchen",
    cap: "Up to 8",
  },
  {
    id: "roast",
    name: "Espresso Garden Lounge",
    desc: "Calm emerald indoor patio with soft acoustic music",
    cap: "Up to 6",
  },
  {
    id: "rooftop",
    name: "Skyline Rooftop Terrace",
    desc: "Open-air evening lighting & city breeze",
    cap: "Up to 10",
  },
  {
    id: "crunch",
    name: "Crunch Family Booths",
    desc: "Spacious curved tables perfect for group buckets",
    cap: "Up to 12",
  },
];

const TIME_SLOTS = [
  "12:30 PM",
  "2:00 PM",
  "4:30 PM",
  "6:00 PM",
  "7:30 PM",
  "8:30 PM",
  "9:30 PM",
  "10:30 PM",
  "11:30 PM",
];

const INITIAL_REVIEWS = [
  {
    id: "r1",
    name: "Zainab Tariq",
    wing: "howdy",
    dish: "Smoky Bronco Double Smash",
    rating: 5,
    text: "The lace-edged patties and crispy onion rings hit every smoky note. Easily the best late-night burger spot in town.",
    date: "2 days ago",
    likes: 14,
    liked: false,
  },
  {
    id: "r2",
    name: "Hamza Raza",
    wing: "kfc",
    dish: "Fiery Crunch Bucket",
    rating: 5,
    text: "Stayed insanely crunchy even after a 25-minute delivery. The red chili garlic dip tastes seriously addictive!",
    date: "4 days ago",
    likes: 21,
    liked: false,
  },
  {
    id: "r3",
    name: "Sana Malik",
    wing: "starbucks",
    dish: "Iced Caramel Macchiato",
    rating: 5,
    text: "Rich espresso swirl without being overly sweet, and the butter croissant actually arrives warm and flaky.",
    date: "1 week ago",
    likes: 11,
    liked: false,
  },
  {
    id: "r4",
    name: "Usman Farooq",
    wing: "howdy",
    dish: "Skillet Loaded Ranch Fries",
    rating: 4,
    text: "Portion size is huge for sharing. Jalapenos and cracked-pepper ranch balance the melted cheese nicely.",
    date: "1 week ago",
    likes: 8,
    liked: false,
  },
  {
    id: "r5",
    name: "Hira Naveed",
    wing: "starbucks",
    dish: "Ceremonial Matcha & Croissant",
    rating: 5,
    text: "Smooth, bright matcha with zero bitterness. Sitting in the Espresso Garden Lounge feels so relaxing.",
    date: "2 weeks ago",
    likes: 9,
    liked: false,
  },
  {
    id: "r6",
    name: "Daniyal Siddiqui",
    wing: "kfc",
    dish: "Honey Buffalo Glazed Wings",
    rating: 5,
    text: "Sticky, tangy, spicy, and still crisp underneath. Ordered the 8-piece and immediately wished we grabbed 16.",
    date: "2 weeks ago",
    likes: 16,
    liked: false,
  },
];

// ========= STATE =========
const state = {
  activeCategory: "all",
  searchQuery: "",
  sortBy: "featured",
  cart: [],
  fulfillment: "delivery",
  promoApplied: false,
  selectedItem: null,
  modalSizeIdx: 0,
  modalAddonIdxs: new Set(),
  modalQty: 1,
  selectedZone: "ember",
  selectedTime: "7:30 PM",
  guests: 4,
  bookings: [],
  editingBookingCode: null,
  editingBookingGuests: 4,
  cancellingBookingCode: null,
  reviews: [...INITIAL_REVIEWS],
  reviewFilter: "all",
  newReviewRating: 5,
};

// Safely load saved state
try {
  const savedCart = localStorage.getItem("craveyard_cart");
  if (savedCart) state.cart = JSON.parse(savedCart);
  const savedBookings = localStorage.getItem("craveyard_bookings");
  if (savedBookings) state.bookings = JSON.parse(savedBookings);
  const savedReviews = localStorage.getItem("craveyard_reviews");
  if (savedReviews) state.reviews = JSON.parse(savedReviews);
} catch (e) {}

function persistState() {
  try {
    localStorage.setItem("craveyard_cart", JSON.stringify(state.cart));
    localStorage.setItem("craveyard_bookings", JSON.stringify(state.bookings));
    localStorage.setItem("craveyard_reviews", JSON.stringify(state.reviews));
  } catch (e) {}
}

const fmtRs = (n) => "Rs. " + Math.round(n).toLocaleString("en-PK");

// ========= TOAST =========
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  document.getElementById("toastText").textContent = msg;
  el.classList.remove("hidden", "toast-anim");
  void el.offsetWidth;
  el.classList.add("toast-anim");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
}

// ========= HERO EMBERS =========
function initEmbers() {
  const container = document.getElementById("emberContainer");
  const colors = ["#f59e0b", "#fb7185", "#34d399", "#fbbf24"];
  for (let i = 0; i < 18; i++) {
    const dot = document.createElement("span");
    dot.className = "ember";
    const size = 2 + Math.random() * 4;
    dot.style.width = size + "px";
    dot.style.height = size + "px";
    dot.style.left = Math.random() * 100 + "%";
    dot.style.bottom = Math.random() * 25 + "%";
    dot.style.background = colors[i % colors.length];
    dot.style.animationDuration = 5 + Math.random() * 7 + "s";
    dot.style.animationDelay = Math.random() * 5 + "s";
    dot.style.boxShadow = `0 0 ${size * 3}px ${dot.style.background}`;
    container.appendChild(dot);
  }
}

// ========= SCROLL REVEAL =========
function setupRevealObserver() {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document
    .querySelectorAll(".reveal:not(.visible)")
    .forEach((el) => obs.observe(el));
}

// ========= RENDER CATEGORIES =========
function renderCategoryTabs() {
  const wrap = document.getElementById("categoryTabs");
  wrap.innerHTML = CATEGORIES.map((cat) => {
    const active = state.activeCategory === cat.id;
    return `<button data-cat="${cat.id}" class="shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200 ${
      active
        ? "bg-amber-500 text-zinc-950 border-amber-400 shadow-lg shadow-amber-500/20"
        : "bg-[#131317] text-zinc-300 border-white/[0.08] hover:border-white/25 hover:text-white"
    }">${cat.label}</button>`;
  }).join("");

  wrap.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeCategory = btn.dataset.cat;
      renderCategoryTabs();
      renderMenu();
    });
  });
}

// ========= RENDER MENU =========
function renderMenu() {
  const grid = document.getElementById("menuGrid");
  const empty = document.getElementById("menuEmpty");
  const q = state.searchQuery.trim().toLowerCase();

  let items = MENU_ITEMS.filter((item) => {
    const matchCat =
      state.activeCategory === "all" ||
      item.categories.includes(state.activeCategory);
    const matchSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      WING_META[item.wing].label.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  if (state.sortBy === "price-asc") items.sort((a, b) => a.price - b.price);
  else if (state.sortBy === "price-desc")
    items.sort((a, b) => b.price - a.price);
  else if (state.sortBy === "rating") items.sort((a, b) => b.rating - a.rating);

  if (!items.length) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  grid.innerHTML = items
    .map((item, idx) => {
      const wm = WING_META[item.wing];
      return `
        <article class="menu-card menu-card-enter group rounded-3xl bg-[#131317] border border-white/[0.08] hover:border-white/20 overflow-hidden flex flex-col cursor-pointer" style="animation-delay:${Math.min(idx, 8) * 45}ms" data-item-id="${item.id}">
          <div class="relative h-52 overflow-hidden bg-zinc-900">
            <img src="${item.img}" alt="${item.name}" class="card-img w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#131317] via-transparent to-black/25"></div>
            <div class="absolute top-3.5 left-3.5 flex items-center gap-2">
              <span class="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border backdrop-blur-md ${wm.color}">${wm.short}</span>
              ${item.badge ? `<span class="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-black/65 text-zinc-100 border border-white/10 backdrop-blur-md">${item.badge}</span>` : ""}
            </div>
            <div class="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-xs font-semibold text-amber-400 flex items-center gap-1 border border-white/10">
              <i data-lucide="star" class="w-3 h-3 fill-amber-400"></i> ${item.rating.toFixed(1)}
            </div>
          </div>

          <div class="p-5 flex-1 flex flex-col">
            <div class="flex items-start justify-between gap-2 mb-1.5">
              <h3 class="text-lg font-bold text-white leading-snug group-hover:text-amber-300 transition">${item.name}</h3>
            </div>
            <p class="text-xs text-zinc-400 leading-relaxed line-clamp-2 mb-4 flex-1">${item.desc}</p>

            <div class="flex items-center gap-3 text-[11px] text-zinc-500 mb-4">
              <span class="flex items-center gap-1"><i data-lucide="clock" class="w-3 h-3"></i> ${item.prep}</span>
              <span class="flex items-center gap-1"><i data-lucide="flame" class="w-3 h-3 text-amber-500/80"></i> ${item.spice}</span>
              <span>${item.calories}</span>
            </div>

            <div class="flex items-center justify-between pt-3.5 border-t border-white/[0.07]">
              <div>
                <p class="text-[10px] uppercase tracking-wider text-zinc-500">From</p>
                <p class="text-lg font-extrabold text-white">${fmtRs(item.price)}</p>
              </div>
              <div class="flex items-center gap-2">
                <button data-details="${item.id}" class="p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-zinc-300 hover:text-white transition" title="Customize & Details">
                  <i data-lucide="sliders-horizontal" class="w-4 h-4"></i>
                </button>
                <button data-quick-add="${item.id}" class="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs transition-all active:scale-95">
                  <i data-lucide="plus" class="w-3.5 h-3.5"></i> Add
                </button>
              </div>
            </div>
          </div>
        </article>`;
    })
    .join("");

  lucide.createIcons();

  grid.querySelectorAll(".menu-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-quick-add]")) return;
      openItemModal(card.dataset.itemId);
    });
  });

  grid.querySelectorAll("[data-quick-add]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const item = MENU_ITEMS.find((m) => m.id === btn.dataset.quickAdd);
      if (!item) return;
      const defaultSize =
        item.sizes.find((s) => s.delta === 0) || item.sizes[0];
      addToCart({
        itemId: item.id,
        name: item.name,
        img: item.img,
        wing: item.wing,
        sizeLabel: defaultSize.label,
        unitPrice: item.price + defaultSize.delta,
        addons: [],
        notes: "",
        qty: 1,
      });
    });
  });
}

// ========= ITEM DETAILS MODAL =========
function openItemModal(itemId) {
  const item = MENU_ITEMS.find((m) => m.id === itemId);
  if (!item) return;
  state.selectedItem = item;
  const defaultIdx = Math.max(
    0,
    item.sizes.findIndex((s) => s.delta === 0),
  );
  state.modalSizeIdx = defaultIdx;
  state.modalAddonIdxs = new Set();
  state.modalQty = 1;

  document.getElementById("modalImg").src = item.img;
  document.getElementById("modalImg").alt = item.name;
  const wm = WING_META[item.wing];
  const badge = document.getElementById("modalWingBadge");
  badge.textContent = wm.label;
  badge.className = `px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border backdrop-blur-md ${wm.color}`;
  document.getElementById("modalRatingBadge").innerHTML =
    `<i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400"></i> ${item.rating.toFixed(1)}`;
  document.getElementById("modalTitle").textContent = item.name;
  document.getElementById("modalBasePrice").textContent = fmtRs(item.price);
  document.getElementById("modalDesc").textContent = item.desc;
  document.getElementById("modalMeta").innerHTML = `
        <span class="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04]"><i data-lucide="clock" class="w-3.5 h-3.5 text-zinc-400"></i> ${item.prep}</span>
        <span class="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04]"><i data-lucide="flame" class="w-3.5 h-3.5 text-amber-400"></i> ${item.spice}</span>
        <span class="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04]"><i data-lucide="activity" class="w-3.5 h-3.5 text-emerald-400"></i> ${item.calories}</span>
      `;
  document.getElementById("modalNotes").value = "";

  renderModalOptions();
  document.getElementById("itemModal").classList.add("open");
  document.body.style.overflow = "hidden";
  lucide.createIcons();
}

function renderModalOptions() {
  const item = state.selectedItem;
  if (!item) return;

  document.getElementById("modalSizes").innerHTML = item.sizes
    .map((s, idx) => {
      const active = idx === state.modalSizeIdx;
      const deltaTxt =
        s.delta === 0
          ? "Base"
          : s.delta > 0
            ? `+ ${fmtRs(s.delta)}`
            : `- ${fmtRs(Math.abs(s.delta))}`;
      return `<button type="button" data-size-idx="${idx}" class="p-3 rounded-xl border text-left transition ${
        active
          ? "bg-amber-500/15 border-amber-400 text-white"
          : "bg-white/[0.03] border-white/10 text-zinc-300 hover:border-white/25"
      }">
          <p class="text-xs font-bold">${s.label}</p>
          <p class="text-[11px] ${active ? "text-amber-300" : "text-zinc-500"} mt-0.5">${deltaTxt}</p>
        </button>`;
    })
    .join("");

  document.querySelectorAll("[data-size-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.modalSizeIdx = Number(btn.dataset.sizeIdx);
      renderModalOptions();
    });
  });

  document.getElementById("modalAddons").innerHTML = item.addons
    .map((a, idx) => {
      const checked = state.modalAddonIdxs.has(idx);
      return `<button type="button" data-addon-idx="${idx}" class="flex items-center justify-between p-3 rounded-xl border text-left transition ${
        checked
          ? "bg-emerald-500/15 border-emerald-400/60 text-white"
          : "bg-white/[0.03] border-white/10 text-zinc-300 hover:border-white/25"
      }">
          <span class="text-xs font-medium flex items-center gap-2">
            <span class="w-4 h-4 rounded flex items-center justify-center border ${checked ? "bg-emerald-500 border-emerald-400 text-zinc-950" : "border-zinc-600"}">
              ${checked ? '<i data-lucide="check" class="w-3 h-3"></i>' : ""}
            </span>
            ${a.label}
          </span>
          <span class="text-[11px] font-semibold text-amber-400">+${fmtRs(a.price)}</span>
        </button>`;
    })
    .join("");

  document.querySelectorAll("[data-addon-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.addonIdx);
      if (state.modalAddonIdxs.has(i)) state.modalAddonIdxs.delete(i);
      else state.modalAddonIdxs.add(i);
      renderModalOptions();
    });
  });

  document.getElementById("modalQty").textContent = state.modalQty;
  const sizeDelta = item.sizes[state.modalSizeIdx]?.delta || 0;
  const addonSum = [...state.modalAddonIdxs].reduce(
    (s, i) => s + item.addons[i].price,
    0,
  );
  const total = (item.price + sizeDelta + addonSum) * state.modalQty;
  document.getElementById("modalTotalPrice").textContent = fmtRs(total);
  lucide.createIcons();
}

function closeItemModal() {
  document.getElementById("itemModal").classList.remove("open");
  document.body.style.overflow = "";
}

// ========= CART =========
function addToCart(entry) {
  const addonKey = entry.addons
    .map((a) => a.label)
    .sort()
    .join(",");
  const key = `${entry.itemId}|${entry.sizeLabel}|${addonKey}|${entry.notes.trim()}`;
  const existing = state.cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += entry.qty;
  } else {
    state.cart.push({ ...entry, key });
  }
  persistState();
  renderCart();
  const badge = document.getElementById("cartCountBadge");
  badge.classList.remove("badge-pop");
  void badge.offsetWidth;
  badge.classList.add("badge-pop");
  showToast(`Added ${entry.name} to order`);
}

function getCartTotals() {
  const subtotal = state.cart.reduce((s, c) => s + c.unitPrice * c.qty, 0);
  const discount = state.promoApplied ? subtotal * 0.15 : 0;
  const taxable = Math.max(0, subtotal - discount);
  const tax = taxable * 0.05;
  const delivery =
    state.fulfillment === "pickup" || subtotal === 0 || subtotal >= 2500
      ? 0
      : 180;
  const total = taxable + tax + delivery;
  const count = state.cart.reduce((s, c) => s + c.qty, 0);
  return { subtotal, discount, tax, delivery, total, count };
}

function renderCart() {
  const { subtotal, discount, tax, delivery, total, count } = getCartTotals();
  document.getElementById("cartCountBadge").textContent = count;
  document.getElementById("cartHeaderSubtitle").textContent =
    `${count} ${count === 1 ? "item" : "items"} selected`;

  const list = document.getElementById("cartItemsList");
  const checkoutBtn = document.getElementById("checkoutBtn");

  if (!state.cart.length) {
    list.innerHTML = `
          <div class="h-full flex flex-col items-center justify-center text-center py-12">
            <div class="w-16 h-16 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-600 mb-4">
              <i data-lucide="shopping-bag" class="w-7 h-7"></i>
            </div>
            <p class="font-semibold text-white">Your bag is empty</p>
            <p class="text-xs text-zinc-400 mt-1 max-w-[220px]">Explore crispy buckets, espresso lattes, and smoky smash burgers to start your order.</p>
          </div>`;
    checkoutBtn.disabled = true;
  } else {
    checkoutBtn.disabled = false;
    list.innerHTML = state.cart
      .map(
        (c, idx) => `
          <div class="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-3 flex gap-3">
            <img src="${c.img}" alt="${c.name}" class="w-16 h-16 rounded-xl object-cover shrink-0" />
            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between gap-2">
                <p class="text-sm font-bold text-white truncate">${c.name}</p>
                <button data-remove-cart="${idx}" class="text-zinc-500 hover:text-rose-400 transition shrink-0" title="Remove">
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                </button>
              </div>
              <p class="text-[11px] text-zinc-400">${c.sizeLabel}${c.addons.length ? " • " + c.addons.map((a) => a.label).join(", ") : ""}</p>
              ${c.notes ? `<p class="text-[11px] text-amber-300/80 italic mt-0.5 truncate">"${c.notes}"</p>` : ""}
              <div class="flex items-center justify-between mt-2">
                <div class="flex items-center gap-2 bg-white/[0.06] rounded-lg p-0.5">
                  <button data-cart-minus="${idx}" class="w-6 h-6 rounded-md hover:bg-white/[0.12] flex items-center justify-center text-white text-xs">-</button>
                  <span class="text-xs font-bold text-white px-1">${c.qty}</span>
                  <button data-cart-plus="${idx}" class="w-6 h-6 rounded-md hover:bg-white/[0.12] flex items-center justify-center text-white text-xs">+</button>
                </div>
                <span class="text-xs font-bold text-amber-400">${fmtRs(c.unitPrice * c.qty)}</span>
              </div>
            </div>
          </div>
        `,
      )
      .join("");

    list.querySelectorAll("[data-remove-cart]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.cart.splice(Number(btn.dataset.removeCart), 1);
        persistState();
        renderCart();
      });
    });
    list.querySelectorAll("[data-cart-minus]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.cartMinus);
        if (state.cart[i].qty > 1) state.cart[i].qty--;
        else state.cart.splice(i, 1);
        persistState();
        renderCart();
      });
    });
    list.querySelectorAll("[data-cart-plus]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.cart[Number(btn.dataset.cartPlus)].qty++;
        persistState();
        renderCart();
      });
    });
  }

  document.getElementById("cartSubtotal").textContent = fmtRs(subtotal);
  document
    .getElementById("discountRow")
    .classList.toggle("hidden", !state.promoApplied || subtotal === 0);
  document.getElementById("cartDiscount").textContent = "- " + fmtRs(discount);
  document.getElementById("cartTax").textContent = fmtRs(tax);
  const freeWrap = document.getElementById("freeDeliveryWrap");
  freeWrap.classList.toggle("hidden", state.fulfillment === "pickup");
  const target = 2500;
  const pct = Math.min(100, Math.round((subtotal / target) * 100));
  document.getElementById("freeDeliveryBar").style.width = pct + "%";
  document.getElementById("freeDeliveryPct").textContent = pct + "%";
  const remaining = Math.max(0, target - subtotal);
  document.getElementById("freeDeliveryText").textContent =
    subtotal >= target
      ? "Free delivery unlocked!"
      : `Add ${fmtRs(remaining)} more for free delivery`;

  document
    .getElementById("deliveryRow")
    .classList.toggle("hidden", state.fulfillment === "pickup");
  document.getElementById("cartDelivery").textContent =
    delivery === 0 ? "FREE" : fmtRs(delivery);
  document.getElementById("cartTotal").textContent = fmtRs(total);
  document.getElementById("coTotalDisplay").textContent = fmtRs(total);
  lucide.createIcons();
}

function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.body.style.overflow = "";
}

// ========= TABLE BOOKING =========
function renderZones() {
  const wrap = document.getElementById("zoneSelector");
  wrap.innerHTML = DINING_ZONES.map((z) => {
    const active = state.selectedZone === z.id;
    return `<button type="button" data-zone="${z.id}" class="w-full p-3.5 rounded-2xl border text-left transition flex items-center justify-between gap-3 ${
      active
        ? "bg-amber-500/12 border-amber-400/60"
        : "bg-white/[0.03] border-white/[0.07] hover:border-white/20"
    }">
          <div>
            <p class="text-sm font-bold ${active ? "text-amber-300" : "text-white"}">${z.name}</p>
            <p class="text-[11px] text-zinc-400 mt-0.5">${z.desc}</p>
          </div>
          <span class="shrink-0 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-white/[0.06] text-zinc-300">${z.cap}</span>
        </button>`;
  }).join("");
  wrap.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedZone = btn.dataset.zone;
      renderZones();
    });
  });
}

function renderTimeSlots() {
  const wrap = document.getElementById("timeSlots");
  wrap.innerHTML = TIME_SLOTS.map((t) => {
    const active = state.selectedTime === t;
    return `<button type="button" data-time="${t}" class="py-2 rounded-xl text-[11px] font-semibold border transition ${
      active
        ? "bg-amber-500 text-zinc-950 border-amber-400"
        : "bg-white/[0.04] text-zinc-300 border-white/10 hover:border-white/25"
    }">${t}</button>`;
  }).join("");
  wrap.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedTime = btn.dataset.time;
      renderTimeSlots();
    });
  });
}

function renderBookings() {
  const box = document.getElementById("myBookingsBox");
  const list = document.getElementById("myBookingsList");
  if (!state.bookings.length) {
    box.classList.add("hidden");
    return;
  }
  box.classList.remove("hidden");
  list.innerHTML = state.bookings
    .slice(0, 5)
    .map((b) => {
      const isCancelled = b.status === "cancelled";
      return `
        <div class="rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs border transition ${
          isCancelled
            ? "bg-rose-500/5 border-rose-500/20 opacity-80"
            : "bg-emerald-500/10 border-emerald-500/20"
        }">
          <div class="min-w-0">
            <div class="flex items-center gap-2 flex-wrap">
              <p class="font-bold ${isCancelled ? "text-zinc-300 line-through" : "text-white"}">${b.zoneName} • ${b.guests} ${b.guests === 1 ? "Guest" : "Guests"}</p>
              <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full ${
                isCancelled
                  ? "bg-rose-500/15 text-rose-400"
                  : "bg-emerald-500/15 text-emerald-400"
              }">${isCancelled ? "Cancelled" : b.code}</span>
            </div>
            <p class="text-zinc-400 mt-0.5">${b.date} at ${b.time} — ${b.name}</p>
            ${b.notes ? `<p class="text-[11px] text-amber-300/80 italic mt-0.5 truncate">"${b.notes}"</p>` : ""}
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            ${
              isCancelled
                ? `
              <button type="button" data-restore-booking="${b.code}" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-emerald-400 font-semibold transition" title="Restore Booking">
                <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i> Restore
              </button>
              <button type="button" data-remove-booking="${b.code}" class="p-1.5 rounded-lg bg-white/[0.06] hover:bg-rose-500/20 text-zinc-400 hover:text-rose-400 transition" title="Remove">
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              </button>
            `
                : `
              <button type="button" data-edit-booking="${b.code}" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/[0.08] hover:bg-white/[0.15] text-white font-semibold transition" title="Edit Reservation">
                <i data-lucide="pencil" class="w-3 h-3 text-amber-400"></i> Edit
              </button>
              <button type="button" data-cancel-booking="${b.code}" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/25 text-rose-400 font-semibold transition" title="Cancel Reservation">
                <i data-lucide="x-circle" class="w-3 h-3"></i> Cancel
              </button>
            `
            }
          </div>
        </div>`;
    })
    .join("");

  list.querySelectorAll("[data-edit-booking]").forEach((btn) => {
    btn.addEventListener("click", () =>
      openEditBookingModal(btn.dataset.editBooking),
    );
  });
  list.querySelectorAll("[data-cancel-booking]").forEach((btn) => {
    btn.addEventListener("click", () =>
      openCancelBookingModal(btn.dataset.cancelBooking),
    );
  });
  list.querySelectorAll("[data-restore-booking]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const bk = state.bookings.find(
        (x) => x.code === btn.dataset.restoreBooking,
      );
      if (!bk) return;
      bk.status = "confirmed";
      persistState();
      renderBookings();
      showToast(`Reservation ${bk.code} restored!`);
    });
  });
  list.querySelectorAll("[data-remove-booking]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.bookings = state.bookings.filter(
        (x) => x.code !== btn.dataset.removeBooking,
      );
      persistState();
      renderBookings();
    });
  });

  lucide.createIcons();
}

function openEditBookingModal(code) {
  const bk = state.bookings.find((x) => x.code === code);
  if (!bk) return;
  state.editingBookingCode = code;
  state.editingBookingGuests = bk.guests;

  document.getElementById("editBookingCodeLabel").textContent =
    "Booking ID: " + bk.code;
  document.getElementById("ebName").value = bk.name;
  document.getElementById("ebPhone").value = bk.phone;
  document.getElementById("ebDate").value = bk.date;
  document.getElementById("ebNotes").value = bk.notes || "";
  document.getElementById("ebGuestsDisplay").textContent =
    `${bk.guests} ${bk.guests === 1 ? "Guest" : "Guests"}`;

  const timeSel = document.getElementById("ebTime");
  timeSel.innerHTML = TIME_SLOTS.map(
    (t) =>
      `<option value="${t}" ${t === bk.time ? "selected" : ""}>${t}</option>`,
  ).join("");

  const zoneSel = document.getElementById("ebZone");
  zoneSel.innerHTML = DINING_ZONES.map(
    (z) =>
      `<option value="${z.id}" ${z.name === bk.zoneName ? "selected" : ""}>${z.name}</option>`,
  ).join("");

  document.getElementById("editBookingModal").classList.add("open");
  lucide.createIcons();
}

function openCancelBookingModal(code) {
  const bk = state.bookings.find((x) => x.code === code);
  if (!bk) return;
  state.cancellingBookingCode = code;
  document.getElementById("cancelBookingSummary").textContent =
    `Are you sure you want to cancel ${bk.code} (${bk.zoneName}, ${bk.guests} guests on ${bk.date} at ${bk.time})? You can restore it anytime from your reservation list.`;
  document.getElementById("cancelBookingModal").classList.add("open");
  lucide.createIcons();
}

// ========= REVIEWS =========
function renderReviews() {
  const total = state.reviews.length;
  const avg = total
    ? state.reviews.reduce((s, r) => s + r.rating, 0) / total
    : 5;
  document.getElementById("avgRatingBig").textContent = avg.toFixed(1);
  document.getElementById("heroAvgRating").textContent = avg.toFixed(1);
  document.getElementById("totalReviewsCount").textContent = total;

  document.getElementById("avgStarsRow").innerHTML = [1, 2, 3, 4, 5]
    .map(
      (i) =>
        `<i data-lucide="star" class="w-4 h-4 ${i <= Math.round(avg) ? "fill-amber-400 text-amber-400" : "text-zinc-700"}"></i>`,
    )
    .join("");

  const bars = document.getElementById("ratingBars");
  bars.innerHTML = [5, 4, 3, 2, 1]
    .map((star) => {
      const count = state.reviews.filter((r) => r.rating === star).length;
      const pct = total ? Math.round((count / total) * 100) : 0;
      return `<div class="flex items-center gap-2.5 text-xs">
          <span class="w-6 text-zinc-400 font-medium">${star}★</span>
          <div class="flex-1 h-2 rounded-full bg-white/[0.06] overflow-hidden">
            <div class="h-full rounded-full bg-amber-400 transition-all duration-700" style="width:${pct}%"></div>
          </div>
          <span class="w-8 text-right text-zinc-500">${pct}%</span>
        </div>`;
    })
    .join("");

  const filterBtns = [
    { id: "all", label: "All" },
    { id: "kfc", label: "Crunch" },
    { id: "starbucks", label: "Cafe" },
    { id: "howdy", label: "Grill" },
  ];
  document.getElementById("reviewFilterBtns").innerHTML = filterBtns
    .map(
      (f) => `
        <button data-rev-filter="${f.id}" class="px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
          state.reviewFilter === f.id
            ? "bg-amber-500 text-zinc-950 border-amber-400"
            : "bg-white/[0.04] text-zinc-300 border-white/10 hover:border-white/25"
        }">${f.label}</button>
      `,
    )
    .join("");
  document.querySelectorAll("[data-rev-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.reviewFilter = btn.dataset.revFilter;
      renderReviews();
    });
  });

  const filtered = state.reviews.filter(
    (r) => state.reviewFilter === "all" || r.wing === state.reviewFilter,
  );
  const grid = document.getElementById("reviewsGrid");
  grid.innerHTML = filtered
    .map((r) => {
      const wm = WING_META[r.wing];
      const initials = r.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
      return `<article class="rounded-3xl bg-[#131317] border border-white/[0.08] p-5 flex flex-col hover:border-white/20 transition">
          <div class="flex items-start justify-between gap-3 mb-3">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-white/[0.08] border border-white/10 flex items-center justify-center text-xs font-bold text-white">${initials}</div>
              <div>
                <p class="text-sm font-bold text-white">${r.name}</p>
                <p class="text-[11px] text-zinc-500">${r.date} • Verified Guest</p>
              </div>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${wm.color}">${wm.short}</span>
          </div>
          <div class="flex items-center gap-0.5 mb-2.5">
            ${[1, 2, 3, 4, 5].map((i) => `<i data-lucide="star" class="w-3.5 h-3.5 ${i <= r.rating ? "fill-amber-400 text-amber-400" : "text-zinc-700"}"></i>`).join("")}
          </div>
          <p class="text-xs sm:text-sm text-zinc-300 leading-relaxed flex-1 mb-4">"${r.text}"</p>
          <div class="flex items-center justify-between pt-3 border-t border-white/[0.06] text-[11px]">
            <span class="text-zinc-400 truncate max-w-[180px]">Ordered: <span class="text-zinc-200 font-medium">${r.dish || "Chef's Choice"}</span></span>
            <button data-like-rev="${r.id}" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border transition ${
              r.liked
                ? "bg-rose-500/15 border-rose-500/30 text-rose-400"
                : "bg-white/[0.04] border-white/10 text-zinc-400 hover:text-white"
            }">
              <i data-lucide="thumbs-up" class="w-3 h-3"></i> ${r.likes}
            </button>
          </div>
        </article>`;
    })
    .join("");

  grid.querySelectorAll("[data-like-rev]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rev = state.reviews.find((x) => x.id === btn.dataset.likeRev);
      if (!rev) return;
      rev.liked = !rev.liked;
      rev.likes += rev.liked ? 1 : -1;
      persistState();
      renderReviews();
    });
  });

  lucide.createIcons();
}

function renderStarPicker() {
  const wrap = document.getElementById("starPicker");
  wrap.innerHTML = [1, 2, 3, 4, 5]
    .map(
      (i) => `
        <button type="button" data-pick-star="${i}" class="p-1 transition hover:scale-110">
          <i data-lucide="star" class="w-6 h-6 ${i <= state.newReviewRating ? "fill-amber-400 text-amber-400" : "text-zinc-600"}"></i>
        </button>
      `,
    )
    .join("");
  wrap.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.newReviewRating = Number(btn.dataset.pickStar);
      renderStarPicker();
    });
  });
  lucide.createIcons();
}

function fireConfetti() {
  if (typeof confetti === "function") {
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#f59e0b", "#10b981", "#e11d48", "#fde68a"],
    });
  }
}

function showSuccess(title, msg, details, showTracker = false) {
  document.getElementById("successTitle").textContent = title;
  document.getElementById("successMsg").textContent = msg;
  const tracker = document.getElementById("orderTrackerWrap");
  tracker.classList.toggle("hidden", !showTracker);
  if (showTracker) {
    document.getElementById("trkLabel3").textContent =
      state.fulfillment === "delivery" ? "On the Way" : "Ready Soon";
  }
  document.getElementById("successCodeBox").innerHTML = details
    .map(
      ([k, v]) =>
        `<div class="flex justify-between gap-4"><span class="text-zinc-400">${k}</span><span class="text-white font-semibold text-right">${v}</span></div>`,
    )
    .join("");
  document.getElementById("successModal").classList.add("open");
  lucide.createIcons();
  fireConfetti();
}

// ========= INIT & LISTENERS =========
document.addEventListener("DOMContentLoaded", () => {
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const applyTheme = (theme) => {
    const isLight = theme === "light";
    document.documentElement.dataset.theme = theme;
    themeToggleBtn.setAttribute("aria-checked", String(isLight));
    themeToggleBtn.setAttribute(
      "aria-label",
      `Switch to ${isLight ? "dark" : "light"} mode`,
    );
    themeToggleBtn.title = `Switch to ${isLight ? "dark" : "light"} mode`;
  };
  applyTheme(
    localStorage.getItem("craveyard_theme") === "light" ? "light" : "dark",
  );
  themeToggleBtn.addEventListener("click", () => {
    const theme =
      document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(theme);
    localStorage.setItem("craveyard_theme", theme);
  });

  initEmbers();
  renderCategoryTabs();
  renderMenu();
  renderCart();
  renderZones();
  renderTimeSlots();
  renderBookings();
  renderReviews();
  renderStarPicker();
  setupRevealObserver();

  // Default booking date to tomorrow
  const d = new Date();
  d.setDate(d.getDate() + 1);
  document.getElementById("bookDate").value = d.toISOString().split("T")[0];

  // Mobile nav
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("mobileNav").classList.toggle("hidden");
  });
  document.querySelectorAll(".mobile-nav-link").forEach((l) =>
    l.addEventListener("click", () => {
      document.getElementById("mobileNav").classList.add("hidden");
    }),
  );

  // Wing jump cards
  document.querySelectorAll("[data-wing-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeCategory = btn.dataset.wingJump;
      renderCategoryTabs();
      renderMenu();
      document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Search & Sort
  document.getElementById("menuSearch").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderMenu();
  });
  document.getElementById("menuSort").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderMenu();
  });
  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    state.activeCategory = "all";
    state.searchQuery = "";
    document.getElementById("menuSearch").value = "";
    renderCategoryTabs();
    renderMenu();
  });

  // Item modal controls
  document
    .getElementById("closeItemModal")
    .addEventListener("click", closeItemModal);
  document.getElementById("itemModal").addEventListener("click", (e) => {
    if (e.target.id === "itemModal") closeItemModal();
  });
  document.getElementById("modalQtyMinus").addEventListener("click", () => {
    if (state.modalQty > 1) {
      state.modalQty--;
      renderModalOptions();
    }
  });
  document.getElementById("modalQtyPlus").addEventListener("click", () => {
    if (state.modalQty < 20) {
      state.modalQty++;
      renderModalOptions();
    }
  });
  document.getElementById("modalAddToCartBtn").addEventListener("click", () => {
    const item = state.selectedItem;
    if (!item) return;
    const sizeObj = item.sizes[state.modalSizeIdx];
    const addons = [...state.modalAddonIdxs].map((i) => item.addons[i]);
    const unitPrice =
      item.price + sizeObj.delta + addons.reduce((s, a) => s + a.price, 0);
    addToCart({
      itemId: item.id,
      name: item.name,
      img: item.img,
      wing: item.wing,
      sizeLabel: sizeObj.label,
      unitPrice,
      addons,
      notes: document.getElementById("modalNotes").value.trim(),
      qty: state.modalQty,
    });
    closeItemModal();
  });

  // Cart controls
  document.getElementById("openCartBtn").addEventListener("click", openCart);
  document.getElementById("footerCartBtn").addEventListener("click", openCart);
  document.getElementById("closeCartBtn").addEventListener("click", closeCart);
  document.getElementById("cartDrawer").addEventListener("click", (e) => {
    if (e.target.id === "cartDrawer") closeCart();
  });

  document.getElementById("modeDelivery").addEventListener("click", () => {
    state.fulfillment = "delivery";
    document.getElementById("modeDelivery").className =
      "py-2 rounded-lg text-xs font-semibold transition flex items-center justify-center gap-1.5 bg-amber-500 text-zinc-950";
    document.getElementById("modePickup").className =
      "py-2 rounded-lg text-xs font-semibold transition flex items-center justify-center gap-1.5 text-zinc-400 hover:text-white";
    document.getElementById("coAddressWrap").classList.remove("hidden");
    document.getElementById("coAddress").required = true;
    renderCart();
  });
  document.getElementById("modePickup").addEventListener("click", () => {
    state.fulfillment = "pickup";
    document.getElementById("modePickup").className =
      "py-2 rounded-lg text-xs font-semibold transition flex items-center justify-center gap-1.5 bg-amber-500 text-zinc-950";
    document.getElementById("modeDelivery").className =
      "py-2 rounded-lg text-xs font-semibold transition flex items-center justify-center gap-1.5 text-zinc-400 hover:text-white";
    document.getElementById("coAddressWrap").classList.add("hidden");
    document.getElementById("coAddress").required = false;
    renderCart();
  });

  document.getElementById("applyPromoBtn").addEventListener("click", () => {
    const code = document
      .getElementById("promoInput")
      .value.trim()
      .toUpperCase();
    const msg = document.getElementById("promoMsg");
    msg.classList.remove("hidden", "text-emerald-400", "text-rose-400");
    if (code === "CRAVE15") {
      state.promoApplied = true;
      msg.textContent = "15% discount applied!";
      msg.classList.add("text-emerald-400");
      showToast("Promo CRAVE15 applied (15% off)");
    } else {
      state.promoApplied = false;
      msg.textContent = "Invalid code. Try CRAVE15 for 15% off.";
      msg.classList.add("text-rose-400");
    }
    renderCart();
  });

  // Checkout
  document.getElementById("checkoutBtn").addEventListener("click", () => {
    closeCart();
    document.getElementById("checkoutModal").classList.add("open");
  });
  document
    .getElementById("closeCheckoutModal")
    .addEventListener("click", () => {
      document.getElementById("checkoutModal").classList.remove("open");
    });
  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const { total, count } = getCartTotals();
    const orderCode = "CY-" + Math.floor(100000 + Math.random() * 900000);
    const name = document.getElementById("coName").value.trim();
    document.getElementById("checkoutModal").classList.remove("open");
    showSuccess(
      "Order Confirmed!",
      `Thank you, ${name}! Our kitchens have started preparing your fresh meal.`,
      [
        ["Order ID", orderCode],
        ["Items", `${count} item(s)`],
        [
          "Mode",
          state.fulfillment === "delivery"
            ? "Delivery (25–35 min)"
            : "Pickup (15–20 min)",
        ],
        ["Total Paid", fmtRs(total)],
      ],
      true,
    );
    state.cart = [];
    state.promoApplied = false;
    document.getElementById("promoInput").value = "";
    document.getElementById("promoMsg").classList.add("hidden");
    persistState();
    renderCart();
    e.target.reset();
  });

  // Guests stepper
  document.getElementById("guestsMinus").addEventListener("click", () => {
    if (state.guests > 1) {
      state.guests--;
      document.getElementById("guestsDisplay").textContent =
        `${state.guests} ${state.guests === 1 ? "Guest" : "Guests"}`;
    }
  });
  document.getElementById("guestsPlus").addEventListener("click", () => {
    if (state.guests < 12) {
      state.guests++;
      document.getElementById("guestsDisplay").textContent =
        `${state.guests} Guests`;
    }
  });

  // Booking submit
  document.getElementById("bookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const zoneObj = DINING_ZONES.find((z) => z.id === state.selectedZone);
    const code = "TBL-" + Math.floor(1000 + Math.random() * 9000);
    const booking = {
      code,
      status: "confirmed",
      name: document.getElementById("bookName").value.trim(),
      phone: document.getElementById("bookPhone").value.trim(),
      date: document.getElementById("bookDate").value,
      time: state.selectedTime,
      guests: state.guests,
      zoneName: zoneObj.name,
      notes: document.getElementById("bookNotes").value.trim(),
    };
    state.bookings.unshift(booking);
    persistState();
    renderBookings();
    showSuccess(
      "Table Reserved!",
      `We can't wait to host you, ${booking.name}. Your seat is locked in.`,
      [
        ["Booking Code", code],
        ["Seating Zone", booking.zoneName],
        ["Date & Time", `${booking.date} at ${booking.time}`],
        ["Party Size", `${booking.guests} Guests`],
      ],
    );
    e.target.reset();
    const d2 = new Date();
    d2.setDate(d2.getDate() + 1);
    document.getElementById("bookDate").value = d2.toISOString().split("T")[0];
  });

  // Review modal
  document
    .getElementById("openReviewModalBtn")
    .addEventListener("click", () => {
      document.getElementById("reviewModal").classList.add("open");
    });
  document.getElementById("closeReviewModal").addEventListener("click", () => {
    document.getElementById("reviewModal").classList.remove("open");
  });
  document.getElementById("reviewModal").addEventListener("click", (e) => {
    if (e.target.id === "reviewModal")
      document.getElementById("reviewModal").classList.remove("open");
  });
  document.getElementById("reviewForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.reviews.unshift({
      id: "r" + Date.now(),
      name: document.getElementById("revName").value.trim(),
      wing: document.getElementById("revWing").value,
      dish: document.getElementById("revDish").value.trim() || "Signature Dish",
      rating: state.newReviewRating,
      text: document.getElementById("revText").value.trim(),
      date: "Just now",
      likes: 0,
      liked: false,
    });
    persistState();
    state.reviewFilter = "all";
    renderReviews();
    document.getElementById("reviewModal").classList.remove("open");
    showToast("Thanks! Your review is now live.");
    e.target.reset();
    state.newReviewRating = 5;
    renderStarPicker();
  });

  document.getElementById("closeSuccessModal").addEventListener("click", () => {
    document.getElementById("successModal").classList.remove("open");
  });

  // Edit & Cancel Reservation modal listeners
  document
    .getElementById("closeEditBookingModal")
    .addEventListener("click", () => {
      document.getElementById("editBookingModal").classList.remove("open");
    });
  document.getElementById("editBookingModal").addEventListener("click", (e) => {
    if (e.target.id === "editBookingModal")
      document.getElementById("editBookingModal").classList.remove("open");
  });
  document.getElementById("ebGuestsMinus").addEventListener("click", () => {
    if (state.editingBookingGuests > 1) {
      state.editingBookingGuests--;
      document.getElementById("ebGuestsDisplay").textContent =
        `${state.editingBookingGuests} ${state.editingBookingGuests === 1 ? "Guest" : "Guests"}`;
    }
  });
  document.getElementById("ebGuestsPlus").addEventListener("click", () => {
    if (state.editingBookingGuests < 12) {
      state.editingBookingGuests++;
      document.getElementById("ebGuestsDisplay").textContent =
        `${state.editingBookingGuests} Guests`;
    }
  });
  document.getElementById("ebCancelLinkBtn").addEventListener("click", () => {
    const code = state.editingBookingCode;
    document.getElementById("editBookingModal").classList.remove("open");
    if (code) openCancelBookingModal(code);
  });
  document.getElementById("editBookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const bk = state.bookings.find((x) => x.code === state.editingBookingCode);
    if (!bk) return;
    const zoneObj = DINING_ZONES.find(
      (z) => z.id === document.getElementById("ebZone").value,
    );
    bk.name = document.getElementById("ebName").value.trim();
    bk.phone = document.getElementById("ebPhone").value.trim();
    bk.date = document.getElementById("ebDate").value;
    bk.time = document.getElementById("ebTime").value;
    bk.zoneName = zoneObj ? zoneObj.name : bk.zoneName;
    bk.guests = state.editingBookingGuests;
    bk.notes = document.getElementById("ebNotes").value.trim();
    persistState();
    renderBookings();
    document.getElementById("editBookingModal").classList.remove("open");
    showToast(`Reservation ${bk.code} updated!`);
  });

  document.getElementById("keepBookingBtn").addEventListener("click", () => {
    document.getElementById("cancelBookingModal").classList.remove("open");
  });
  document
    .getElementById("cancelBookingModal")
    .addEventListener("click", (e) => {
      if (e.target.id === "cancelBookingModal")
        document.getElementById("cancelBookingModal").classList.remove("open");
    });
  document
    .getElementById("confirmCancelBookingBtn")
    .addEventListener("click", () => {
      const bk = state.bookings.find(
        (x) => x.code === state.cancellingBookingCode,
      );
      if (bk) {
        bk.status = "cancelled";
        persistState();
        renderBookings();
        showToast(`Reservation ${bk.code} cancelled.`);
      }
      document.getElementById("cancelBookingModal").classList.remove("open");
    });

  // Scroll Progress Bar & Navbar Elevation
  window.addEventListener(
    "scroll",
    () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, (window.scrollY / docH) * 100) : 0;
      document.getElementById("scrollProgress").style.width = pct + "%";
      document
        .getElementById("navbar")
        .classList.toggle("scrolled", window.scrollY > 30);
    },
    { passive: true },
  );

  // Newsletter Subscription
  document.getElementById("newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("newsletterEmail").value.trim();
    if (!email) return;
    showToast("Subscribed! Welcome to CraveYard Insider.");
    e.target.reset();
  });

  lucide.createIcons();
});
