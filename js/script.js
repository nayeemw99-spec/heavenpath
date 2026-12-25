/* ==========================================================================
   Kashmir Tour Packages — landing page script (vanilla JS, no dependencies)
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. CONFIGURATION — edit before going live.
   Every value marked REPLACE is a placeholder. None of it was supplied by
   the business, so the page works but shows neutral fallbacks until filled.
   -------------------------------------------------------------------------- */
const CONFIG = {
  brandName: "Heaven's Path",
  legalName: "Heaven's Path Tours and Travels",
  siteUrl: "https://heavenspathtourandtravels.com/",

  phone: "+917051940056",
  phoneDisplay: "+91 70519 40056",
  whatsapp: "917051940056",             // same number as phone; change if WhatsApp uses a different number
  email: "heavenspath111@gmail.com",
  address: {
    street: "Kushalpora",
    city: "Baramulla",
    region: "Jammu and Kashmir",
    postalCode: "193101",
    country: "IN"
  },
  social: {
    facebook: "https://www.facebook.com/share/1A8wrYSWMq/",
    instagram: "https://www.instagram.com/heavens_path_tours_and_travels"
  },

  /* Enquiry endpoint (your backend, CRM webhook, Zapier/Make hook, Google Apps Script, PHP mailer…).
     The form POSTs JSON. Only an HTTP 2xx response counts as a saved lead.
     While this is empty, submissions are NOT saved: the visitor is asked to call or WhatsApp instead,
     and no generate_lead event fires. */
  /* FormSubmit (formsubmit.co) emails every enquiry to the address below. No server needed.
     The very first enquiry triggers an "Activate Form" email to this inbox: click Activate once. */
  enquiryEndpoint: "https://formsubmit.co/ajax/heavenspath111@gmail.com",
  /* "json"  -> Content-Type: application/json (most backends / CRMs)
     "text"  -> JSON body sent as text/plain (avoids CORS preflight; use for Google Apps Script)
     "form"  -> application/x-www-form-urlencoded (classic PHP $_POST)                         */
  enquiryEndpointMode: "json",
  /* After an enquiry is delivered, visitors go to this page. Empty = show the "Enquiry sent" popup instead. */
  thankYouUrl: "thank-you.html",
  requestTimeoutMs: 15000,

  /* Tracking. Preferred: Google Tag Manager — all events go to window.dataLayer.
     Fallback: if gtmId is empty but adsConversionId is set, conversions are sent with gtag.js directly. */
  gtmId: "GTM-W43FC5TM",                // Google tag is also pasted in the <head> of every page
  adsConversionId: "",                  // optional fallback: "AW-XXXXXXXXX"
  adsLabels: { lead: "", call: "", whatsapp: "" },
  enhancedConversions: false,           // true = add the normalized phone number to generate_lead as user_data (Google Ads Enhanced Conversions). Enable only if your privacy policy covers it.

  /* Reviews — GENUINE Google reviews only, copied from your Google Business Profile. */
  googleRating: null,                   // e.g. { value: 4.8, count: 120 }
  googleReviewsUrl: "https://g.co/kgs/ZQTBQcT",
  // Copied word-for-word from the Google Business Profile. Text ending in "…" was cut short on Google ("More").
  // Star ratings were not in the copied text, so none are shown. Add rating: 5 only after checking it on Google.
  reviews: [
    { name: "ramavtar deelwal", text: "Our trip with Heaven's Path Tour and Travels was spectacular, but Gurez Valley completely stole our hearts. It is such a heavenly place that you honestly don't feel like returning home; you just want to stay there forever. …" },
    { name: "Taukir Shaikh", text: "We booked our Kashmir tour through Heaven's Path Tours & Travels and had a wonderful experience. Everything from accommodation to transportation and sightseeing was perfectly arranged. Special thanks to Nayeem bhai for making sure …" },
    { name: "Chetan Jadhav", text: "Nayeem bhai was amazing to help me execute my Kashmir trip to experience the real Kashmir feel for nature and culture. Highly recommended." },
    { name: "Ramesh Meena", text: "We recently planned our tour with Heaven's Path Tour and Travels, and to be honest, it was way beyond our expectations! Everything was managed so perfectly that we didn't face a single issue throughout the trip. …" },
    { name: "Dipesh Kene", text: "It was a 7D/6N trip, well organized by heaven’s path tours and travels an Saima maam. The complete team was very supportive throughout the trip. However, Mr. Wahid Sir was always in touch with us, also he took care of our needs and gave us …" },
    { name: "Sumit Datta", text: "Our tour in May26 , organised by Heaven's Path Tours & Travels, was excellent. Nayeem and Saima booked the hotels, sight seeing tours and car in consultation with us. They coordinated the entire tour during our journey. We had travelled …" },
    { name: "Dipti lokhande", text: "Thank you Heaven's Path Tours and Travels, for an amazing trip! Everything was well-organized, from transport to accommodations. The itinerary was perfect .Special thanks to Saima Mam, for being so knowledgeable and friendly—your insights truly enriched the experience!. Truly a hassle-free and memorable journey. Highly recommended!" },
    { name: "Arvind Kumar Madheshiya", text: "Had a great experience with Heaven Path Tour during my Kashmir trip. Everything was well organized — from transportation to sightseeing. The team was polite, responsive, and very helpful throughout the journey. …" },
    { name: "Aditya Halornekar", text: "Had a wonderful trip organized by Heaven’s Path T&T. They provided a driver who was also a knowledgeable and friendly guide. Truly grateful for the great experience and the beautiful memories." },
    { name: "subhash patil", text: "Two year's ago we booked Kashmir Tour from Heaven's Path Tours and Travels. We were three families together, most of the places covered by as per itinerary. For residents 3 star hotel provided with breakfast and dinner. Saima was very prompt to solve our problems in our entire tour and we are grateful to her support." },
    { name: "Akarsh Dixit", text: "I had an amazing experience with this travel agency during my Kashmir trip. Everything was perfectly planned and well organized, from hotel bookings to local sightseeing. The team was very professional, helpful, and always available …" },
    { name: "Jayraj Gaikwad", text: "Lovely trip planned by Heaven path tours and travels. Special thanks to Saima mam for taking good care of us by asking our time to time updates…Special thanks to Mr.Nayeem who was taking good care of our …" },
    { name: "Gunasekaran Ramiah", text: "An enthusiastic young tourism aficionado, Mr Mohsin accompanied us in our 7 days trip in Kashmir in 2023. He even can arrange hotels & program based on budget & duration. A reliable person for any tours out of Srinagar." },
    { name: "Aasim Farooq", text: "It was a trip of 9N/10D well organised by heavan's path tour and travells the complete team was vry supportive throughout the whole trip Mr.Nayeem sir was always touch with us, also he took care of our needs and gave us a proper guidence …" },
    { name: "IBad", text: "Kashmir is very beautiful place in the world and the people of kashmir is more beautiful and our drivers Mr.Rashid is a very good person and provide us the best service at a best price." },
    { name: "Gursharan Maidh", text: "They are the best 👌 Saima help us in entire our tour personal as a family member. THANK YOU for all your help." },
    { name: "Prakash Bishwakarma", text: "Heaven's Path Tours are Best Travels Agency... All Team members are so Helpful.." },
    { name: "Farzan Ansari", text: "A very good experience with the most friendly guide Rashid bhai and Wahid bhai they were like brothers highly recommended to consider them most humble person and had a great experience with them ." },
    { name: "Talat Shaikh", text: "The Driver was very friendly and good.The places were so beautiful and gorgeous.it was the best trip I have ever done.The dal lake was the best part in this trip" },
    { name: "shayan shaikh", text: "It was a good experience with Wahid bhai and Rashid bhai . It was a pleasure to explore Kashmir with them" },
    { name: "Madhvi Vipin", text: "Had wonderful trip organised by them . We enjoyed so much thankyou so much" },
    { name: "Aakash Kumar Maurya", text: "Rashid Khan is a good boy, the hotel is good and the driver is also good, everything is good" },
    { name: "Navin Sah", text: "Best tour and travel agency. Very good hospitality. Best service reasonable rates" },
  ],

  whatsappDefaultMessage: "Hello, I'd like help planning a Kashmir trip."
};

