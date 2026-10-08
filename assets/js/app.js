/**
 * Ansh Advertisement - Dot Badges E-Commerce Engine
 * Features:
 * - Dot Badges Signature Category Filter & Fast Navigation
 * - Interactive Custom Badge Order Configurator (Size, Finish, Backing, Tier Slabs)
 * - Occasion Badge Collections (Wedding, School, Corporate, Birthday, Religious)
 * - 16-Product Full E-Commerce Catalogue with WhatsApp Dispatch
 * - Live HTML5 Badge Mockup Canvas Customizer
 * - Accordion FAQs & Customer Trust Metrics
 * - Business Owner Admin Dashboard (localStorage persisted)
 */

const BUSINESS = {
  name: "Ansh Advertisement",
  brandSubtitle: "Dot Badges & Customized Printing Studio",
  phone: "7087076884",
  phoneDisplay: "+91 70870 76884",
  whatsappNumber: "917087076884",
  instagram: "@ansh_advertisment_",
  instagramUrl: "https://www.instagram.com/ansh_advertisment_/",
  location: "House No. 567, Milk Colony, Dhanas, Sector 14 West, Chandigarh",
  mapsUrl: "https://maps.google.com/?q=House+No+567+Milk+Colony+Dhanas+Sector+14+West+Chandigarh",
  tagline: "Bringing Your Designs to Life."
};

// 5 Core Focused Products (Badges, Magnets, Keychains, Mugs/Cups, ID Cards & Lanyards)
const PRODUCTS = [
  {
    id: "prod-1",
    name: "Pin-Back Button Badges (58 mm / 2 Inch)",
    category: "badges",
    subCategory: "badges",
    badge: "Bestseller",
    rating: "4.9 ★★★★★ (580+ orders)",
    price: "₹10 - ₹18 / badge",
    priceNote: "Tiered Bulk Discounts",
    image: "assets/images/badges-showcase.jpg",
    specs: ["58 mm / 2 inch standard size", "Round & Square shape options", "Rust-free safety pins & shirt magnets", "Glossy finish with vibrant full-colour print"],
    description: "Our signature button badges crafted with high-grade lamination and stainless safety pins. Ideal for weddings (Ladkiwale/Ladkewale), schools, parties, campaigns, and corporate events.",
    whatsappMsg: "Hi Ansh Advertisement, I want to order customized 58mm button badges. Please share pricing and customization details."
  },
  {
    id: "prod-2",
    name: "Personalized Fridge Magnets",
    category: "magnets",
    subCategory: "magnets",
    badge: "Trending",
    rating: "4.8 ★★★★★ (320+ orders)",
    price: "Get a Quote",
    priceNote: "Round & Square Shapes",
    image: "assets/images/fridge-magnets-showcase.jpg",
    specs: ["Glossy waterproof finish", "Square, round & custom shapes", "Strong magnetic backing sheet", "Vibrant photographic clarity"],
    description: "Square and round personalized photo fridge magnets with powerful magnetic backing that sticks firmly to any steel or fridge surface. Perfect keepsakes for weddings and return gifts.",
    whatsappMsg: "Hi Ansh Advertisement, I want to order personalized fridge magnets. Please share options and pricing."
  },
  {
    id: "prod-3",
    name: "Customized Acrylic & Metal Keychains",
    category: "keychains",
    subCategory: "keychains",
    badge: "Popular",
    rating: "4.9 ★★★★★ (410+ orders)",
    price: "Get a Quote",
    priceNote: "Dual-Sided Insert",
    image: "assets/images/keychains-showcase.jpg",
    specs: ["Crystal clear acrylic casing", "Dual-sided photo or logo inserts", "Custom contour cut shapes", "Sturdy stainless steel key rings"],
    description: "Personalized acrylic and metallic keychains customized with your memories, vehicle numbers, or company branding. Durable, lightweight, and crystal-clear finish.",
    whatsappMsg: "Hi Ansh Advertisement, I am looking for personalized keychains. Please share designs and quotation."
  },
  {
    id: "prod-4",
    name: "Personalized Ceramic Mugs & Cups",
    category: "mugs",
    subCategory: "mugs",
    badge: "Gifting Star",
    rating: "4.9 ★★★★★ (490+ orders)",
    price: "Get a Quote",
    priceNote: "Grade-A Ceramic 11oz",
    image: "assets/images/mugs.jpg",
    specs: ["Grade-A Ceramic (11 oz / 325 ml)", "Full wrap sublimation photo print", "Microwave & dishwasher safe", "Photo mugs, quote mugs & corporate logo cups"],
    description: "High-grade ceramic coffee mugs and tea cups customized with heartfelt photos, company branding, or inspiring quotes that never fade. Great for birthdays, corporate gifts, and anniversaries.",
    whatsappMsg: "Hi Ansh Advertisement, I want to enquire about customized mugs & cups with photo/logo print. Please share pricing."
  },
  {
    id: "prod-5",
    name: "School & Office PVC ID Cards (with Lanyards)",
    category: "id_cards",
    subCategory: "id_cards",
    badge: "Institutional",
    rating: "4.9 ★★★★★ (800+ cards)",
    price: "Get a Quote",
    priceNote: "Thermal Long-Life PVC",
    image: "assets/images/id-cards.jpg",
    specs: ["Thermal PVC long-lasting plastic", "Student & staff design templates", "Barcodes & QR codes support", "Includes branded satin neck lanyards"],
    description: "Official school, college, and institute ID cards with tamper-proof lamination and crystal-clear student details, complete with custom printed satin neck lanyards and card holders.",
    whatsappMsg: "Hi Ansh Advertisement, I am looking for school/office ID cards with printed lanyards. Please share details and bulk pricing."
  },
  {
    id: "prod-6",
    name: "Customized Canvas Tote Bags",
    category: "tote_bags",
    subCategory: "tote_bags",
    badge: "Eco-Friendly",
    rating: "4.9 ★★★★★ (380+ orders)",
    price: "₹80 - ₹199 / bag",
    priceNote: "100% Cotton Canvas",
    image: "assets/images/tote-bags-showcase.jpg",
    specs: ["100% natural organic cotton canvas", "Heavy-duty fabric with reinforced handle stitching", "Full-color fade-resistant DTF / screen print", "Washable, reusable & 100% eco-friendly"],
    description: "Premium customized canvas tote bags with high-definition custom graphics, slogans, wedding favors, or corporate branding. Spacious, aesthetic, and durable.",
    whatsappMsg: "Hi Ansh Advertisement, I want to order customized canvas tote bags with custom print. Please share pricing and options."
  }
];

// Badge Pricing Tiers (Exact specification: 50@18, 100@16, 200@14, 500@12, 1000@10)
const BADGE_TIERS = [
  { min: 1, max: 24, pricePerUnit: 25, label: "1–24 Badges", text: "₹25 / badge", savings: "Sample" },
  { min: 25, max: 49, pricePerUnit: 20, label: "25–49 Badges", text: "₹20 / badge", savings: "Save ₹5/pc" },
  { min: 50, max: 99, pricePerUnit: 18, label: "50–99 Badges", text: "₹18 / badge", savings: "Starter Pack" },
  { min: 100, max: 199, pricePerUnit: 16, label: "100–199 Badges", text: "₹16 / badge", savings: "Most Popular ⭐" },
  { min: 200, max: 499, pricePerUnit: 14, label: "200–499 Badges", text: "₹14 / badge", savings: "Popular Choice" },
  { min: 500, max: 999, pricePerUnit: 12, label: "500–999 Badges", text: "₹12 / badge", savings: "Bulk Savings" },
  { min: 1000, max: Infinity, pricePerUnit: 10, label: "1000+ Badges", text: "₹10 / badge", savings: "Wholesale Best Rate" }
];

function createWhatsAppUrl(text) {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

// ==========================================================================
// Initialization
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  renderProducts("all");
  initCategoryFilters();
  initDotCategoryBar();
  initDotBadgeConfigurator();
  initOccasionOrderButtons();
  initReviewFilters();
  initGallery();
  initEnquiryForm();
  initAdminDashboard();
  initScrollAnimations();
});

// ==========================================================================
// 1. Navigation
// ==========================================================================
function initNavbar() {
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
    document.querySelectorAll(".mobile-nav-link").forEach(l => {
      l.addEventListener("click", () => mobileMenu.classList.add("hidden"));
    });
  }
}

