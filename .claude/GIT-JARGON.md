# 🧭 Jargon Git / GitHub — fiche-mémo (Legiforce)

Voir aussi le PNG `git-cheatsheet.png` à côté. Sert à **traduire le vocabulaire de
loangn en termes Git exacts** quand on dev ensemble.

## ① Parcours d'une modif
`Working dir` →(**git add**)→ `Staging` →(**git commit**)→ `dépôt local (.git)`
→(**git push**)→ `GitHub (origin)`. Retour = **git fetch / pull**.
**clone** = 1ʳᵉ copie d'un repo en local · **fork** = copie sur TON compte GitHub.

## ② Intégrer une branche (4 façons)
- **Merge** : fusionne, garde les 2 historiques, crée un **commit de fusion** (2 parents). Ramène TOUS les commits.
- **Rebase** : rejoue les commits par-dessus la cible → **linéaire**, **SHA réécrits**.
- **Squash** : condense plusieurs commits en **UN seul** (propre, perd le détail).
- **Pull Request** : la **demande** (GitHub) ; à l'intérieur on choisit merge/rebase/squash.
- **Cherry-pick** : copier **UN** commit précis sur une autre branche (ce qu'on utilise pour dev→main).

## ③ Glossaire
repository = le projet versionné · commit = instantané enregistré · branch = ligne de
travail · HEAD = pointeur sur le commit courant · checkout/switch = changer de branche ·
fork = copie sur ton compte · clone = copier en local · origin/remote = le distant ·
cherry-pick = copier 1 commit · tag/release = marque une version · diff = les différences ·
conflit = 2 modifs au même endroit · revert = annule via commit inverse (sûr) ·
reset = recule HEAD (réécrit) · stash = mettre de côté sans committer · issue = ticket ·
CI/CD = déploiement auto (Vercel) · .gitignore = fichiers non versionnés ·
fork-point/merge-base = là où 2 branches se séparent · fast-forward = avancer sans fusion ·
upstream = la branche distante suivie.

## ④ Ce que loangm dit  →  le terme exact
| Ce que tu dis | Terme |
|---|---|
| « la version qui marche / le site en ligne » | la branche **main** / la **prod** |
| « mon brouillon, ma version à moi » | une **branche** (ex. `dev`) |
| « enregistrer / sauvegarder un changement » | **commit** |
| « envoyer sur GitHub » | **push** |
| « récupérer la dernière version » | **pull / fetch** |
| « copier juste CE changement-là » | **cherry-pick** |
| « fusionner deux versions » | **merge** |
| « remettre comme avant » | **revert** (sûr) / **reset** (réécrit) |
| « mettre de côté sans enregistrer » | **stash** |
| « là où ça se sépare en deux » | **point de fork / merge-base** |
| « quand ça se mélange mal » | **conflit** (merge conflict) |
| « le truc qui déploie tout seul » | **CI/CD** (Vercel) |