/* --------------------------------------------------------------------------
   2. Helpers
   -------------------------------------------------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const hasPhone = () => /^\+?\d{8,15}$/.test(CONFIG.phone || "");
const hasWhatsApp = () => /^\d{8,15}$/.test(CONFIG.whatsapp || "");

const STORAGE_KEY = "kl_attribution";

/** Push an event to the dataLayer (GTM) and, when configured, fire the matching gtag conversion. */
function track(event, params = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });

  // gtag fallback only when GTM is not used (avoids double counting)
  if (!CONFIG.gtmId && CONFIG.adsConversionId && typeof window.gtag === "function") {
    const map = { generate_lead: "lead", phone_call_click: "call", whatsapp_click: "whatsapp" };
    const label = CONFIG.adsLabels[map[event]];
    if (label) window.gtag("event", "conversion", { send_to: `${CONFIG.adsConversionId}/${label}` });
  }
}

/* --------------------------------------------------------------------------
   3. Tag loading (GTM preferred, gtag fallback)
   -------------------------------------------------------------------------- */
function loadTags() {
  window.dataLayer = window.dataLayer || [];
  // The Google tag in each page's <head> already loads GTM; never load it twice.
  if (CONFIG.gtmId && document.querySelector('script[src*="googletagmanager.com/gtm.js"]')) return;
  if (CONFIG.gtmId) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(CONFIG.gtmId)}`;
    document.head.appendChild(s);
  } else if (CONFIG.adsConversionId) {
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", CONFIG.adsConversionId, CONFIG.enhancedConversions ? { allow_enhanced_conversions: true } : {});
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(CONFIG.adsConversionId)}`;
    document.head.appendChild(s);
  }
}

/* Keep gclid / UTM parameters for the session so they travel with the lead. */
function captureAttribution() {
  const keys = ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
  const qs = new URLSearchParams(location.search);
  let stored = {};
  try { stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}"); } catch (e) { /* storage blocked */ }
  let changed = false;
  keys.forEach((k) => { if (qs.get(k)) { stored[k] = qs.get(k).slice(0, 200); changed = true; } });
  if (!stored.landing_page) { stored.landing_page = location.href.split("#")[0]; changed = true; }
  if (changed) { try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored)); } catch (e) { /* ignore */ } }
  return stored;
}
let attribution = {};

