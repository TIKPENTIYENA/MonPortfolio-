# Portfolio — Dibé TIKPENTIYENA

Site statique en français, sans framework ni dépendances :

- `index.html` : structure et métadonnées ;
- `assets/css/styles.css` : présentation ;
- `assets/js/app.js` : initialisation et tableau de bord local ;
- `assets/js/portfolio-view.js` : rendu des sections du portfolio ;
- `assets/js/validation.js` : validation du JSON et des liens ;
- `data.json` : données du portfolio.

Les fichiers de présentation, de logique et de contenu restent séparés pour faciliter l’évolution du site.

## Prévisualisation et espace admin

Dans PowerShell, à la racine du dossier :

```powershell
py -m http.server 8000
```

Ouvrir ensuite `http://localhost:8000`. Le bouton flottant **Mon espace** est volontairement disponible uniquement sur `localhost` ou `127.0.0.1`. Il n’apparaît pas sur le site hébergé.

Le tableau de bord permet de modifier le profil, de gérer et réordonner compétences, projets, expériences et formations/certifications, d’importer une photo et un CV PDF, puis de prévisualiser le brouillon. Les modifications sont conservées dans le stockage local du navigateur utilisé pour l’édition.

### Publier des changements

Un hébergement statique ne peut pas écrire dans le dépôt GitHub et ne fournit pas de base de données. Le tableau de bord ne prétend donc pas publier directement :

1. Dans **Mon espace**, choisir **Exporter pour publier**. Le navigateur télécharge `data.json`.
2. Remplacer le `data.json` du projet par le fichier exporté.
3. Vérifier les changements, puis pousser sur GitHub :

```powershell
git status
git add index.html data.json assets/css/styles.css assets/js/app.js assets/js/portfolio-view.js assets/js/validation.js README.md .gitignore
git commit -m "Update portfolio content"
git push
```

GitHub Pages déploie ensuite la nouvelle version. **Tout est publié** signifie que le site chargé correspond au `data.json` du dépôt ; après des modifications locales, l’état reste **Brouillon non publié** jusqu’au remplacement du fichier et au push.

Les liens saisis dans le tableau de bord doivent utiliser `https://`. Les textes sont affichés comme du texte, pas interprétés comme du HTML.

## Importer / exporter

Le tableau de bord sait exporter le jeu de données complet en JSON et importer un fichier JSON existant. Les textes, la photo importée et le CV PDF sont inclus. La photo est limitée à 1 Mo et le PDF à 2 Mo pour rester adaptés au stockage local et au dépôt statique.

## Hébergement

### GitHub Pages

Dans **Settings → Pages**, choisir **Deploy from a branch**, la branche `main` et le dossier `/ (root)`. Enregistrer ; GitHub indiquera l’URL publiée.

### Netlify ou Vercel

Importer le dépôt ou glisser-déposer les fichiers du site. Aucun build command ni dossier de publication spécifique n’est nécessaire.

## À compléter

- Ajouter la photo, le CV PDF et de vraies captures d’écran des projets.
- Ajouter les liens GitHub/LinkedIn, le dépôt ou la démo du projet de recommandation et les liens des projets scolaires/restaurant.
- Ajouter une mesure réelle avant/après des performances observées pendant le stage.
- Ajouter le lien de vérification de l’attestation IBM Data Science.
- Préciser le fournisseur cloud, l’objectif de certification, les stacks et résultats encore manquants.

## Conseils pour les README de projets data

1. Décrire le problème, les utilisateurs concernés et le contexte.
2. Expliquer votre rôle, vos décisions et les limites du projet.
3. Ajouter un schéma lisible : source → ingestion → stockage → transformation → usage.
4. Documenter les sources/licences, la qualité, les tests et la gestion des erreurs.
5. Donner des commandes reproductibles, sans secrets dans le dépôt.
6. Mesurer les résultats avec une méthode et une comparaison explicites ; ne pas inventer de chiffres.
