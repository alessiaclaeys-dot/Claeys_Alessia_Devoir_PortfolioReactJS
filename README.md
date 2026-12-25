# Portfolio de John Doe

Devoir React.js du Centre Européen de Formation réalisé par Alessia Claeys.
[Déposer ou consulter le code sur GitHub](https://github.com/alessiaclaeys-dot/Claeys_Alessia_Devoir_PortfolioReactJS)

## Démarrer en local

Installer Node.js 22.12 ou supérieur avec npm. Ouvrir un terminal dans le dossier contenant package.json. Depuis une archive, extraire le dossier avant de lancer les commandes.

```sh
npm ci
npm run dev
```

### Windows et PowerShell

Si PowerShell bloque `npm.ps1`, utiliser ces commandes à la place de celles indiquées plus haut, sans modifier les paramètres de sécurité de Windows.

```powershell
npm.cmd ci
npm.cmd run dev
```

La première commande installe les dépendances. Pour les démarrages suivants, `npm.cmd run dev` suffit si les dépendances sont à jour.

### Voir le portfolio dans Google Chrome

1. Garder le terminal ouvert. Si Vite indique que le projet est déjà lancé, utiliser le lien affiché dans son message.
2. Copier l’adresse indiquée par Vite, généralement [http://127.0.0.1:5173/](http://127.0.0.1:5173/), dans la barre d’adresse de Chrome et appuyer sur **Entrée**. Dans VS Code, **Ctrl + clic** sur le lien ouvre le navigateur par défaut.
3. Enregistrer les modifications avec **Ctrl + S** dans VS Code. Vite actualise automatiquement la page.

Un double-clic sur `index.html` peut afficher une page blanche, car le navigateur a besoin de Vite pour charger le code JSX.

Pour arrêter le serveur, appuyer sur **Ctrl + C** dans le terminal qui l’exécute.

## Organisation

- `src/main.jsx` initialise React, React Router, Bootstrap, ses icônes et Nunito Sans.
- `src/App.jsx` définit les cinq routes, les titres et les métadonnées. Les cinq pages ont un titre et une description propres. La directive noindex reste active partout pour cet exercice.
- `src/components` contient la navigation commune, le pied de page, la galerie et la modale. Les props transmettent les liens et les données de chaque carte.
- `src/data.js` regroupe les compétences, les services et les six projets.
- `src/pages` contient l’accueil, les services, le portfolio, le contact et les mentions légales.
- `src/styles/global.css` complète Bootstrap pour tout le site. Chaque page importe sa feuille CSS depuis `src/styles/`. Les images du devoir se trouvent dans `public/images`.

Le bouton « En savoir plus » ouvre le profil de John Doe. Un effet React charge une seule fois les données de https://api.github.com/users/github-john-doe au démarrage. La modale reste montée pendant la navigation. Le lien du pied de page ouvre GitHub dans un nouvel onglet.

## Vérifier en local

- `npm run build` génère le dossier dist.
- `npm run preview` sert la version compilée en local.
- `npm test` compile et lance Chrome avec Playwright sur les cinq pages à 1440, 768 et 375 pixels. Chrome installé, accès à GitHub et port 4186 libre nécessaires. La carte Google est simulée pendant le test uniquement.
- Ne pas publier dist. Les serveurs Vite sont limités à cet ordinateur. La directive noindex indique aux moteurs de ne pas indexer les pages. Elle ne protège pas le contenu du dépôt GitHub.

## Limites de la démonstration

Le formulaire valide les cinq champs sans envoyer de courriel. Les projets sans URL utilisent #. Twitter et LinkedIn renvoient à leurs pages d’accueil. Le profil, les coordonnées et les textes de démonstration sont ceux de John Doe. La carte Google Maps nécessite Internet. La capture W3C conservée concerne la version précédente.

## Crédits

Maquettes et images fournies pour le devoir. Images Pixabay, favicon Freepik sur Flaticon, police Nunito Sans, Bootstrap Icons et API publique GitHub.

