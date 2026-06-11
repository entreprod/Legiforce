# 🌿 BRANCHES & VERSIONING — LEGIFORCE

Mémo d'organisation Git (décisions loangm, juin 2026). **À relire en début de session.**

## Les 3 branches (fourche parallèle depuis `main`)
| Branche | Rôle | Vercel | Contenu |
|---|---|---|---|
| 🔴 `main` | **site / PROD** | ✅ déploie | le site (html/css/js/assets) ; `.claude/`+`CLAUDE.md` **autorisés mais exclus du déploiement** via `.vercelignore`. |
| 🔵 `kit` | **outils / skills** | 🚫 `deploymentEnabled.kit=false` | CLAUDE.md, `.claude/`, leçons, ce mémo. |
| 🟢 `dev` | **travail** | 🚫 `deploymentEnabled.dev=false` | forkée de `main`, sans kit ; on y dev les fix. |

**Flux :** je développe/teste un fix sur `dev` → quand c'est prêt, je **cherry-pick le
commit SITE vers `main`** (qui déploie). Les évolutions d'outils vont sur `kit`.
`kit` **et** `dev` forkent tous deux de `main` (au même commit) = **fourche parallèle**.

## Graphe de commits (à savoir lire/dessiner)
- C'est un **DAG** (graphe orienté acyclique). Sur GitHub = **« Network graph »**
  (Insights → Network). Je sais le redessiner en **style plan de métro / RER**
  (voir `branches-graph.png` à côté de ce fichier) :
  - tronc 🔵 kit (haut) → 🔴 main (bas) qui se rejoignent au commit de fork ;
  - 🟢 dev forke à droite depuis ce même commit.
- Génération du PNG : page HTML + SVG (points = commits, lignes colorées = voies,
  courbes = fourches) → capture Playwright (chromium dans `/opt/pw-browsers`).

## Tableau de versioning (format à produire sur demande)
Pour **chaque branche**, recap des **5 derniers commits** :

| Code | Heure | Recap (fix) |
|---|---|---|
| `sha7` | jj/mm hh:mm | description courte du fix |

Commandes : `git log -5 --format='%h|%cd|%s' --date=format:'%d/%m %H:%M' origin/<branche>`.
Pour situer en prod : comparer le SHA en tête de `legiforce.vercel.app` (MCP Vercel
`get_deployment`) au dernier commit de `main`.

**Exemple concret (une table PAR branche) :**

🔴 `main` — site / prod
| Code | Heure | Recap |
|---|---|---|
| `15198f5` | 11/06 02:53 | point « LEGIFORCE. » simple (bordure retirée) — en prod |
| `cce3ea5` | 10/06 21:13 | point réduit |
| … (5 lignes) | | |

(idem pour 🔵 `kit` et 🟢 `dev`). Toujours **5 lignes/branche**, **les plus récentes en haut**.

## Règles fermes (rappels session)
- **Auto-sync DÉSACTIVÉ** (`.claude/hooks/auto-sync.sh` = no-op) → **tous les pushes manuels**.
- **Lodekit en PAUSE** → leçons sur la branche `kit` du repo, pas sur `loangm/Lodekit`.
- **`.claude/`+`CLAUDE.md` peuvent rester sur `main`** mais **exclus du déploiement** via
  `.vercelignore` (Vercel ne les sert pas). ⚠️ Un commit doc-only sur `main` **déclenche
  quand même un build** (quota) → garder les évolutions kit sur `kit`/`dev`.
- **« Compare & pull request »** (GitHub propose kit/dev → main) = **À IGNORER**.
- **Vercel** : plan Hobby ≈ **100 builds / 24 h** (compteur au niveau **compte** ;
  recréer le projet ne réinitialise PAS le quota). Symptôme quota atteint : push reçu
  mais **aucun build créé**, commit en **croix rouge** GitHub (statut Vercel), `live:false`.
  → **vérifier chaque déploiement via le MCP Vercel** (`list_projects` → `list_deployments`)
  avant d'annoncer « déployé ✅ ». Si bloqué : attendre la fenêtre 24 h.
- **Force-push `main`** : uniquement sur demande explicite.
- Réponses **courtes** ; tableau de check **seulement sur une vraie action**.

> 📒 **Jargon Git/GitHub** : voir `.claude/GIT-JARGON.md` (+ `git-cheatsheet.png`).
