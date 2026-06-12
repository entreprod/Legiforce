/* Données produits / collections / catégories — catalogue Legiforce (femmes · palette sobre) */

const SZ_TOP = ["XS", "S", "M", "L", "XL"];
const SZ_BOTTOM = ["34", "36", "38", "40", "42"];
const SZ_SHOE = ["36", "37", "38", "39", "40", "41", "42"];

const COLLECTIONS = [
  { "slug": "night-shift", "name": "Café Noir", "tagline": "Marron café & noir profond", "desc": "Des pièces sombres et chaleureuses — marron café, noir mat — pour une allure affirmée du matin au soir.", "image": "assets/img/shop/hoodie-noir-1.jpg", "count": 0 },
  { "slug": "concrete-bloom", "name": "Rosé Poudré", "tagline": "Le rose qui adoucit le béton", "desc": "Un vestiaire tout en douceur : rose poudré et nude, coupes enveloppantes et détails délicats.", "image": "assets/img/shop/hoodie-rose-1.jpg", "count": 0 },
  { "slug": "off-duty", "name": "Nude Essentials", "tagline": "Beige & blanc, les vrais basiques", "desc": "Les essentiels neutres — beige sable, blanc cassé — pensés pour se superposer et durer.", "image": "assets/img/shop/pull-col-rond-creme-1.jpg", "count": 0 },
];

