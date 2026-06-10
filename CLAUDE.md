# CLAUDE.md — LEGIFORCE

Consignes permanentes pour Claude Code sur ce dépôt. Lu automatiquement à chaque
session (y compris les sessions cloud depuis l'iPhone).

> 📋 Généré par le kit **Lodekit** (`/setup`). Garder ce fichier court et à jour :
> c'est la **carte** qui évite de tout relire (économie de tokens).

---

## 🌍 Déploiement & langue
- **Langue** : répondre, commenter et écrire l'interface en **français**.
- **Production** : https://legiforce.vercel.app — hébergé sur **Vercel**,
  redéployé automatiquement à chaque push sur la branche de prod.
- **Stack** : boutique e-commerce **statique** — HTML / CSS / JavaScript **vanilla**,
  **sans build ni dépendance** (pas de `package.json`, pas de bundler). Le site
  s'ouvre tel quel dans un navigateur.

## 🔗 Liens en fin de réponse
Donner les **trois liens du projet** — dans l'ordre : **GitHub** (repo), **tableau
de bord Vercel**, puis **live** (Vercel) — **une SEULE fois**, tout en bas.
🔡 **Tout en minuscules (impératif)** : aucun lien de fin ne doit contenir de
majuscule (les URLs GitHub sont insensibles à la casse → la minuscule marche).
⚠️ **Anti-répétition (impératif)** :
- jamais deux fois dans la même réponse ;
- **ne PAS les réafficher** sur une réponse de **suivi courte / un simple accusé
  de réception** (typiquement après le hook `Stop`, ou quand il n'y a rien de
  neuf) — sinon ils s'empilent message après message.

🟦 **Liens toujours en texte BRUT (impératif)** : ne jamais entourer un lien de
`**gras**` ou d'autre markdown — les caractères se collent à l'URL et cassent le
lien cliquable (404 sur iPhone). Vaut pour TOUT lien donné, pas que ceux de fin.

🔗 https://github.com/loangm/legiforce
🔗 https://vercel.com/loangm/legiforce
🔗 https://legiforce.vercel.app

*(Le hook `Stop` sert déjà de filet de sécurité pour le rappel.)*

## 🔁 Workflow Git OBLIGATOIRE (à chaque modif de code)
1. `git add` + `git commit` — message clair en **français**, format
   `type(scope): description` (ex. `fix(panier): corrige le total avec promo`).
2. **Push direct sur la branche de PRODUCTION** = la **branche par défaut du repo**
   (ici **`main`**). Détection robuste :
   ```bash
   BRANCH=$(git remote show origin | sed -n '/HEAD branch/s/.*: //p')
   git push -u origin "HEAD:$BRANCH"
   ```
   - Échec réseau : réessayer (backoff 2s/4s/8s/16s). Rejet non-fast-forward :
     `git fetch` → `git rebase origin/$BRANCH` → repousser. Jamais de `--force`.
3. **Pas de Pull Request** — merge direct, sauf demande explicite.
4. Vercel redéploie tout seul ; visible sous ~1-2 min sur https://legiforce.vercel.app.

> ⚙️ Session cloud sur branche dédiée (`claude/...`) : le push direct sur `main`
> est explicitement autorisé pour ce repo.

## ✍️ Identité des commits
- Auteur **et** committer = **`loangm <loangm@users.noreply.github.com>`**
  (email masqué via l'adresse noreply GitHub).
- Régler en début de session :
  ```bash
  git config user.name  "loangm"
  git config user.email "loangm@users.noreply.github.com"
  ```
- Ne **jamais** écrire l'identifiant de modèle (`claude-...`) dans un commit/PR/commentaire.

## 🏗️ Architecture du projet
Site multi-pages statique : **une page = un fichier `.html` à la racine** (URLs Vercel).

Ordre de chargement de chaque page : `products.js` → `site.js` → `pages/<page>.js`.

> ⚠️ **Piège majeur** : l'en-tête, la navigation et le pied de page **ne sont PAS
> dans le HTML**. Ils sont générés par `buildHeader()` / `buildFooter()` dans
> `assets/js/site.js` et injectés dans `#site-header` / `#site-footer`.

Carte « fonctionnalité → fichier » :

| Besoin | Fichier |
|---|---|
| **Données produits / collections / catégories** | `assets/js/products.js` (`PRODUCTS`, `COLLECTIONS`, `CATEGORIES`) |
| **Header, footer, panier, favoris, UI globale** | `assets/js/site.js` |
| **Logique d'une page** | `assets/js/pages/<page>.js` (1 fichier / page) |
| **Libs tierces** (model-viewer 3D) | `assets/js/vendor/` |
| **Couleurs / typo / design tokens** | `assets/css/base/_tokens.css` (`--accent` glycine (violet), `--ink`, `--bg`…) |
| **Point d'entrée CSS** | `assets/css/style.css` (`@import` des partials) |
| **Style d'un composant** | `assets/css/components/_*.css` (boutons, header, cartes, footer, toast…) |
| **Style d'une page** | `assets/css/pages/_*.css` |
| **Layout** (hero, bandeau défilant) | `assets/css/layout/_*.css` |
| **Config déploiement** | `vercel.json` (en-têtes HTTP, cache) |
| **SEO** | `robots.txt`, `sitemap.xml` |
| **Coordonnées / mentions légales** | directement dans les `.html` |

Pages : `index` · `boutique` (filtres/tri/recherche) · `collections` · `produit`
(`?id=...`) · `panier` · `checkout` · `favoris` · `compte` · `la-maison` ·
`contact` · `mentions-legales` · `cgv` · `confidentialite`.

Fonctionnalités clés : panier persistant (localStorage, livraison offerte ≥ 80 €,
code promo `STREET10` −10 %), favoris persistants, filtres boutique, responsive
mobile-first, animations au scroll.

## ⚡ Efficacité & économie de tokens
1. **S'appuyer sur ce `CLAUDE.md`** (carte) plutôt que de scanner tout le repo.
2. Pour une question sur un **produit / un prix** → lire `assets/js/products.js`,
   **pas** toutes les pages.
3. Pour localiser dans un fichier → **Grep** (ancres connues : `buildHeader`,
   `PRODUCTS`, nom de classe CSS) puis Read avec `offset`/`limit`.
4. **graphify** : non installé. Le repo est moyen (≈49 fichiers) ; l'indexer
   (`graphify .`) ferait gagner des tokens sur les prochaines sessions si tu
   l'installes. Sinon le hook reste inactif (zéro impact) et le `CLAUDE.md` suffit.
5. **`/compact`** quand la conversation s'allonge.
6. **Pas de méta-narration** : appliquer les automatismes du kit (identité git
   `loangm`, hook `Stop`, règle des liens de fin, etc.) **silencieusement**. Ne pas
   répéter ni expliquer à chaque réponse ce qui est censé être fait par défaut.

## 🎨 UI / design
- Pour concevoir ou revoir une UI : utiliser le skill **ui-ux-pro-max**
  (`--design-system` d'abord, puis recherches ciblées par domaine/stack).
- **Tester les changements visuels en dark ET light** quand le projet a un thème.
- Pas d'emoji comme icône (SVG : Heroicons/Lucide/Simple-icons) ; `cursor-pointer`
  sur tout élément cliquable ; transitions 150-300ms ; respect `prefers-reduced-motion`.
- 🖼️ **Proposer plusieurs visuels = DÉMO DIRECTE obligatoire** : ne jamais se
  contenter de liens de recherche ou de descriptions. Fournir un aperçu **visible**
  (page/galerie de prévisualisation à ouvrir, ou image envoyée) pour voir les
  options en vrai et choisir.

## 🔐 Sécurité / dette technique
- Ne **jamais** committer de secret. Variables sensibles → **env Vercel**.
- **Tokens (GitHub/Vercel)** : loangm les fournit à la demande quand c'est
  nécessaire (clone repo privé, push, déploiement). **Ne pas lui rappeler de les
  révoquer** — il gère lui-même. Toujours les garder hors des logs et hors du dépôt.
- Site de démonstration : société et données **fictives**, visuels libres de droits
  (Unsplash). Aucun back-end ni paiement réel — panier/favoris en `localStorage`.

---
*Préférences globales gérées par le kit Lodekit. Pièges spécifiques au projet à
documenter ci-dessus au fil de l'eau.*
