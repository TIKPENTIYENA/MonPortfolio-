# Portfolio — Dibé TIKPENTIYENA

Portfolio one-page statique en français, sans framework ni dépendance à installer. Les contenus éditables sont regroupés dans `data.js` ; le HTML, le style et les interactions sont dans `index.html`, `styles.css` et `app.js`.

## Prévisualiser

Ouvrir `index.html` dans un navigateur moderne. Pour une prévisualisation locale avec un serveur HTTP, lancer par exemple `py -m http.server 8000` dans ce dossier, puis ouvrir `http://localhost:8000`.

## Hébergement gratuit

### GitHub Pages

1. Créer un dépôt GitHub et y déposer les fichiers du portfolio.
2. Dans **Settings → Pages**, sélectionner **Deploy from a branch**, choisir la branche `main` et le dossier `/ (root)`, puis enregistrer.
3. Attendre la publication ; GitHub affiche l’URL du site dans la page Pages.

### Netlify

1. Se connecter à Netlify et choisir **Add new site → Deploy manually**.
2. Glisser-déposer le dossier du site, ou connecter le dépôt GitHub.
3. Aucun build command ni dossier de publication spécifique n’est nécessaire.

### Vercel

1. Importer le dépôt depuis GitHub dans Vercel.
2. Choisir le preset **Other** et laisser la commande de build vide.
3. Déployer le projet à la racine.

## Personnalisation avant publication

- Dans `data.js`, remplacer les URLs vides de GitHub et LinkedIn et ajouter les dépôts/démos quand ils seront disponibles.
- Ajouter les captures d’écran et les compléter dans les illustrations des cartes si souhaité.
- Mesurer le temps de réponse de l’application du stage avant/après et remplacer le texte « à mesurer » par le résultat vérifié.
- Ajouter l’URL vérifiable de l’attestation IBM Data Science.
- Préciser le fournisseur cloud choisi, les technologies et les liens des projets d’emploi du temps et de restaurant.
- Ajouter un PDF de CV si souhaité ; le bouton actuel ouvre la boîte d’impression du navigateur pour imprimer ou enregistrer une version CV en PDF.
- Choisir et renseigner l’objectif de certification. Le numéro de téléphone et l’adresse physique ne sont pas inclus.

## Décrire un projet data dans son README

Une structure simple et convaincante :

1. **Contexte et problème** — qui rencontre quelle difficulté, et pourquoi cela compte.
2. **Solution et contribution personnelle** — décisions prises, tâches réalisées, limites éventuelles.
3. **Architecture** — schéma du flux (source → ingestion → stockage → transformation → consommation), services et choix techniques.
4. **Données et qualité** — source/licence, volume, contrôles, tests, gestion des erreurs et de la confidentialité.
5. **Exécution reproductible** — prérequis, variables d’environnement sans secrets, installation et commandes exactes.
6. **Résultats mesurés** — métriques, méthode de mesure, référence de comparaison et compromis ; ne pas inventer de chiffres.
7. **Captures, démo et prochaines étapes** — éléments visuels utiles, limites connues et travaux encore en cours.