// ==========================================================================
// 2. Dot Badges Category Strip
// ==========================================================================
function initDotCategoryBar() {
  const catItems = document.querySelectorAll(".dot-category-item");
  catItems.forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const targetCat = item.getAttribute("data-cat");
      
      catItems.forEach(ci => ci.classList.remove("active"));
      item.classList.add("active");

      // Also sync product filter pills
      const pillBtn = document.querySelector(`.prod-filter-btn[data-category="${targetCat}"]`);
      if (pillBtn) {
        document.querySelectorAll(".prod-filter-btn").forEach(b => b.classList.remove("active", "bg-amber-500", "text-slate-950", "font-bold"));
        pillBtn.classList.add("active", "bg-amber-500", "text-slate-950", "font-bold");
      }

      renderProducts(targetCat);

      // Scroll smoothly to products section
      const prodSec = document.getElementById("products");
      if (prodSec) {
        prodSec.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

// ==========================================================================
// 3. Render Product Catalogue (Dot Badges E-Commerce Style)
// ==========================================================================
function renderProducts(filterCategory = "all") {
  const container = document.getElementById("products-grid");
  if (!container) return;

  const filtered = filterCategory === "all"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === filterCategory || p.subCategory === filterCategory);

  container.innerHTML = "";

  if (filtered.length === 0) {
    container.innerHTML = `<div class="col-span-full py-12 text-center text-slate-400">No products found in this category.</div>`;
    return;
  }

  filtered.forEach(p => {
    const card = document.createElement("div");
    card.className = "dot-product-card group";

    const specsHtml = p.specs.slice(0, 3).map(s => `
      <li class="flex items-center text-[11px] text-slate-600">
        <svg class="w-3 h-3 text-amber-500 mr-1.5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
        ${s}
      </li>
    `).join("");

    const waUrl = createWhatsAppUrl(p.whatsappMsg || `Hi Ansh Advertisement, I want to order ${p.name}. Please share details.`);

    card.innerHTML = `
      <div>
        <!-- Image & Discount Badge -->
        <div class="relative h-52 overflow-hidden bg-slate-100">
          <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-60"></div>
          
          <div class="absolute top-3 left-3 flex gap-2">
            ${p.badge ? `<span class="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-md bg-amber-500 text-white shadow-sm">${p.badge}</span>` : ""}
          </div>
          
          <div class="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-lg border border-slate-200 text-right shadow-sm">
            <span class="text-xs font-black text-amber-600 font-mono">${p.price}</span>
            ${p.priceNote ? `<span class="block text-[9px] text-slate-500 uppercase font-bold">${p.priceNote}</span>` : ""}
          </div>
        </div>

        <!-- Content -->
        <div class="p-5">
          <div class="flex items-center justify-between text-[11px] text-amber-600 font-bold mb-1">
            <span>${p.rating}</span>
            <span class="text-slate-500 uppercase text-[10px] font-mono">Verified Studio</span>
          </div>
          <h3 class="text-base sm:text-lg font-black font-heading text-slate-900 group-hover:text-amber-600 transition-colors mb-2">${p.name}</h3>
          <p class="text-xs text-slate-600 leading-relaxed line-clamp-2 mb-3">${p.description}</p>
          <ul class="space-y-1 mb-4 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
            ${specsHtml}
          </ul>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="p-5 pt-0">
        <div class="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
          <button 
            onclick="openCustomQuoteModal('${p.name.replace(/'/g, "\\'")}')" 
            class="w-full py-2.5 px-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-all text-center flex items-center justify-center gap-1 border border-slate-200"
          >
            Customise
          </button>
          <a 
            href="${waUrl}" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="w-full py-2.5 px-2 rounded-xl text-xs font-black uppercase bg-emerald-600 hover:bg-emerald-500 text-white transition-all text-center flex items-center justify-center gap-1 shadow-sm"
          >
            <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.586 1.761.88 2.79.88 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.586-5.766-5.767-5.766zm9.969 5.766c0 5.485-4.464 9.949-9.969 9.949-1.748 0-3.385-.453-4.819-1.246l-6.212 1.626 1.66-6.064c-.902-1.493-1.429-3.242-1.429-5.115 0-5.485 4.464-9.949 9.949-9.949 5.505 0 9.969 4.464 9.969 9.949z"/></svg>
            Order
          </a>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

function initCategoryFilters() {
  const buttons = document.querySelectorAll(".prod-filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => {
        b.classList.remove("active", "bg-amber-500", "text-white", "font-bold");
        b.classList.add("bg-white", "text-slate-700", "border", "border-slate-200");
      });
      btn.classList.add("active", "bg-amber-500", "text-white", "font-bold");
      btn.classList.remove("bg-white", "text-slate-700");

      const category = btn.getAttribute("data-category");
      renderProducts(category);
    });
  });
}

function initReviewFilters() {
  const filterBtns = document.querySelectorAll(".review-filter-btn");
  const cards = document.querySelectorAll(".dot-review-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterBtns.forEach(b => {
        b.classList.remove("active", "bg-amber-500", "text-white", "font-black");
        b.classList.add("bg-white", "text-slate-700", "border", "border-slate-200");
      });
      btn.classList.add("active", "bg-amber-500", "text-white", "font-black");
      btn.classList.remove("bg-white", "text-slate-700");

      cards.forEach(card => {
        const cat = card.getAttribute("data-category");
        if (filter === "all" || cat === filter) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

// ==========================================================================
// 4. Multi-Product Interactive Design Studio (Badges, Magnets, Keychains, Mugs, ID Cards)
// ==========================================================================
let configuratorUploadedImg = null;
let cfgImgName = "Sample Artwork";
let cfgFitMode = "cover"; // 'cover' (full wrap) or 'contain' (centered logo)
let cfgZoom = 1.0;
let cfgPanX = 0;
let cfgPanY = 0;
let cfgRotation = 0;
let cfgBaseColor = "#0f172a";
let cfgTextColor = "#ffffff";
let cfgShowText = false; // Pure image mode by default so uploaded designs remain clean
let cfgCurrentView = "front"; // 'front' or 'back'
let cfgSelectedProduct = "badge"; // 'badge', 'magnet', 'keychain', 'mug', 'id_card'

// Multi-Product Configurator Specifications & Pricing Tiers
const CONFIGURATOR_PRODUCTS = {
  badge: {
    id: "badge",
    name: "58mm Button Badge",
    title: "Live 58mm Button Badge Preview",
    specLabel: "Step 2: Shape & Pin Attachment",
    options: [
      { value: "58 mm Round (Safety Pin)", text: "🔘 58 mm / 2 Inch Round Pin Badge (Standard Commercial Size)" },
      { value: "58 mm Square (Safety Pin)", text: "🔲 58 mm Square Pin Badge" },
      { value: "58 mm Round (Magnetic Shirt)", text: "🧲 58 mm Round Magnetic Shirt Badge (No Pinholes)" },
      { value: "44 mm Mini Round", text: "🔘 44 mm Mini Round Badge" }
    ],
    defaultQty: 100,
    unitName: "Badges",
    slabs: [
      { qty: 25, rate: 20, tag: "Sample Slab" },
      { qty: 50, rate: 18, tag: "Starter Pack" },
      { qty: 100, rate: 16, tag: "Most Popular ⭐", popular: true },
      { qty: 200, rate: 14, tag: "Popular Choice" },
      { qty: 500, rate: 12, tag: "Bulk Savings" },
      { qty: 1000, rate: 10, tag: "Wholesale Best Rate" }
    ],
    views: [
      { id: "front", label: "Front Face" },
      { id: "back", label: "Back Pin" }
    ],
    defaultBaseColor: "#0f172a",
    basePrice: 20,
    getWaMsg: (qty, opt, finish, rate, total, textSnippet) =>
      `Hi Ansh Advertisement, maine aapki website par 58mm Badge ka live design preview banaya hai:\n- Product: Button Badges\n- Specification: ${opt}\n- Finish: ${finish}\n- Quantity: ${qty} Badges\n- Rate: ₹${rate}/badge\n- Total Estimated: ₹${total.toLocaleString("en-IN")}${textSnippet}\nMain apni photo/design WhatsApp par attach kar raha hoon. Kripya print proof share karein.`
  },
  magnet: {
    id: "magnet",
    name: "Personalized Fridge Magnet",
    title: "Live Photo Fridge Magnet Preview",
    specLabel: "Step 2: Magnet Shape & Lamination",
    options: [
      { value: "2.5 x 2.5 Inch Square", text: "🔲 2.5 x 2.5 Inch Square Fridge Magnet (Bestseller)" },
      { value: "58 mm Round Magnet", text: "🔘 58 mm Round Button Fridge Magnet" },
      { value: "3 x 2 Inch Photo Magnet", text: "🖼️ 3 x 2 Inch Rectangle Photo Magnet" }
    ],
    defaultQty: 50,
    unitName: "Magnets",
    slabs: [
      { qty: 10, rate: 45, tag: "Sample Set" },
      { qty: 25, rate: 38, tag: "Save ₹7/pc" },
      { qty: 50, rate: 30, tag: "Most Popular ⭐", popular: true },
      { qty: 100, rate: 25, tag: "Save ₹20/pc" },
      { qty: 250, rate: 20, tag: "Wholesale" },
      { qty: 500, rate: 16, tag: "Best Value" }
    ],
    views: [
      { id: "front", label: "Photo Front" },
      { id: "back", label: "Magnetic Back" }
    ],
    defaultBaseColor: "#0f172a",
    basePrice: 45,
    getWaMsg: (qty, opt, finish, rate, total, textSnippet) =>
      `Hi Ansh Advertisement, maine aapki website par Fridge Magnet ka live design preview banaya hai:\n- Product: Personalized Fridge Magnet\n- Shape/Size: ${opt}\n- Finish: ${finish}\n- Quantity: ${qty} Magnets\n- Rate: ₹${rate}/pc\n- Total Estimated: ₹${total.toLocaleString("en-IN")}${textSnippet}\nMain apni photo WhatsApp par attach kar raha hoon. Kripya order process karein.`
  },
  keychain: {
    id: "keychain",
    name: "Acrylic Keychain",
    title: "Live Acrylic Keychain Preview",
    specLabel: "Step 2: Keychain Shape & Ring Style",
    options: [
      { value: "Rectangular Acrylic (2.5 x 1.5 Inch)", text: "▭ Rectangular Dual-Sided Acrylic Keychain (Popular)" },
      { value: "2 Inch Round Acrylic", text: "🔘 2 Inch Round Acrylic Keychain" },
      { value: "Heart Shape Acrylic", text: "❤️ Heart Shape Acrylic Photo Keychain" }
    ],
    defaultQty: 50,
    unitName: "Keychains",
    slabs: [
      { qty: 10, rate: 40, tag: "Sample Set" },
      { qty: 25, rate: 32, tag: "Save ₹8/pc" },
      { qty: 50, rate: 25, tag: "Most Popular ⭐", popular: true },
      { qty: 100, rate: 22, tag: "Bulk Discount" },
      { qty: 250, rate: 18, tag: "Wholesale" },
      { qty: 500, rate: 15, tag: "Best Value" }
    ],
    views: [
      { id: "front", label: "Front View" },
      { id: "back", label: "Back View" }
    ],
    defaultBaseColor: "#0f172a",
    basePrice: 40,
    getWaMsg: (qty, opt, finish, rate, total, textSnippet) =>
      `Hi Ansh Advertisement, maine aapki website par Keychain ka live design preview banaya hai:\n- Product: Custom Acrylic Keychain\n- Model: ${opt}\n- Quantity: ${qty} Keychains\n- Rate: ₹${rate}/pc\n- Total Estimated: ₹${total.toLocaleString("en-IN")}${textSnippet}\nMain apni photo/logo WhatsApp par attach kar raha hoon. Kripya proof bhejein.`
  },
  mug: {
    id: "mug",
    name: "Ceramic Mug & Cup",
    title: "Live Ceramic Mug & Cup Preview",
    specLabel: "Step 2: Mug Type & Capacity",
    options: [
      { value: "11 oz Grade-A White Ceramic Mug", text: "☕ 11 oz / 325 ml Premium White Ceramic Mug (All-Round Print)" },
      { value: "11 oz Black Magic Mug (Color Changing)", text: "✨ 11 oz Black Magic Heat-Sensitive Mug" },
      { value: "11 oz Inner Color Dual-Tone Ceramic Mug", text: "🎨 11 oz Inner & Handle Colored Ceramic Mug" }
    ],
    defaultQty: 10,
    unitName: "Mugs",
    slabs: [
      { qty: 1, rate: 199, tag: "Single Gift" },
      { qty: 5, rate: 160, tag: "Family Pack" },
      { qty: 10, rate: 140, tag: "Most Popular ⭐", popular: true },
      { qty: 25, rate: 120, tag: "Event Pack" },
      { qty: 50, rate: 99, tag: "Wholesale" },
      { qty: 100, rate: 85, tag: "Direct Factory" }
    ],
    views: [
      { id: "front", label: "Front Wrap" },
      { id: "back", label: "Reverse View" }
    ],
    defaultBaseColor: "#ffffff",
    basePrice: 199,
    getWaMsg: (qty, opt, finish, rate, total, textSnippet) =>
      `Hi Ansh Advertisement, maine aapki website par Mug & Cup ka live design preview banaya hai:\n- Product: Personalized Ceramic Mug & Cup\n- Type: ${opt}\n- Quantity: ${qty} Mugs\n- Rate: ₹${rate}/mug\n- Total Estimated: ₹${total.toLocaleString("en-IN")}${textSnippet}\nMain apni photo/quote WhatsApp par attach kar raha hoon. Kripya confirmation share karein.`
  },
  id_card: {
    id: "id_card",
    name: "PVC ID Card with Lanyard",
    title: "Live PVC ID Card & Lanyard Preview",
    specLabel: "Step 2: Card Orientation & Lanyard Type",
    options: [
      { value: "Vertical PVC Card + Branded Lanyard", text: "🪪 Vertical Standard PVC Card (86x54 mm) + Satin Lanyard" },
      { value: "Horizontal PVC Card + Satin Lanyard", text: "🪪 Horizontal Landscape PVC Card + Satin Lanyard" },
      { value: "PVC ID Card Only (Without Lanyard)", text: "💳 PVC Card Only (Punch / Slot Hole)" }
    ],
    defaultQty: 50,
    unitName: "ID Cards",
    slabs: [
      { qty: 10, rate: 60, tag: "Sample Slab" },
      { qty: 25, rate: 50, tag: "Save ₹10/pc" },
      { qty: 50, rate: 40, tag: "Institutes ⭐", popular: true },
      { qty: 100, rate: 32, tag: "Bulk School" },
      { qty: 250, rate: 26, tag: "Save 56%" },
      { qty: 500, rate: 20, tag: "Best Factory Rate" }
    ],
    views: [
      { id: "front", label: "Front ID Face" },
      { id: "back", label: "Back Guidelines" }
    ],
    defaultBaseColor: "#0f172a",
    basePrice: 60,
    getWaMsg: (qty, opt, finish, rate, total, textSnippet) =>
      `Hi Ansh Advertisement, maine aapki website par School/Office ID Card ka live design preview banaya hai:\n- Product: PVC ID Cards with Printed Lanyards\n- Specification: ${opt}\n- Quantity: ${qty} ID Cards\n- Rate: ₹${rate}/card\n- Total Estimated: ₹${total.toLocaleString("en-IN")}${textSnippet}\nMain sample student photo & logo WhatsApp par attach kar raha hoon. Kripya quote aur proof share karein.`
  },
  tote_bag: {
    id: "tote_bag",
    name: "Customized Canvas Tote Bag",
    title: "Live Canvas Tote Bag Mockup Preview",
    specLabel: "Step 2: Bag Fabric & Handle Style",
    options: [
      { value: "Standard Canvas Tote (15x16 Inch, Long Handle)", text: "👜 15 x 16 Inch Heavy-Duty Cotton Canvas Tote Bag (Bestseller)" },
      { value: "Zipper Canvas Tote Bag (with Inner Pocket)", text: "👜 Premium Zipper Canvas Tote with Inner Pocket" },
      { value: "Eco-Friendly Organic Cotton Grocery Tote", text: "🌱 Eco-Friendly Organic Cotton Tote (100% Biodegradable)" }
    ],
    defaultQty: 25,
    unitName: "Tote Bags",
    slabs: [
      { qty: 5, rate: 199, tag: "Sample Pack" },
      { qty: 25, rate: 160, tag: "Starter Pack" },
      { qty: 50, rate: 135, tag: "Most Popular ⭐", popular: true },
      { qty: 100, rate: 110, tag: "Save ₹89/pc" },
      { qty: 250, rate: 95, tag: "Wholesale" },
      { qty: 500, rate: 80, tag: "Direct Factory" }
    ],
    views: [
      { id: "front", label: "Front Print" },
      { id: "back", label: "Back Plain" }
    ],
    defaultBaseColor: "#f7f3ec",
    basePrice: 199,
    getWaMsg: (qty, opt, finish, rate, total, textSnippet) =>
      `Hi Ansh Advertisement, maine aapki website par Customized Tote Bag ka live design preview banaya hai:\n- Product: Customized Canvas Tote Bag\n- Style: ${opt}\n- Print Finish: ${finish}\n- Quantity: ${qty} Tote Bags\n- Rate: ₹${rate}/bag\n- Total Estimated: ₹${total.toLocaleString("en-IN")}${textSnippet}\nMain apni photo/artwork WhatsApp par attach kar raha hoon. Kripya print proof share karein.`
  }
};

function initDotBadgeConfigurator() {
  const specLabel = document.getElementById("cfg-spec-label");
  const sizeSelect = document.getElementById("cfg-badge-size");
  const finishRadios = document.querySelectorAll("input[name='cfg-finish']");
  const customQtyInput = document.getElementById("cfg-custom-qty");
  const customTextInput = document.getElementById("cfg-custom-text");
  const subtextInput = document.getElementById("cfg-subtext");
  const fileUploadInput = document.getElementById("cfg-file-upload");
  const dropzone = document.getElementById("cfg-dropzone");

  // Summary Displays
  const sumType = document.getElementById("cfg-sum-type");
  const sumSize = document.getElementById("cfg-sum-size");
  const sumFinish = document.getElementById("cfg-sum-finish");
  const sumQty = document.getElementById("cfg-sum-qty");
  const sumRate = document.getElementById("cfg-sum-rate");
  const sumTotal = document.getElementById("cfg-sum-total");
  const sumSavings = document.getElementById("cfg-sum-savings");
  const orderWhatsAppBtn = document.getElementById("cfg-order-whatsapp-btn");
  const previewTitleEl = document.getElementById("cfg-preview-title");

  // Image Control Elements
  const activeImgNameEl = document.getElementById("cfg-active-img-name");
  const changeImgBtn = document.getElementById("cfg-change-img-btn");
  const removeImgBtn = document.getElementById("cfg-remove-img-btn");
  const modeCoverBtn = document.getElementById("cfg-mode-cover");
  const modeContainBtn = document.getElementById("cfg-mode-contain");
  const zoomSlider = document.getElementById("cfg-zoom-slider");
  const zoomValEl = document.getElementById("cfg-zoom-val");
  const panxSlider = document.getElementById("cfg-panx-slider");
  const panxValEl = document.getElementById("cfg-panx-val");
  const panySlider = document.getElementById("cfg-pany-slider");
  const panyValEl = document.getElementById("cfg-pany-val");
  const rotSlider = document.getElementById("cfg-rot-slider");
  const rotValEl = document.getElementById("cfg-rot-val");
  const resetPosBtn = document.getElementById("cfg-reset-pos-btn");
  const resetAllBtn = document.getElementById("cfg-reset-all-btn");
  const toggleTextCheckbox = document.getElementById("cfg-toggle-text");
  const textInputsBox = document.getElementById("cfg-text-inputs-box");
  const viewFrontBtn = document.getElementById("cfg-view-front-btn");
  const viewBackBtn = document.getElementById("cfg-view-back-btn");
  const downloadBtn = document.getElementById("cfg-download-btn");
  const canvas = document.getElementById("cfg-canvas");

  let currentQty = 100; // Updated when switching products

  // Sample Presets Artwork (High-Def SVG Data URLs)
  const PRESET_SVGS = {
    kedarnath: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><defs><linearGradient id="kg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%230284c7"/><stop offset="50%" stop-color="%230369a1"/><stop offset="100%" stop-color="%230f172a"/></linearGradient></defs><rect width="400" height="400" fill="url(%23kg)"/><polygon points="50,220 130,120 210,220" fill="%23e2e8f0" opacity="0.6"/><polygon points="180,220 260,110 340,220" fill="%23f8fafc" opacity="0.8"/><polygon points="280,220 340,140 400,220" fill="%23cbd5e1" opacity="0.5"/><rect x="140" y="200" width="120" height="110" fill="%23334155" rx="6"/><polygon points="120,200 200,140 280,200" fill="%231e293b"/><rect x="180" y="240" width="40" height="70" fill="%230f172a" rx="4"/><circle cx="200" cy="115" r="24" fill="%23f59e0b" opacity="0.3"/><text x="200" y="125" font-family="Arial,sans-serif" font-weight="900" font-size="30" fill="%23f59e0b" text-anchor="middle">ॐ</text><text x="200" y="340" font-family="Arial,sans-serif" font-weight="900" font-size="20" fill="%23ffffff" text-anchor="middle" letter-spacing="2">KEDARNATH DHAM</text><text x="200" y="370" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="%23f59e0b" text-anchor="middle" letter-spacing="4">HAR HAR MAHADEV</text></svg>`,
    khatushyam: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><defs><linearGradient id="sy" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23831843"/><stop offset="50%" stop-color="%23be185d"/><stop offset="100%" stop-color="%234c0519"/></linearGradient></defs><rect width="400" height="400" fill="url(%23sy)"/><circle cx="200" cy="180" r="100" fill="none" stroke="%23f59e0b" stroke-width="4"/><circle cx="200" cy="180" r="85" fill="%23fef08a" opacity="0.15"/><path d="M200,90 C220,130 220,190 200,210 C180,190 180,130 200,90 Z" fill="%23047857"/><circle cx="200" cy="150" r="18" fill="%231d4ed8"/><circle cx="200" cy="150" r="8" fill="%23fbbf24"/><text x="200" y="270" font-family="Arial,sans-serif" font-weight="900" font-size="22" fill="%23ffffff" text-anchor="middle" letter-spacing="2">SHREE KHATU SHYAM JI</text><text x="200" y="305" font-family="Arial,sans-serif" font-weight="900" font-size="16" fill="%23fde047" text-anchor="middle" letter-spacing="3">JAI SHREE SHYAM</text><text x="200" y="340" font-family="Arial,sans-serif" font-weight="700" font-size="12" fill="%23ffffff" text-anchor="middle" letter-spacing="2">HAARE KA SAHARA</text></svg>`,
    savethedate: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><defs><linearGradient id="std" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%230f172a"/><stop offset="100%" stop-color="%231e293b"/></linearGradient></defs><rect width="400" height="400" fill="url(%23std)"/><circle cx="200" cy="200" r="170" fill="none" stroke="%23f59e0b" stroke-width="4"/><circle cx="200" cy="200" r="158" fill="none" stroke="%23f59e0b" stroke-width="1" stroke-dasharray="6 4"/><text x="200" y="140" font-family="Arial,sans-serif" font-weight="900" font-size="28" fill="%23f59e0b" text-anchor="middle" letter-spacing="4">SAVE THE DATE</text><text x="200" y="195" font-family="Arial,sans-serif" font-weight="900" font-size="34" fill="%23ffffff" text-anchor="middle" letter-spacing="2">ANKIT &amp; RIYA</text><text x="200" y="240" font-family="Arial,sans-serif" font-weight="700" font-size="18" fill="%23fde047" text-anchor="middle" letter-spacing="3">12TH DEC 2026</text><text x="200" y="280" font-family="Arial,sans-serif" font-weight="600" font-size="13" fill="%2394a3b8" text-anchor="middle" letter-spacing="2">JOIN US TO CELEBRATE</text></svg>`,
    travel: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><defs><linearGradient id="trv" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%230284c7"/><stop offset="50%" stop-color="%230ea5e9"/><stop offset="100%" stop-color="%23f59e0b"/></linearGradient></defs><rect width="400" height="400" fill="url(%23trv)"/><circle cx="310" cy="90" r="45" fill="%23fef08a"/><path d="M0,280 Q100,240 200,280 T400,280 L400,400 L0,400 Z" fill="%23fcd34d"/><path d="M0,320 Q100,290 200,320 T400,320 L400,400 L0,400 Z" fill="%230284c7" opacity="0.4"/><text x="200" y="170" font-family="Arial,sans-serif" font-weight="900" font-size="32" fill="%23ffffff" text-anchor="middle" letter-spacing="3">OUR GOA HOLIDAY</text><text x="200" y="215" font-family="Arial,sans-serif" font-weight="900" font-size="20" fill="%23fef08a" text-anchor="middle" letter-spacing="4">JANUARY 2026</text><text x="200" y="250" font-family="Arial,sans-serif" font-weight="700" font-size="14" fill="%23ffffff" text-anchor="middle" letter-spacing="3">SUN • SAND • MEMORIES</text></svg>`,
    baby: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><defs><linearGradient id="bb" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23f472b6"/><stop offset="100%" stop-color="%23fb7185"/></linearGradient></defs><rect width="400" height="400" fill="url(%23bb)"/><circle cx="200" cy="200" r="160" fill="none" stroke="%23ffffff" stroke-width="4" stroke-dasharray="6 4"/><text x="200" y="140" font-size="44" text-anchor="middle">👶</text><text x="200" y="195" font-family="Arial,sans-serif" font-weight="900" font-size="28" fill="%23ffffff" text-anchor="middle" letter-spacing="3">OUR LITTLE AARAV</text><text x="200" y="235" font-family="Arial,sans-serif" font-weight="900" font-size="34" fill="%23fef08a" text-anchor="middle">6 MONTHS</text><text x="200" y="275" font-family="Arial,sans-serif" font-weight="700" font-size="16" fill="%23ffffff" text-anchor="middle" letter-spacing="3">BABY'S 1ST MILESTONE</text></svg>`,
    bride: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23f43f5e"/><stop offset="50%" stop-color="%23fb7185"/><stop offset="100%" stop-color="%23fda4af"/></linearGradient></defs><rect width="400" height="400" fill="url(%23g)"/><circle cx="200" cy="200" r="160" fill="none" stroke="%23ffffff" stroke-width="4" stroke-dasharray="8 6"/><path d="M200 80 L230 140 L295 150 L250 195 L260 260 L200 230 L140 260 L150 195 L105 150 L170 140 Z" fill="%23fff" opacity="0.15"/><text x="200" y="160" font-family="Arial,sans-serif" font-weight="900" font-size="28" fill="%23fff" text-anchor="middle" letter-spacing="4">💍 TEAM</text><text x="200" y="210" font-family="Arial,sans-serif" font-weight="900" font-size="42" fill="%23fff" text-anchor="middle" letter-spacing="3">BRIDE</text><text x="200" y="255" font-family="Arial,sans-serif" font-weight="700" font-size="18" fill="%23fef08a" text-anchor="middle" letter-spacing="4">LADKIWALE 2026</text></svg>`,
    groom: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><defs><linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%230f172a"/><stop offset="100%" stop-color="%231e293b"/></linearGradient></defs><rect width="400" height="400" fill="url(%23bg)"/><circle cx="200" cy="200" r="170" fill="none" stroke="%23f59e0b" stroke-width="6"/><circle cx="200" cy="200" r="160" fill="none" stroke="%23f59e0b" stroke-width="2" stroke-dasharray="6 4"/><path d="M160 170 Q200 195 240 170 Q200 145 160 170 Z" fill="%23f59e0b"/><polygon points="140,150 170,170 140,190" fill="%23f59e0b"/><polygon points="260,150 230,170 260,190" fill="%23f59e0b"/><circle cx="200" cy="170" r="8" fill="%23fff"/><text x="200" y="235" font-family="Arial,sans-serif" font-weight="900" font-size="34" fill="%23ffffff" text-anchor="middle" letter-spacing="2">GROOM SQUAD</text><text x="200" y="270" font-family="Arial,sans-serif" font-weight="700" font-size="16" fill="%23f59e0b" text-anchor="middle" letter-spacing="5">LADKEWALE</text></svg>`,
    school: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect width="400" height="400" fill="%231e3a8a"/><circle cx="200" cy="200" r="170" fill="none" stroke="%23fbbf24" stroke-width="5"/><path d="M200 90 L270 130 L270 220 Q200 290 200 290 Q130 220 130 220 L130 130 Z" fill="%230f172a" stroke="%23fbbf24" stroke-width="4"/><text x="200" y="180" font-family="Arial,sans-serif" font-weight="900" font-size="38" fill="%23fbbf24" text-anchor="middle">★</text><text x="200" y="225" font-family="Arial,sans-serif" font-weight="900" font-size="20" fill="%23ffffff" text-anchor="middle" letter-spacing="2">PREFECT</text><text x="200" y="340" font-family="Arial,sans-serif" font-weight="800" font-size="16" fill="%23fbbf24" text-anchor="middle" letter-spacing="2">ST. XAVIER'S HIGH</text></svg>`,
    birthday: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><defs><linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%238b5cf6"/><stop offset="100%" stop-color="%23ec4899"/></linearGradient></defs><rect width="400" height="400" fill="url(%23bg)"/><circle cx="200" cy="200" r="165" fill="none" stroke="%23fff" stroke-width="4"/><text x="200" y="150" font-size="44" text-anchor="middle">🎂</text><text x="200" y="210" font-family="Arial,sans-serif" font-weight="900" font-size="30" fill="%23fff" text-anchor="middle" letter-spacing="2">BIRTHDAY</text><text x="200" y="255" font-family="Arial,sans-serif" font-weight="900" font-size="40" fill="%23fde047" text-anchor="middle">STAR ★</text><text x="200" y="295" font-family="Arial,sans-serif" font-weight="700" font-size="16" fill="%23fff" text-anchor="middle" letter-spacing="3">ANSH ADVERTISEMENT</text></svg>`,
    brand: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect width="400" height="400" fill="%230c0f14"/><circle cx="200" cy="200" r="165" fill="none" stroke="%2325D366" stroke-width="4"/><circle cx="200" cy="160" r="45" fill="none" stroke="%23f59e0b" stroke-width="8"/><rect x="180" y="140" width="40" height="40" fill="%23f59e0b" rx="8"/><text x="200" y="245" font-family="Arial,sans-serif" font-weight="900" font-size="28" fill="%23ffffff" text-anchor="middle" letter-spacing="2">TECH NEXUS</text><text x="200" y="280" font-family="Arial,sans-serif" font-weight="700" font-size="14" fill="%2325D366" text-anchor="middle" letter-spacing="3">VIP CONFERENCE 2026</text></svg>`
  };

  // Load Initial Default Artwork
  function loadPresetArtwork(presetKey, presetName) {
    const svgData = PRESET_SVGS[presetKey] || PRESET_SVGS.bride;
    const img = new Image();
    img.onload = () => {
      configuratorUploadedImg = img;
      cfgImgName = presetName || `${presetKey.toUpperCase()} Sample`;
      if (activeImgNameEl) activeImgNameEl.textContent = cfgImgName;
      cfgShowText = false;
      if (toggleTextCheckbox) toggleTextCheckbox.checked = false;
      if (textInputsBox) textInputsBox.style.display = "none";
      if (customTextInput) customTextInput.value = "";
      if (subtextInput) subtextInput.value = "";
      calculateConfigurator();
    };
    img.src = svgData;
  }

  // Multi-Product Tab Switcher
  function switchProduct(productId) {
    const prodData = CONFIGURATOR_PRODUCTS[productId];
    if (!prodData) return;
    cfgSelectedProduct = productId;

    // Update Product Buttons Styling
    document.querySelectorAll(".cfg-product-btn").forEach(btn => {
      const p = btn.getAttribute("data-product");
      if (p === productId) {
        btn.className = "cfg-product-btn p-2.5 rounded-2xl bg-amber-50 border-2 border-amber-500 text-center transition-all cursor-pointer shadow-xs";
        const titleSpan = btn.querySelector("span:nth-child(2)");
        if (titleSpan) titleSpan.className = "text-xs font-black text-amber-800 block";
      } else {
        btn.className = "cfg-product-btn p-2.5 rounded-2xl bg-white border-2 border-slate-200 hover:border-amber-400 text-center transition-all cursor-pointer shadow-xs";
        const titleSpan = btn.querySelector("span:nth-child(2)");
        if (titleSpan) titleSpan.className = "text-xs font-black text-slate-800 block";
      }
    });
    window.switchConfiguratorProduct = switchProduct;

    // Update Step 2 Spec Label & Options Dropdown
    if (specLabel) specLabel.textContent = prodData.specLabel;
    if (sizeSelect) {
      sizeSelect.innerHTML = prodData.options.map((opt, i) =>
        `<option value="${opt.value}" ${i === 0 ? "selected" : ""}>${opt.text}</option>`
      ).join("");
    }

    // Update Preview Title
    if (previewTitleEl) {
      previewTitleEl.textContent = prodData.title;
    }

    // Update View Switcher Buttons
    if (viewFrontBtn && prodData.views[0]) {
      viewFrontBtn.textContent = prodData.views[0].label;
    }
    if (viewBackBtn && prodData.views[1]) {
      viewBackBtn.textContent = prodData.views[1].label;
    }

    // Update Quantity & Pricing Slabs Grid
    currentQty = prodData.defaultQty;
    if (customQtyInput) customQtyInput.value = currentQty;

    renderProductSlabs(prodData);

    calculateConfigurator();
  }

  // Render Slabs for Selected Product
  function renderProductSlabs(prodData) {
    const slabsContainer = document.querySelector("#customise-badge .grid.grid-cols-2.sm\\:grid-cols-3");
    if (!slabsContainer) return;

    slabsContainer.innerHTML = prodData.slabs.map(slab => `
      <button type="button" class="cfg-slab-btn dot-pricing-slab ${slab.qty === currentQty ? "active" : ""} text-left" data-qty="${slab.qty}">
        <span class="block text-xs font-black ${slab.qty === currentQty ? "text-amber-700" : "text-slate-900"}">${slab.qty} ${prodData.unitName}</span>
        <span class="text-xs text-amber-600 font-mono font-black">₹${slab.rate} / pc</span>
        <span class="block text-[10px] ${slab.popular ? "text-amber-600 font-bold" : "text-slate-500"}">${slab.tag}</span>
      </button>
    `).join("");

    // Reattach listeners to newly created slab buttons
    slabsContainer.querySelectorAll(".cfg-slab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        slabsContainer.querySelectorAll(".cfg-slab-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentQty = parseInt(btn.getAttribute("data-qty"), 10);
        if (customQtyInput) customQtyInput.value = currentQty;
        calculateConfigurator();
      });
    });
  }

  // Listen for Product Selector clicks
  document.querySelectorAll(".cfg-product-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const p = btn.getAttribute("data-product");
      switchProduct(p);
    });
  });

  // Calculate Prices, Summary, & WhatsApp Link
  function calculateConfigurator() {
    const prodData = CONFIGURATOR_PRODUCTS[cfgSelectedProduct] || CONFIGURATOR_PRODUCTS.badge;

    // Find closest slab
    let activeSlab = prodData.slabs[0];
    for (let i = prodData.slabs.length - 1; i >= 0; i--) {
      if (currentQty >= prodData.slabs[i].qty) {
        activeSlab = prodData.slabs[i];
        break;
      }
    }

    let selectedFinish = "Ultra Glossy (Waterproof)";
    finishRadios.forEach(r => { if (r.checked) selectedFinish = r.value; });

    const selectedOption = sizeSelect ? sizeSelect.value : prodData.options[0].value;

    if (sumType) sumType.textContent = prodData.name;
    if (sumSize) sumSize.textContent = selectedOption;
    if (sumFinish) sumFinish.textContent = selectedFinish;
    if (sumQty) sumQty.textContent = `${currentQty} ${prodData.unitName}`;

    const mainText = customTextInput && customTextInput.value ? customTextInput.value.trim() : "";
    const subText = subtextInput && subtextInput.value ? subtextInput.value.trim() : "";
    const hasCustomText = cfgShowText && (mainText || subText);
    const textSnippet = hasCustomText 
      ? `\n- Text Overlay: "${mainText} ${subText}".trim()`
      : `\n- Design Artwork: Custom design/logo attached in chat`;

    const unitRate = activeSlab.rate;
    const total = currentQty * unitRate;
    const baseCost = currentQty * prodData.basePrice;
    const savingsVal = baseCost - total;

    if (sumRate) sumRate.textContent = `₹${unitRate} / pc`;
    if (sumTotal) sumTotal.textContent = `₹${total.toLocaleString("en-IN")}`;
    if (sumSavings) {
      sumSavings.textContent = savingsVal > 0 
        ? `You Save ₹${savingsVal.toLocaleString("en-IN")} (${activeSlab.tag})` 
        : "Standard Sample Rate";
    }

    const waMsg = prodData.getWaMsg(currentQty, selectedOption, selectedFinish, unitRate, total, textSnippet);

    if (orderWhatsAppBtn) {
      orderWhatsAppBtn.href = createWhatsAppUrl(waMsg);
      orderWhatsAppBtn.innerHTML = `
        <svg class="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.586 1.761.88 2.79.88 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.586-5.766-5.767-5.766zm9.969 5.766c0 5.485-4.464 9.949-9.969 9.949-1.748 0-3.385-.453-4.819-1.246l-6.212 1.626 1.66-6.064c-.902-1.493-1.429-3.242-1.429-5.115 0-5.485 4.464-9.949 9.949-9.949 5.505 0 9.969 4.464 9.969 9.949z"/></svg>
        <span>Order ${currentQty} ${prodData.unitName} on WhatsApp (₹${total.toLocaleString("en-IN")})</span>
      `;
    }

    drawConfiguratorCanvas();
  }

  // Draw Live Canvas Preview (HD 600x600 Buffer)
  function drawConfiguratorCanvas() {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;

    const mainText = customTextInput && customTextInput.value ? customTextInput.value : "";
    const subText = subtextInput && subtextInput.value ? subtextInput.value : "";
    const isSquare = sizeSelect && sizeSelect.value.toLowerCase().includes("square");

    let selectedFinish = "Ultra Glossy (Waterproof)";
    finishRadios.forEach(r => { if (r.checked) selectedFinish = r.value; });

    ctx.clearRect(0, 0, w, h);

    // Studio Ambient Gradient
    const bg = ctx.createRadialGradient(cx, cy, 60, cx, cy, 380);
    bg.addColorStop(0, "#1c2230");
    bg.addColorStop(1, "#090c10");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Render product according to selected type
    if (cfgSelectedProduct === "badge") {
      drawBadgePreview(ctx, cx, cy, w, h, isSquare, selectedFinish, mainText, subText);
    } else if (cfgSelectedProduct === "magnet") {
      drawMagnetPreview(ctx, cx, cy, w, h, isSquare, selectedFinish, mainText, subText);
    } else if (cfgSelectedProduct === "keychain") {
      drawKeychainPreview(ctx, cx, cy, w, h, selectedFinish, mainText, subText);
    } else if (cfgSelectedProduct === "mug") {
      drawMugPreview(ctx, cx, cy, w, h, selectedFinish, mainText, subText);
    } else if (cfgSelectedProduct === "id_card") {
      drawIDCardPreview(ctx, cx, cy, w, h, selectedFinish, mainText, subText);
    } else if (cfgSelectedProduct === "tote_bag") {
      drawToteBagPreview(ctx, cx, cy, w, h, selectedFinish, mainText, subText);
    }
  }

  // Placeholder overlay when no custom image has been uploaded yet
  function drawPlaceholderPrompt(ctx, cx, cy, itemType) {
    if (cfgShowText && ((customTextInput && customTextInput.value) || (subtextInput && subtextInput.value))) {
      return;
    }
    ctx.save();
    ctx.textAlign = "center";

    // Subtle dashed badge ring
    ctx.beginPath();
    ctx.arc(cx, cy - 28, 42, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(245, 158, 11, 0.12)";
    ctx.fill();
    ctx.strokeStyle = "rgba(245, 158, 11, 0.4)";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Icon
    ctx.fillStyle = "#f59e0b";
    ctx.font = "32px sans-serif";
    ctx.fillText("📷", cx, cy - 16);

    // Main prompt text
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 16px 'Outfit', sans-serif";
    ctx.fillText("YOUR PHOTO / DESIGN HERE", cx, cy + 30);

    // Help subtext
    ctx.fillStyle = "#94a3b8";
    ctx.font = "bold 11px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`Upload photo above to preview on ${itemType}`, cx, cy + 50);

    ctx.restore();
  }

  // 1. BUTTON BADGE RENDERER
  function drawBadgePreview(ctx, cx, cy, w, h, isSquare, finish, mainText, subText) {
    if (cfgCurrentView === "front") {
      const radius = 240;

      if (isSquare) {
        const boxSize = 470;
        const bHalf = boxSize / 2;

        ctx.shadowColor = "rgba(0,0,0,0.7)";
        ctx.shadowBlur = 35;
        ctx.shadowOffsetY = 18;

        ctx.fillStyle = "#cbd5e1";
        roundRect(ctx, cx - bHalf - 8, cy - bHalf - 8, boxSize + 16, boxSize + 16, 32);
        ctx.fill();

        ctx.shadowColor = "transparent";

        ctx.save();
        roundRect(ctx, cx - bHalf, cy - bHalf, boxSize, boxSize, 28);
        ctx.clip();

        ctx.fillStyle = cfgBaseColor;
        ctx.fillRect(cx - bHalf, cy - bHalf, boxSize, boxSize);

        if (configuratorUploadedImg) {
          drawImageWithTransform(ctx, configuratorUploadedImg, cx, cy, boxSize, boxSize);
        } else {
          drawPlaceholderPrompt(ctx, cx, cy, "Square Badge");
        }

        if (cfgShowText && (mainText || subText)) {
          drawBadgeText(ctx, cx, cy, mainText, subText, cfgTextColor);
        }

        applyFinishOverlay(ctx, cx - bHalf, cy - bHalf, boxSize, boxSize, finish, true);
        ctx.restore();

      } else {
        // Standard 58mm Round Badge
        ctx.shadowColor = "rgba(0,0,0,0.75)";
        ctx.shadowBlur = 36;
        ctx.shadowOffsetY = 20;

        const rimGrad = ctx.createLinearGradient(cx - radius - 14, cy - radius - 14, cx + radius + 14, cy + radius + 14);
        rimGrad.addColorStop(0, "#e2e8f0");
        rimGrad.addColorStop(0.3, "#94a3b8");
        rimGrad.addColorStop(0.5, "#f8fafc");
        rimGrad.addColorStop(0.8, "#64748b");
        rimGrad.addColorStop(1, "#cbd5e1");

        ctx.beginPath();
        ctx.arc(cx, cy, radius + 12, 0, Math.PI * 2);
        ctx.fillStyle = rimGrad;
        ctx.fill();

        ctx.shadowColor = "transparent";

        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.clip();

        ctx.fillStyle = cfgBaseColor;
        ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

        if (configuratorUploadedImg) {
          drawImageWithTransform(ctx, configuratorUploadedImg, cx, cy, radius * 2, radius * 2);
        } else {
          drawPlaceholderPrompt(ctx, cx, cy, "Pin Badge");
        }

        if (cfgShowText && (mainText || subText)) {
          drawBadgeText(ctx, cx, cy, mainText, subText, cfgTextColor);
        }

        applyFinishOverlay(ctx, cx, cy, radius, radius, finish, false);
        ctx.restore();

        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.lineWidth = 1;
        ctx.strokeStyle = "rgba(0, 0, 0, 0.25)";
        ctx.stroke();
      }

    } else {
      // Pin Back View
      const radius = 240;
      const isMagnet = sizeSelect && sizeSelect.value.toLowerCase().includes("magnet");

      ctx.shadowColor = "rgba(0,0,0,0.7)";
      ctx.shadowBlur = 30;
      ctx.shadowOffsetY = 16;

      const metalPlate = ctx.createRadialGradient(cx - 50, cy - 50, 40, cx, cy, radius);
      metalPlate.addColorStop(0, "#f1f5f9");
      metalPlate.addColorStop(0.4, "#cbd5e1");
      metalPlate.addColorStop(0.8, "#94a3b8");
      metalPlate.addColorStop(1, "#64748b");

      ctx.beginPath();
      ctx.arc(cx, cy, radius + 10, 0, Math.PI * 2);
      ctx.fillStyle = metalPlate;
      ctx.fill();

      ctx.shadowColor = "transparent";

      ctx.beginPath();
      ctx.arc(cx, cy, radius - 15, 0, Math.PI * 2);
      ctx.lineWidth = 4;
      ctx.strokeStyle = "rgba(71, 85, 105, 0.4)";
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, radius - 35, 0, Math.PI * 2);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.6)";
      ctx.stroke();

      if (isMagnet) {
        ctx.beginPath();
        ctx.arc(cx, cy, 110, 0, Math.PI * 2);
        ctx.fillStyle = "#334155";
        ctx.fill();
        ctx.lineWidth = 6;
        ctx.strokeStyle = "#0f172a";
        ctx.stroke();

        ctx.fillStyle = "#e2e8f0";
        ctx.font = "bold 16px 'Outfit', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("NEODYMIUM MAGNET", cx, cy + 6);
      } else {
        ctx.fillStyle = "#64748b";
        roundRect(ctx, cx - 130, cy - 25, 260, 50, 10);
        ctx.fill();

        ctx.fillStyle = "#475569";
        roundRect(ctx, cx - 120, cy - 18, 240, 36, 6);
        ctx.fill();

        ctx.shadowColor = "rgba(0,0,0,0.5)";
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 6;

        ctx.beginPath();
        ctx.arc(cx - 95, cy, 14, 0, Math.PI * 2);
        ctx.fillStyle = "#e2e8f0";
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#94a3b8";
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx - 95, cy - 4);
        ctx.lineTo(cx + 105, cy - 4);
        ctx.lineWidth = 6;
        ctx.strokeStyle = "#f8fafc";
        ctx.stroke();

        ctx.fillStyle = "#cbd5e1";
        roundRect(ctx, cx + 90, cy - 14, 25, 28, 4);
        ctx.fill();

        ctx.shadowColor = "transparent";
      }

      ctx.fillStyle = "rgba(30, 41, 59, 0.65)";
      ctx.font = "bold 14px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("58 MM STEEL BACK • ANSH ADVERTISEMENT", cx, cy + 130);
      ctx.font = "bold 12px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("DHANAS SECTOR 14 WEST CHANDIGARH", cx, cy + 152);
    }
  }

  // 2. FRIDGE MAGNET RENDERER
  function drawMagnetPreview(ctx, cx, cy, w, h, isSquare, finish, mainText, subText) {
    const boxSize = 460;
    const bHalf = boxSize / 2;

    if (cfgCurrentView === "front") {
      ctx.shadowColor = "rgba(0,0,0,0.65)";
      ctx.shadowBlur = 32;
      ctx.shadowOffsetY = 16;

      // Clean bevel
      ctx.fillStyle = "#1e293b";
      roundRect(ctx, cx - bHalf - 5, cy - bHalf - 5, boxSize + 10, boxSize + 10, 24);
      ctx.fill();

      ctx.shadowColor = "transparent";

      ctx.save();
      roundRect(ctx, cx - bHalf, cy - bHalf, boxSize, boxSize, 20);
      ctx.clip();

      ctx.fillStyle = cfgBaseColor;
      ctx.fillRect(cx - bHalf, cy - bHalf, boxSize, boxSize);

      if (configuratorUploadedImg) {
        drawImageWithTransform(ctx, configuratorUploadedImg, cx, cy, boxSize, boxSize);
      } else {
        drawPlaceholderPrompt(ctx, cx, cy, "Fridge Magnet");
      }

      if (cfgShowText && (mainText || subText)) {
        drawBadgeText(ctx, cx, cy, mainText, subText, cfgTextColor);
      }

      applyFinishOverlay(ctx, cx - bHalf, cy - bHalf, boxSize, boxSize, finish, true);
      ctx.restore();

      // Top corner mini badge
      ctx.fillStyle = "rgba(15, 23, 42, 0.75)";
      roundRect(ctx, cx - bHalf + 16, cy - bHalf + 16, 120, 26, 6);
      ctx.fill();
      ctx.fillStyle = "#f59e0b";
      ctx.font = "bold 10px 'Outfit', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("🧲 FRIDGE MAGNET", cx - bHalf + 76, cy - bHalf + 33);

    } else {
      // Magnetic Back View
      ctx.shadowColor = "rgba(0,0,0,0.7)";
      ctx.shadowBlur = 30;
      ctx.shadowOffsetY = 14;

      // Black rubber magnetic sheet
      ctx.fillStyle = "#111827";
      roundRect(ctx, cx - bHalf, cy - bHalf, boxSize, boxSize, 20);
      ctx.fill();

      ctx.shadowColor = "transparent";

      // Magnetic texture stripes
      ctx.strokeStyle = "rgba(255,255,255,0.04)";
      ctx.lineWidth = 3;
      for (let y = cy - bHalf + 20; y < cy + bHalf; y += 30) {
        ctx.beginPath();
        ctx.moveTo(cx - bHalf + 15, y);
        ctx.lineTo(cx + bHalf - 15, y);
        ctx.stroke();
      }

      // Center gold foil branding sticker
      ctx.fillStyle = "#1e293b";
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2;
      roundRect(ctx, cx - 140, cy - 60, 280, 120, 14);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#f59e0b";
      ctx.font = "900 16px 'Outfit', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("ANSH ADVERTISEMENT", cx, cy - 20);

      ctx.fillStyle = "#e2e8f0";
      ctx.font = "bold 12px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("STRONG NEODYMIUM BACKING", cx, cy + 6);

      ctx.fillStyle = "#94a3b8";
      ctx.font = "11px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("DHANAS SECTOR 14 WEST CHANDIGARH", cx, cy + 28);
    }
  }

  // 3. ACRYLIC KEYCHAIN RENDERER
  function drawKeychainPreview(ctx, cx, cy, w, h, finish, mainText, subText) {
    // Hardware Split Ring at top
    const ringY = 95;
    const ringR = 40;

    // Split ring shadow & metal gradient
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.shadowBlur = 15;
    ctx.shadowOffsetY = 8;

    const ringGrad = ctx.createLinearGradient(cx - ringR, ringY - ringR, cx + ringR, ringY + ringR);
    ringGrad.addColorStop(0, "#e2e8f0");
    ringGrad.addColorStop(0.5, "#94a3b8");
    ringGrad.addColorStop(1, "#cbd5e1");

    ctx.beginPath();
    ctx.arc(cx, ringY, ringR, 0, Math.PI * 2);
    ctx.lineWidth = 8;
    ctx.strokeStyle = ringGrad;
    ctx.stroke();

    // Keyring gap notch
    ctx.beginPath();
    ctx.arc(cx + 25, ringY - 25, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#64748b";
    ctx.fill();

    // 3 Linking Jump Rings
    for (let i = 0; i < 3; i++) {
      const linkY = 145 + (i * 18);
      ctx.beginPath();
      ctx.ellipse(cx, linkY, 7, 12, 0, 0, Math.PI * 2);
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#cbd5e1";
      ctx.stroke();
    }

    ctx.shadowColor = "transparent";

    // Acrylic Body Dimensions
    const bodyW = 280;
    const bodyH = 360;
    const bodyY = 200;
    const bHalfW = bodyW / 2;

    // Top Attachment Tab on acrylic
    ctx.fillStyle = "rgba(255,255,255,0.2)";
    ctx.strokeStyle = "rgba(255,255,255,0.5)";
    ctx.lineWidth = 2;
    roundRect(ctx, cx - 22, bodyY - 18, 44, 25, 8);
    ctx.fill();
    ctx.stroke();

    // Hole in tab
    ctx.beginPath();
    ctx.arc(cx, bodyY - 5, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#0f172a";
    ctx.fill();

    // Acrylic outer border (Crystal Clear Glass Frame)
    ctx.shadowColor = "rgba(0,0,0,0.7)";
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 15;

    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    roundRect(ctx, cx - bHalfW, bodyY, bodyW, bodyH, 24);
    ctx.fill();

    ctx.shadowColor = "transparent";

    // Glass edge highlight
    ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
    ctx.lineWidth = 3;
    roundRect(ctx, cx - bHalfW, bodyY, bodyW, bodyH, 24);
    ctx.stroke();

    // Inner Insert Area (Clipped Photo)
    const inset = 16;
    const insertW = bodyW - (inset * 2);
    const insertH = bodyH - (inset * 2);
    const insertX = cx - bHalfW + inset;
    const insertY = bodyY + inset;

    ctx.save();
    roundRect(ctx, insertX, insertY, insertW, insertH, 14);
    ctx.clip();

    ctx.fillStyle = cfgBaseColor;
    ctx.fillRect(insertX, insertY, insertW, insertH);

    if (configuratorUploadedImg) {
      drawImageWithTransform(ctx, configuratorUploadedImg, cx, insertY + (insertH / 2), insertW, insertH);
    } else {
      drawPlaceholderPrompt(ctx, cx, insertY + (insertH / 2), "Keychain");
    }

    if (cfgShowText && (mainText || subText)) {
      drawBadgeText(ctx, cx, insertY + (insertH / 2), mainText, subText, cfgTextColor);
    }

    ctx.restore();

    // Acrylic Glass Reflection Sweep
    ctx.save();
    roundRect(ctx, cx - bHalfW, bodyY, bodyW, bodyH, 24);
    ctx.clip();

    const glassSweep = ctx.createLinearGradient(cx - bHalfW, bodyY, cx + bHalfW, bodyY + bodyH);
    glassSweep.addColorStop(0, "rgba(255, 255, 255, 0.2)");
    glassSweep.addColorStop(0.3, "rgba(255, 255, 255, 0.05)");
    glassSweep.addColorStop(0.5, "rgba(255, 255, 255, 0)");
    glassSweep.addColorStop(1, "rgba(255, 255, 255, 0.15)");
    ctx.fillStyle = glassSweep;
    ctx.fillRect(cx - bHalfW, bodyY, bodyW, bodyH);

    ctx.restore();
  }

  // 4. CERAMIC MUG & CUP RENDERER (Clean 3D Realistic Wrap)
  function drawMugPreview(ctx, cx, cy, w, h, finish, mainText, subText) {
    const mugX = cx - 25; // Shift slightly left to accommodate the handle
    const mugW = 280;
    const mugH = 320;
    const mugY = 180;
    const mugHalf = mugW / 2;

    // 1. Ceramic C-Handle on the Right
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 10;

    const handleGrad = ctx.createLinearGradient(mugX + mugHalf, mugY + 60, mugX + mugHalf + 110, mugY + 230);
    handleGrad.addColorStop(0, "#f8fafc");
    handleGrad.addColorStop(0.5, "#cbd5e1");
    handleGrad.addColorStop(1, "#94a3b8");

    // Outer Handle Loop
    ctx.beginPath();
    ctx.moveTo(mugX + mugHalf - 10, mugY + 60);
    ctx.bezierCurveTo(mugX + mugHalf + 105, mugY + 70, mugX + mugHalf + 105, mugY + 240, mugX + mugHalf - 10, mugY + 250);
    ctx.lineWidth = 34;
    ctx.lineCap = "round";
    ctx.strokeStyle = handleGrad;
    ctx.stroke();

    // Inner Handle Highlight
    ctx.beginPath();
    ctx.moveTo(mugX + mugHalf - 10, mugY + 60);
    ctx.bezierCurveTo(mugX + mugHalf + 100, mugY + 70, mugX + mugHalf + 100, mugY + 240, mugX + mugHalf - 10, mugY + 250);
    ctx.lineWidth = 26;
    ctx.strokeStyle = "#f1f5f9";
    ctx.stroke();

    ctx.restore();

    // 2. Mug Main Body Drop Shadow
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.65)";
    ctx.shadowBlur = 35;
    ctx.shadowOffsetY = 20;

    ctx.fillStyle = "#ffffff";
    roundRect(ctx, mugX - mugHalf, mugY, mugW, mugH, 18);
    ctx.fill();
    ctx.restore();

    // 3. Ceramic Mug Body Base Fill (White Ceramic Cylinder)
    ctx.save();
    roundRect(ctx, mugX - mugHalf, mugY, mugW, mugH, 18);
    ctx.clip();

    // Base Fill
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(mugX - mugHalf, mugY, mugW, mugH);

    // 4. Wrap Printed Design Area
    const printY = mugY + 35;
    const printH = mugH - 65;
    const printW = mugW - 30;
    const printX = mugX - (printW / 2);

    ctx.save();
    roundRect(ctx, printX, printY, printW, printH, 8);
    ctx.clip();

    ctx.fillStyle = cfgBaseColor;
    ctx.fillRect(printX, printY, printW, printH);

    if (configuratorUploadedImg) {
      drawImageWithTransform(ctx, configuratorUploadedImg, mugX, printY + (printH / 2), printW, printH);
    } else {
      drawPlaceholderPrompt(ctx, mugX, printY + (printH / 2), "Ceramic Mug");
    }

    if (cfgShowText && (mainText || subText)) {
      drawBadgeText(ctx, mugX, printY + (printH / 2), mainText, subText, cfgTextColor);
    }

    // Cylindrical Curved Shading Overlay across the print
    const cylShade = ctx.createLinearGradient(printX, printY, printX + printW, printY);
    cylShade.addColorStop(0, "rgba(0, 0, 0, 0.28)");
    cylShade.addColorStop(0.15, "rgba(255, 255, 255, 0.15)");
    cylShade.addColorStop(0.45, "rgba(255, 255, 255, 0)");
    cylShade.addColorStop(0.85, "rgba(0, 0, 0, 0.12)");
    cylShade.addColorStop(1, "rgba(0, 0, 0, 0.35)");
    ctx.fillStyle = cylShade;
    ctx.fillRect(printX, printY, printW, printH);

    ctx.restore();

    // 5. Overall Mug 3D Cylindrical Highlight & Glaze
    const bodyGlaze = ctx.createLinearGradient(mugX - mugHalf, mugY, mugX + mugHalf, mugY);
    bodyGlaze.addColorStop(0, "rgba(0, 0, 0, 0.18)");
    bodyGlaze.addColorStop(0.12, "rgba(255, 255, 255, 0.35)");
    bodyGlaze.addColorStop(0.5, "rgba(255, 255, 255, 0)");
    bodyGlaze.addColorStop(0.9, "rgba(0, 0, 0, 0.15)");
    bodyGlaze.addColorStop(1, "rgba(0, 0, 0, 0.32)");
    ctx.fillStyle = bodyGlaze;
    ctx.fillRect(mugX - mugHalf, mugY, mugW, mugH);

    ctx.restore();

    // 6. Top Rim & Inner Cup Opening (Ellipse)
    const rimH = 38;
    ctx.beginPath();
    ctx.ellipse(mugX, mugY, mugHalf, rimH / 2, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#3e2723"; // Coffee / depth color
    ctx.fill();

    // Inner Coffee Depth Gradient
    const depthGrad = ctx.createRadialGradient(mugX, mugY, 10, mugX, mugY, mugHalf);
    depthGrad.addColorStop(0, "#1a0f0a");
    depthGrad.addColorStop(0.7, "#4e342e");
    depthGrad.addColorStop(1, "#e2e8f0");
    ctx.fillStyle = depthGrad;
    ctx.fill();

    // Top Rim Ceramic Lip (Shiny White Edge)
    ctx.beginPath();
    ctx.ellipse(mugX, mugY, mugHalf, rimH / 2, 0, 0, Math.PI * 2);
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

    // Bottom Base Curved Shading
    ctx.beginPath();
    ctx.ellipse(mugX, mugY + mugH - 8, mugHalf - 12, 16, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,0,0,0.25)";
    ctx.fill();
  }

  // 5. PVC ID CARD & LANYARD RENDERER
  function drawIDCardPreview(ctx, cx, cy, w, h, finish, mainText, subText) {
    // 1. Satin Neck Lanyard Straps descending from top
    ctx.save();
    const strapGrad = ctx.createLinearGradient(cx - 30, 0, cx + 30, 110);
    strapGrad.addColorStop(0, "#1e3a8a");
    strapGrad.addColorStop(0.5, "#3b82f6");
    strapGrad.addColorStop(1, "#1e3a8a");

    ctx.fillStyle = strapGrad;
    ctx.beginPath();
    ctx.moveTo(cx - 35, 0);
    ctx.lineTo(cx - 14, 110);
    ctx.lineTo(cx + 14, 110);
    ctx.lineTo(cx + 35, 0);
    ctx.closePath();
    ctx.fill();

    // Lanyard Gold Stripes
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 16, 0);
    ctx.lineTo(cx - 6, 110);
    ctx.moveTo(cx + 16, 0);
    ctx.lineTo(cx + 6, 110);
    ctx.stroke();

    // 2. Swivel Metal Lobster Clasp & Clip
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 6;

    ctx.fillStyle = "#cbd5e1";
    roundRect(ctx, cx - 18, 110, 36, 16, 4);
    ctx.fill();

    ctx.fillStyle = "#94a3b8";
    roundRect(ctx, cx - 10, 126, 20, 26, 4);
    ctx.fill();

    ctx.shadowColor = "transparent";
    ctx.restore();

    // 3. Card Body Dimensions (CR80 PVC Ratio)
    const cardW = 320;
    const cardH = 430;
    const cardY = 145;
    const cHalfW = cardW / 2;

    // Card Drop Shadow
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.75)";
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 18;

    ctx.fillStyle = "#ffffff";
    roundRect(ctx, cx - cHalfW, cardY, cardW, cardH, 18);
    ctx.fill();
    ctx.restore();

    // Card Face (Clipped)
    ctx.save();
    roundRect(ctx, cx - cHalfW, cardY, cardW, cardH, 18);
    ctx.clip();

    // Card Background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(cx - cHalfW, cardY, cardW, cardH);

    // Header Band (Charcoal & Gold)
    const headerH = 75;
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(cx - cHalfW, cardY, cardW, headerH);

    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(cx - cHalfW, cardY + headerH - 4, cardW, 4);

    // Header Branding Text
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 15px 'Outfit', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("ANSH ADVERTISEMENT", cx, cardY + 32);

    ctx.fillStyle = "#f59e0b";
    ctx.font = "bold 9px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("STUDENT & STAFF IDENTITY CARD", cx, cardY + 48);

    // Top Lanyard Slot Punch Hole (Cutout)
    ctx.beginPath();
    ctx.ellipse(cx, cardY + 14, 18, 5, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#090c10";
    ctx.fill();

    // 4. Student / Staff Photo Box
    const photoW = 120;
    const photoH = 135;
    const photoX = cx - (photoW / 2);
    const photoY = cardY + headerH + 16;

    ctx.fillStyle = "#e2e8f0";
    roundRect(ctx, photoX - 3, photoY - 3, photoW + 6, photoH + 6, 10);
    ctx.fill();

    ctx.save();
    roundRect(ctx, photoX, photoY, photoW, photoH, 8);
    ctx.clip();

    ctx.fillStyle = cfgBaseColor;
    ctx.fillRect(photoX, photoY, photoW, photoH);

    if (configuratorUploadedImg) {
      drawImageWithTransform(ctx, configuratorUploadedImg, cx, photoY + (photoH / 2), photoW, photoH);
    } else {
      ctx.fillStyle = "#64748b";
      ctx.font = "40px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("👤", cx, photoY + 80);
    }

    ctx.restore();

    // Photo Border
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2;
    roundRect(ctx, photoX, photoY, photoW, photoH, 8);
    ctx.stroke();

    // 5. Staff / Student Details Text
    const displayName = (cfgShowText && mainText) ? mainText.toUpperCase() : "AAKASH SHARMA";
    const displayRole = (cfgShowText && subText) ? subText.toUpperCase() : "STUDENT / PREFECT";

    ctx.fillStyle = "#0f172a";
    ctx.font = "900 16px 'Outfit', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(displayName, cx, photoY + photoH + 28);

    ctx.fillStyle = "#f59e0b";
    ctx.font = "bold 11px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(displayRole, cx, photoY + photoH + 46);

    ctx.fillStyle = "#64748b";
    ctx.font = "bold 10px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("ID NO: ANSH-2026-884", cx, photoY + photoH + 64);
    ctx.fillText("VALID TILL: MARCH 2027", cx, photoY + photoH + 79);

    // 6. Bottom Barcode Strip
    const barcodeY = cardY + cardH - 52;
    ctx.fillStyle = "#0f172a";
    for (let bx = cx - 100; bx < cx + 100; bx += 4) {
      const bWidth = (bx % 3 === 0) ? 3 : 1.5;
      ctx.fillRect(bx, barcodeY, bWidth, 24);
    }

    ctx.fillStyle = "#94a3b8";
    ctx.font = "8px monospace";
    ctx.fillText("DHANAS SECTOR 14 WEST CHANDIGARH • 7087076884", cx, cardY + cardH - 12);

    // Security Hologram Sticker in bottom right
    const holoX = cx + cHalfW - 46;
    const holoY = cardY + cardH - 50;
    const holoGrad = ctx.createLinearGradient(holoX, holoY, holoX + 32, holoY + 32);
    holoGrad.addColorStop(0, "#fbbf24");
    holoGrad.addColorStop(0.3, "#34d399");
    holoGrad.addColorStop(0.7, "#60a5fa");
    holoGrad.addColorStop(1, "#f472b6");
    ctx.fillStyle = holoGrad;
    roundRect(ctx, holoX, holoY, 32, 32, 6);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 9px sans-serif";
    ctx.fillText("GENUINE", holoX + 16, holoY + 19);

    // Gloss Surface Overlay
    const cardGloss = ctx.createLinearGradient(cx - cHalfW, cardY, cx + cHalfW, cardY + cardH);
    cardGloss.addColorStop(0, "rgba(255, 255, 255, 0.15)");
    cardGloss.addColorStop(0.5, "rgba(255, 255, 255, 0)");
    cardGloss.addColorStop(1, "rgba(0, 0, 0, 0.04)");
    ctx.fillStyle = cardGloss;
    ctx.fillRect(cx - cHalfW, cardY, cardW, cardH);

    ctx.restore();
  }
  // ========================================================================
  // Draw Canvas Tote Bag 2D Real-Time Mockup
  // ========================================================================
  function drawToteBagPreview(ctx, cx, cy, w, h, finish, mainText, subText) {
    const bagW = 320;
    const bagH = 340;
    const bagTopY = 210;
    const bagBottomY = bagTopY + bagH;
    const bagLeft = cx - bagW / 2;
    const bagRight = cx + bagW / 2;

    const strapW = 24;
    const leftStrapX = cx - 75;
    const rightStrapX = cx + 75;

    // Handles / Straps with shadow
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;

    function drawStrap(strapX) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(strapX - strapW / 2, bagTopY + 25);
      ctx.bezierCurveTo(strapX - strapW / 2 - 10, 80, strapX - strapW / 2, 55, strapX, 55);
      ctx.bezierCurveTo(strapX + strapW / 2, 55, strapX + strapW / 2 + 10, 80, strapX + strapW / 2, bagTopY + 25);
      ctx.lineWidth = strapW;
      ctx.strokeStyle = "#ede4d6";
      ctx.stroke();

      // Stitching on straps
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "rgba(120, 100, 80, 0.4)";
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.restore();
    }

    drawStrap(leftStrapX);
    drawStrap(rightStrapX);

    // Bag Body Shadow & Base
    ctx.beginPath();
    const r = 14;
    ctx.moveTo(bagLeft + r, bagTopY);
    ctx.lineTo(bagRight - r, bagTopY);
    ctx.quadraticCurveTo(bagRight, bagTopY, bagRight, bagTopY + r);
    ctx.lineTo(bagRight + 6, bagBottomY - r);
    ctx.quadraticCurveTo(bagRight + 6, bagBottomY, bagRight - r, bagBottomY);
    ctx.lineTo(bagLeft + r, bagBottomY);
    ctx.quadraticCurveTo(bagLeft - 6, bagBottomY, bagLeft - 6, bagBottomY - r);
    ctx.lineTo(bagLeft, bagTopY + r);
    ctx.quadraticCurveTo(bagLeft, bagTopY, bagLeft + r, bagTopY);
    ctx.closePath();

    // Natural Cotton Canvas Fabric Gradient
    const canvasGrad = ctx.createLinearGradient(bagLeft, bagTopY, bagRight, bagBottomY);
    canvasGrad.addColorStop(0, "#faf7f2");
    canvasGrad.addColorStop(0.5, "#f4ede3");
    canvasGrad.addColorStop(1, "#eae0d2");
    ctx.fillStyle = canvasGrad;
    ctx.fill();

    // Subtle border
    ctx.strokeStyle = "rgba(160, 140, 120, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.save();
    ctx.clip(); // Clip to bag shape

    // Fabric Weave Texture
    ctx.strokeStyle = "rgba(160, 140, 120, 0.06)";
    ctx.lineWidth = 1;
    for (let x = bagLeft - 20; x < bagRight + 20; x += 6) {
      ctx.beginPath();
      ctx.moveTo(x, bagTopY);
      ctx.lineTo(x, bagBottomY);
      ctx.stroke();
    }
    for (let y = bagTopY; y < bagBottomY; y += 6) {
      ctx.beginPath();
      ctx.moveTo(bagLeft - 10, y);
      ctx.lineTo(bagRight + 10, y);
      ctx.stroke();
    }

    // Top Folded Hem / Seam
    ctx.fillStyle = "rgba(180, 160, 140, 0.15)";
    ctx.fillRect(bagLeft - 10, bagTopY, bagW + 20, 24);
    ctx.strokeStyle = "rgba(120, 100, 80, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(bagLeft, bagTopY + 22);
    ctx.lineTo(bagRight, bagTopY + 22);
    ctx.stroke();
    ctx.setLineDash([]);

    // Cross-stitch reinforcement boxes where handles meet bag
    function drawHandleBox(boxX) {
      ctx.save();
      ctx.strokeStyle = "rgba(110, 90, 70, 0.4)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.strokeRect(boxX - strapW / 2, bagTopY + 2, strapW, 26);
      ctx.beginPath();
      ctx.moveTo(boxX - strapW / 2, bagTopY + 2);
      ctx.lineTo(boxX + strapW / 2, bagTopY + 28);
      ctx.moveTo(boxX + strapW / 2, bagTopY + 2);
      ctx.lineTo(boxX - strapW / 2, bagTopY + 28);
      ctx.stroke();
      ctx.restore();
    }
    drawHandleBox(leftStrapX);
    drawHandleBox(rightStrapX);

    // Front View vs Back View
    if (cfgCurrentView === "front") {
      const printCX = cx;
      const printCY = bagTopY + 175;
      const printW = 230;
      const printH = 230;

      if (cfgCustomImage) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(printCX - printW / 2, printCY - printH / 2, printW, printH);
        ctx.clip();
        drawImageWithTransform(ctx, cfgCustomImage, printCX, printCY, printW, printH);
        ctx.restore();
      } else {
        drawPlaceholderPrompt(ctx, printCX, printCY, "Canvas Tote Bag");
      }

      drawBadgeText(ctx, printCX, printCY, mainText, subText, "#1e293b");

      // Fabric Sheen / Finish
      if (finish.toLowerCase().includes("gloss")) {
        const sheen = ctx.createLinearGradient(bagLeft, bagTopY, bagRight, bagBottomY);
        sheen.addColorStop(0, "rgba(255, 255, 255, 0.12)");
        sheen.addColorStop(0.5, "rgba(255, 255, 255, 0)");
        sheen.addColorStop(1, "rgba(255, 255, 255, 0.08)");
        ctx.fillStyle = sheen;
        ctx.fillRect(bagLeft - 10, bagTopY, bagW + 20, bagH);
      }
    } else {
      // Reverse plain back view with woven eco tag
      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = "rgba(0,0,0,0.15)";
      ctx.shadowBlur = 4;
      ctx.fillRect(bagRight - 70, bagBottomY - 45, 55, 26);
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1;
      ctx.strokeRect(bagRight - 70, bagBottomY - 45, 55, 26);
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 8px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("ANSH", bagRight - 42, bagBottomY - 32);
      ctx.font = "6px sans-serif";
      ctx.fillStyle = "#10b981";
      ctx.fillText("100% ORGANIC", bagRight - 42, bagBottomY - 23);
      ctx.restore();
    }

    ctx.restore(); // restore clip
    ctx.restore(); // restore shadow
  }


  // Draw uploaded/preset image with user zoom, pan, and rotate
  function drawImageWithTransform(ctx, img, cx, cy, containerW, containerH) {
    ctx.save();
    ctx.translate(cx + cfgPanX, cy + cfgPanY);
    ctx.rotate((cfgRotation * Math.PI) / 180);

    const naturalRatio = img.naturalWidth / img.naturalHeight;
    let drawW, drawH;

    if (cfgFitMode === "cover") {
      if (naturalRatio > 1) {
        drawH = containerH * cfgZoom;
        drawW = drawH * naturalRatio;
      } else {
        drawW = containerW * cfgZoom;
        drawH = drawW / naturalRatio;
      }
    } else {
      const logoBase = Math.min(containerW, containerH) * 0.7;
      if (naturalRatio > 1) {
        drawW = logoBase * cfgZoom;
        drawH = drawW / naturalRatio;
      } else {
        drawH = logoBase * cfgZoom;
        drawW = drawH * naturalRatio;
      }
    }

    ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
  }

  // Draw optional custom text overlay
  function drawBadgeText(ctx, cx, cy, main, sub, textColor) {
    if (!cfgShowText) return;
    if (!main && !sub) return;
    ctx.save();
    ctx.textAlign = "center";

    ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;

    const hasImage = !!configuratorUploadedImg;

    if (main) {
      ctx.font = "900 30px 'Outfit', sans-serif";
      ctx.fillStyle = textColor;
      const mainY = hasImage ? (cfgFitMode === "cover" ? cy + 95 : cy + 105) : (sub ? cy - 10 : cy + 10);
      ctx.fillText(main.toUpperCase(), cx, mainY);
    }

    if (sub) {
      ctx.font = "bold 16px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = "#f59e0b";
      const subY = hasImage ? (cfgFitMode === "cover" ? cy + 130 : cy + 138) : cy + 30;
      ctx.fillText(sub.toUpperCase(), cx, subY);
    }

    ctx.restore();
  }

  // Finish Reflections
  function applyFinishOverlay(ctx, x, y, w, h, finish, isSquare) {
    if (finish.includes("Glossy")) {
      const gloss = ctx.createLinearGradient(x - w, y - h, x + w, y + h);
      gloss.addColorStop(0, "rgba(255, 255, 255, 0.06)");
      gloss.addColorStop(0.5, "rgba(255, 255, 255, 0)");
      gloss.addColorStop(1, "rgba(0, 0, 0, 0.05)");

      ctx.fillStyle = gloss;
      if (isSquare) {
        ctx.fillRect(x, y, w, h);
      } else {
        ctx.beginPath();
        ctx.arc(x, y, w, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (finish.includes("Matte")) {
      const matte = ctx.createLinearGradient(x, y - h, x, y + h);
      matte.addColorStop(0, "rgba(255, 255, 255, 0.02)");
      matte.addColorStop(1, "rgba(0, 0, 0, 0.04)");
      ctx.fillStyle = matte;
      if (isSquare) ctx.fillRect(x, y, w, h);
      else {
        ctx.beginPath();
        ctx.arc(x, y, w, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function roundRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  // File Upload & Dropzone
  if (dropzone && fileUploadInput) {
    dropzone.addEventListener("click", () => fileUploadInput.click());
    if (changeImgBtn) changeImgBtn.addEventListener("click", () => fileUploadInput.click());

    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("dragover");
    });
    dropzone.addEventListener("dragleave", () => {
      dropzone.classList.remove("dragover");
    });
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileSelect(e.dataTransfer.files[0]);
      }
    });

    fileUploadInput.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        handleFileSelect(e.target.files[0]);
      }
    });
  }

  function handleFileSelect(file) {
    if (!file.type.startsWith("image/")) {
      alert("Kripya image file (JPG, PNG, WEBP) select karein.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        configuratorUploadedImg = img;
        cfgImgName = file.name;
        if (activeImgNameEl) activeImgNameEl.textContent = file.name;
        updateImageControlsVisibility();

        cfgShowText = false;
        if (toggleTextCheckbox) toggleTextCheckbox.checked = false;
        if (textInputsBox) textInputsBox.style.display = "none";
        if (customTextInput) customTextInput.value = "";
        if (subtextInput) subtextInput.value = "";

        cfgPanX = 0;
        cfgPanY = 0;
        cfgRotation = 0;
        cfgZoom = 1.0;
        syncSliders();
        calculateConfigurator();
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  }

  // Toggle image controls panel visibility
  function updateImageControlsVisibility() {
    const panel = document.getElementById("cfg-image-controls");
    if (panel) {
      if (configuratorUploadedImg) {
        panel.classList.remove("hidden");
      } else {
        panel.classList.add("hidden");
      }
    }
  }

  if (removeImgBtn) {
    removeImgBtn.addEventListener("click", () => {
      configuratorUploadedImg = null;
      cfgImgName = "No Image Selected";
      if (activeImgNameEl) activeImgNameEl.textContent = cfgImgName;
      updateImageControlsVisibility();
      calculateConfigurator();
    });
  }

  // Fit Mode Buttons
  if (modeCoverBtn && modeContainBtn) {
    modeCoverBtn.addEventListener("click", () => {
      cfgFitMode = "cover";
      modeCoverBtn.classList.add("border-amber-500", "bg-amber-500/10", "text-amber-400");
      modeCoverBtn.classList.remove("border-white/10", "bg-slate-900", "text-slate-300");
      modeContainBtn.classList.remove("border-amber-500", "bg-amber-500/10", "text-amber-400");
      modeContainBtn.classList.add("border-white/10", "bg-slate-900", "text-slate-300");
      calculateConfigurator();
    });

    modeContainBtn.addEventListener("click", () => {
      cfgFitMode = "contain";
      modeContainBtn.classList.add("border-amber-500", "bg-amber-500/10", "text-amber-400");
      modeContainBtn.classList.remove("border-white/10", "bg-slate-900", "text-slate-300");
      modeCoverBtn.classList.remove("border-amber-500", "bg-amber-500/10", "text-amber-400");
      modeCoverBtn.classList.add("border-white/10", "bg-slate-900", "text-slate-300");
      calculateConfigurator();
    });
  }

  // Zoom Slider
  if (zoomSlider) {
    zoomSlider.addEventListener("input", (e) => {
      cfgZoom = parseInt(e.target.value, 10) / 100;
      if (zoomValEl) zoomValEl.textContent = `${e.target.value}%`;
      calculateConfigurator();
    });
  }

  // Pan Sliders
  if (panxSlider) {
    panxSlider.addEventListener("input", (e) => {
      cfgPanX = parseInt(e.target.value, 10);
      if (panxValEl) panxValEl.textContent = `${cfgPanX}px`;
      calculateConfigurator();
    });
  }

  if (panySlider) {
    panySlider.addEventListener("input", (e) => {
      cfgPanY = parseInt(e.target.value, 10);
      if (panyValEl) panyValEl.textContent = `${cfgPanY}px`;
      calculateConfigurator();
    });
  }

  // Rotation Slider
  if (rotSlider) {
    rotSlider.addEventListener("input", (e) => {
      cfgRotation = parseInt(e.target.value, 10);
      if (rotValEl) rotValEl.textContent = `${cfgRotation}°`;
      calculateConfigurator();
    });
  }

  // Center / Reset Position
  if (resetPosBtn) {
    resetPosBtn.addEventListener("click", () => {
      cfgPanX = 0;
      cfgPanY = 0;
      cfgRotation = 0;
      cfgZoom = 1.0;
      syncSliders();
      calculateConfigurator();
    });
  }

  if (resetAllBtn) {
    resetAllBtn.addEventListener("click", () => {
      configuratorUploadedImg = null;
      cfgImgName = "No Image Selected";
      if (activeImgNameEl) activeImgNameEl.textContent = cfgImgName;
      cfgPanX = 0;
      cfgPanY = 0;
      cfgRotation = 0;
      cfgZoom = 1.0;
      cfgBaseColor = "#0f172a";
      cfgTextColor = "#ffffff";
      cfgShowText = false;
      if (toggleTextCheckbox) toggleTextCheckbox.checked = false;
      if (textInputsBox) textInputsBox.style.display = "none";
      if (customTextInput) customTextInput.value = "";
      if (subtextInput) subtextInput.value = "";
      updateImageControlsVisibility();
      syncSliders();
      calculateConfigurator();
    });
  }

  function syncSliders() {
    if (zoomSlider) zoomSlider.value = Math.round(cfgZoom * 100);
    if (zoomValEl) zoomValEl.textContent = `${Math.round(cfgZoom * 100)}%`;
    if (panxSlider) panxSlider.value = cfgPanX;
    if (panxValEl) panxValEl.textContent = `${cfgPanX}px`;
    if (panySlider) panySlider.value = cfgPanY;
    if (panyValEl) panyValEl.textContent = `${cfgPanY}px`;
    if (rotSlider) rotSlider.value = cfgRotation;
    if (rotValEl) rotValEl.textContent = `${cfgRotation}°`;
  }

  // Drag directly on canvas to reposition image (Mouse & Touch)
  if (canvas) {
    let isDragging = false;
    let startX = 0;
    let startY = 0;

    canvas.addEventListener("mousedown", (e) => {
      isDragging = true;
      startX = e.clientX - cfgPanX;
      startY = e.clientY - cfgPanY;
      canvas.classList.remove("cursor-grab");
      canvas.classList.add("cursor-grabbing");
    });

    window.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      cfgPanX = Math.max(-140, Math.min(140, e.clientX - startX));
      cfgPanY = Math.max(-140, Math.min(140, e.clientY - startY));
      if (panxSlider) panxSlider.value = cfgPanX;
      if (panxValEl) panxValEl.textContent = `${Math.round(cfgPanX)}px`;
      if (panySlider) panySlider.value = cfgPanY;
      if (panyValEl) panyValEl.textContent = `${Math.round(cfgPanY)}px`;
      calculateConfigurator();
    });

    window.addEventListener("mouseup", () => {
      if (isDragging) {
        isDragging = false;
        canvas.classList.add("cursor-grab");
        canvas.classList.remove("cursor-grabbing");
      }
    });

    canvas.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        startX = e.touches[0].clientX - cfgPanX;
        startY = e.touches[0].clientY - cfgPanY;
      }
    }, { passive: true });

    canvas.addEventListener("touchmove", (e) => {
      if (!isDragging || e.touches.length !== 1) return;
      cfgPanX = Math.max(-140, Math.min(140, e.touches[0].clientX - startX));
      cfgPanY = Math.max(-140, Math.min(140, e.touches[0].clientY - startY));
      if (panxSlider) panxSlider.value = cfgPanX;
      if (panxValEl) panxValEl.textContent = `${Math.round(cfgPanX)}px`;
      if (panySlider) panySlider.value = cfgPanY;
      if (panyValEl) panyValEl.textContent = `${Math.round(cfgPanY)}px`;
      calculateConfigurator();
    }, { passive: true });

    canvas.addEventListener("touchend", () => {
      isDragging = false;
    });
  }

  // Base Color Swatches
  document.querySelectorAll(".cfg-color-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cfg-color-btn").forEach(b => b.classList.replace("border-amber-400", "border-transparent"));
      btn.classList.replace("border-transparent", "border-amber-400");
      cfgBaseColor = btn.getAttribute("data-color");
      calculateConfigurator();
    });
  });

  // Text Color Swatches
  document.querySelectorAll(".cfg-text-color-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cfg-text-color-btn").forEach(b => b.classList.replace("border-amber-400", "border-transparent"));
      btn.classList.replace("border-transparent", "border-amber-400");
      cfgTextColor = btn.getAttribute("data-textcolor");
      calculateConfigurator();
    });
  });

  // Text Toggle Checkbox
  if (toggleTextCheckbox) {
    toggleTextCheckbox.addEventListener("change", (e) => {
      cfgShowText = e.target.checked;
      if (textInputsBox) {
        textInputsBox.style.display = cfgShowText ? "grid" : "none";
      }
      calculateConfigurator();
    });
  }

  // View Switcher (Front vs Back)
  if (viewFrontBtn && viewBackBtn) {
    viewFrontBtn.addEventListener("click", () => {
      cfgCurrentView = "front";
      viewFrontBtn.classList.add("bg-amber-500", "text-slate-950", "font-black");
      viewFrontBtn.classList.remove("text-slate-400");
      viewBackBtn.classList.remove("bg-amber-500", "text-slate-950", "font-black");
      viewBackBtn.classList.add("text-slate-400");
      calculateConfigurator();
    });

    viewBackBtn.addEventListener("click", () => {
      cfgCurrentView = "back";
      viewBackBtn.classList.add("bg-amber-500", "text-slate-950", "font-black");
      viewBackBtn.classList.remove("text-slate-400");
      viewFrontBtn.classList.remove("bg-amber-500", "text-slate-950", "font-black");
      viewFrontBtn.classList.add("text-slate-400");
      calculateConfigurator();
    });
  }

  // Download Mockup (PNG)
  if (downloadBtn && canvas) {
    downloadBtn.addEventListener("click", () => {
      const prodData = CONFIGURATOR_PRODUCTS[cfgSelectedProduct] || CONFIGURATOR_PRODUCTS.badge;
      const link = document.createElement("a");
      link.download = `Ansh-${prodData.name.replace(/\s+/g, "-")}-Mockup-${Date.now()}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();

      const origText = downloadBtn.innerHTML;
      downloadBtn.innerHTML = `<span>✅ Downloaded! Send on WhatsApp</span>`;
      downloadBtn.classList.add("bg-emerald-700", "text-white");
      setTimeout(() => {
        downloadBtn.innerHTML = origText;
        downloadBtn.classList.remove("bg-emerald-700", "text-white");
      }, 3000);
    });
  }

  // General Input Listeners
  if (sizeSelect) sizeSelect.addEventListener("change", calculateConfigurator);
  finishRadios.forEach(r => r.addEventListener("change", calculateConfigurator));
  if (customTextInput) customTextInput.addEventListener("input", calculateConfigurator);
  if (subtextInput) subtextInput.addEventListener("input", calculateConfigurator);

  if (customQtyInput) {
    customQtyInput.addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10);
      if (!isNaN(val) && val >= 1) {
        currentQty = val;
        document.querySelectorAll(".cfg-slab-btn").forEach(b => {
          if (parseInt(b.getAttribute("data-qty"), 10) === currentQty) {
            b.classList.add("active");
          } else {
            b.classList.remove("active");
          }
        });
        calculateConfigurator();
      }
    });
  }

  // Initialize configurator with clean photo upload state
  configuratorUploadedImg = null;
  updateImageControlsVisibility();
  switchProduct("badge");
}