const PRODUCTS = [
  {
    "id": "tee-box-rose", "name": "Tee Box Rose Poudré", "cat": "T-shirts", "collection": "concrete-bloom",
    "price": 34.9, "oldPrice": null, "badge": "Bestseller", "rating": 4.9, "reviews": 187,
    "colors": [{"name": "Rose", "hex": "#c9a8a2"}, {"name": "Blanc", "hex": "#ece6da"}],
    "sizes": SZ_TOP,
    "images": ["assets/img/shop/tee-box-rose-1.jpg", "assets/img/shop/tee-box-rose-2.jpg"],
    "desc": "T-shirt boxy en coton bio, épaules tombantes et col épais. Le basique rosé qui adoucit toutes les tenues.",
    "fabric": "100% coton bio · 210 g/m²", "new": false
  },
  {
    "id": "tee-oversize-blanc", "name": "Tee Oversize Blanc Cassé", "cat": "T-shirts", "collection": "off-duty",
    "price": 32.0, "oldPrice": null, "badge": null, "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Blanc", "hex": "#ece6da"}, {"name": "Beige", "hex": "#cdb693"}],
    "sizes": SZ_TOP,
    "images": ["assets/img/shop/tee-oversize-blanc-1.jpg", "assets/img/shop/tee-oversize-blanc-2.jpg"],
    "desc": "Coupe oversize fluide en blanc cassé, tombé impeccable. L'essentiel intemporel du vestiaire.",
    "fabric": "100% coton bio · 200 g/m²", "new": false
  },
  {
    "id": "tee-cotele-beige", "name": "Tee Côtelé Beige", "cat": "T-shirts", "collection": "off-duty",
    "price": 29.0, "oldPrice": null, "badge": null, "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Beige", "hex": "#cdb693"}, {"name": "Rose", "hex": "#c9a8a2"}],
    "sizes": SZ_TOP,
    "images": ["assets/img/shop/tee-cotele-beige-1.jpg", "assets/img/shop/tee-cotele-beige-2.jpg"],
    "desc": "T-shirt côtelé près du corps, encolure ronde douce. Le beige sable qui se porte en toute saison.",
    "fabric": "Jersey côtelé · stretch confort", "new": false
  },
  {
    "id": "tee-crop-marron", "name": "Tee Crop Marron", "cat": "T-shirts", "collection": "night-shift",
    "price": 30.0, "oldPrice": null, "badge": null, "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Marron", "hex": "#6f5648"}, {"name": "Noir", "hex": "#262220"}],
    "sizes": SZ_TOP,
    "images": ["assets/img/shop/tee-crop-marron-1.jpg", "assets/img/shop/tee-crop-marron-2.jpg"],
    "desc": "Crop tee marron café, manches courtes structurées. Parfait sur une taille haute.",
    "fabric": "Coton lourd · 220 g/m²", "new": true
  },
  {
    "id": "tee-noir-signature", "name": "Tee Signature Noir", "cat": "T-shirts", "collection": "night-shift",
    "price": 33.0, "oldPrice": null, "badge": "Bestseller", "rating": 4.9, "reviews": 204,
    "colors": [{"name": "Noir", "hex": "#262220"}, {"name": "Blanc", "hex": "#ece6da"}],
    "sizes": SZ_TOP,
    "images": ["assets/img/shop/tee-noir-signature-1.jpg", "assets/img/shop/tee-noir-signature-2.jpg"],
    "desc": "Le t-shirt noir signature, coton dense et coupe droite nette. Indémodable.",
    "fabric": "100% coton bio · 230 g/m²", "new": false
  },
  {
    "id": "hoodie-oversize-beige", "name": "Hoodie Oversize Beige", "cat": "Hoodies", "collection": "off-duty",
    "price": 74.9, "oldPrice": null, "badge": "Bestseller", "rating": 4.9, "reviews": 231,
    "colors": [{"name": "Beige", "hex": "#cdb693"}, {"name": "Blanc", "hex": "#ece6da"}],
    "sizes": SZ_TOP,
    "images": ["assets/img/shop/hoodie-oversize-beige-1.jpg", "assets/img/shop/hoodie-oversize-beige-2.jpg"],
    "desc": "Hoodie oversize en molleton gratté épais, capuche doublée et poche kangourou. Cocon absolu.",
    "fabric": "80% coton bio, 20% polyester recyclé · 380 g/m²", "new": false
  },
  {
    "id": "hoodie-rose", "name": "Hoodie Rose Poudré", "cat": "Hoodies", "collection": "concrete-bloom",
    "price": 72.0, "oldPrice": null, "badge": null, "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Rose", "hex": "#c9a8a2"}, {"name": "Beige", "hex": "#cdb693"}],
    "sizes": SZ_TOP,
    "images": ["assets/img/shop/hoodie-rose-1.jpg", "assets/img/shop/hoodie-rose-2.jpg"],
    "desc": "Sweat à capuche rosé, molleton doux brossé. Le confort en version poudrée.",
    "fabric": "Molleton gratté · 360 g/m²", "new": true
  },
  {
    "id": "hoodie-noir", "name": "Hoodie Noir Signature", "cat": "Hoodies", "collection": "night-shift",
    "price": 78.0, "oldPrice": null, "badge": null, "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Noir", "hex": "#262220"}, {"name": "Marron", "hex": "#6f5648"}],
    "sizes": SZ_TOP,
    "images": ["assets/img/shop/hoodie-noir-1.jpg", "assets/img/shop/hoodie-noir-2.jpg"],
    "desc": "Hoodie noir profond, coupe ample et finitions côtelées. La pièce statement du dressing.",
    "fabric": "Molleton premium · 400 g/m²", "new": false
  },
  {
    "id": "hoodie-crop-marron", "name": "Hoodie Crop Marron", "cat": "Hoodies", "collection": "night-shift",
    "price": 69.0, "oldPrice": null, "badge": null, "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Marron", "hex": "#6f5648"}, {"name": "Rose", "hex": "#c9a8a2"}],
    "sizes": SZ_TOP,
    "images": ["assets/img/shop/hoodie-crop-marron-1.jpg", "assets/img/shop/hoodie-crop-marron-2.jpg"],
    "desc": "Hoodie court marron, à porter taille haute. Capuche ample et cordons assortis.",
    "fabric": "Molleton gratté · 360 g/m²", "new": false
  },
  {
    "id": "pull-col-rond-creme", "name": "Pull Col Rond Crème", "cat": "Pulls", "collection": "off-duty",
    "price": 64.0, "oldPrice": null, "badge": null, "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Blanc", "hex": "#ece6da"}, {"name": "Beige", "hex": "#cdb693"}],
    "sizes": SZ_TOP,
    "images": ["assets/img/shop/pull-col-rond-creme-1.jpg", "assets/img/shop/pull-col-rond-creme-2.jpg"],
    "desc": "Pull col rond en maille douce crème, manches montées et bords côtelés. Doux et chaud.",
    "fabric": "Maille coton mélangé · doux", "new": false
  },
  {
    "id": "pull-maille-rose", "name": "Pull Maille Rose", "cat": "Pulls", "collection": "concrete-bloom",
    "price": 66.0, "oldPrice": null, "badge": null, "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Rose", "hex": "#c9a8a2"}, {"name": "Blanc", "hex": "#ece6da"}],
    "sizes": SZ_TOP,
    "images": ["assets/img/shop/pull-maille-rose-1.jpg", "assets/img/shop/pull-maille-rose-2.jpg"],
    "desc": "Pull maille rose poudré, tombé fluide et toucher cocooning. La douceur incarnée.",
    "fabric": "Maille fine · coton & viscose", "new": true
  },
  {
    "id": "pull-oversize-marron", "name": "Pull Oversize Marron", "cat": "Pulls", "collection": "night-shift",
    "price": 68.0, "oldPrice": null, "badge": null, "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Marron", "hex": "#6f5648"}, {"name": "Beige", "hex": "#cdb693"}],
    "sizes": SZ_TOP,
    "images": ["assets/img/shop/pull-oversize-marron-1.jpg", "assets/img/shop/pull-oversize-marron-2.jpg"],
    "desc": "Gros pull oversize marron, maille épaisse et col rond large. L'hiver en mode chic.",
    "fabric": "Maille épaisse · laine recyclée", "new": false
  },
  {
    "id": "pull-cotele-beige", "name": "Pull Côtelé Beige", "cat": "Pulls", "collection": "off-duty",
    "price": 62.0, "oldPrice": null, "badge": null, "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Beige", "hex": "#cdb693"}, {"name": "Rose", "hex": "#c9a8a2"}],
    "sizes": SZ_TOP,
    "images": ["assets/img/shop/pull-cotele-beige-1.jpg", "assets/img/shop/pull-cotele-beige-2.jpg"],
    "desc": "Pull côtelé beige ajusté, encolure ronde. Le tricot qui structure la silhouette.",
    "fabric": "Maille côtelée · stretch", "new": false
  },
  {
    "id": "ensemble-jogging-rose", "name": "Ensemble Jogging Rose", "cat": "Ensembles", "collection": "concrete-bloom",
    "price": 98.0, "oldPrice": null, "badge": "Duo", "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Rose", "hex": "#c9a8a2"}, {"name": "Beige", "hex": "#cdb693"}],
    "sizes": SZ_TOP,
    "images": ["assets/img/shop/ensemble-jogging-rose-1.jpg", "assets/img/shop/ensemble-jogging-rose-2.jpg"],
    "desc": "Ensemble deux pièces rosé : sweat + jogging fuselé assortis. Le combo confort-style.",
    "fabric": "Molleton gratté · coton bio", "new": true
  },
  {
    "id": "ensemble-cosy-beige", "name": "Ensemble Cosy Beige", "cat": "Ensembles", "collection": "off-duty",
    "price": 94.0, "oldPrice": null, "badge": null, "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Beige", "hex": "#cdb693"}, {"name": "Blanc", "hex": "#ece6da"}],
    "sizes": SZ_TOP,
    "images": ["assets/img/shop/ensemble-cosy-beige-1.jpg", "assets/img/shop/ensemble-cosy-beige-2.jpg"],
    "desc": "Set lounge beige : haut ample et bas resserré. Du studio au café sans effort.",
    "fabric": "Molleton doux · brossé", "new": false
  },
  {
    "id": "ensemble-lounge-noir", "name": "Ensemble Lounge Noir", "cat": "Ensembles", "collection": "night-shift",
    "price": 105.0, "oldPrice": null, "badge": null, "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Noir", "hex": "#262220"}, {"name": "Marron", "hex": "#6f5648"}],
    "sizes": SZ_TOP,
    "images": ["assets/img/shop/ensemble-lounge-noir-1.jpg", "assets/img/shop/ensemble-lounge-noir-2.jpg"],
    "desc": "Ensemble noir total : lignes nettes et matière premium. L'élégance décontractée.",
    "fabric": "Molleton premium · 400 g/m²", "new": false
  },
  {
    "id": "sneakers-nude-runner", "name": "Sneakers Nude Runner", "cat": "Chaussures", "collection": "concrete-bloom",
    "price": 109.9, "oldPrice": null, "badge": "Vue 3D", "rating": 4.8, "reviews": 96,
    "colors": [{"name": "Beige", "hex": "#cdb693"}, {"name": "Blanc", "hex": "#ece6da"}],
    "sizes": SZ_SHOE,
    "images": ["assets/img/shop/sneakers-nude-runner-1.jpg", "assets/img/shop/sneakers-nude-runner-2.jpg"],
    "desc": "La sneaker signature : silhouette chunky maîtrisée, tons nude et détails L. Visualisable en 3D.",
    "fabric": "Tige mesh recyclé & cuir vegan · semelle EVA", "new": true
  },
  {
    "id": "sneakers-blanc-minimal", "name": "Sneakers Blanc Minimal", "cat": "Chaussures", "collection": "off-duty",
    "price": 104.0, "oldPrice": null, "badge": "Vue 3D", "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Blanc", "hex": "#ece6da"}, {"name": "Beige", "hex": "#cdb693"}],
    "sizes": SZ_SHOE,
    "images": ["assets/img/shop/sneakers-blanc-minimal-1.jpg", "assets/img/shop/sneakers-blanc-minimal-2.jpg"],
    "desc": "Basket blanche minimale, lignes épurées. Le sneaker propre qui va avec tout.",
    "fabric": "Cuir vegan · semelle caoutchouc", "new": false
  },
  {
    "id": "sneakers-mocha", "name": "Sneakers Mocha", "cat": "Chaussures", "collection": "night-shift",
    "price": 112.0, "oldPrice": null, "badge": "Vue 3D", "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Marron", "hex": "#6f5648"}, {"name": "Noir", "hex": "#262220"}],
    "sizes": SZ_SHOE,
    "images": ["assets/img/shop/sneakers-mocha-1.jpg", "assets/img/shop/sneakers-mocha-2.jpg"],
    "desc": "Sneaker marron moka, allure rétro-running et finitions soignées.",
    "fabric": "Suédine vegan & mesh · EVA", "new": false
  },
  {
    "id": "tote-toile-beige", "name": "Tote Bag Toile Beige", "cat": "Accessoires", "collection": "off-duty",
    "price": 29.0, "oldPrice": null, "badge": null, "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Beige", "hex": "#cdb693"}, {"name": "Marron", "hex": "#6f5648"}],
    "sizes": UNI,
    "images": ["assets/img/shop/tote-toile-beige-1.jpg", "assets/img/shop/tote-toile-beige-2.jpg"],
    "desc": "Tote bag en toile coton épaisse, anses longues et marquage L. discret. Le compagnon du quotidien.",
    "fabric": "Toile coton 100% · 320 g/m²", "new": false
  },
  {
    "id": "casquette-noir", "name": "Casquette Noir", "cat": "Accessoires", "collection": "night-shift",
    "price": 26.0, "oldPrice": null, "badge": null, "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Noir", "hex": "#262220"}, {"name": "Beige", "hex": "#cdb693"}],
    "sizes": UNI,
    "images": ["assets/img/shop/casquette-noir-1.jpg", "assets/img/shop/casquette-noir-2.jpg"],
    "desc": "Casquette 6 panneaux en coton sergé, broderie L. ton sur ton. Visière préformée.",
    "fabric": "Coton sergé · réglable", "new": false
  },
  {
    "id": "bonnet-cotele-rose", "name": "Bonnet Côtelé Rose", "cat": "Accessoires", "collection": "concrete-bloom",
    "price": 24.0, "oldPrice": null, "badge": null, "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Rose", "hex": "#c9a8a2"}, {"name": "Blanc", "hex": "#ece6da"}],
    "sizes": UNI,
    "images": ["assets/img/shop/bonnet-cotele-rose-1.jpg", "assets/img/shop/bonnet-cotele-rose-2.jpg"],
    "desc": "Bonnet côtelé rose poudré, maille douce et revers. Chaleur et douceur.",
    "fabric": "Maille côtelée · acrylique doux", "new": true
  },
  {
    "id": "lunettes-marron", "name": "Lunettes Écaille Marron", "cat": "Accessoires", "collection": "off-duty",
    "price": 39.0, "oldPrice": null, "badge": null, "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Marron", "hex": "#6f5648"}, {"name": "Noir", "hex": "#262220"}],
    "sizes": UNI,
    "images": ["assets/img/shop/lunettes-marron-1.jpg", "assets/img/shop/lunettes-marron-2.jpg"],
    "desc": "Lunettes de soleil monture écaille marron, verres teintés. Le détail qui finit le look.",
    "fabric": "Acétate · verres UV400", "new": false
  },
  {
    "id": "sac-bandouliere-noir", "name": "Sac Bandoulière Noir", "cat": "Accessoires", "collection": "night-shift",
    "price": 59.0, "oldPrice": null, "badge": null, "rating": 4.8, "reviews": 60,
    "colors": [{"name": "Noir", "hex": "#262220"}, {"name": "Marron", "hex": "#6f5648"}],
    "sizes": UNI,
    "images": ["assets/img/shop/sac-bandouliere-noir-1.jpg", "assets/img/shop/sac-bandouliere-noir-2.jpg"],
    "desc": "Petit sac bandoulière noir, format compact et fermoir L. Élégant et pratique.",
    "fabric": "Cuir vegan · doublure textile", "new": false
  },
];

COLLECTIONS.forEach(c => { c.count = PRODUCTS.filter(p => p.collection === c.slug).length; });
const CATEGORIES = [...new Set(PRODUCTS.map(p => p.cat))];

function getProduct(id) { return PRODUCTS.find(p => p.id === id); }
function getCollection(slug) { return COLLECTIONS.find(c => c.slug === slug); }

if (typeof window !== "undefined") {
  window.PRODUCTS = PRODUCTS; window.COLLECTIONS = COLLECTIONS; window.CATEGORIES = CATEGORIES;
  window.getProduct = getProduct; window.getCollection = getCollection;
}
