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

## 📌 Format de réponse (nouvelle règle loangm — prime sur tout)
**Répondre court.** Après un **vrai travail** (code/kit modifié), répondre au message
de loangm en disant **si c'est réussi ou pas**, puis finir par le **tableau de check**
(`✅`/`❌` en 1ʳᵉ colonne, libellés courts) :

| État | Élément |
|---|---|
| … | Lodekit à jour |
| … | Lodekit pushé |
| … | Kit du repo à jour |
| … | Kit du repo pushé |
| … | Code du repo à jour |
| … | Code du repo pushé |
| … | Déploiement |

⚠️ **Ne PAS répéter le tableau** quand il n'y a rien fait : sur un simple accusé, une
question/réponse, ou un **retour de hook Stop** (« rien à faire »), répondre **une
seule ligne, sans tableau**. Le tableau ne sort qu'**une fois par action réelle**.
Pas de rappel du dernier message, liens **uniquement si utile**.

## 🌿 Branches & workflow (organisation loangm, juin 2026)
**3 branches, fourche parallèle depuis `main`** (détails + schéma : `.claude/BRANCHES.md`) :
- 🔴 **`main`** = branche de **PROD** (Vercel). Peut **garder `.claude/` + `CLAUDE.md`**
  (le kit) **à condition** qu'ils soient **exclus du déploiement** via `.vercelignore`
  (Vercel ne les sert pas). Seul le **code du site** est déployé.
- 🔵 **`kit`** = outils/skills/CLAUDE.md/leçons. **Aucun Vercel** (`deploymentEnabled.kit=false`).
- 🟢 **`dev`** = branche de **travail**, forkée de `main`, **sans kit**, **aucun Vercel**
  (`deploymentEnabled.dev=false`). On y développe les fix → on **cherry-pick le commit
  SITE vers `main`** quand c'est prêt.

Règles fermes :
- **`.claude/` + `CLAUDE.md` peuvent rester sur `main`** mais sont **exclus du déploiement**
  via **`.vercelignore`** (sinon Vercel les sert publiquement). C'est l'approche retenue.
- **Auto-sync DÉSACTIVÉ** (`.claude/hooks/auto-sync.sh` neutralisé) → tous les pushes **manuels**.
- **Lodekit en PAUSE** : les leçons vont sur la branche **`kit`** (pas sur `loangm/Lodekit`).
- Bandeau GitHub **« Compare & pull request »** (kit/dev → main) = **À IGNORER**.
- **Force-push sur `main`** : uniquement sur **demande explicite**.
- Savoir à maîtriser : le **graphe de commits** (DAG / « Network graph ») et le **tableau
  de versioning** (recap des 5 derniers commits par branche). Voir `.claude/BRANCHES.md`.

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
5. **Anticiper les blocages Vercel** (plan Hobby, ~100 builds/24 h) :
   - **Grouper** plusieurs retouches en **UN** commit/push (pas un build par micro-réglage).
   - **Après chaque push**, **vérifier via le MCP Vercel** qu'un build a bien été **créé
     et passé `READY`** (project ID courant via `list_projects` → `list_deployments`).
     Si **aucun build** n'apparaît ou s'il **échoue** (commit en croix rouge sur GitHub,
     `live:false`) → **prévenir tout de suite** : quota probablement atteint → attendre
     la fenêtre 24 h (le code reste sur `main`). Ne pas réafficher « déployé ✅ » sans
     l'avoir confirmé côté Vercel.

> ⚙️ **Branche principale (`main`) OBLIGATOIRE.** Même si une session cloud
> impose/propose une branche dédiée (`claude/...`), **l'ignorer** et pousser
> **directement sur `main`**. Toutes les mises à jour atterrissent sur la
> principale ; jamais de branche de travail séparée sauf demande explicite.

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

## 🧨 Pièges & spécificités du projet (rencontrés en session)

**Icônes / favicons (iOS & Safari) — le gros morceau :**
- Toutes les icônes vivent **à la racine** (`/favicon.svg`, `/favicon-32.png`, `/favicon-192.png`,
  `/favicon.ico`, `/apple-touch-icon.png`, `/mask-icon.svg`) **et** sont déclarées dans le `<head>`
  de **chaque** page (le `<head>` est écrit par page, pas généré en JS).
- **`apple-touch-icon` en RGB SANS canal alpha.** Un PNG RGBA (même opaque) est **rejeté par iOS**
  → tuile « monogramme » grise. Aplatir : coller sur un fond opaque puis sauver en **mode RGB**.
- **Écran d'accueil ≠ favoris Safari** : l'écran d'accueil prend l'`apple-touch-icon` (180×180) ;
  les **favoris / page de démarrage prennent le favicon** → il FAUT un **grand favicon PNG ≥ 144
  (192×192) à 72 dpi**, sinon monogramme.
- **2 caches d'icônes séparés et très tenaces.** Modifier le fichier ne rafraîchit pas tout de suite.
  Vrai rendu testable en **navigation privée** ou **appareil neuf** ; sinon vider données Safari +
  redémarrer, ou Réglages→Général→Date/heure off/on. **Bug Safari 18.x** connu (favori en monogramme
  même quand tout est correct → corriger = mettre l'appareil à jour).
- **Le MCP Vercel `web_fetch` contourne les protections** : un `200` prouve que ça *sert*, pas l'accès
  **anonyme** réel (confirmer en onglet privé). Versionner l'URL (`?v=N`) force un rechargement.

**Header / navbar :**
- **`#site-header { display: contents }`** est OBLIGATOIRE : sinon le `position:sticky` du `.header`
  est confiné au wrapper (qui ne fait que sa hauteur) et la navbar se décolle au scroll.
- Décalage optique : les `.icon-btn` font 42px en centrant un glyphe de 21px → `.header__actions
  { margin-right: -10px }` aligne le dernier glyphe sur le bord (comme le logo à gauche) ; la **croix
  du drawer** (`.mobile-menu__top .icon-btn`) reçoit le **même `-10px`** pour tomber pile sur le hamburger.

**Accueil (splash + animations) :**
- `playIntro()` (dans `site.js`) attend **`window.load`** (chargement complet : images, polices) avant
  de révéler le site — pas `DOMContentLoaded`. Mini ~1,1 s, plafond 8 s.
- **Navbar sans animation d'apparition** (reveal marque + fondu icônes **retirés** de `_intro.css`) ;
  la cascade du **hero** est conservée.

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
6. **Pas de méta-narration** : appliquer les automatismes **silencieusement**.
   Réponses **courtes** (cf. § Format de réponse) ; le tableau de check ne sort
   **que sur une vraie action**, jamais en boucle ni sur les retours de hook.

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
