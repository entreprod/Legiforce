/* Boutique — filtres (catégorie / collection / couleur / prix), tri, recherche */

const params = new URLSearchParams(location.search);
const state = {
  cat: params.get("cat") || "all",
  col: params.get("collection") || "all",
  color: params.get("color") || "all",
  maxPrice: +params.get("maxPrice") || 150,
  sort: params.get("sort") || "featured",
  q: (params.get("q") || "").toLowerCase()
};

// Construire les filtres catégories
const catCounts = {};
PRODUCTS.forEach(p => catCounts[p.cat] = (catCounts[p.cat] || 0) + 1);
$("#filterCats").innerHTML =
  `<li><button data-cat="all" class="is-active">Toutes <small>${PRODUCTS.length}</small></button></li>` +
  CATEGORIES.map(c => `<li><button data-cat="${c}">${c} <small>${catCounts[c]}</small></button></li>`).join("");

$("#filterCols").innerHTML =
  `<li><button data-col="all" class="is-active">Toutes</button></li>` +
  COLLECTIONS.map(c => `<li><button data-col="${c.slug}">${c.name} <small>${c.count}</small></button></li>`).join("");

// Couleurs uniques
const colorMap = {};
PRODUCTS.forEach(p => p.colors.forEach(c => colorMap[c.name] = c.hex));
$("#filterColors").innerHTML =
  `<span class="color-dot is-active" data-color="all" style="background:conic-gradient(#e8836a,#d8f24a,#3c4a63,#1a1a1a)" title="Toutes"></span>` +
  Object.entries(colorMap).map(([n, h]) => `<span class="color-dot" data-color="${n}" style="background:${h}" title="${n}"></span>`).join("");

const sortSel = $("#sortSelect");
sortSel.value = state.sort;

function setActive(selector, attr, val) {
  $$(selector).forEach(b => b.classList.toggle("is-active", b.dataset[attr] === val));
}

// URL partageable : reflète l'état des filtres dans la barre d'adresse
function syncURL() {
  const p = new URLSearchParams();
  if (state.cat !== "all") p.set("cat", state.cat);
  if (state.col !== "all") p.set("collection", state.col);
  if (state.color !== "all") p.set("color", state.color);
  if (state.sort !== "featured") p.set("sort", state.sort);
  if (state.q) p.set("q", state.q);
  if (state.maxPrice !== 150) p.set("maxPrice", state.maxPrice);
  const qs = p.toString();
  history.replaceState(null, "", qs ? "?" + qs : location.pathname);
}

function apply() {
  let list = PRODUCTS.filter(p => {
    if (state.cat !== "all" && p.cat !== state.cat) return false;
    if (state.col !== "all" && p.collection !== state.col) return false;
    if (state.color !== "all" && !p.colors.some(c => c.name === state.color)) return false;
    if (p.price > state.maxPrice) return false;
    if (state.q && !(p.name + " " + p.cat + " " + p.desc).toLowerCase().includes(state.q)) return false;
    return true;
  });

  switch (state.sort) {
    case "price-asc": list.sort((a, b) => a.price - b.price); break;
    case "price-desc": list.sort((a, b) => b.price - a.price); break;
    case "rating": list.sort((a, b) => b.rating - a.rating); break;
    case "new": list.sort((a, b) => (b.new === true) - (a.new === true)); break;
  }

  $("#resultCount").textContent = `${list.length} produit${list.length > 1 ? "s" : ""}`;
  $("#noResult").style.display = list.length ? "none" : "block";
  renderProducts("#shopGrid", list);

  // Chips actifs
  const chips = [];
  if (state.q) chips.push(`Recherche : "${state.q}"`);
  if (state.cat !== "all") chips.push(state.cat);
  if (state.col !== "all") chips.push(getCollection(state.col).name);
  if (state.color !== "all") chips.push(state.color);
  $("#activeChips").innerHTML = chips.map(c => `<span class="chip is-active">${c}</span>`).join("");

  syncURL();
}

// Events
$("#filterCats").addEventListener("click", e => {
  const b = e.target.closest("[data-cat]"); if (!b) return;
  state.cat = b.dataset.cat; setActive("[data-cat]", "cat", state.cat); apply();
});
$("#filterCols").addEventListener("click", e => {
  const b = e.target.closest("[data-col]"); if (!b) return;
  state.col = b.dataset.col; setActive("[data-col]", "col", state.col); apply();
});
$("#filterColors").addEventListener("click", e => {
  const b = e.target.closest("[data-color]"); if (!b) return;
  state.color = b.dataset.color; setActive("[data-color]", "color", state.color); apply();
});
$("#priceRange").addEventListener("input", e => {
  state.maxPrice = +e.target.value;
  $("#priceVal").textContent = state.maxPrice + "€";
  apply();
});
sortSel.addEventListener("change", e => { state.sort = e.target.value; apply(); });
$("#resetFilters").addEventListener("click", () => {
  Object.assign(state, { cat: "all", col: "all", color: "all", maxPrice: 150, sort: "featured", q: "" });
  setActive("[data-cat]", "cat", "all"); setActive("[data-col]", "col", "all"); setActive("[data-color]", "color", "all");
  $("#priceRange").value = 150; $("#priceVal").textContent = "150€"; sortSel.value = "featured";
  const si = $("#searchInput"); if (si) si.value = "";
  apply();
});
$("#filterToggle").addEventListener("click", () => $("#filters").classList.toggle("is-open"));

// Recherche instantanée
const searchInput = $("#searchInput");
if (searchInput) {
  searchInput.value = state.q;
  searchInput.addEventListener("input", e => { state.q = e.target.value.trim().toLowerCase(); apply(); });
}

// Sync état initial -> UI (gère aussi les filtres venant de l'URL)
setActive("[data-cat]", "cat", state.cat);
setActive("[data-col]", "col", state.col);
setActive("[data-color]", "color", state.color);
$("#priceRange").value = state.maxPrice;
$("#priceVal").textContent = state.maxPrice + "€";
apply();
