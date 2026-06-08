/* Contact — icônes coordonnées, formulaire, accordéon FAQ */

const im = { mail: ICON.mail, phone: ICON.phone, pin: ICON.pin, clock: ICON.clock };
$$("[data-i]").forEach(s => s.outerHTML = im[s.dataset.i]);

$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  e.target.reset();
  toast("Message envoyé ! On te répond sous 24h ✦");
});

$("#faqAcc").addEventListener("click", e => {
  const head = e.target.closest(".accordion__head"); if (!head) return;
  const item = head.parentElement, body = item.querySelector(".accordion__body");
  item.classList.toggle("is-open");
  body.style.maxHeight = item.classList.contains("is-open") ? body.scrollHeight + "px" : null;
});
const fb = $("#faqAcc .accordion__item.is-open .accordion__body");
if (fb) fb.style.maxHeight = fb.scrollHeight + "px";