/* --------------------------------------------------------------------------
   4. Apply configuration to the page
   -------------------------------------------------------------------------- */
function applyConfig() {
  $$("[data-brand]").forEach((el) => { el.textContent = CONFIG.brandName; });
  $$("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  if (hasPhone()) {
    $$("[data-call]").forEach((a) => { a.href = `tel:${CONFIG.phone}`; });
    if (CONFIG.phoneDisplay) $$("[data-phone-display]").forEach((el) => { el.textContent = CONFIG.phoneDisplay; });
  }
  if (hasWhatsApp()) {
    $$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.package || ""); });
  }

  // Footer contact list
  const list = $("[data-contact-list]");
  if (list) {
    const items = [];
    items.push(hasPhone()
      ? `<li><a href="tel:${CONFIG.phone}" data-call data-location="footer">${escapeHtml(CONFIG.phoneDisplay || CONFIG.phone)}</a></li>`
      : `<li>Phone: +91 XXXXX XXXXX</li>`);
    items.push(hasWhatsApp()
      ? `<li><a href="${waLink("")}" data-wa data-location="footer" target="_blank" rel="noopener">WhatsApp us</a></li>`
      : `<li>WhatsApp: +91 XXXXX XXXXX</li>`);
    if (CONFIG.email) items.push(`<li><a href="mailto:${escapeHtml(CONFIG.email)}">${escapeHtml(CONFIG.email)}</a></li>`);
    const addr = CONFIG.address || {};
    const addrText = [addr.street, addr.city, addr.region, addr.postalCode].filter(Boolean).join(", ");
    items.push(`<li>${addrText ? escapeHtml(addrText) : "Office address: add in CONFIG"}</li>`);
    list.innerHTML = items.join("");
  }

  // Footer social links
  const socialBox = $("[data-social]");
  const s = CONFIG.social || {};
  if (socialBox && (s.facebook || s.instagram || CONFIG.googleReviewsUrl)) {
    const link = (href, icon, label) => `<a href="${escapeHtml(href)}" target="_blank" rel="noopener" aria-label="${label}"><svg width="20" height="20" aria-hidden="true"><use href="#${icon}"/></svg></a>`;
    socialBox.innerHTML = [
      s.facebook && link(s.facebook, "i-fb", `${CONFIG.brandName} on Facebook`),
      s.instagram && link(s.instagram, "i-ig", `${CONFIG.brandName} on Instagram`),
      CONFIG.googleReviewsUrl && link(CONFIG.googleReviewsUrl, "i-g", `${CONFIG.brandName} on Google`)
    ].filter(Boolean).join("");
    socialBox.hidden = false;
  }

  // Google rating badge in hero (only if supplied)
  const r = CONFIG.googleRating;
  if (r && r.value && r.count) {
    const badge = $("[data-hero-rating]");
    if (badge) {
      badge.innerHTML = `${starsHtml(r.value)}${Number(r.value).toFixed(1)} on Google (${Number(r.count)} reviews)`;
      badge.hidden = false;
    }
  }

  renderReviews();

  const missing = [];
  if (!hasPhone()) missing.push("phone");
  if (!hasWhatsApp()) missing.push("whatsapp");
  if (!CONFIG.enquiryEndpoint) missing.push("enquiryEndpoint");
  if (!CONFIG.gtmId && !CONFIG.adsConversionId) missing.push("gtmId");
  if (missing.length) console.warn(`[Kashmir landing page] Set these in js/script.js CONFIG before launch: ${missing.join(", ")}`);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function starsHtml(n) {
  const full = Math.max(0, Math.min(5, Math.round(Number(n) || 0)));
  return `<span class="stars" role="img" aria-label="${full} out of 5 stars">${'<svg width="16" height="16" aria-hidden="true"><use href="#i-star"/></svg>'.repeat(full)}</span>`;
}

