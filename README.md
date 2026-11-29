# Portfolio de Floris Doreau

Mon portfolio de développeur web junior (BUT MMI, parcours Développement web et dispositifs interactifs, Dijon). Il présente mon parcours, mes compétences et mes projets, et permet de me contacter.

**Voir le site : [floris-do.github.io](https://floris-do.github.io)**

> Ce site était à l'origine écrit en HTML, CSS et JavaScript natif. Je l'ai migré petit à petit vers **Vue 3** pour apprendre le framework : découpage en composants, routeur, composables, outillage Vite.

<!-- Ajouter ici une capture d'écran : ![Aperçu du portfolio](public/apercu.png) -->

## Fonctionnalités

- Page d'accueil : présentation, compétences, projets et contact
- Navigation sans rechargement grâce à Vue Router : page d'accueil, page de détail d'un projet (`/projet/:id`), mentions légales et page 404
- Projets chargés depuis un fichier JSON, avec onglets de filtrage et carrousel d'images sur chaque page de détail
- Formulaire de contact avec validation des champs et envoi par e-mail via [EmailJS](https://www.emailjs.com/) (sans serveur)
- Protection anti-spam : champ piège (_honeypot_), délai minimum avant le premier envoi (3 s) et attente entre deux envois (30 s)
- Design responsive, menu adapté au mobile
- Titre de page mis à jour à chaque changement de route, retour à la bonne position de défilement et ancres gérées par le routeur

## Technologies

| Rôle                    | Outil                                                            |
| ----------------------- | ---------------------------------------------------------------- |
| Framework               | [Vue 3](https://vuejs.org/) (Composition API, composants `.vue`) |
| Routage                 | [Vue Router](https://router.vuejs.org/)                          |
| Build et serveur de dev | [Vite](https://vite.dev/)                                        |
| Envoi des e-mails       | [EmailJS](https://www.emailjs.com/) (`@emailjs/browser`)         |
| Qualité du code         | ESLint, oxlint, Prettier                                         |
| Déploiement             | GitHub Actions + GitHub Pages                                    |

Polices Inter et Aclonica hébergées dans le dépôt, icônes en SVG.

## Prérequis

- [Node.js](https://nodejs.org/) `^22.18.0` ou `>=24.12.0` (voir le champ `engines` de `package.json`)
- npm

## Lancer en local

```sh
git clone https://github.com/Floris-do/floris-do.github.io.git
cd floris-do.github.io
npm install
npm run dev
```

Le site est alors disponible sur l'adresse affichée dans le terminal (par défaut `http://localhost:5173`).

## Scripts disponibles

| Commande          | Action                                                                  |
| ----------------- | ----------------------------------------------------------------------- |
| `npm run dev`     | Lance le serveur de développement avec rechargement à chaud             |
| `npm run build`   | Génère le site optimisé dans `dist/`                                    |
| `npm run preview` | Prévisualise le build de production en local                            |
| `npm run lint`    | Analyse le code avec oxlint puis ESLint (et corrige ce qui peut l'être) |
| `npm run format`  | Formate `src/` avec Prettier                                            |

## Structure

```
├── index.html            Point d'entrée de l'application
├── vite.config.js        Configuration Vite (alias « @ » vers src/)
├── public/               Fichiers servis tels quels (favicon…)
├── .github/workflows/    Déploiement automatique sur GitHub Pages
└── src/
    ├── main.js           Création de l'application Vue et branchement du routeur
    ├── App.vue           Gabarit global (en-tête, contenu, pied de page)
    ├── router/           Routes, titres de page et comportement du défilement
    ├── views/            Une vue par page (accueil, projet, mentions légales, 404)
    ├── components/       Composants réutilisables (sections, onglets, carrousel, champs de formulaire…)
    ├── composables/      Logique réutilisable, ex. useFormulaireContact (validation, anti-spam, envoi)
    ├── utils/            Fonctions utilitaires (validateurs, formatage)
    ├── config/           Réglages EmailJS et délais anti-spam
    ├── data/             liste-projets.json : les données des projets
    └── assets/           Styles globaux, polices, icônes et images
```

## Ajouter ou modifier un projet

Les projets sont décrits dans `src/data/liste-projets.json`. Chaque entrée contient notamment :

- `id` : identifiant utilisé dans l'adresse de la page (`/projet/mon-id`)
- `nom`, `description`, `role`, `statut`
- `technos` : liste des technologies affichées sous forme de pastilles
- `site` et `code` : liens vers le site en ligne et vers le dépôt
- `sections` : blocs de texte de la page de détail (titre + paragraphes)
- `images` : captures pour le carrousel (`src`, `alt`, `legende`)

Il suffit d'ajouter une entrée au fichier : la page du projet et sa carte sur l'accueil sont générées automatiquement.

## Configurer le formulaire de contact

Le formulaire utilise EmailJS. Les identifiants se trouvent dans `src/config/emailjs.js` :

- `PUBLIC_KEY`, `SERVICE_ID`, `TEMPLATE_ID` : identifiants du compte EmailJS, à remplacer par ceux d'un autre compte en cas de réutilisation du projet
- `DELAI_MIN_MS` et `ATTENTE_MS` : délais anti-spam, en millisecondes

La clé publique EmailJS est conçue pour être visible côté navigateur. Pour limiter les abus, il est recommandé de restreindre le service aux domaines autorisés dans les réglages du compte EmailJS.

## Déploiement

Chaque `push` sur la branche `main` déclenche le workflow `.github/workflows/deploy.yml` :

1. installation des dépendances (`npm ci`) puis `npm run build`
2. copie de `dist/index.html` en `dist/404.html`, pour que GitHub Pages charge l'application sur une adresse directe (`/projet/…`) et que le routeur affiche la bonne page
3. publication du dossier `dist/` sur GitHub Pages

Le workflow peut aussi être lancé à la main depuis l'onglet _Actions_ du dépôt.

## Contact

- GitHub : [@floris-do](https://github.com/floris-do)
- LinkedIn : [Floris Doreau](https://www.linkedin.com/in/floris-doreau-4893433b9)
- Formulaire : [floris-do.github.io/#contact](https://floris-do.github.io/#contact)

## Crédits

Polices Inter et Aclonica sous licence libre (voir `src/assets/fonts/`). Site construit avec Vue, Vue Router et Vite.
