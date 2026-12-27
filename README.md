# Exercices EFM React — OFPPT

Application React/Vite qui regroupe deux exercices indépendants :

- **Exercice 1 — Programme CAN Maroc 2025** : chargement du programme, recherche insensible à la casse et données de démonstration si l'API est indisponible.
- **Exercice 2 — Demandes de formation** : ajout et gestion des demandes avec Redux Toolkit.
<img width="1168" height="814" alt="Screenshot from 2026-12-27 22-44-30" src="https://github.com/user-attachments/assets/628814fd-8ffd-4227-9bea-2c409afdb181" />

## Prérequis

- Node.js 20 ou plus récent
- npm

## Lancer le projet

```bash
npm ci
npm run dev
```

Vite affiche l'adresse locale à ouvrir dans le navigateur.

## Vérification

```bash
npm test
npm run build
```

## Docker

Construire puis démarrer l'application :

```bash
docker build -t efm-react-ofppt .
docker run --rm -p 8080:80 efm-react-ofppt
```

Ouvrir ensuite `http://localhost:8080`.

## CI/CD et analyse

Le fichier `.gitlab-ci.yml` définit les étapes d'installation, de test, d'analyse SonarQube, de build et de déploiement GitLab Pages sur la branche par défaut. Pour activer l'analyse SonarQube, définir les variables CI `SONAR_HOST_URL` et `SONAR_TOKEN`. Le projet Sonar utilise les paramètres de `sonar-project.properties`.

Les réponses aux questions théoriques DevOps se trouvent dans [DEVOPS_ANSWERS.md](./DEVOPS_ANSWERS.md).