function renderReviews() {
  const track_ = $("[data-reviews]");
  const link = $("[data-reviews-link]");
  const summary = $("[data-rating-summary]");
  if (!track_) return;

  if (CONFIG.googleReviewsUrl && link) { link.href = CONFIG.googleReviewsUrl; link.hidden = false; }
  const r = CONFIG.googleRating;
  if (r && r.value && r.count && summary) {
    summary.innerHTML = `${starsHtml(r.value)}<strong>${Number(r.value).toFixed(1)}</strong> from ${Number(r.count)} Google reviews`;
  }

  const reviews = Array.isArray(CONFIG.reviews) ? CONFIG.reviews.filter((x) => x && x.name && x.text) : [];
  if (reviews.length) {
    track_.innerHTML = reviews.map((rv, i) => `
      <article class="review" aria-roledescription="slide" aria-label="Review ${i + 1} of ${reviews.length}">
        <div class="review-top">
          <span class="review-avatar" aria-hidden="true">${escapeHtml(Array.from(rv.name.trim())[0].toUpperCase())}</span>
          <div class="review-who"><p class="review-name">${escapeHtml(rv.name)}</p>${rv.date ? `<p class="review-date">${escapeHtml(rv.date)}</p>` : ""}</div>
          ${rv.rating ? starsHtml(rv.rating) : ""}
        </div>
        <p class="review-text">${escapeHtml(rv.text)}</p>
        <p class="review-src"><svg width="14" height="14" aria-hidden="true"><use href="#i-g"/></svg>Posted on Google</p>
      </article>`).join("");
    initReviewSlider(track_);
    return;
  }

  // No genuine reviews supplied yet: show clearly-marked empty slots (never fabricated content).
  if (CONFIG.googleReviewsUrl) {
    track_.innerHTML = `<div class="review review--empty"><p>Read what travellers say about <strong>${escapeHtml(CONFIG.brandName)}</strong> on Google.</p></div>`;
  } else {
    track_.innerHTML = [1, 2, 3].map(() =>
      `<div class="review review--empty"><p><strong>Review slot.</strong> Add a genuine Google review to <code>CONFIG.reviews</code> in js/script.js.</p></div>`).join("");
  }
}

/* Review slider: arrow buttons + slow auto-advance.
   Auto-advance pauses on hover, focus, touch and when the section is off screen, and is off for reduced motion. */
function initReviewSlider(track) {
  const wrap = track.closest(".review-slider");
  const prev = wrap && $("[data-rev-prev]", wrap);
  const next = wrap && $("[data-rev-next]", wrap);
  if (!prev || !next) return;
  wrap.classList.add("is-ready");

  const step = () => {
    const card = track.querySelector(".review");
    const gap = parseFloat(getComputedStyle(track).columnGap) || 18;
    return card ? card.getBoundingClientRect().width + gap : track.clientWidth;
  };
  const atEnd = () => track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  const atStart = () => track.scrollLeft <= 4;
  const update = () => { prev.disabled = atStart(); next.disabled = atEnd(); };
  let holdUntil = 0;
  const hold = () => { holdUntil = Date.now() + 10000; };
  const go = (dir) => track.scrollBy({ left: dir * step(), behavior: "smooth" });

  prev.addEventListener("click", () => { go(-1); hold(); });
  next.addEventListener("click", () => { go(1); hold(); });
  track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  window.addEventListener("resize", update);
  update();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let paused = false, visible = false;
  wrap.addEventListener("mouseenter", () => { paused = true; });
  wrap.addEventListener("mouseleave", () => { paused = false; });
  wrap.addEventListener("focusin", () => { paused = true; });
  wrap.addEventListener("focusout", () => { paused = false; });
  track.addEventListener("touchstart", hold, { passive: true });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; }, { threshold: 0.3 }).observe(wrap);
  } else { visible = true; }
  setInterval(() => {
    if (paused || !visible || document.hidden || Date.now() < holdUntil) return;
    if (atEnd()) track.scrollTo({ left: 0, behavior: "smooth" }); else go(1);
  }, 5000);
}

/* --------------------------------------------------------------------------
   5. Structured data (TravelAgency + TouristTrip offers + FAQPage)
   Built from CONFIG and the visible page so the markup always matches what users see.
   -------------------------------------------------------------------------- */
function injectSchema() {
  const pageUrl = CONFIG.siteUrl || location.href.split("#")[0];
  const abs = (p) => { try { return new URL(p, pageUrl).href; } catch (e) { return p; } };

  const agency = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: CONFIG.brandName,
    url: pageUrl,
    image: abs("assets/images/og-kashmir.jpg"),
    logo: abs("assets/images/logo-512.png"),
    description: "Kashmir travel agency offering customized Kashmir tour packages, Srinagar, Gulmarg, Pahalgam, Sonmarg and Doodhpathri trips, and Dal Lake houseboat stays.",
    areaServed: { "@type": "Place", name: "Kashmir, India" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Kashmir Tour Packages",
      itemListElement: $$(".pkg").map((card) => ({
        "@type": "Offer",
        ...(card.dataset.price ? { price: card.dataset.price, priceCurrency: "INR" } : {}),
        itemOffered: {
          "@type": "TouristTrip",
          name: card.dataset.package,
          description: card.dataset.desc || undefined,
          url: `${pageUrl}#${card.id}`
        }
      }))
    }
  };
  if (hasPhone()) agency.telephone = CONFIG.phone;
  if (CONFIG.email) agency.email = CONFIG.email;
  if (CONFIG.legalName) agency.legalName = CONFIG.legalName;
  const sameAs = Object.values(CONFIG.social || {}).filter(Boolean);
  if (sameAs.length) agency.sameAs = sameAs;
  if (CONFIG.googleReviewsUrl) agency.hasMap = CONFIG.googleReviewsUrl;
  const a = CONFIG.address || {};
  if (a.city) {
    agency.address = { "@type": "PostalAddress", streetAddress: a.street || undefined, addressLocality: a.city, addressRegion: a.region || undefined, postalCode: a.postalCode || undefined, addressCountry: a.country || "IN" };
  }

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: $$(".acc-item").map((item) => ({
      "@type": "Question",
      name: $(".acc-btn", item).textContent.trim(),
      acceptedAnswer: { "@type": "Answer", text: $(".acc-panel", item).textContent.trim().replace(/\s+/g, " ") }
    }))
  };

  [agency, faq].forEach((obj) => {
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(obj);
    document.head.appendChild(s);
  });
}

