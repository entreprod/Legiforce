/* Collections — présentation alternée des 3 univers + produits associés */

const wrap = $("#collectionsWrap");
wrap.innerHTML = COLLECTIONS.map((c, i) => {
  const prods = PRODUCTS.filter(p => p.collection === c.slug);
  const reversed = i % 2 === 1;
  return `
  <section class="section container" id="${c.slug}" style="${i === 0 ? '' : 'padding-top:0'}">
    <div class="hero__grid" style="align-items:center">
      <div class="hero__visual reveal" style="${reversed ? 'order:2' : ''}">
        <img src="${c.image}" alt="Collection ${c.name}" loading="lazy" decoding="async">
        <span class="hero__tag">${c.count} pièces disponibles</span>
      </div>
      <div class="reveal">
        <span class="eyebrow">Collection 0${i + 1}</span>
        <h2 style="font-family:var(--font-disp);font-weight:400;text-transform:uppercase;font-size:clamp(2.4rem,6vw,4.4rem);margin-bottom:.2em">${c.name}</h2>
        <p style="font-weight:600;font-size:1.1rem;margin:0 0 14px">${c.tagline}</p>
        <p style="color:var(--ink-soft);max-width:48ch">${c.desc}</p>
        <div class="tag-line" style="margin:22px 0 26px">
          ${[...new Set(prods.map(p => p.cat))].map(t => `<span>${t}</span>`).join("")}
        </div>
        <a href="boutique.html?collection=${c.slug}" class="btn btn--accent">Shopper la collection <span class="arrow">→</span></a>
      </div>
    </div>
    <div class="product-grid" style="margin-top:clamp(28px,4vw,48px)" id="col-${c.slug}"></div>
  </section>`;
}).join("");

COLLECTIONS.forEach(c => {
  renderProducts("#col-" + c.slug, PRODUCTS.filter(p => p.collection === c.slug));
});

observeReveal();

// Scroll vers l'ancre si présente
if (location.hash) {
  const t = document.querySelector(location.hash);
  if (t) setTimeout(() => t.scrollIntoView({ behavior: "smooth" }), 200);
}
