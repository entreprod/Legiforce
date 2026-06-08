# LEGIFORCE — Boutique streetwear féminin

Boutique e-commerce **statique** : HTML / CSS / JavaScript vanilla, **sans dépendance ni build**.
Le site s'ouvre directement dans un navigateur et se déploie tel quel (Vercel, GitHub Pages, Netlify…).

🔗 Démo : https://legiforce.vercel.app

## Ouvrir le site

**Le plus simple :** double-cliquez sur `index.html`.

**Serveur local (recommandé) :**
```bash
python -m http.server 5500
# puis ouvrez http://localhost:5500
```

## Pages

| Page | Fichier |
|------|---------|
| Accueil | `index.html` |
| Boutique (filtres, tri, recherche) | `boutique.html` |
| Collections | `collections.html` |
| Fiche produit | `produit.html?id=...` |
| Panier | `panier.html` |
| Paiement (étape commande) | `checkout.html` |
| Favoris | `favoris.html` |
| Connexion / Inscription | `compte.html` |
| La Maison (notre histoire) | `la-maison.html` |
| Contact + FAQ | `contact.html` |
| Mentions légales · CGV · Confidentialité | `mentions-legales.html` · `cgv.html` · `confidentialite.html` |

## Fonctionnalités

- 🛒 **Panier** persistant (localStorage) : ajout, quantités, livraison offerte dès 80 €, code promo `STREET10` (−10 %).
- ❤️ **Favoris** persistants.
- 🔎 **Boutique** : filtres catégorie / collection / couleur / prix, tri, recherche.
- 📱 **Responsive** mobile-first (menu mobile, grilles adaptatives, hero plein écran).
- ✨ Animations au scroll, bandeaux défilants, micro-interactions.

## Structure du code

```
.
├── *.html                     → une page = un fichier à la racine (URLs Vercel)
├── vercel.json                → config de déploiement (en-têtes HTTP, cache)
├── robots.txt                 → directives de crawl (référence le sitemap)
├── sitemap.xml                → plan du site (SEO)
└── assets/
    ├── css/
    │   ├── style.css           → point d'entrée (@import des partials)
    │   ├── base/               → tokens, reset, utilitaires, responsive global
    │   ├── components/         → boutons, header, cartes, footer, toast…
    │   ├── layout/             → hero, bandeau défilant, hero intérieur
    │   └── pages/              → styles propres à chaque page
    ├── js/
    │   ├── products.js         → données : PRODUCTS, COLLECTIONS, CATEGORIES
    │   ├── site.js             → header/footer injectés, panier, favoris, UI
    │   ├── pages/              → logique propre à chaque page (1 fichier / page)
    │   └── vendor/             → libs tierces (model-viewer)
    ├── img/                    → visuels, rangés par usage
    │   ├── catalog/            → photos produits (fiches & cartes)
    │   ├── hero/               → visuels de bannière (accueil)
    │   ├── collections/        → visuels de collections
    │   ├── looks/              → lookbook / éditorial
    │   └── products/           → visuels produits éditoriaux
    └── models/                 → modèle 3D (sneaker.glb)
```

Chaque page charge, dans l'ordre : `products.js` → `site.js` → `pages/<page>.js`.

> ⚠️ L'en-tête, la navigation et le pied de page **ne sont pas dans le HTML** :
> ils sont générés par `buildHeader()` / `buildFooter()` dans `assets/js/site.js`
> et injectés dans `#site-header` / `#site-footer`.

## Personnalisation

- **Produits** : `assets/js/products.js`.
- **Couleurs / typographie** : variables CSS dans `assets/css/base/_tokens.css`
  (`--accent` = corail de marque, `--ink`, `--bg`…).
- **Style d'un composant / d'une page** : le partial correspondant dans `assets/css/`.
- **Coordonnées / mentions légales** : directement dans les `.html`.

> Visuels issus de banques d'images libres de droits (Unsplash). Société et données fictives — site de démonstration.
