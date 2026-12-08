# Portfolio — Dibé TIKPENTIYENA

Portfolio statique en français, sans étape de compilation. L’espace d’administration en ligne utilise Supabase Auth et PostgreSQL lorsque ses paramètres sont configurés.

- `index.html` : structure et métadonnées ;
- `assets/css/styles.css` : présentation ;
- `assets/js/app.js` : affichage, connexion et tableau de bord ;
- `assets/js/portfolio-view.js` : rendu des sections du portfolio ;
- `assets/js/validation.js` : validation du JSON et des liens ;
- `assets/js/supabase-config.js` : URL publique, clé anon et identifiant autorisé ;
- `data.json` : contenu initial / solution de repli ;
- `supabase/schema.sql` : table et politiques d’accès RLS.

Les fichiers de présentation, de logique et de contenu restent séparés pour faciliter l’évolution du site.

## Prévisualisation et espace admin

Dans PowerShell, à la racine du dossier :

```powershell
py -m http.server 8000
```

Dans PowerShell, à la racine du dossier, lancer `py -m http.server 8000`, puis ouvrir `http://localhost:8000`.

Sans configuration Supabase, le portfolio lit `data.json` et l’administration est désactivée. Le bouton **Mon espace** apparaît uniquement lorsque la configuration est complète. Il ouvre un formulaire de connexion ; le tableau de bord n’est montré qu’après authentification du compte autorisé.

Le formulaire de contact prépare un courriel dans l’application de messagerie du visiteur (`mailto:`) ; le site ne transmet pas directement les données et n’utilise aucun service tiers.

## Activer l’espace privé Supabase

1. Créer un projet Supabase.
2. Dans **Authentication → Users**, inviter/créer uniquement ton compte administrateur, puis désactiver les inscriptions publiques. Note l’UUID de ce compte.
3. Dans `supabase/schema.sql`, remplacer les trois occurrences de `00000000-0000-0000-0000-000000000000` par cet UUID, puis exécuter le script dans **SQL Editor**.
4. Dans **Project Settings → API**, récupérer l’URL du projet et la clé publique `anon` (ou publishable). Renseigner ces valeurs ainsi que l’UUID dans `assets/js/supabase-config.js`.
5. Publier le code du site sur GitHub Pages, Netlify ou Vercel. Le premier accès administrateur se fait avec le compte créé à l’étape 2 ; cliquer sur **Publier les modifications** initialise également la ligne de contenu.

La clé `anon` est publique et peut être incluse dans le site. **Ne jamais mettre une clé `service_role` dans `supabase-config.js` ni dans le dépôt.** La sécurité d’écriture repose sur les politiques RLS du script, qui limitent les changements à l’UUID configuré. La lecture du portfolio est publique, comme son contenu. La session d’administration reste en mémoire et il faut se reconnecter après un rechargement de page.

Les modifications du tableau de bord sont prévisualisées et gardées comme brouillon local. **Publier les modifications** les enregistre dans Supabase et met à jour le site public sans push Git. L’export JSON sert à créer une sauvegarde ; l’import permet de recharger une sauvegarde comme brouillon.

Les modifications de code et de configuration du site se publient toujours avec le workflow Git habituel. Les textes saisis sont affichés comme du texte, pas interprétés comme du HTML, et les liens externes acceptés doivent utiliser `https://`.

## Importer / exporter une sauvegarde

Le tableau de bord exporte et importe le jeu de données complet en JSON. Les textes, la photo et le CV PDF sont inclus. La photo est limitée à 1 Mo et le PDF à 2 Mo.

## Hébergement

### GitHub Pages

Dans **Settings → Pages**, choisir **Deploy from a branch**, la branche `main` et le dossier `/ (root)`. Enregistrer ; GitHub indiquera l’URL publiée.

### Netlify ou Vercel

Importer le dépôt. Aucun build command ni dossier de publication spécifique n’est nécessaire. Les paramètres Supabase du fichier `supabase-config.js` doivent être présents dans la version déployée.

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
