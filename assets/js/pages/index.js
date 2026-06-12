/* Page d'accueil — univers, best-sellers, nouveautés, galerie lookbook */

// Icônes des features
const featMap = { truck: ICON.truck, refresh: ICON.refresh, shield: ICON.shield, leaf: ICON.leaf };
$$("[data-icon]").forEach(s => s.outerHTML = featMap[s.dataset.icon] || "");

// Collections (univers)
$("#homeCollections").innerHTML = COLLECTIONS.map(c => `
  <a class="cat-card reveal" href="collections.html#${c.slug}">
    <img src="${c.image}" alt="${c.name}" loading="lazy" decoding="async">
    <div class="cat-card__body">
      <h3>${c.name}</h3>
      <span>${c.count} pièces · ${c.tagline} →</span>
    </div>
  </a>`).join("");

// Best-sellers (carrousel)
const best = PRODUCTS.filter(p => p.badge === "Bestseller").slice(0, 10);
renderProducts("#homeBestsellers", best.length ? best : PRODUCTS.slice(0, 8));

// Nouveautés (carrousel)
const news = PRODUCTS.filter(p => p.new).slice(0, 10);
renderProducts("#homeNew", news.length ? news : PRODUCTS.slice(4, 12));

// Galerie lookbook (mur communauté)
const grams = ["shop/tee-box-rose-1","shop/hoodie-noir-1","shop/pull-maille-rose-1","shop/sneakers-mocha-1","shop/ensemble-jogging-rose-1","shop/tote-toile-beige-1"];
$("#gramGrid").innerHTML = grams.map(g => `
  <a class="gram" href="collections.html"><img src="assets/img/${g}.jpg" alt="Look Legiforce" loading="lazy" decoding="async"></a>`).join("");

observeReveal();

// Diaporama du hero plein écran (fondu auto + points cliquables)
const heroSlides = $$(".hero__slide");
const heroDots = $("#heroDots");
if (heroSlides.length > 1) {
  let hi = 0;
  if (heroDots) {
    heroSlides.forEach((_, i) => {
      const b = document.createElement("button");
      b.setAttribute("aria-label", "Visuel " + (i + 1));
      if (i === 0) b.classList.add("is-active");
      b.addEventListener("click", () => go(i));
      heroDots.appendChild(b);
    });
  }
  const dots = heroDots ? $$("button", heroDots) : [];
  let timer = setInterval(next, 5000);
  function go(i) {
    heroSlides[hi].classList.remove("is-active");
    if (dots[hi]) dots[hi].classList.remove("is-active");
    hi = i;
    heroSlides[hi].classList.add("is-active");
    if (dots[hi]) dots[hi].classList.add("is-active");
    clearInterval(timer); timer = setInterval(next, 5000);
  }
  function next() { go((hi + 1) % heroSlides.length); }
}

// Bouton ↓ du hero : scroll fluide et PRÉCIS vers « NOS UNIVERS » (#univers).
// On calcule l'offset réel du header (l'accueil n'a pas de barre d'annonce, ~70px)
// pour caler la section pile sous le header, sans laisser apparaître le hero au-dessus.
const heroScroll = $(".hero__scroll");
if (heroScroll) {
  heroScroll.addEventListener("click", e => {
    const target = document.querySelector(heroScroll.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    const header = document.querySelector("#siteHeader");
    const offset = header ? header.offsetHeight : 70;
    const y = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  });
}
