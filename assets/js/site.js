/* ==========================================================================
   LEGIFORCE — Script principal (header/footer, panier, UI)
   ========================================================================== */

const STORE = "LEGIFORCE";
const CART_KEY = "legiforce_cart";
const FAV_KEY = "legiforce_fav";
const ACCENT_KEY = "legiforce_accent";

/* ----------  Palettes d'accent (sélecteur navbar, aperçu en direct)  ---------- */
const ACCENT_DEFAULT = "#7d63b8";
const PALETTES = [
  { name: "Corail", hex: "#e8836a" },
  { name: "Rose", hex: "#e8729a" },
  { name: "Vieux rose", hex: "#a85a78" },
  { name: "Rouge", hex: "#d1495b" },
  { name: "Lavande", hex: "#6f5cc4" },
  { name: "Glycine (défaut)", hex: "#7d63b8" },
  { name: "Mauve", hex: "#8a5fa3" },
  { name: "Prune", hex: "#8a4f7d" },
  { name: "Aubergine", hex: "#6d4b73" },
  { name: "Periwinkle", hex: "#5f6cc0" },
  { name: "Indigo doux", hex: "#5d5bb0" },
  { name: "Bleu nuit", hex: "#3a6ea5" },
  { name: "Émeraude", hex: "#2f9e80" },
  { name: "Olive", hex: "#7a8450" },
  { name: "Ambre", hex: "#d99a3a" },
  { name: "Encre", hex: "#14110d" }
];
function savedAccent() { try { return localStorage.getItem(ACCENT_KEY); } catch { return null; } }
function applyAccent(hex) { if (hex) document.documentElement.style.setProperty("--accent", hex); }
applyAccent(savedAccent());   // applique la couleur choisie au plus tôt (évite le flash)

/* ----------  Icônes SVG (jeu fin, traits 1.5, bouts arrondis)  ---------- */
const ICON = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.3-4.3"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z"/></svg>',
  heartFill: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  burger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.5 6 10.5a6 6 0 0 1-12 0C6 9.5 12 3 12 3Z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 7h12v10H2z"/><path d="M14 10h4l4 4v3h-8z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v4h-4"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v6c0 4.5 3 7.5 7 8.5 4-1 7-4 7-8.5V6Z"/><path d="m9 12 2 2 4-4"/></svg>',
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20c0-9 7-15 16-15 0 9-6 16-15 16-1 0-1-1-1-1Z"/><path d="M9 15c3-3 6-4 9-5"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.336 3.608 1.311.975.975 1.249 2.242 1.311 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.336 2.633-1.311 3.608-.975.975-2.242 1.249-3.608 1.311-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.336-3.608-1.311-.975-.975-1.249-2.242-1.311-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.336-2.633 1.311-3.608.975-.975 2.242-1.249 3.608-1.311 1.266-.058 1.646-.07 4.85-.07M12 0C8.741 0 8.332.014 7.052.072 5.197.157 3.355.673 2.014 2.014.673 3.355.157 5.197.072 7.052.014 8.332 0 8.741 0 12s.014 3.668.072 4.948c.085 1.855.601 3.697 1.942 5.038 1.341 1.341 3.183 1.857 5.038 1.942C8.332 23.986 8.741 24 12 24s3.668-.014 4.948-.072c1.855-.085 3.697-.601 5.038-1.942 1.341-1.341 1.857-3.183 1.942-5.038.058-1.28.072-1.689.072-4.948s-.014-3.668-.072-4.948c-.085-1.855-.601-3.697-1.942-5.038C20.645.673 18.803.157 16.948.072 15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.08-.14 1.62.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
  snapchat: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.404.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.78-1.707-.884-.314-.06-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z"/></svg>',
  pinterest: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M9.5 20c-.3-1.3-.2-2.6.1-3.8l1.4-5.9s-.3-.7-.3-1.7c0-1.6.9-2.8 2.1-2.8 1 0 1.5.7 1.5 1.6 0 1-.6 2.5-1 3.8-.3 1.1.6 2 1.7 2 2 0 3.4-2.6 3.4-5.6 0-2.3-1.6-4-4.4-4a5 5 0 0 0-5.2 5c0 1 .4 1.9.9 2.4"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M17.5 3h3l-7 8 8.2 10h-6.4l-5-6.2L4.5 21H1.5l7.5-8.6L1.2 3h6.6l4.5 5.7L17.5 3zm-1.1 16h1.7L7.7 4.8H5.9z"/></svg>',
  google: '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#4285F4" d="M22.5 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2-1.9 3.3-4.7 3.3-7.9z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2.1v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.7 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.7l3.1-3.1A11 11 0 0 0 2.1 7.1l3.6 2.8C6.6 7.3 9.1 5.4 12 5.4z"/></svg>',
  apple: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M16 13c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.8-3.5.8s-1.8-.8-3-.8C6.6 7.7 5 8.6 4.2 10c-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.7 2.5 3 2.4 1.2-.05 1.6-.8 3.1-.8s1.8.8 3 .75c1.3 0 2.1-1.2 2.9-2.4.6-.9.9-1.4 1.3-2.4-3.4-1.3-3.7-5.1-.9-6.35-.6-.95-1.5-.95-1.8-.95zM14 6.3c.7-.8 1.1-2 1-3.3-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.5 2.9-1.2z"/></svg>'
};

