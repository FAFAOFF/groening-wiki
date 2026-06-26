# Wiki Groening Network

Wiki officiel du serveur FiveM **Groening Network**, inspiré de la structure [GLife Wiki](https://wiki.glife.fr/) mais avec un règlement propre au serveur.

## Stack

- [VitePress](https://vitepress.dev/) — site statique rapide, contenu en Markdown
- Alternative possible : [Wiki.js](https://js.wiki/) (comme GLife) via `docker-compose.wikijs.yml`

## Démarrage local

```bash
cd wiki
npm install
npm run dev
```

Ouvrir `http://localhost:5173` dans le navigateur

## Build production

```bash
npm run build
npm run preview
```

Le dossier `.vitepress/dist` peut être déployé sur Vercel, Netlify, Cloudflare Pages ou tout hébergeur statique.

## Structure

```
wiki/
├── index.md                    # Accueil
├── reglement/
│   ├── global.md               # Règlement global
│   ├── illegal.md                # Règlement illégal
│   ├── services-publics.md       # LSPD, EMS, DOJ
│   ├── entreprise.md             # Jobs légaux
│   └── evenementiel.md           # Événements & GM
└── guides/
    ├── touches-commandes.md
    ├── gestion-groupe.md
    ├── mort-rp.md
    └── radio.md
```

## Personnalisation

1. **Règlement** — Éditez les fichiers dans `reglement/` avec vos vraies règles
2. **Discord** — Mettez à jour le lien dans `.vitepress/config.mts`
3. **Commandes** — Complétez `guides/touches-commandes.md` selon votre framework
4. **Logo** — Remplacez `public/logo.svg` par votre identité visuelle

## Déploiement Wiki.js (option GLife)

Si vous préférez Wiki.js comme GLife :

```bash
docker compose -f docker-compose.wikijs.yml up -d
```

Puis importez le contenu Markdown via l'interface Wiki.js ou copiez-collez les pages.

## Déploiement GitBook

Oui, ce wiki est compatible **GitBook**. Les fichiers `SUMMARY.md`, `.gitbook.yaml` et `accueil.md` sont déjà configurés.

### Étapes

1. Créez un dépôt GitHub (ex. `groening-network-wiki`) et poussez le dossier `wiki/`
2. Sur [gitbook.com](https://www.gitbook.com), créez un espace → **Import** → **GitHub Sync**
3. Installez l'app GitBook sur GitHub et sélectionnez le dépôt
4. Premier sync : choisissez **GitHub → GitBook**
5. Publiez l'espace et connectez votre domaine custom si besoin

### Fichiers GitBook

| Fichier | Rôle |
|---------|------|
| `.gitbook.yaml` | Config (page d'accueil, sommaire) |
| `SUMMARY.md` | Navigation latérale |
| `accueil.md` | Page d'accueil GitBook |
| `reglement/*.md` | Pages règlement |
| `guides/*.md` | Pages guides |

### Notes

- Les blocs `::: warning` (VitePress) dans les pages règlement peuvent être convertis en `{% hint %}` GitBook via l'éditeur
- `index.md` sert à VitePress ; GitBook utilise `accueil.md`
- Ne poussez pas `node_modules/` ni `.vitepress/dist/` sur GitHub (ajoutez un `.gitignore` à la racine du repo)