// ==========================================================================
// 5. Occasion Badge Collection WhatsApp Triggers
// ==========================================================================
function initOccasionOrderButtons() {
  document.querySelectorAll(".occasion-order-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const occName = btn.getAttribute("data-occasion");
      const msg = `Hi Ansh Advertisement, I want to order the "${occName}" custom badges collection. Please share available designs, prices, and sample photos.`;
      window.open(createWhatsAppUrl(msg), "_blank");
    });
  });
}

// ==========================================================================
// 6. Gallery Lightbox
// ==========================================================================
function initGallery() {
  const modal = document.getElementById("gallery-lightbox-modal");
  const img = document.getElementById("lightbox-img");
  const title = document.getElementById("lightbox-title");
  const desc = document.getElementById("lightbox-desc");
  const waBtn = document.getElementById("lightbox-wa-btn");
  const closeBtn = document.getElementById("lightbox-close");

  document.querySelectorAll(".gallery-card-trigger").forEach(card => {
    card.addEventListener("click", () => {
      const src = card.getAttribute("data-img");
      const t = card.getAttribute("data-title");
      const d = card.getAttribute("data-desc");

      img.src = src;
      title.textContent = t;
      desc.textContent = d;
      waBtn.href = createWhatsAppUrl(`Hi Ansh Advertisement, I saw this in your gallery: "${t}". I would like to order something similar.`);
      modal.classList.remove("hidden");
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", () => modal.classList.add("hidden"));
  if (modal) modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });
}

// ==========================================================================
// 7. Contact & Enquiry Form
// ==========================================================================
function initEnquiryForm() {
  const form = document.getElementById("enquiry-form");
  const fileInput = document.getElementById("enquiry-file");
  const filePreview = document.getElementById("file-name-preview");

  if (fileInput && filePreview) {
    fileInput.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        filePreview.textContent = `Attached: ${e.target.files[0].name} (${(e.target.files[0].size/1024).toFixed(1)} KB)`;
        filePreview.classList.remove("hidden");
      }
    });
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("enquiry-name").value.trim();
      const phone = document.getElementById("enquiry-phone").value.trim();
      const product = document.getElementById("enquiry-product").value;
      const quantity = document.getElementById("enquiry-qty").value.trim();
      const details = document.getElementById("enquiry-details").value.trim();
      const message = document.getElementById("enquiry-message").value.trim();
      const fileName = fileInput && fileInput.files[0] ? fileInput.files[0].name : "None";

      if (!name || !phone) {
        alert("Please enter your name and phone number.");
        return;
      }

      // Store in LocalStorage for Owner Admin
      const enquiries = JSON.parse(localStorage.getItem("ansh_enquiries") || "[]");
      enquiries.unshift({
        id: "ENQ-" + Math.floor(100 + Math.random() * 900),
        date: new Date().toLocaleDateString("en-IN", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }),
        name, phone, product, quantity: quantity || "1", details, message, status: "New"
      });
      localStorage.setItem("ansh_enquiries", JSON.stringify(enquiries));

      const waMsg = 
