/* Compte — bascule connexion / inscription, soumissions simulées */

const tabLogin = $("#tabLogin"), tabRegister = $("#tabRegister");
const formLogin = $("#formLogin"), formRegister = $("#formRegister");
function show(which) {
  const login = which === "login";
  tabLogin.classList.toggle("is-active", login);
  tabRegister.classList.toggle("is-active", !login);
  formLogin.style.display = login ? "block" : "none";
  formRegister.style.display = login ? "none" : "block";
}
tabLogin.onclick = () => show("login");
tabRegister.onclick = () => show("register");
$("#goRegister").onclick = e => { e.preventDefault(); show("register"); };
$("#goLogin").onclick = e => { e.preventDefault(); show("login"); };
if (location.hash === "#register") show("register");

formLogin.addEventListener("submit", e => { e.preventDefault(); toast("Connexion réussie — bienvenue ! ✦"); setTimeout(() => location.href = "index.html", 1200); });
formRegister.addEventListener("submit", e => { e.preventDefault(); toast("Compte créé ! Ton code STREET10 t'attend ✦"); setTimeout(() => location.href = "index.html", 1400); });
$$("[data-social]").forEach(b => b.addEventListener("click", () => toast("Connexion sociale simulée ✦")));
