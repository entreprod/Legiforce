/* Fiche produit — galerie, options (couleur/taille/quantité), panier, accordéon */

const id = new URLSearchParams(location.search).get("id");
const p = getProduct(id) || PRODUCTS[0];
document.title = p.name + " — Legiforce";

const sel = { size: null, color: p.colors[0].name, qty: 1, img: 0 };

const saveBlock = p.oldPrice
  ? `<span class="old">${euro(p.oldPrice)}</span><span class="save">-${Math.round((1 - p.price / p.oldPrice) * 100)}%</span>`
  : "";

$("#pdp").innerHTML = `
  <div class="pdp__gallery">
    <div class="pdp__main">
      <img id="mainImg" src="${p.images[0]}" alt="${p.name}" fetchpriority="high" decoding="async">
      ${(p.cat === "Chaussures" || p.id === "sweat-col-rond-navy") /* TEMP aperçu 3D — à retirer */ ? `<button type="button" class="pdp__3d-toggle" id="view3d"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/></svg> Vue 360°</button>` : ""}
    </div>
    <div class="pdp__thumbs" id="thumbs">
      ${p.images.map((im, i) => `<div class="pdp__thumb ${i === 0 ? "is-active" : ""}" data-img="${i}"><img src="${im}" alt="${p.name} ${i + 1}" loading="lazy" decoding="async"></div>`).join("")}
    </div>
  </div>
  <div class="pdp__info">
    <span class="card__cat">${p.cat} · <a href="collections.html#${p.collection}" style="color:var(--accent)">${getCollection(p.collection).name}</a></span>
    <h1>${p.name}</h1>
    <div style="display:flex;align-items:center;gap:10px">
      <span class="stars">${stars(p.rating)}</span>
      <span style="color:var(--muted);font-size:.85rem">${p.rating}/5 · ${p.reviews} avis</span>
    </div>
    <div class="pdp__price">
      <span class="now" style="${p.oldPrice ? "color:var(--accent)" : ""}">${euro(p.price)}</span>
      ${saveBlock}
    </div>
    <p class="pdp__desc">${p.desc}</p>

    <div class="opt">
      <div class="opt__label">Couleur : <span id="colorName" style="font-weight:400">${sel.color}</span></div>
      <div class="color-row" id="colorRow">
        ${p.colors.map((c, i) => `<button class="color-pick ${i === 0 ? "is-active" : ""}" data-color="${c.name}" style="background:${c.hex}" title="${c.name}"></button>`).join("")}
      </div>
    </div>

    <div class="opt">
      <div class="opt__label">Taille <a href="#guide">Guide des tailles</a></div>
      <div class="size-row" id="sizeRow">
        ${p.sizes.map(s => `<button class="size-btn" data-size="${s}">${s}</button>`).join("")}
      </div>
    </div>

    <div class="pdp__buy">
      <div class="qty">
        <button data-qty="-1" aria-label="Moins">−</button>
        <input id="qtyVal" value="1" readonly aria-label="Quantité">
        <button data-qty="1" aria-label="Plus">+</button>
      </div>
      <button class="btn btn--accent" id="addBtn" style="flex:1">Ajouter au panier · ${euro(p.price)}</button>
      <button class="icon-btn" id="favBtn" aria-label="Favoris" style="border:1.5px solid var(--line);width:54px;height:54px;border-radius:14px"></button>
    </div>

    <div class="pdp__meta">
      <div class="row">${ICON.truck} Livraison offerte dès 80€ · expédié sous 48h</div>
      <div class="row">${ICON.refresh} Retours gratuits sous 30 jours</div>
      <div class="row">${ICON.leaf} ${p.fabric}</div>
    </div>

    <div class="accordion" style="margin-top:26px" id="accordion">
      <div class="accordion__item is-open">
        <button class="accordion__head">Détails & composition <span>+</span></button>
        <div class="accordion__body"><p>${p.desc} Composition : ${p.fabric}. Entretien : lavage à 30°C sur l'envers, ne pas sécher en machine.</p></div>
      </div>
      <div class="accordion__item" id="guide">
        <button class="accordion__head">Guide des tailles <span>+</span></button>
        <div class="accordion__body"><p>Coupe oversize : si tu préfères un tombé ajusté, prends une taille en dessous. XS (34-36) · S (36-38) · M (38-40) · L (40-42) · XL (42-44).</p></div>
      </div>
      <div class="accordion__item">
        <button class="accordion__head">Livraison & retours <span>+</span></button>
        <div class="accordion__body"><p>Livraison standard 48-72h (offerte dès 80€), express 24h. Retours gratuits sous 30 jours via notre portail en ligne.</p></div>
      </div>
    </div>
  </div>`;

// Galerie
$("#thumbs").addEventListener("click", e => {
  const t = e.target.closest("[data-img]"); if (!t) return;
  sel.img = +t.dataset.img;
  $("#mainImg").src = p.images[sel.img];
  $$("#thumbs .pdp__thumb").forEach(x => x.classList.toggle("is-active", x === t));
});

// Couleur
$("#colorRow").addEventListener("click", e => {
  const b = e.target.closest("[data-color]"); if (!b) return;
  sel.color = b.dataset.color; $("#colorName").textContent = sel.color;
  $$("#colorRow .color-pick").forEach(x => x.classList.toggle("is-active", x === b));
});

// Taille
$("#sizeRow").addEventListener("click", e => {
  const b = e.target.closest("[data-size]"); if (!b) return;
  sel.size = b.dataset.size;
  $$("#sizeRow .size-btn").forEach(x => x.classList.toggle("is-active", x === b));
});

