# Réponses aux questions DevOps

## 1. Peut-on remplacer `.gitlab-ci.yml` par Jenkins ? Comment ?

Jenkins est un serveur d'automatisation qui exécute des tâches répétitives, notamment les étapes d'intégration et de livraison continues (CI/CD). Il peut compiler, tester et déployer une application.

Oui. On peut créer un pipeline équivalent dans un fichier `Jenkinsfile`, généralement placé à la racine du projet. Dans Jenkins, on configure un job Pipeline lié au dépôt Git et on déclare les étapes `install`, `test`, `sonarqube`, `build` et `deploy` dans le `Jenkinsfile`. Jenkins lance ensuite ce pipeline lors d'un changement du dépôt, si un webhook ou une intégration SCM est configuré. Les identifiants nécessaires sont enregistrés dans les credentials Jenkins.

## 2. Quel est le rôle de Kubernetes et quelle est sa relation avec Docker ?

Kubernetes orchestre des conteneurs : il peut les démarrer, les répartir sur plusieurs machines, les surveiller et les redémarrer en cas de panne. Il aide aussi à faire évoluer une application et à gérer ses mises à jour.

Le `Dockerfile` décrit les étapes pour construire une image Docker. Un conteneur est une instance en cours d'exécution de cette image. Kubernetes déploie et supervise ces conteneurs à partir des images, souvent téléchargées depuis un registre. Le Dockerfile sert donc à fabriquer l'image ; Kubernetes gère son exécution à grande échelle. Kubernetes n'a pas besoin du moteur Docker lui-même : il utilise un environnement d'exécution de conteneurs compatible, comme containerd.

## 3. Quel est l'équivalent du GitLab Runner avec Jenkins ?

L'équivalent pratique est l'agent Jenkins (anciennement appelé « slave »). Le contrôleur Jenkins planifie le travail et l'agent exécute les étapes du pipeline. Un agent peut être une machine, une machine virtuelle ou un conteneur.

## 4. Commandes Docker courantes et notions essentielles

### Commandes

| Commande | Utilité |
| --- | --- |
| `docker build -t mon-app:1.0 .` | Construit une image avec le Dockerfile du dossier courant. |
| `docker run -d -p 8080:80 --name mon-conteneur mon-app:1.0` | Crée et démarre un conteneur en arrière-plan ; relie le port 8080 de l'hôte au port 80 du conteneur. |
| `docker ps` | Affiche les conteneurs en cours d'exécution. |
| `docker ps -a` | Affiche tous les conteneurs, y compris ceux qui sont arrêtés. |
| `docker stop mon-conteneur` | Arrête un conteneur en cours d'exécution. |
| `docker rm mon-conteneur` | Supprime un conteneur arrêté. |
| `docker images` | Liste les images présentes sur la machine. |
| `docker pull nginx:alpine` | Télécharge une image depuis un registre. |
| `docker push mon-compte/mon-app:1.0` | Envoie une image vers un registre où l'utilisateur est authentifié et autorisé. |
| `docker logs mon-conteneur` | Affiche les journaux du conteneur. |
| `docker exec -it mon-conteneur sh` | Ouvre un shell dans un conteneur en cours d'exécution. |
| `docker system prune` | Supprime des ressources inutilisées ; vérifier les éléments proposés avant confirmation. |

### Différence entre image, conteneur et Docker Hub

- **Image** : modèle immuable contenant l'application et ce dont elle a besoin pour fonctionner. Elle est construite, par exemple, à partir d'un Dockerfile.
- **Conteneur** : instance créée à partir d'une image. Elle s'exécute de manière isolée et peut être démarrée, arrêtée ou supprimée.
- **Docker Hub** : registre en ligne qui héberge et distribue des images Docker. On peut y télécharger des images (`pull`) ou publier les siennes (`push`).