`*NEW CUSTOM ORDER ENQUIRY* 🎨
*Business:* Ansh Advertisement, Chandigarh

*Customer Name:* ${name}
*Phone:* ${phone}
*Product Required:* ${product}
*Quantity:* ${quantity || "1"}
*Customization Details:* ${details || "As discussed"}
*Attached File:* ${fileName}
*Message:* ${message || "Please share quotation"}

_Sent via Ansh Advertisement Dot Badges Store_`;

      window.open(createWhatsAppUrl(waMsg), "_blank");
      form.reset();
      alert("Opening WhatsApp to send your specifications to Ansh Advertisement!");
    });
  }
}

function openCustomQuoteModal(productName) {
  const productSelect = document.getElementById("enquiry-product");
  const contactSection = document.getElementById("contact");

  if (productSelect) {
    for (let i = 0; i < productSelect.options.length; i++) {
      if (productSelect.options[i].text.toLowerCase().includes(productName.toLowerCase()) || 
          productName.toLowerCase().includes(productSelect.options[i].text.toLowerCase())) {
        productSelect.selectedIndex = i;
        break;
      }
    }
  }

  if (contactSection) {
    contactSection.scrollIntoView({ behavior: "smooth" });
    const detailsField = document.getElementById("enquiry-details");
    if (detailsField) {
      detailsField.value = `Enquiring for: ${productName}. `;
      detailsField.focus();
    }
  }
}

