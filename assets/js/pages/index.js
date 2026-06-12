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
const grams = ["catalog/tee-pink","catalog/jacket-denim","catalog/hoodie-pink","catalog/top-rose","catalog/sweat-navy","catalog/tee-azure"];
$("#gramGrid").innerHTML = grams.map(g => `
  <a class="gram" href="collections.html"><img src="assets/img/${g}.jpg" alt="Look Legiforce" loading="lazy" decoding="async"></a>`).join("");

observeReveal();

// Showroom 3D — vitrine interactive (grille 2×2). Corset & gourde : couleur d'origine.
const HOME3D = [
  { src: "tshirt", name: "T-shirt", tag: "Vêtements",
    paint: { mats: ["lambert1"], colors: [["Noir","#121212"],["Blanc","#f1eee7"],["Glycine","#9a86c4"],["Sable","#cabd9f"],["Bordeaux","#7a2230"]] } },
  { src: "sneaker-alt", name: "Sneaker", tag: "Chaussures",
    paint: { mats: ["laces","mesh","caps","stripes","band","patch","inner"], colors: [["Blanc","#f1eee7"],["Noir","#181818"],["Glycine","#9a86c4"],["Sable","#cabd9f"],["Rouge","#a32d2d"]] } },
  { src: "corset", name: "Corset", tag: "Vêtements" },
  { src: "gourde", name: "Gourde", tag: "Goodies" },
];
const home3d = $("#home3d");
if (home3d) {
  home3d.innerHTML = HOME3D.map((m, i) => `
    <article class="s3d-card">
      <div class="s3d-view">
        <model-viewer id="h3d${i}" src="assets/models/${m.src}.glb" alt="Modèle 3D — ${m.name}"
          camera-controls auto-rotate rotation-per-second="24deg" shadow-intensity="1" exposure="1.05"
          environment-image="neutral" touch-action="pan-y" loading="lazy" reveal="auto"></model-viewer>
      </div>
      <div class="s3d-meta">
        <div class="s3d-name"><span class="t">${m.tag}</span><h3>${m.name}</h3></div>
        ${m.paint ? `<div class="s3d-sw" data-mv="h3d${i}" data-mats='${JSON.stringify(m.paint.mats)}'>${
          m.paint.colors.map((c, ci) => `<button type="button" title="${c[0]}" data-hex="${c[1]}" aria-label="Coloris ${c[0]}" aria-pressed="${ci === 0}" style="background:${c[1] === '#ffffff' ? '#e8e3d8' : c[1]}"></button>`).join("")
        }</div>` : ""}
      </div>
    </article>`).join("");

  // Recoloration 3D en direct via l'API model-viewer
  $$(".s3d-sw").forEach(sw => {
    const mv = document.getElementById(sw.dataset.mv);
    const mats = JSON.parse(sw.dataset.mats);
    sw.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b || !mv.model) return;
      mats.forEach(n => {
        const mat = mv.model.materials.find(x => x.name === n);
        if (mat) mat.pbrMetallicRoughness.setBaseColorFactor(b.dataset.hex);
      });
      sw.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    });
  });
}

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