/* ----------  Helpers  ---------- */
function $(s, c = document) { return c.querySelector(s); }
function $$(s, c = document) { return [...c.querySelectorAll(s)]; }
function euro(n) { return n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €"; }
function stars(r) { const f = Math.round(r); return "★".repeat(f) + "☆".repeat(5 - f); }

/* ----------  Panier (localStorage)  ---------- */
function getCart() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; } }
function saveCart(c) { localStorage.setItem(CART_KEY, JSON.stringify(c)); updateBadges(); }
function cartCount() { return getCart().reduce((s, i) => s + i.qty, 0); }
function cartSubtotal() {
  return getCart().reduce((s, i) => {
    const p = getProduct(i.id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);
}
function addToCart(id, opts = {}) {
  const cart = getCart();
  const size = opts.size || null;
  const color = opts.color || null;
  const qty = opts.qty || 1;
  const key = id + "|" + (size || "") + "|" + (color || "");
  const existing = cart.find(i => i.key === key);
  if (existing) existing.qty += qty;
  else cart.push({ key, id, size, color, qty });
  saveCart(cart);
  const p = getProduct(id);
  toast(`${p ? p.name : "Article"} ajouté au panier`, "Voir le panier", "panier.html");
}
function removeFromCart(key) { saveCart(getCart().filter(i => i.key !== key)); }
function setQty(key, qty) {
  const cart = getCart();
  const it = cart.find(i => i.key === key);
  if (it) { it.qty = Math.max(1, qty); saveCart(cart); }
}

/* ----------  Favoris  ---------- */
function getFavs() { try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch { return []; } }
function toggleFav(id) {
  let f = getFavs();
  if (f.includes(id)) f = f.filter(x => x !== id);
  else { f.push(id); toast("Ajouté à vos favoris ♥"); }
  localStorage.setItem(FAV_KEY, JSON.stringify(f));
  updateBadges();
  return f.includes(id);
}

/* ----------  Badges  ---------- */
function updateBadges() {
  const n = cartCount();
  $$("[data-cart-badge]").forEach(b => {
    b.textContent = n;
    b.classList.toggle("is-visible", n > 0);
  });
  const fn = getFavs().length;
  $$("[data-fav-badge]").forEach(b => {
    b.textContent = fn;
    b.classList.toggle("is-visible", fn > 0);
  });
}

/* ----------  Toast  ---------- */
function toast(msg, linkText, linkHref) {
  let wrap = $(".toast-wrap");
  if (!wrap) { wrap = document.createElement("div"); wrap.className = "toast-wrap"; document.body.appendChild(wrap); }
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = `${ICON.check}<span>${msg}</span>` + (linkText ? `<a href="${linkHref}">${linkText}</a>` : "");
  wrap.appendChild(t);
  requestAnimationFrame(() => t.classList.add("is-visible"));
  setTimeout(() => { t.classList.remove("is-visible"); setTimeout(() => t.remove(), 500); }, 3200);
}

/* ----------  Carte produit (HTML)  ---------- */
function productCard(p) {
  const fav = getFavs().includes(p.id);
  const badgeClass = p.badge === "Promo" ? "is-sale" : (p.badge === "Nouveau" ? "is-new" : "");
  const swatches = p.colors.map(c => `<span class="swatch" style="background:${c.hex}" title="${c.name}"></span>`).join("");
  const priceHtml = p.oldPrice
    ? `<span class="old">${euro(p.oldPrice)}</span><span class="now is-sale">${euro(p.price)}</span>`
    : `<span class="now">${euro(p.price)}</span>`;
  return `
  <article class="card reveal" data-id="${p.id}">
    <div class="card__media">
      ${p.badge ? `<span class="card__badge ${badgeClass}">${p.badge}</span>` : ""}
      <button class="card__fav ${fav ? "is-active" : ""}" data-fav="${p.id}" aria-label="Ajouter aux favoris">${fav ? ICON.heartFill : ICON.heart}</button>
      <a href="produit.html?id=${p.id}" aria-label="${p.name}">
        <img src="${p.images[0]}" alt="${p.name}" loading="lazy">
      </a>
      <div class="card__quick">
        <button class="btn btn--light btn--block btn--sm" data-add="${p.id}">Ajout rapide</button>
      </div>
    </div>
    <div class="card__body">
      <span class="card__cat">${p.cat}</span>
      <h3 class="card__title"><a href="produit.html?id=${p.id}">${p.name}</a></h3>
      <div class="card__swatches">${swatches}</div>
      <div class="card__foot">
        <div class="price">${priceHtml}</div>
        <span class="stars" title="${p.rating}/5">${stars(p.rating)}</span>
      </div>
    </div>
  </article>`;
}

function renderProducts(target, list) {
  const el = typeof target === "string" ? $(target) : target;
  if (!el) return;
  el.innerHTML = list.map(productCard).join("");
  bindCardActions(el);
  observeReveal(el);
}

function bindCardActions(scope = document) {
  $$("[data-add]", scope).forEach(b => b.addEventListener("click", e => {
    e.preventDefault();
    const p = getProduct(b.dataset.add);
    addToCart(p.id, { size: p.sizes[0], color: p.colors[0].name });
  }));
  $$("[data-fav]", scope).forEach(b => b.addEventListener("click", e => {
    e.preventDefault();
    const active = toggleFav(b.dataset.fav);
    b.classList.toggle("is-active", active);
    b.innerHTML = active ? ICON.heartFill : ICON.heart;
  }));
}

/* ----------  Header & Footer  ---------- */
const NAV = [
  { label: "Accueil", href: "index.html" },
  { label: "Boutique", href: "boutique.html" },
  { label: "Collections", href: "collections.html" },
  { label: "Contact", href: "contact.html" }
];

function buildHeader(active) {
  const links = NAV.map(n => `<a href="${n.href}" class="${n.href === active ? "is-active" : ""}">${n.label}</a>`).join("");
  return `
  <div class="announce">
    <div class="track">
      <span><b>Livraison offerte</b> dès 80€ &nbsp;✦&nbsp; <b>-10%</b> avec le code <b>STREET10</b> &nbsp;✦&nbsp; Retours gratuits sous 30 jours &nbsp;✦&nbsp; Paiement en 3x sans frais</span>
      <span aria-hidden="true"><b>Livraison offerte</b> dès 80€ &nbsp;✦&nbsp; <b>-10%</b> avec le code <b>STREET10</b> &nbsp;✦&nbsp; Retours gratuits sous 30 jours &nbsp;✦&nbsp; Paiement en 3x sans frais</span>
    </div>
  </div>
  <header class="header" id="siteHeader">
    <div class="container header__inner">
      <a href="index.html" class="brand">LEGIFORCE<span class="dot">.</span></a>
      <nav class="nav">${links}</nav>
      <div class="header__actions">
        <button class="icon-btn desktop-only" aria-label="Rechercher" data-search-open>${ICON.search}</button>
        <button class="icon-btn" aria-label="Couleur du site" title="Couleur du site" data-theme-open>${ICON.palette}</button>
        <a href="compte.html" class="icon-btn" aria-label="Mon compte">${ICON.user}</a>
        <a href="favoris.html" class="icon-btn" aria-label="Favoris" title="Favoris" style="position:relative" data-favlink>
          ${ICON.heart}<span class="cart-badge" data-fav-badge>0</span>
        </a>
        <a href="panier.html" class="icon-btn" aria-label="Panier">${ICON.bag}<span class="cart-badge" data-cart-badge>0</span></a>
        <button class="icon-btn burger" aria-label="Menu" data-menu-open>${ICON.burger}</button>
      </div>
    </div>
  </header>
  <div class="mobile-menu" id="mobileMenu">
    <div class="mobile-menu__top">
      <span class="brand">LEGIFORCE<span class="dot">.</span></span>
      <button class="icon-btn" aria-label="Fermer" data-menu-close>${ICON.close}</button>
    </div>
    <nav>${NAV.map(n => `<a href="${n.href}">${n.label}</a>`).join("")}</nav>
    <div class="mobile-menu__social">
      <a href="#" class="soc soc--tiktok" aria-label="TikTok">${ICON.tiktok}</a>
      <a href="#" class="soc soc--snapchat" aria-label="Snapchat">${ICON.snapchat}</a>
      <a href="#" class="soc soc--instagram" aria-label="Instagram">${ICON.ig}</a>
    </div>
    <div class="mobile-menu__foot">
      <a href="compte.html" class="btn btn--ghost btn--block">Mon compte</a>
      <a href="panier.html" class="btn btn--block">Mon panier</a>
    </div>
  </div>`;
}

function buildFooter() {
  const y = new Date().getFullYear();
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer__cols">
        <nav class="footer__col">
          <h5>Boutique</h5>
          <ul>
            <li><a href="boutique.html">Tous les produits</a></li>
            <li><a href="collections.html">Collections</a></li>
            <li><a href="boutique.html?sort=new">Nouveautés</a></li>
          </ul>
        </nav>
        <nav class="footer__col">
          <h5>Aide</h5>
          <ul>
            <li><a href="contact.html">Nous contacter</a></li>
            <li><a href="cgv.html">Livraison & retours</a></li>
            <li><a href="contact.html#faq">FAQ</a></li>
          </ul>
        </nav>
        <nav class="footer__col">
          <h5>La maison</h5>
          <ul>
            <li><a href="la-maison.html">Notre histoire</a></li>
            <li><a href="mentions-legales.html">Mentions légales</a></li>
            <li><a href="cgv.html">Conditions de vente</a></li>
            <li><a href="confidentialite.html">Confidentialité</a></li>
          </ul>
        </nav>
        <nav class="footer__col">
          <h5>Compte</h5>
          <ul>
            <li><a href="compte.html">Se connecter</a></li>
            <li><a href="panier.html">Mon panier</a></li>
            <li><a href="favoris.html">Mes favoris</a></li>
          </ul>
        </nav>
      </div>
      <div class="footer__base">
        <a href="index.html" class="brand">LEGIFORCE<span class="dot">.</span></a>
        <div class="footer__social">
          <a href="#" class="soc soc--tiktok" aria-label="TikTok">${ICON.tiktok}</a>
          <a href="#" class="soc soc--snapchat" aria-label="Snapchat">${ICON.snapchat}</a>
          <a href="#" class="soc soc--instagram" aria-label="Instagram">${ICON.ig}</a>
        </div>
        <span class="footer__copy">© ${y} LEGIFORCE · Paris</span>
      </div>
    </div>
  </footer>`;
}

function mountChrome(active) {
  const h = $("#site-header");
  const f = $("#site-footer");
  if (h) h.innerHTML = buildHeader(active);
  if (f) f.innerHTML = buildFooter();
  bindChrome();
  updateBadges();
}

function bindChrome() {
  const menu = $("#mobileMenu");
  $$("[data-menu-open]").forEach(b => b.addEventListener("click", () => menu.classList.add("is-open")));
  $$("[data-menu-close]").forEach(b => b.addEventListener("click", () => menu.classList.remove("is-open")));
  $$("#mobileMenu nav a").forEach(a => a.addEventListener("click", () => menu.classList.remove("is-open")));

  const header = $("#siteHeader");
  const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll); onScroll();

  $$("[data-search-open]").forEach(b => b.addEventListener("click", () => {
    const q = prompt("Que recherchez-vous ?");
    if (q) location.href = "boutique.html?q=" + encodeURIComponent(q);
  }));

  bindThemePicker();
}

/* ----------  Sélecteur de couleur d'accent (aperçu en direct)  ---------- */
function bindThemePicker() {
  let pop = $(".theme-pop");
  if (!pop) {
    pop = document.createElement("div");
    pop.className = "theme-pop";
    pop.innerHTML = `<h4>Couleur du site</h4>
      <div class="theme-grid">
        ${PALETTES.map(p => `<button class="theme-sw" type="button" data-accent="${p.hex}" title="${p.name}" aria-label="${p.name}" style="background:${p.hex}"></button>`).join("")}
      </div>
      <p class="theme-note">Aperçu en direct · mémorisé sur cet appareil</p>`;
    document.body.appendChild(pop);

    const markActive = () => {
      const cur = (savedAccent() || ACCENT_DEFAULT).toLowerCase();
      $$(".theme-sw", pop).forEach(s => s.classList.toggle("is-active", s.dataset.accent.toLowerCase() === cur));
    };
    markActive();
    $$(".theme-sw", pop).forEach(s => s.addEventListener("click", () => {
      applyAccent(s.dataset.accent);
      try { localStorage.setItem(ACCENT_KEY, s.dataset.accent); } catch {}
      markActive();
    }));
    // Fermer si clic en dehors
    document.addEventListener("click", e => {
      if (pop.classList.contains("is-open") && !pop.contains(e.target) && !e.target.closest("[data-theme-open]")) {
        pop.classList.remove("is-open");
      }
    });
  }
  $$("[data-theme-open]").forEach(b => b.addEventListener("click", e => {
    e.stopPropagation();
    pop.classList.toggle("is-open");
  }));
}

/* ----------  Reveal au scroll  ---------- */
let revealObserver;
function observeReveal(scope = document) {
  if (!("IntersectionObserver" in window)) { $$(".reveal", scope).forEach(e => e.classList.add("is-in")); return; }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); revealObserver.unobserve(e.target); } });
    }, { threshold: 0.12 });
  }
  $$(".reveal", scope).forEach(e => revealObserver.observe(e));
}

/* ----------  Newsletter / fake forms  ---------- */
function bindFakeForms() {
  $$("[data-newsletter]").forEach(f => f.addEventListener("submit", e => {
    e.preventDefault();
    f.reset();
    toast("Merci ! Votre code STREET10 arrive par e-mail ✦");
  }));
}

/* ----------  Init  ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const active = document.body.dataset.page || "";
  mountChrome(active);
  observeReveal();
  bindFakeForms();
  bindCardActions();
});