// ==========================================================================
// 8. Owner Admin Dashboard (Alt + A)
// ==========================================================================
function initAdminDashboard() {
  const triggerBtn = document.getElementById("admin-portal-trigger");
  const modal = document.getElementById("admin-modal");
  const closeBtn = document.getElementById("admin-close");
  const loginSection = document.getElementById("admin-login");
  const dashSection = document.getElementById("admin-dashboard");
  const passInput = document.getElementById("admin-pin");
  const loginBtn = document.getElementById("admin-login-btn");
  const loginError = document.getElementById("admin-login-error");

  document.addEventListener("keydown", (e) => {
    if (e.altKey && (e.key === "a" || e.key === "A")) {
      e.preventDefault();
      openAdmin();
    }
  });

  if (triggerBtn) {
    triggerBtn.addEventListener("click", (e) => {
      e.preventDefault();
      openAdmin();
    });
  }

  function openAdmin() {
    if (!modal) return;
    modal.classList.remove("hidden");
    const loggedIn = sessionStorage.getItem("ansh_admin_auth");
    if (loggedIn === "true") {
      showDashboard();
    } else {
      loginSection.classList.remove("hidden");
      dashSection.classList.add("hidden");
      passInput.value = "";
      if (loginError) loginError.classList.add("hidden");
      setTimeout(() => passInput.focus(), 200);
    }
  }

  if (closeBtn) closeBtn.addEventListener("click", () => modal.classList.add("hidden"));

  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      const pin = passInput.value.trim();
      if (pin === "ansh2026" || pin === "7087076884") {
        sessionStorage.setItem("ansh_admin_auth", "true");
        showDashboard();
      } else {
        loginError.classList.remove("hidden");
      }
    });
  }

  function showDashboard() {
    loginSection.classList.add("hidden");
    dashSection.classList.remove("hidden");
    renderAdminEnquiries();
  }

  function renderAdminEnquiries() {
    const container = document.getElementById("admin-enquiry-list");
    if (!container) return;
    const list = JSON.parse(localStorage.getItem("ansh_enquiries") || "[]");
    document.getElementById("admin-enquiry-count").textContent = `${list.length} Enquiries`;

    if (list.length === 0) {
      container.innerHTML = `<p class="text-sm text-slate-400 py-6 text-center">No customer enquiries received yet.</p>`;
      return;
    }

    container.innerHTML = "";
    list.forEach((item, index) => {
      const div = document.createElement("div");
      div.className = "p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-2 text-xs";
      const waReplyUrl = `https://wa.me/91${item.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hi ${item.name}, thank you for contacting Ansh Advertisement regarding your enquiry for ${item.product}.`)}`;
      div.innerHTML = `
        <div class="flex items-center justify-between">
          <span class="font-bold text-amber-400 text-sm">${item.name} (${item.phone})</span>
          <span class="text-slate-400">${item.date}</span>
        </div>
        <div class="text-slate-300"><strong>Product:</strong> ${item.product} | <strong>Qty:</strong> ${item.quantity}</div>
        <div class="text-slate-300"><strong>Details:</strong> ${item.details}</div>
        <div class="flex items-center justify-between pt-2 border-t border-slate-800">
          <button onclick="deleteAdminEnquiry(${index})" class="text-rose-400 hover:text-rose-300">Delete</button>
          <a href="${waReplyUrl}" target="_blank" class="px-3 py-1 bg-emerald-600 text-white rounded font-bold">Reply on WhatsApp</a>
        </div>
      `;
      container.appendChild(div);
    });
  }

  window.deleteAdminEnquiry = function(idx) {
    const list = JSON.parse(localStorage.getItem("ansh_enquiries") || "[]");
    list.splice(idx, 1);
    localStorage.setItem("ansh_enquiries", JSON.stringify(list));
    renderAdminEnquiries();
  };
}

// ==========================================================================
// 9. Scroll Reveal Animations
// ==========================================================================
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("opacity-100", "translate-y-0");
        entry.target.classList.remove("opacity-0", "translate-y-6");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal-on-scroll").forEach(el => {
    el.classList.add("transition-all", "duration-500", "opacity-0", "translate-y-6");
    observer.observe(el);
  });
}