/* --------------------------------------------------------------------------
   6. Header + navigation
   -------------------------------------------------------------------------- */
function initHeader() {
  const header = $(".site-header");
  const toggle = $(".nav-toggle");
  const nav = $("#site-nav");

  let ticking = false;
  const update = () => { header.classList.toggle("is-solid", window.scrollY > 40 || nav.classList.contains("is-open")); ticking = false; };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
    update();
  };
  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));

  // Highlight the nav link for the section in view
  const links = $$('a[href^="#"]', nav);
  const targets = links.map((a) => (a.getAttribute("href") === "#top" ? $(".hero") : $(a.getAttribute("href")))).filter(Boolean);
  if ("IntersectionObserver" in window && targets.length === links.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const idx = targets.indexOf(en.target);
        links.forEach((l, i) => l.classList.toggle("is-active", i === idx));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    targets.forEach((t) => io.observe(t));
  }
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setOpen(false)));
  // Tap on the dimmed page closes the menu
  document.addEventListener("click", (e) => {
    if (nav.classList.contains("is-open") && !nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); } });
}

/* --------------------------------------------------------------------------
   7. FAQ accordion (one open at a time)
   -------------------------------------------------------------------------- */
function initAccordion() {
  const acc = $("[data-accordion]");
  if (!acc) return;
  const buttons = $$(".acc-btn", acc);
  const setState = (btn, open) => {
    btn.setAttribute("aria-expanded", String(open));
    document.getElementById(btn.getAttribute("aria-controls")).hidden = !open;
  };
  buttons.forEach((btn, i) => {
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      buttons.forEach((b) => setState(b, false));
      setState(btn, open);
    });
    btn.addEventListener("keydown", (e) => {
      const idx = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: buttons.length - 1 }[e.key];
      if (idx === undefined) return;
      e.preventDefault();
      buttons[(idx + buttons.length) % buttons.length].focus();
    });
  });
  // Links inside answers that point to packages should land below the fixed header (handled by scroll-padding).
}

/* --------------------------------------------------------------------------
   8. Form setup (selects, date limits)
   -------------------------------------------------------------------------- */
const EXTRA_PACKAGES = ["Dal Lake Houseboat Stay", "Custom Kashmir Tour Package"];
const NOT_SURE = "Not sure yet, please suggest";

function packageNames() {
  const names = $$(".pkg").map((c) => c.dataset.package);
  EXTRA_PACKAGES.forEach((n) => { if (!names.includes(n)) names.push(n); });
  return names;
}

function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function initForms() {
  const names = packageNames();
  $$("select[data-packages]").forEach((sel) => {
    sel.innerHTML = `<option value="">Package</option>` +
      names.map((n) => `<option>${escapeHtml(n)}</option>`).join("") +
      `<option>${NOT_SURE}</option>`;
  });
  $$("select[data-travellers]").forEach((sel) => {
    let html = `<option value="">Travellers</option>`;
    for (let i = 1; i <= 10; i++) html += `<option value="${i}">${i} ${i === 1 ? "traveller" : "travellers"}</option>`;
    html += `<option value="10+">More than 10</option>`;
    sel.innerHTML = html;
  });
  // Date fields start as text so the "Travel Date" placeholder shows (as in the design),
  // then switch to the native date picker on focus.
  $$("input[data-date]").forEach((inp) => {
    const toDate = () => {
      if (inp.type === "date") return;
      inp.type = "date";
      inp.min = todayISO();
      try { if (typeof inp.showPicker === "function") inp.showPicker(); } catch (e) { /* needs a user gesture */ }
    };
    inp.addEventListener("focus", toDate);
    inp.addEventListener("pointerdown", toDate);
    inp.addEventListener("blur", () => { if (!inp.value) inp.type = "text"; });
  });

  $$("form.enquiry-form").forEach((form) => {
    form.addEventListener("submit", (e) => { e.preventDefault(); handleSubmit(form); });
    // Clear an error as soon as the field is corrected
    $$("input, select", form).forEach((el) => {
      const evt = el.tagName === "SELECT" || el.type === "date" ? "change" : "input";
      el.addEventListener(evt, () => { if (el.getAttribute("aria-invalid") === "true") validateField(el); });
      el.addEventListener("blur", () => { if (el.value) validateField(el); });
    });
  });
}

/* --------------------------------------------------------------------------
   9. Validation
   -------------------------------------------------------------------------- */
function normalizePhone(raw) {
  let v = String(raw || "").trim().replace(/[\s\-().]/g, "");
  if (v.startsWith("00")) v = "+" + v.slice(2);
  const digits = v.replace(/\D/g, "");
  if (!v.startsWith("+")) {
    if (digits.length === 10 && /^[6-9]/.test(digits)) return "+91" + digits;           // Indian mobile
    if (digits.length === 11 && digits.startsWith("0") && /^[6-9]/.test(digits[1])) return "+91" + digits.slice(1);
    if (digits.length === 12 && digits.startsWith("91")) return "+" + digits;
  }
  return "+" + digits;
}

