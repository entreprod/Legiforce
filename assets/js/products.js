/* ==========================================================================
   LEGIFORCE — Données produits & collections
   ========================================================================== */

const COLLECTIONS = [
  {
    "slug": "night-shift",
    "name": "Night Shift",
    "tagline": "Total black, énergie nocturne",
    "desc": "Des pièces sombres et techniques pensées pour la ville après la tombée de la nuit. Coupes oversize, matières mates et détails réfléchissants.",
    "image": "assets/img/products/product-sneakers-2.jpg",
    "count": 0
  },
  {
    "slug": "concrete-bloom",
    "name": "Concrete Bloom",
    "tagline": "Le street rencontre la couleur",
    "desc": "Un vestiaire urbain qui ose les teintes acidulées et les imprimés graphiques. Pour celles qui n'ont pas peur de prendre la rue.",
    "image": "assets/img/products/product-sneakers-1.jpg",
    "count": 0
  },
  {
    "slug": "off-duty",
    "name": "Off Duty",
    "tagline": "Le confort élevé au rang d'art",
    "desc": "Molletons brossés, jogs fuselés et basiques premium. Le dressing parfait entre le studio, le café et le skatepark.",
    "image": "assets/img/hero/hero-3.jpg",
    "count": 0
  }
];

const PRODUCTS = [
  {
    "id": "hoodie-oversize-noir",
    "name": "Hoodie Oversize Eclipse",
    "cat": "Sweats & Hoodies",
    "collection": "night-shift",
    "price": 89.9,
    "oldPrice": null,
    "badge": "Bestseller",
    "rating": 4.9,
    "reviews": 214,
    "colors": [
      {
        "name": "Noir",
        "hex": "#1a1a1a"
      },
      {
        "name": "Anthracite",
        "hex": "#4b4f54"
      },
      {
        "name": "Crème",
        "hex": "#e9e3d5"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/sweat-navy.jpg",
      "assets/img/catalog/sweat-grey.jpg"
    ],
    "desc": "Le hoodie signature LEGIFORCE. Molleton gratté 420g/m², coupe oversize droite et capuche doublée.",
    "fabric": "80% coton bio, 20% polyester recyclé · 420 g/m²",
    "new": false
  },
  {
    "id": "sweat-zip-tonal",
    "name": "Sweat Zippé Tonal Fog",
    "cat": "Sweats & Hoodies",
    "collection": "night-shift",
    "price": 94.9,
    "oldPrice": null,
    "badge": "Bestseller",
    "rating": 4.8,
    "reviews": 158,
    "colors": [
      {
        "name": "Anthracite",
        "hex": "#4b4f54"
      },
      {
        "name": "Noir",
        "hex": "#1a1a1a"
      },
      {
        "name": "Gris chiné",
        "hex": "#9b9690"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/sweat-grey.jpg",
      "assets/img/catalog/sweat-navy.jpg"
    ],
    "desc": "Sweat zippé col montant à broderie ton sur ton. Molleton dense pour les soirées fraîches.",
    "fabric": "80% coton bio, 20% polyester recyclé · 400 g/m²",
    "new": false
  },
  {
    "id": "crop-zip-hoodie",
    "name": "Crop Hoodie Zip Pulse",
    "cat": "Sweats & Hoodies",
    "collection": "concrete-bloom",
    "price": 74.9,
    "oldPrice": 89.9,
    "badge": "Promo",
    "rating": 4.7,
    "reviews": 121,
    "colors": [
      {
        "name": "Rose",
        "hex": "#e8a0b4"
      },
      {
        "name": "Corail",
        "hex": "#e8836a"
      },
      {
        "name": "Noir",
        "hex": "#1a1a1a"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/crop-pink.jpg",
      "assets/img/catalog/hoodie-pink.jpg"
    ],
    "desc": "Hoodie zippé court à capuche structurée. Idéal pour superposer et jouer les contrastes.",
    "fabric": "85% coton, 15% polyester · 340 g/m²",
    "new": false
  },
  {
    "id": "hoodie-bloom",
    "name": "Hoodie Bloom Halo",
    "cat": "Sweats & Hoodies",
    "collection": "concrete-bloom",
    "price": 84.9,
    "oldPrice": null,
    "badge": null,
    "rating": 4.8,
    "reviews": 64,
    "colors": [
      {
        "name": "Rose",
        "hex": "#e8a0b4"
      },
      {
        "name": "Crème",
        "hex": "#e9e3d5"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/hoodie-pink.jpg",
      "assets/img/catalog/sweater-pink.jpg"
    ],
    "desc": "Hoodie oversize teinté dans la masse, poche kangourou et cordon coton.",
    "fabric": "100% coton bio · 380 g/m²",
    "new": true
  },
  {
    "id": "sweater-cloud",
    "name": "Sweat Col Rond Cloud",
    "cat": "Sweats & Hoodies",
    "collection": "off-duty",
    "price": 69.9,
    "oldPrice": null,
    "badge": null,
    "rating": 4.7,
    "reviews": 88,
    "colors": [
      {
        "name": "Rose",
        "hex": "#e8a0b4"
      },
      {
        "name": "Crème",
        "hex": "#e9e3d5"
      },
      {
        "name": "Gris chiné",
        "hex": "#9b9690"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/sweater-pink.jpg",
      "assets/img/catalog/crop-pink.jpg"
    ],
    "desc": "Sweat col rond en molleton brossé ultra doux, coupe droite.",
    "fabric": "70% coton, 30% polyester recyclé · 360 g/m²",
    "new": false
  },
  {
    "id": "tee-graphic-bloom",
    "name": "T-shirt Graphic Bloom",
    "cat": "T-shirts",
    "collection": "concrete-bloom",
    "price": 39.9,
    "oldPrice": null,
    "badge": "Nouveau",
    "rating": 4.8,
    "reviews": 92,
    "colors": [
      {
        "name": "Blanc",
        "hex": "#f3efe6"
      },
      {
        "name": "Lavande",
        "hex": "#c9bfe0"
      },
      {
        "name": "Corail",
        "hex": "#e8836a"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/tee-print.jpg",
      "assets/img/catalog/tee-floral.jpg"
    ],
    "desc": "T-shirt jersey épais à impression sérigraphiée exclusive. Coupe boxy, col côtelé.",
    "fabric": "100% coton bio peigné · 220 g/m²",
    "new": true
  },
  {
    "id": "tee-box-logo",
    "name": "T-shirt Box Logo",
    "cat": "T-shirts",
    "collection": "concrete-bloom",
    "price": 34.9,
    "oldPrice": null,
    "badge": "Nouveau",
    "rating": 4.7,
    "reviews": 58,
    "colors": [
      {
        "name": "Gris chiné",
        "hex": "#9b9690"
      },
      {
        "name": "Blanc",
        "hex": "#f3efe6"
      },
      {
        "name": "Corail",
        "hex": "#e8836a"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/tee-grl.jpg",
      "assets/img/catalog/tee-yellow.jpg"
    ],
    "desc": "T-shirt coupe boxy à logo encadré floqué. Col renforcé.",
    "fabric": "100% coton bio · 210 g/m²",
    "new": true
  },
  {
    "id": "tee-pink-pulse",
    "name": "T-shirt Pulse",
    "cat": "T-shirts",
    "collection": "concrete-bloom",
    "price": 32.9,
    "oldPrice": null,
    "badge": null,
    "rating": 4.6,
    "reviews": 47,
    "colors": [
      {
        "name": "Rose",
        "hex": "#e8a0b4"
      },
      {
        "name": "Corail",
        "hex": "#e8836a"
      },
      {
        "name": "Blanc",
        "hex": "#f3efe6"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/tee-pink.jpg",
      "assets/img/catalog/top-rose.jpg"
    ],
    "desc": "Tee coton doux coupe ajustée, teintes acidulées.",
    "fabric": "100% coton bio · 180 g/m²",
    "new": false
  },
  {
    "id": "tank-azure",
    "name": "Débardeur Court Azure",
    "cat": "T-shirts",
    "collection": "off-duty",
    "price": 27.9,
    "oldPrice": null,
    "badge": null,
    "rating": 4.5,
    "reviews": 39,
    "colors": [
      {
        "name": "Corail",
        "hex": "#e8836a"
      },
      {
        "name": "Bleu délavé",
        "hex": "#8aa3bf"
      },
      {
        "name": "Noir",
        "hex": "#1a1a1a"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/tank-red.jpg",
      "assets/img/catalog/tee-azure.jpg"
    ],
    "desc": "Débardeur côtelé court, parfait en superposition.",
    "fabric": "95% coton, 5% élasthanne",
    "new": false
  },
  {
    "id": "top-cream-boxy",
    "name": "Top Boxy Cream",
    "cat": "T-shirts",
    "collection": "off-duty",
    "price": 36.9,
    "oldPrice": null,
    "badge": null,
    "rating": 4.6,
    "reviews": 52,
    "colors": [
      {
        "name": "Crème",
        "hex": "#e9e3d5"
      },
      {
        "name": "Sable",
        "hex": "#cdbfa3"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/top-cream.jpg",
      "assets/img/catalog/tee-sky.jpg"
    ],
    "desc": "Top boxy maille fine, tombé fluide et col rond net.",
    "fabric": "100% coton · 200 g/m²",
    "new": false
  },
  {
    "id": "tee-long-stripe",
    "name": "Manches Longues Track",
    "cat": "T-shirts",
    "collection": "off-duty",
    "price": 44.9,
    "oldPrice": null,
    "badge": null,
    "rating": 4.6,
    "reviews": 71,
    "colors": [
      {
        "name": "Bleu délavé",
        "hex": "#8aa3bf"
      },
      {
        "name": "Crème",
        "hex": "#e9e3d5"
      },
      {
        "name": "Noir",
        "hex": "#1a1a1a"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/tee-sky.jpg",
      "assets/img/catalog/tee-azure.jpg"
    ],
    "desc": "Top manches longues côtelé, col montant pour un layering impeccable.",
    "fabric": "95% coton, 5% élasthanne",
    "new": false
  },
  {
    "id": "veste-bomber-tech",
    "name": "Bomber Technique Aero",
    "cat": "Vestes",
    "collection": "night-shift",
    "price": 139.9,
    "oldPrice": null,
    "badge": "Bestseller",
    "rating": 4.9,
    "reviews": 76,
    "colors": [
      {
        "name": "Noir",
        "hex": "#1a1a1a"
      },
      {
        "name": "Olive",
        "hex": "#5d6043"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/jacket-navy.jpg",
      "assets/img/catalog/vest-grey.jpg"
    ],
    "desc": "Bomber matelassé déperlant, doublure thermique et zips étanches.",
    "fabric": "Nylon recyclé déperlant · doublure thermique",
    "new": false
  },
  {
    "id": "veste-denim-patch",
    "name": "Veste en Jean Patchwork",
    "cat": "Vestes",
    "collection": "concrete-bloom",
    "price": 109.9,
    "oldPrice": null,
    "badge": "Nouveau",
    "rating": 4.9,
    "reviews": 43,
    "colors": [
      {
        "name": "Bleu délavé",
        "hex": "#8aa3bf"
      },
      {
        "name": "Indigo",
        "hex": "#3c4a63"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/jacket-denim.jpg",
      "assets/img/catalog/overshirt-denim.jpg"
    ],
    "desc": "Veste en jean oversize aux empiècements patchwork et coutures contrastées.",
    "fabric": "100% coton denim · lavage écologique",
    "new": true
  },
  {
    "id": "cardigan-ecru",
    "name": "Cardigan Maille Ecru",
    "cat": "Vestes",
    "collection": "off-duty",
    "price": 84.9,
    "oldPrice": null,
    "badge": null,
    "rating": 4.7,
    "reviews": 55,
    "colors": [
      {
        "name": "Crème",
        "hex": "#e9e3d5"
      },
      {
        "name": "Sable",
        "hex": "#cdbfa3"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/cardigan-ecru.jpg",
      "assets/img/catalog/top-cream.jpg"
    ],
    "desc": "Cardigan maille douce, boutonné, parfait mi-saison.",
    "fabric": "60% coton, 40% acrylique recyclé",
    "new": false
  },
  {
    "id": "overshirt-denim",
    "name": "Surchemise Denim",
    "cat": "Vestes",
    "collection": "off-duty",
    "price": 79.9,
    "oldPrice": null,
    "badge": null,
    "rating": 4.6,
    "reviews": 41,
    "colors": [
      {
        "name": "Bleu délavé",
        "hex": "#8aa3bf"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/overshirt-denim.jpg",
      "assets/img/catalog/jacket-denim.jpg"
    ],
    "desc": "Surchemise en denim souple, à porter ouverte ou fermée.",
    "fabric": "100% coton denim",
    "new": false
  },
  {
    "id": "vest-utility",
    "name": "Veste Sans Manches Utility",
    "cat": "Vestes",
    "collection": "night-shift",
    "price": 89.9,
    "oldPrice": null,
    "badge": null,
    "rating": 4.6,
    "reviews": 33,
    "colors": [
      {
        "name": "Gris chiné",
        "hex": "#9b9690"
      },
      {
        "name": "Noir",
        "hex": "#1a1a1a"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/vest-grey.jpg",
      "assets/img/catalog/jacket-navy.jpg"
    ],
    "desc": "Veste sans manches matelassée, poches multiples, esprit utilitaire.",
    "fabric": "Nylon recyclé",
    "new": true
  },
  {
    "id": "cargo-pant-utility",
    "name": "Pantalon Cargo Utility",
    "cat": "Pantalons",
    "collection": "off-duty",
    "price": 79.9,
    "oldPrice": 99.9,
    "badge": "Promo",
    "rating": 4.7,
    "reviews": 138,
    "colors": [
      {
        "name": "Kaki",
        "hex": "#6b6a52"
      },
      {
        "name": "Noir",
        "hex": "#1a1a1a"
      },
      {
        "name": "Sable",
        "hex": "#cdbfa3"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/pants-black.jpg",
      "assets/img/catalog/jeans-blue.jpg"
    ],
    "desc": "Cargo taille haute à poches multiples, bas resserrable, toile ripstop.",
    "fabric": "98% coton, 2% élasthanne · ripstop",
    "new": false
  },
  {
    "id": "jeans-straight",
    "name": "Jean Straight Raw",
    "cat": "Pantalons",
    "collection": "off-duty",
    "price": 84.9,
    "oldPrice": null,
    "badge": null,
    "rating": 4.7,
    "reviews": 96,
    "colors": [
      {
        "name": "Bleu délavé",
        "hex": "#8aa3bf"
      },
      {
        "name": "Indigo",
        "hex": "#3c4a63"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/jeans-blue.jpg",
      "assets/img/catalog/jeans-light.jpg"
    ],
    "desc": "Jean coupe droite taille haute en denim brut, finitions nettes.",
    "fabric": "100% coton denim",
    "new": false
  },
  {
    "id": "wideleg-tailored",
    "name": "Pantalon Wide Leg",
    "cat": "Pantalons",
    "collection": "off-duty",
    "price": 74.9,
    "oldPrice": null,
    "badge": null,
    "rating": 4.8,
    "reviews": 84,
    "colors": [
      {
        "name": "Crème",
        "hex": "#e9e3d5"
      },
      {
        "name": "Sable",
        "hex": "#cdbfa3"
      },
      {
        "name": "Noir",
        "hex": "#1a1a1a"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/wideleg-cream.jpg",
      "assets/img/catalog/jeans-light.jpg"
    ],
    "desc": "Pantalon large taille haute, tombé fluide et plis marqués.",
    "fabric": "65% viscose, 35% coton",
    "new": true
  },
  {
    "id": "pants-print-lounge",
    "name": "Pantalon Imprimé Bloom",
    "cat": "Pantalons",
    "collection": "concrete-bloom",
    "price": 59.9,
    "oldPrice": 72.9,
    "badge": "Promo",
    "rating": 4.5,
    "reviews": 38,
    "colors": [
      {
        "name": "Rose",
        "hex": "#e8a0b4"
      },
      {
        "name": "Lavande",
        "hex": "#c9bfe0"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/pants-print.jpg",
      "assets/img/catalog/lounge-pant.jpg"
    ],
    "desc": "Pantalon fluide à imprimé all-over, taille élastiquée confort.",
    "fabric": "100% viscose",
    "new": false
  },
  {
    "id": "jogger-brushed",
    "name": "Jogger Brushed Cloud",
    "cat": "Joggings",
    "collection": "off-duty",
    "price": 69.9,
    "oldPrice": null,
    "badge": null,
    "rating": 4.8,
    "reviews": 167,
    "colors": [
      {
        "name": "Gris chiné",
        "hex": "#9b9690"
      },
      {
        "name": "Noir",
        "hex": "#1a1a1a"
      },
      {
        "name": "Chocolat",
        "hex": "#5b4636"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/jogger-grey.jpg",
      "assets/img/catalog/jogger-charcoal.jpg"
    ],
    "desc": "Jogger fuselé en molleton brossé, taille à cordon, chevilles resserrées.",
    "fabric": "70% coton, 30% polyester recyclé · 380 g/m²",
    "new": false
  },
  {
    "id": "jogger-storm",
    "name": "Jogger Tapered Storm",
    "cat": "Joggings",
    "collection": "night-shift",
    "price": 72.9,
    "oldPrice": null,
    "badge": "Bestseller",
    "rating": 4.9,
    "reviews": 142,
    "colors": [
      {
        "name": "Noir",
        "hex": "#1a1a1a"
      },
      {
        "name": "Anthracite",
        "hex": "#4b4f54"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/jogger-black.jpg",
      "assets/img/catalog/jogger-charcoal.jpg"
    ],
    "desc": "Jogger fuselé molleton dense, poches zippées, allure technique.",
    "fabric": "80% coton bio, 20% polyester recyclé · 400 g/m²",
    "new": false
  },
  {
    "id": "jogger-mint-drift",
    "name": "Jogger Drift Mint",
    "cat": "Joggings",
    "collection": "off-duty",
    "price": 69.9,
    "oldPrice": null,
    "badge": null,
    "rating": 4.7,
    "reviews": 61,
    "colors": [
      {
        "name": "Vert d'eau",
        "hex": "#bfd8c9"
      },
      {
        "name": "Gris chiné",
        "hex": "#9b9690"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/jogger-mint.jpg",
      "assets/img/catalog/jogger-grey.jpg"
    ],
    "desc": "Jogger coupe relax couleur douce, parfait off-duty.",
    "fabric": "70% coton, 30% polyester recyclé",
    "new": true
  },
  {
    "id": "lounge-pant-cloud",
    "name": "Pantalon Lounge Cloud",
    "cat": "Joggings",
    "collection": "off-duty",
    "price": 54.9,
    "oldPrice": null,
    "badge": null,
    "rating": 4.6,
    "reviews": 44,
    "colors": [
      {
        "name": "Rose",
        "hex": "#e8a0b4"
      },
      {
        "name": "Crème",
        "hex": "#e9e3d5"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/lounge-pant.jpg",
      "assets/img/catalog/jogger-grey.jpg"
    ],
    "desc": "Pantalon lounge ultra doux, taille élastiquée, esprit cocooning.",
    "fabric": "95% coton, 5% élasthanne",
    "new": false
  },
  {
    "id": "robe-blanche-halo",
    "name": "Robe Courte Halo",
    "cat": "Robes",
    "collection": "off-duty",
    "price": 89.9,
    "oldPrice": null,
    "badge": null,
    "rating": 4.8,
    "reviews": 57,
    "colors": [
      {
        "name": "Blanc",
        "hex": "#f3efe6"
      },
      {
        "name": "Sable",
        "hex": "#cdbfa3"
      }
    ],
    "sizes": [
      "XS/S",
      "M/L",
      "XL"
    ],
    "images": [
      "assets/img/catalog/dress-white.jpg",
      "assets/img/collections/collection-3.jpg"
    ],
    "desc": "Robe courte fluide, manches légères, taille marquée.",
    "fabric": "100% coton bio",
    "new": true
  },
  {
    "id": "robe-sweat-oversize",
    "name": "Robe Sweat Oversize Halo",
    "cat": "Robes",
    "collection": "off-duty",
    "price": 84.9,
    "oldPrice": null,
    "badge": null,
    "rating": 4.8,
    "reviews": 89,
    "colors": [
      {
        "name": "Crème",
        "hex": "#e9e3d5"
      },
      {
        "name": "Gris chiné",
        "hex": "#9b9690"
      },
      {
        "name": "Noir",
        "hex": "#1a1a1a"
      }
    ],
    "sizes": [
      "XS/S",
      "M/L",
      "XL"
    ],
    "images": [
      "assets/img/collections/collection-3.jpg",
      "assets/img/products/product-sneakers-1.jpg"
    ],
    "desc": "Robe sweat mi-longue à capuche et poche kangourou. Confort absolu.",
    "fabric": "100% coton bio · 360 g/m²",
    "new": false
  },
  {
    "id": "sneakers-court-bold",
    "name": "Sneakers Court Bold",
    "cat": "Chaussures",
    "collection": "concrete-bloom",
    "price": 119.9,
    "oldPrice": null,
    "badge": "Nouveau",
    "rating": 4.6,
    "reviews": 54,
    "colors": [
      {
        "name": "Blanc",
        "hex": "#f3efe6"
      },
      {
        "name": "Crème",
        "hex": "#e9e3d5"
      }
    ],
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41"
    ],
    "images": [
      "assets/img/products/product-sneakers-2.jpg",
      "assets/img/looks/look-3.jpg"
    ],
    "desc": "Sneakers basses inspirées des terrains de basket vintage. Cuir grainé, semelle crantée.",
    "fabric": "Cuir & textile recyclé · semelle caoutchouc",
    "new": true
  },
  {
    "id": "sneakers-runner-mesh",
    "name": "Sneakers Runner Mesh",
    "cat": "Chaussures",
    "collection": "off-duty",
    "price": 104.9,
    "oldPrice": null,
    "badge": null,
    "rating": 4.7,
    "reviews": 63,
    "colors": [
      {
        "name": "Crème",
        "hex": "#e9e3d5"
      },
      {
        "name": "Gris chiné",
        "hex": "#9b9690"
      },
      {
        "name": "Noir",
        "hex": "#1a1a1a"
      }
    ],
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41"
    ],
    "images": [
      "assets/img/products/product-sneakers-2.jpg"
    ],
    "desc": "Runner légère à tige mesh respirante et semelle coussinée.",
    "fabric": "Mesh recyclé · semelle EVA",
    "new": false
  },
  {
    "id": "casquette-street-cap",
    "name": "Casquette Street Cap",
    "cat": "Accessoires",
    "collection": "concrete-bloom",
    "price": 29.9,
    "oldPrice": null,
    "badge": "Nouveau",
    "rating": 4.7,
    "reviews": 49,
    "colors": [
      {
        "name": "Noir",
        "hex": "#1a1a1a"
      },
      {
        "name": "Sable",
        "hex": "#cdbfa3"
      },
      {
        "name": "Corail",
        "hex": "#e8836a"
      }
    ],
    "sizes": [
      "Unique"
    ],
    "images": [
      "assets/img/products/product-denim.jpg",
      "assets/img/looks/look-3.jpg"
    ],
    "desc": "Casquette 6 panneaux à visière incurvée et logo brodé. Tour de tête réglable.",
    "fabric": "100% coton sergé · boucle métal",
    "new": true
  },
  {
    "id": "chaussettes-ribbed-duo",
    "name": "Chaussettes Ribbed (x2)",
    "cat": "Accessoires",
    "collection": "off-duty",
    "price": 14.9,
    "oldPrice": null,
    "badge": null,
    "rating": 4.6,
    "reviews": 77,
    "colors": [
      {
        "name": "Crème",
        "hex": "#e9e3d5"
      },
      {
        "name": "Noir",
        "hex": "#1a1a1a"
      }
    ],
    "sizes": [
      "36-40",
      "41-45"
    ],
    "images": [
      "assets/img/looks/look-3.jpg",
      "assets/img/products/product-denim.jpg"
    ],
    "desc": "Lot de deux paires de chaussettes côtelées à logo tissé.",
    "fabric": "80% coton peigné, 18% polyamide, 2% élasthanne",
    "new": false
  }
];

// Calcule le nombre de produits par collection
COLLECTIONS.forEach(c => { c.count = PRODUCTS.filter(p => p.collection === c.slug).length; });

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.cat))];

function getProduct(id) { return PRODUCTS.find(p => p.id === id); }
function getCollection(slug) { return COLLECTIONS.find(c => c.slug === slug); }

if (typeof window !== "undefined") {
  window.PRODUCTS = PRODUCTS;
  window.COLLECTIONS = COLLECTIONS;
  window.CATEGORIES = CATEGORIES;
  window.getProduct = getProduct;
  window.getCollection = getCollection;
}