// Quantité
$$("[data-qty]").forEach(b => b.addEventListener("click", () => {
  sel.qty = Math.max(1, sel.qty + (+b.dataset.qty));
  $("#qtyVal").value = sel.qty;
}));

// Favori
const favBtn = $("#favBtn");
function syncFav() {
  const active = getFavs().includes(p.id);
  favBtn.innerHTML = active ? ICON.heartFill : ICON.heart;
  favBtn.style.color = active ? "var(--accent)" : "var(--ink)";
}
syncFav();
favBtn.addEventListener("click", () => { toggleFav(p.id); syncFav(); });

// Ajout panier
$("#addBtn").addEventListener("click", () => {
  if (!sel.size) { toast("Choisis une taille d'abord ✦"); $("#sizeRow").scrollIntoView({ behavior: "smooth", block: "center" }); return; }
  addToCart(p.id, { size: sel.size, color: sel.color, qty: sel.qty });
});

// Accordéon
$("#accordion").addEventListener("click", e => {
  const head = e.target.closest(".accordion__head"); if (!head) return;
  const item = head.parentElement;
  const body = item.querySelector(".accordion__body");
  item.classList.toggle("is-open");
  body.style.maxHeight = item.classList.contains("is-open") ? body.scrollHeight + "px" : null;
});
// Ouvre le premier
const firstBody = $("#accordion .accordion__item.is-open .accordion__body");
if (firstBody) firstBody.style.maxHeight = firstBody.scrollHeight + "px";

// Fil d'ariane
$("#crumb").innerHTML += `<span>/</span> ${p.name}`;

// Produits liés (même collection ou catégorie)
const related = PRODUCTS.filter(x => x.id !== p.id && (x.collection === p.collection || x.cat === p.cat)).slice(0, 4);
renderProducts("#related", related.length ? related : PRODUCTS.filter(x => x.id !== p.id).slice(0, 4));

// Avis clients (échantillon)
const reviewSec = $("#reviewsSection");
if (reviewSec) {
  const pool = [
    { n: "Camille R.", s: 5, t: "Coupe parfaite, le tombé est top. Je recommande les yeux fermés." },
    { n: "Inès B.", s: 5, t: "Qualité au rendez-vous, matière épaisse et agréable. Taille bien." },
    { n: "Sarah M.", s: 4, t: "Reçu en 48h, conforme aux photos. La couleur est superbe." },
    { n: "Lola D.", s: 5, t: "Mon nouveau basique. Confort incroyable et finitions soignées." }
  ];
  const reviews = pool.slice(0, 3);
  const bars = [["5", 79], ["4", 14], ["3", 4], ["2", 2], ["1", 1]];
  reviewSec.innerHTML = `
    <div class="section-head"><span class="eyebrow">Avis vérifiés</span><h2>Ce qu'elles en disent</h2></div>
    <div class="reviews">
      <div class="reviews__score">
        <b>${p.rating.toFixed(1)}</b>
        <span class="stars">${stars(p.rating)}</span>
        <span class="reviews__count">${p.reviews} avis</span>
        <div class="reviews__bars">
          ${bars.map(([n, pct]) => `<div class="rbar"><span>${n}★</span><i><u style="width:${pct}%"></u></i></div>`).join("")}
        </div>
      </div>
      <div class="reviews__list">
        ${reviews.map(r => `<article class="review"><div class="review__top"><strong>${r.n}</strong><span class="stars">${stars(r.s)}</span></div><p>${r.t}</p></article>`).join("")}
      </div>
    </div>`;
}

// Zoom plein écran sur l'image principale (lightbox)
const pdpMain = $(".pdp__main");
const mainImgEl = $("#mainImg");
if (pdpMain && mainImgEl) {
  mainImgEl.style.cursor = "zoom-in";
  let box;
  pdpMain.addEventListener("click", e => {
    if (e.target.id !== "mainImg") return;
    if (!box) {
      box = document.createElement("div");
      box.className = "lightbox";
      box.innerHTML = `<button class="lightbox__close" aria-label="Fermer">${ICON.close}</button><img alt="${p.name}">`;
      document.body.appendChild(box);
      box.addEventListener("click", () => { box.classList.remove("is-open"); document.body.style.overflow = ""; });
    }
    box.querySelector("img").src = mainImgEl.src;
    box.classList.add("is-open");
    document.body.style.overflow = "hidden";
  });
}

// Visualisation 3D / 360° (chaussures) — chargement différé de model-viewer
const view3dBtn = $("#view3d");
if (view3dBtn) {
  const main = $(".pdp__main");
  const label = view3dBtn.innerHTML;
  let mv = null, mvLoaded = false, on = false;
  view3dBtn.addEventListener("click", () => {
    on = !on;
    main.classList.toggle("is-3d", on);
    if (on) {
      if (!mvLoaded) {
        const s = document.createElement("script");
        s.type = "module";
        s.src = "assets/js/vendor/model-viewer.min.js";
        document.head.appendChild(s);
        mvLoaded = true;
      }
      if (!mv) {
        mv = document.createElement("model-viewer");
        mv.className = "pdp__mv";
        mv.setAttribute("src", "assets/models/sneaker.glb");
        mv.setAttribute("alt", "Modèle 3D — " + p.name);
        mv.setAttribute("camera-controls", "");
        mv.setAttribute("auto-rotate", "");
        mv.setAttribute("rotation-per-second", "30deg");
        mv.setAttribute("shadow-intensity", "1");
        mv.setAttribute("exposure", "1.05");
        mv.setAttribute("touch-action", "pan-y");
        main.appendChild(mv);
      }
      view3dBtn.innerHTML = "Voir la photo";
    } else {
      view3dBtn.innerHTML = label;
    }
  });
}