function phoneIsValid(raw) {
  const v = String(raw || "").trim();
  if (!/^[+\d\s\-().]+$/.test(v)) return false;
  const n = normalizePhone(v);
  if (n.startsWith("+91")) return /^\+91[6-9]\d{9}$/.test(n);
  return /^\+\d{8,15}$/.test(n);
}

function validateField(el) {
  const v = el.value.trim();
  let msg = "";
  switch (el.name) {
    case "name":
      if (!v) msg = "Enter your full name.";
      else if (v.length < 2 || !/[\p{L}]/u.test(v)) msg = "Enter a valid name.";
      break;
    case "phone":
      if (!v) msg = "Enter your mobile number.";
      else if (!phoneIsValid(v)) msg = "Enter a valid mobile number, e.g. 98765 43210 or +44 7700 900123.";
      break;
    case "travel_date":
      if (!v) msg = "Choose your travel date.";
      else if (v < todayISO()) msg = "Choose a date from today onwards.";
      break;
    case "travellers":
      if (!v) msg = "Select the number of travellers.";
      break;
    case "package":
      if (!v) msg = "Select a package.";
      break;
    default:
      return true;
  }
  const err = document.getElementById(`${el.id}-err`);
  if (err) err.textContent = msg;
  el.setAttribute("aria-invalid", msg ? "true" : "false");
  if (err) { if (msg) el.setAttribute("aria-describedby", err.id); else el.removeAttribute("aria-describedby"); }
  return !msg;
}

function validateForm(form) {
  let firstInvalid = null;
  $$("input[name]:not([name='company']), select[name]", form).forEach((el) => {
    if (!validateField(el) && !firstInvalid) firstInvalid = el;
  });
  if (firstInvalid) firstInvalid.focus();
  return !firstInvalid;
}

function readForm(form) {
  const fd = new FormData(form);
  return {
    name: String(fd.get("name") || "").trim(),
    phone: normalizePhone(fd.get("phone")),
    travel_date: String(fd.get("travel_date") || ""),
    travellers: String(fd.get("travellers") || ""),
    package: String(fd.get("package") || ""),
    company: String(fd.get("company") || "") // honeypot
  };
}

/* --------------------------------------------------------------------------
   10. WhatsApp
   -------------------------------------------------------------------------- */
function formatDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function waMessage(pkg, details) {
  const lines = [];
  if (pkg && pkg !== NOT_SURE) lines.push(`Hello, I'm interested in the ${pkg}. Please share the itinerary and price.`);
  else lines.push(CONFIG.whatsappDefaultMessage);
  if (details) {
    if (details.name) lines.push(`Name: ${details.name}`);
    if (details.travel_date) lines.push(`Travel date: ${formatDate(details.travel_date)}`);
    if (details.travellers) lines.push(`Travellers: ${details.travellers}`);
  }
  return lines.join("\n");
}

