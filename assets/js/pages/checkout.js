/* Tunnel d'achat — Livraison → Paiement → Confirmation */

const SHIP_THRESHOLD = 80;
const SHIP_COST = 4.90;
const PROMOS = { STREET10: 0.10, BIENVENUE: 0.10 };
let discount = 0;
let step = 1;
const order = {};

function totals() {
  const subtotal = cartSubtotal();
  const discountAmt = subtotal * discount;
  const after = subtotal - discountAmt;
  const shipping = after > 0 && after < SHIP_THRESHOLD ? SHIP_COST : 0;
  return { subtotal, discountAmt, after, shipping, total: after + shipping };
}

function renderSummary() {
  const el = $("#checkoutSummary");
  const cart = getCart();
  if (!cart.length && step < 3) { el.style.display = "none"; return; }
  el.style.display = "";
  const t = totals();
  el.innerHTML = `
    <h3>Récapitulatif</h3>
    ${cart.map(it => { const p = getProduct(it.id); return p ? `<div class="summary__row"><span>${p.name} ×${it.qty}</span><span>${euro(p.price * it.qty)}</span></div>` : ""; }).join("")}
    <div class="summary__row" style="border-top:1px solid var(--line);margin-top:8px;padding-top:14px"><span>Sous-total</span><span>${euro(t.subtotal)}</span></div>
    ${discount ? `<div class="summary__row" style="color:var(--accent)"><span>Réduction (${discount * 100}%)</span><span>−${euro(t.discountAmt)}</span></div>` : ""}
    <div class="summary__row"><span>Livraison</span><span>${t.shipping === 0 ? "Offerte" : euro(t.shipping)}</span></div>
    <div class="summary__row total"><span>Total</span><span>${euro(t.total)}</span></div>`;
}

function setStep(n) {
  step = n;
  $$("#steps .step").forEach(s => {
    const k = +s.dataset.step;
    s.classList.toggle("is-active", k === n);
    s.classList.toggle("is-done", k < n);
  });
  renderMain();
  renderSummary();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderMain() {
  const main = $("#checkoutMain");
  const cart = getCart();

  if (!cart.length && step < 3) {
    main.innerHTML = `<div class="empty-state">${ICON.bag}<h3>Ton panier est vide</h3><p>Ajoute des pièces avant de passer commande.</p><a href="boutique.html" class="btn btn--accent">Découvrir la boutique <span class="arrow">→</span></a></div>`;
    return;
  }

  if (step === 1) {
    main.innerHTML = `
      <form class="checkout-card" id="formShip" novalidate>
        <h3 style="font-family:var(--font-disp);font-weight:400;text-transform:uppercase;font-size:1.5rem;margin-bottom:18px">Livraison</h3>
        <div class="field--row">
          <div class="field"><label>Prénom</label><input name="prenom" required value="${order.prenom || ""}"></div>
          <div class="field"><label>Nom</label><input name="nom" required value="${order.nom || ""}"></div>
        </div>
        <div class="field"><label>E-mail</label><input type="email" name="email" required placeholder="Adresse e-mail" value="${order.email || ""}"></div>
        <div class="field"><label>Adresse</label><input name="adresse" required value="${order.adresse || ""}"></div>
        <div class="field--row">
          <div class="field"><label>Code postal</label><input name="cp" required value="${order.cp || ""}"></div>
          <div class="field"><label>Ville</label><input name="ville" required value="${order.ville || ""}"></div>
        </div>
        <div class="field"><label>Pays</label><input name="pays" required value="${order.pays || "France"}"></div>
        <div class="promo" style="margin:4px 0 0">
          <input id="promoInput" placeholder="Code promo (STREET10)" value="${discount ? "STREET10" : ""}">
          <button type="button" class="btn btn--sm" id="promoBtn">OK</button>
        </div>
        <div class="checkout-actions">
          <a href="panier.html" class="btn btn--ghost">← Panier</a>
          <button type="submit" class="btn btn--accent" style="flex:1">Continuer vers le paiement <span class="arrow">→</span></button>
        </div>
      </form>`;
    $("#promoBtn").addEventListener("click", () => {
      const code = $("#promoInput").value.trim().toUpperCase();
      if (PROMOS[code]) { discount = PROMOS[code]; toast(`Code ${code} appliqué : -${discount * 100}% ✦`); }
      else if (code) { toast("Code promo invalide ✗"); discount = 0; }
      renderSummary();
    });
    $("#formShip").addEventListener("submit", e => {
      e.preventDefault();
      if (!e.target.checkValidity()) { e.target.reportValidity(); return; }
      Object.assign(order, Object.fromEntries(new FormData(e.target)));
      setStep(2);
    });
  }

  else if (step === 2) {
    main.innerHTML = `
      <form class="checkout-card" id="formPay" novalidate>
        <h3 style="font-family:var(--font-disp);font-weight:400;text-transform:uppercase;font-size:1.5rem;margin-bottom:6px">Paiement</h3>
        <p style="color:var(--ink-soft);font-size:.88rem;margin:0 0 18px">${ICON.shield} Paiement 100% sécurisé · 3x sans frais dès 100€ · démo (aucun débit réel).</p>
        <div class="field"><label>Nom sur la carte</label><input name="cardName" required value="${(order.prenom || "") + (order.nom ? " " + order.nom : "")}"></div>
        <div class="field"><label>Numéro de carte</label><input name="cardNum" inputmode="numeric" placeholder="4242 4242 4242 4242" required></div>
        <div class="field--row">
          <div class="field"><label>Expiration</label><input name="exp" placeholder="MM/AA" required></div>
          <div class="field"><label>CVC</label><input name="cvc" inputmode="numeric" placeholder="123" required></div>
        </div>
        <div class="checkout-actions">
          <button type="button" class="btn btn--ghost" id="backShip">← Livraison</button>
          <button type="submit" class="btn btn--accent" style="flex:1">Payer ${euro(totals().total)}</button>
        </div>
      </form>`;
    $("#backShip").addEventListener("click", () => setStep(1));
    $("#formPay").addEventListener("submit", e => {
      e.preventDefault();
      if (!e.target.checkValidity()) { e.target.reportValidity(); return; }
      order.ref = "LF-" + Date.now().toString(36).toUpperCase().slice(-6);
      order.total = totals().total;
      saveCart([]);
      setStep(3);
    });
  }

  else {
    main.innerHTML = `
      <div class="checkout-card" style="text-align:center">
        <div style="width:64px;height:64px;margin:0 auto 16px;border-radius:50%;background:var(--accent);color:#fff;display:grid;place-items:center">${ICON.check}</div>
        <h3 style="font-family:var(--font-disp);font-weight:400;text-transform:uppercase;font-size:1.8rem">Merci ${order.prenom || ""} !</h3>
        <p style="color:var(--ink-soft);max-width:42ch;margin:8px auto 0">Ta commande <strong>${order.ref || ""}</strong> est confirmée. Un e-mail récapitulatif arrive sur <strong>${order.email || ""}</strong>. Livraison express sous 48h.</p>
        <div class="checkout-actions" style="justify-content:center;margin-top:22px">
          <a href="boutique.html" class="btn btn--accent">Continuer mes achats <span class="arrow">→</span></a>
          <a href="index.html" class="btn btn--ghost">Accueil</a>
        </div>
      </div>`;
    $("#checkoutSummary").style.display = "none";
    const steps = $("#steps");
    if (steps) steps.querySelectorAll(".step").forEach(s => s.classList.add("is-done"));
  }
}

setStep(1);
