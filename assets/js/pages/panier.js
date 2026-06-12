/* Panier — lignes, quantités, code promo, livraison offerte, favoris */

const SHIP_THRESHOLD = 80;
const SHIP_COST = 4.90;
const PROMOS = { STREET10: 0.10, BIENVENUE: 0.10 };
let discount = 0;

function render() {
  const cart = getCart();
  const area = $("#cartArea");

  if (!cart.length) {
    area.innerHTML = `
      <div class="empty-state">
        ${ICON.bag}
        <h3>Ton panier est vide</h3>
        <p>Il n'attend qu'une chose : tes prochaines pièces préférées.</p>
        <a href="boutique.html" class="btn btn--accent">Découvrir la boutique <span class="arrow">→</span></a>
      </div>`;
    renderFavs();
    return;
  }

  const rows = cart.map(it => {
    const p = getProduct(it.id);
    return `
    <div class="cart-item">
      <a class="cart-item__img" href="produit.html?id=${p.id}"><img src="${p.images[0]}" alt="${p.name}" loading="lazy" decoding="async"></a>
      <div>
        <a href="produit.html?id=${p.id}" class="cart-item__title">${p.name}</a>
        <div class="cart-item__opts">${[it.color, it.size ? "Taille " + it.size : ""].filter(Boolean).join(" · ")}</div>
        <div class="qty" style="margin-top:10px;transform:scale(.9);transform-origin:left">
          <button data-dec="${it.key}">−</button>
          <input value="${it.qty}" readonly>
          <button data-inc="${it.key}">+</button>
        </div>
        <button class="cart-item__remove" data-remove="${it.key}">Retirer</button>
      </div>
      <div class="cart-item__price">${euro(p.price * it.qty)}</div>
    </div>`;
  }).join("");

  const subtotal = cartSubtotal();
  const discountAmt = subtotal * discount;
  const afterDiscount = subtotal - discountAmt;
  const shipping = afterDiscount >= SHIP_THRESHOLD ? 0 : SHIP_COST;
  const total = afterDiscount + shipping;
  const remaining = Math.max(0, SHIP_THRESHOLD - afterDiscount);

  area.innerHTML = `
    <div class="cart-layout">
      <div>
        ${remaining > 0 ? `<div style="background:var(--bg-2);border:1px solid var(--line);border-radius:14px;padding:14px 18px;margin-bottom:18px;font-size:.9rem">🚚 Plus que <strong>${euro(remaining)}</strong> pour la livraison offerte !</div>` : `<div style="background:#eef6e6;border:1px solid #cfe6b8;border-radius:14px;padding:14px 18px;margin-bottom:18px;font-size:.9rem">✅ Bravo, ta livraison est offerte !</div>`}
        ${rows}
        <a href="boutique.html" class="link-arrow" style="margin-top:24px;display:inline-flex">← Continuer mes achats</a>
      </div>
      <aside class="summary">
        <h3>Récapitulatif</h3>
        <div class="summary__row"><span>Sous-total</span><span>${euro(subtotal)}</span></div>
        ${discount ? `<div class="summary__row" style="color:var(--accent)"><span>Réduction (${discount * 100}%)</span><span>−${euro(discountAmt)}</span></div>` : ""}
        <div class="summary__row"><span>Livraison</span><span>${shipping === 0 ? "Offerte" : euro(shipping)}</span></div>
        <div class="promo">
          <input id="promoInput" placeholder="Code promo (STREET10)" value="${discount ? "STREET10" : ""}">
          <button class="btn btn--sm" id="promoBtn">OK</button>
        </div>
        <div class="summary__row total"><span>Total</span><span>${euro(total)}</span></div>
        <button class="btn btn--accent btn--block" style="margin-top:18px" id="checkoutBtn">Passer la commande</button>
        <p style="font-size:.78rem;color:var(--muted);text-align:center;margin:14px 0 0">${ICON.shield ? "" : ""}Paiement 100% sécurisé · 3x sans frais dès 100€</p>
        <div class="footer__pay" style="justify-content:center;margin-top:12px">
          <span style="background:rgba(20,17,13,.07);color:var(--ink)">VISA</span>
          <span style="background:rgba(20,17,13,.07);color:var(--ink)">MASTERCARD</span>
          <span style="background:rgba(20,17,13,.07);color:var(--ink)">PAYPAL</span>
        </div>
      </aside>
    </div>`;

  // bind
  $$("[data-inc]").forEach(b => b.addEventListener("click", () => { const it = getCart().find(i => i.key === b.dataset.inc); setQty(b.dataset.inc, it.qty + 1); render(); }));
  $$("[data-dec]").forEach(b => b.addEventListener("click", () => { const it = getCart().find(i => i.key === b.dataset.dec); setQty(b.dataset.dec, it.qty - 1); render(); }));
  $$("[data-remove]").forEach(b => b.addEventListener("click", () => { removeFromCart(b.dataset.remove); render(); }));
  $("#promoBtn").addEventListener("click", () => {
    const code = $("#promoInput").value.trim().toUpperCase();
    if (PROMOS[code]) { discount = PROMOS[code]; toast(`Code ${code} appliqué : -${discount * 100}% ✦`); }
    else if (code) { toast("Code promo invalide ✗"); discount = 0; }
    render();
  });
  $("#checkoutBtn").addEventListener("click", () => {
    location.href = "checkout.html";
  });

  renderFavs();
}

function renderFavs() {
  const favs = getFavs().map(getProduct).filter(Boolean);
  const sec = $("#favSection");
  if (!favs.length) { sec.style.display = "none"; return; }
  sec.style.display = "block";
  renderProducts("#favGrid", favs);
}

render();