function waLink(pkg, details) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(waMessage(pkg, details))}`;
}

/* --------------------------------------------------------------------------
   11. Modal
   -------------------------------------------------------------------------- */
const modal = $("#enquiry-modal");
let lastFocus = null;

function showView(name) {
  $$(".modal-view", modal).forEach((v) => { v.hidden = v.dataset.view !== name; });
}

function openModal(pkg, opts = {}) {
  if (!modal) return;
  lastFocus = document.activeElement;
  const form = $("form", modal);
  if (opts.view && opts.view !== "form") {
    showView(opts.view);
  } else {
    showView("form");
    const status = $(".form-status", form);
    status.textContent = ""; status.className = "form-status";
    const sel = $("#m-pkg");
    sel.value = pkg && packageNames().includes(pkg) ? pkg : "";
    $("#modal-title").textContent = !pkg ? "Plan your Kashmir trip"
      : opts.intent === "itinerary" ? `Get the itinerary: ${pkg}`
      : `Get a quote: ${pkg}`;
    $("#modal-desc").textContent = pkg === "Dal Lake Houseboat Stay"
      ? "Share your dates and we'll confirm houseboat availability and price."
      : "Get the itinerary and package price for your trip.";
  }
  document.body.classList.add("modal-open");
  if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
  // Focus the first empty field (package is pre-filled)
  requestAnimationFrame(() => {
    if (opts.view && opts.view !== "form") { $(`[data-view="${opts.view}"]`, modal).focus(); return; }
    // Phones: do not pop the keyboard open straight away; let the visitor see the whole form first
    if (window.matchMedia("(pointer: coarse)").matches) { $(".modal-card", modal).focus({ preventScroll: true }); return; }
    const first = $$("input[name]:not([name='company']), select[name]", form).find((el) => !el.value);
    (first || $("#m-name")).focus();
  });
}

/* Phones: keep the popup above the on-screen keyboard.
   visualViewport shrinks when the keyboard opens; lift the sheet by that amount and limit its height. */
function initKeyboardAwareModal() {
  const vv = window.visualViewport;
  if (!modal || !vv) return;
  let raf = 0, lastKb = -1;
  const apply = () => {
    raf = 0;
    const kb = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
    // Address-bar show/hide changes the height by under ~120px: ignore it, so the popup stays still.
    const open = kb > 120;
    const next = open ? kb : 0;
    if (next === lastKb) return;
    lastKb = next;
    if (open) {
      modal.style.setProperty("--kb", kb + "px");
      modal.style.setProperty("--vvh", Math.round(vv.height) + "px");
    } else {
      modal.style.removeProperty("--kb");
      modal.style.removeProperty("--vvh");
    }
  };
  const fit = () => { if (!raf) raf = requestAnimationFrame(apply); };
  vv.addEventListener("resize", fit);
  fit();
  modal.addEventListener("focusin", (e) => {
    if (!e.target.matches("input, select, textarea")) return;
    setTimeout(() => { fit(); e.target.scrollIntoView({ block: "center", behavior: "smooth" }); }, 300);
  });
}

function closeModal() {
  if (!modal || !modal.open) return;
  if (typeof modal.close === "function") modal.close(); else modal.removeAttribute("open");
}

function initModal() {
  if (!modal) return;
  modal.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  });
  // Close on backdrop (outside) click: the dialog element itself receives clicks on the backdrop
  modal.addEventListener("click", (e) => {
    if (e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) closeModal();
  });
  $$("[data-close]", modal).forEach((b) => b.addEventListener("click", closeModal));
  // Escape is handled natively by <dialog>; fallback for browsers without it:
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.hasAttribute("open") && typeof modal.showModal !== "function") closeModal(); });
}

/* --------------------------------------------------------------------------
   12. Click handling (delegated): calls, WhatsApp, enquiry buttons
   -------------------------------------------------------------------------- */
function initClicks() {
  document.addEventListener("click", (e) => {
    const call = e.target.closest("[data-call]");
    if (call) {
      if (!hasPhone()) {
        e.preventDefault();
        console.warn("[Kashmir landing page] CONFIG.phone is not set — opening the enquiry form instead.");
        openModal("");
        return;
      }
      call.href = `tel:${CONFIG.phone}`;
      track("phone_call_click", { click_location: call.dataset.location || "unknown", package_name: call.dataset.package || "" });
      return;
    }

    const wa = e.target.closest("[data-wa]");
    if (wa) {
      let pkg = wa.dataset.package || "";
      let details = null;
      if (wa.hasAttribute("data-wa-fallback") && fallbackData) {
        pkg = fallbackData.package || pkg;
        details = fallbackData;
      } else if (wa.hasAttribute("data-wa-from-form")) {
        const data = readForm($("form", modal));
        pkg = data.package || pkg;
        details = data;
      }
      if (!hasWhatsApp()) {
        e.preventDefault();
        console.warn("[Kashmir landing page] CONFIG.whatsapp is not set — WhatsApp links are disabled.");
        if (!modal.open) openModal(pkg);
        return;
      }
      wa.href = waLink(pkg, details); // set before the browser follows the link
      track("whatsapp_click", { click_location: wa.dataset.location || "unknown", package_name: pkg });
      return;
    }

    const enq = e.target.closest("[data-enquire]");
    if (enq) {
      e.preventDefault();
      const pkg = enq.dataset.enquire || "";
      if (enq.hasAttribute("data-houseboat")) {
        track("houseboat_inquiry", { click_location: enq.dataset.location || "houseboat", package_name: pkg });
      } else if (pkg) {
        track("package_inquiry_click", { click_location: enq.dataset.location || "unknown", package_name: pkg, cta: enq.dataset.intent === "itinerary" ? "itinerary" : "get_quote" });
      }
      openModal(pkg, { intent: enq.dataset.intent || "" });
    }
  });
}

/* --------------------------------------------------------------------------
   13. Submission
   -------------------------------------------------------------------------- */
function setStatus(form, html, kind) {
  const el = $(".form-status", form);
  el.className = `form-status${kind ? ` is-${kind}` : ""}`;
  el.innerHTML = html;
}

/* Popup shown when the enquiry could not be saved online (no endpoint yet, or the request failed).
   It never claims the enquiry was received: it hands the visitor's details to WhatsApp / Call instead. */
let fallbackData = null;
function showFallback(form, data, reason) {
  fallbackData = data;
  const view = $('[data-view="fallback"]', modal);
  $("[data-fb-title]", view).textContent = reason === "failed" ? "We couldn't send it online" : "Almost done!";
  $("[data-fb-text]", view).textContent = reason === "failed"
    ? "Please send your details on WhatsApp or call us, and we'll plan your trip."
    : "Tap WhatsApp to send these details to us, or call us directly.";
  const rows = [["Name", data.name], ["Mobile", data.phone], ["Travellers", data.travellers], ["Package", data.package]].filter(([, v]) => v);
  $("[data-fb-summary]", view).innerHTML = rows.map(([k, v]) => `<li><span>${k}</span><strong>${escapeHtml(v)}</strong></li>`).join("");
  if (form.closest("#enquiry-modal")) { showView("fallback"); view.focus(); }
  else openModal(data.package, { view: "fallback" });
}

function formIsEmpty(form) {
  return $$("input[name]:not([name='company']), select[name]", form).every((el) => !el.value.trim());
}

async function handleSubmit(form) {
  const btn = $('button[type="submit"]', form);
  if (btn.disabled) return;
  setStatus(form, "", "");
  // Hero form clicked with nothing filled in: open the enquiry popup instead of showing errors
  if (!form.closest("#enquiry-modal") && formIsEmpty(form)) { openModal(""); return; }
  if (!validateForm(form)) return;

  const data = readForm(form);
  const location_ = form.dataset.formLocation || "unknown";

  // Honeypot: bots fill hidden fields. Pretend nothing happened; no lead, no conversion.
  if (data.company) { form.reset(); return; }

  if (!CONFIG.enquiryEndpoint) {
    console.warn("[Kashmir landing page] CONFIG.enquiryEndpoint is empty — enquiry NOT saved, no lead event fired.");
    showFallback(form, data, "not_connected");
    return;
  }

  const payload = {
    ...data,
    company: undefined,
    travel_date_readable: formatDate(data.travel_date),
    form_location: location_,
    page_url: location.href.split("#")[0],
    referrer: document.referrer || "",
    submitted_at: new Date().toISOString(),
    ...attribution
  };
  delete payload.company;
  if (!payload.travel_date) { delete payload.travel_date; delete payload.travel_date_readable; }
  if (/formsubmit\.co/.test(CONFIG.enquiryEndpoint)) {
    // Email formatting options for FormSubmit
    payload._subject = `New Kashmir enquiry: ${data.name} (${data.package || "package not chosen"})`;
    payload._template = "table";
    payload._captcha = "false";
  }

  const original = btn.innerHTML;
  let redirecting = false;
  btn.disabled = true;
  btn.textContent = "Sending…";

  const ctrl = typeof AbortController === "function" ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), CONFIG.requestTimeoutMs) : null;

  try {
    let body, headers = {};
    if (CONFIG.enquiryEndpointMode === "form") {
      body = new URLSearchParams(Object.entries(payload).map(([k, v]) => [k, v == null ? "" : String(v)]));
    } else if (CONFIG.enquiryEndpointMode === "text") {
      body = JSON.stringify(payload);
      headers["Content-Type"] = "text/plain;charset=utf-8";
    } else {
      body = JSON.stringify(payload);
      headers["Content-Type"] = "application/json";
      headers["Accept"] = "application/json";
    }

    const res = await fetch(CONFIG.enquiryEndpoint, { method: "POST", headers, body, signal: ctrl ? ctrl.signal : undefined });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    // A JSON body with { success: false } or { ok: false } is treated as a failure
    let json = null;
    try { json = await res.clone().json(); } catch (e) { /* non-JSON 2xx is fine */ }
    if (json && (json.success === false || json.success === "false" || json.ok === false)) throw new Error(json.message || "Rejected by server");

    /* ---- SUCCESS: the only place a lead conversion fires ---- */
    const leadEvent = {
      form_location: location_,
      package_name: data.package,
      travellers: data.travellers,
      lead_id: (json && (json.id || json.lead_id)) || undefined
    };
    if (CONFIG.enhancedConversions) leadEvent.user_data = { phone_number: data.phone };

    if (CONFIG.thankYouUrl) {
      // Hand the summary to the thank-you page (same tab, cleared when the tab closes)
      try {
        sessionStorage.setItem("hp_lead", JSON.stringify({
          name: data.name, phone: data.phone, travellers: data.travellers,
          package: data.package === NOT_SURE ? "" : data.package
        }));
      } catch (e) { /* private mode: the thank-you page shows its generic text */ }
      // Redirect once GTM has sent the conversion tags, or after 1.2 s at the latest
      let gone = false;
      const go = () => { if (!gone) { gone = true; location.href = CONFIG.thankYouUrl; } };
      track("generate_lead", { ...leadEvent, eventCallback: go, eventTimeout: 1200 });
      setTimeout(go, CONFIG.gtmId ? 1200 : 150);
      btn.textContent = "Sent! Redirecting…";
      redirecting = true;
      return;
    }

    track("generate_lead", leadEvent);
    form.reset();
    $$("input[data-date]", form).forEach((inp) => { inp.type = "text"; });
    $$("[aria-invalid]", form).forEach((el) => el.removeAttribute("aria-invalid"));
    $("[data-success-pkg]").textContent = data.package === NOT_SURE ? "Kashmir trip" : data.package;
    $("[data-success-phone]").textContent = data.phone;
    if (form.closest("#enquiry-modal")) { showView("success"); $('[data-view="success"]', modal).focus(); }
    else openModal(data.package, { view: "success" });
  } catch (err) {
    console.error("[Kashmir landing page] Enquiry failed:", err);
    showFallback(form, data, "failed");
  } finally {
    if (timer) clearTimeout(timer);
    if (!redirecting) { btn.disabled = false; btn.innerHTML = original; }
  }
}

/* --------------------------------------------------------------------------
   14. Init
   -------------------------------------------------------------------------- */
function init() {
  attribution = captureAttribution();
  loadTags();
  applyConfig();
  initHeader();
  initAccordion();
  initForms();
  initModal();
  initKeyboardAwareModal();
  initClicks();
  injectSchema();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
