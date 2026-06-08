/* Page Favoris — liste les produits aimés (localStorage) */

function renderFavoris() {
  const favs = getFavs().map(getProduct).filter(Boolean);
  const grid = $("#favGrid");
  const empty = $("#favEmpty");
  if (!favs.length) {
    grid.innerHTML = "";
    grid.style.display = "none";
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";
  grid.style.display = "";
  renderProducts("#favGrid", favs);
}

renderFavoris();

// Met à jour la liste quand on retire un favori depuis une carte
document.addEventListener("click", e => {
  if (e.target.closest("[data-fav]")) setTimeout(renderFavoris, 30);
});
