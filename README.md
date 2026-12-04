# Le Musée du Dernier Mégaoctet

## The Museum of 1 MB

Le futur ne sera pas plus lourd. Il sera plus intelligent.

Ce projet a été réalisé dans le cadre du hackathon "Le dRAMe de la pénurie", proposé par le hub de Montpellier pour la Nuit de l'Info. Il s'agit d'un musée virtuel interactif et pédagogique qui sensibilise les visiteurs à l'éco conception numérique et à la sobriété numérique.

Le site retrace l'évolution du Web de 2006 à 2046. Le visiteur explore différentes époques, découvre les conséquences de la surcharge numérique et expérimente des solutions plus sobres à travers un mini jeu.

Le musée ne se limite pas à expliquer l'éco conception. Il applique également ses principes dans sa propre réalisation en limitant les dépendances, les ressources externes et le poids des fichiers. Le résultat est une expérience immersive contenue dans une image Docker extrêmement légère.

## Le concept du musée

Le site prend la forme d'un musée numérique situé en 2046. Le visiteur voyage à travers différentes périodes de l'histoire du Web.

L'objectif est de montrer comment le numérique a évolué, pourquoi il est temps de repenser notre manière de développer, et comment des technologies plus sobres peuvent offrir une expérience de qualité.

### Les trois grandes époques

1. 2006 : Les débuts du numérique
Une époque où le Web est plus simple. Les pages sont légères, les interfaces sont sobres et les ressources limitées.

2. 2026 : L'explosion numérique
Les applications deviennent plus riches et complexes. Les images lourdes, les bibliothèques inutilisées et la multiplication des ressources augmentent considérablement le poids des sites.

3. 2046 : La renaissance numérique
Un futur imaginé dans lequel les services numériques privilégient l'efficacité, la simplicité et l'optimisation des ressources.

Note importante : l'année 2046 est une projection fictive utilisée pour raconter l'histoire du musée.

## Fonctionnalités

Le projet comprend les fonctionnalités suivantes.

Musée virtuel : exploration des époques avec des univers visuels distincts pour chaque période.

Objets numériques : découverte d'artefacts interactifs avec un effet de profondeur 3D au survol. Ces objets représentent des ressources lourdes ou optimisées.

Hall de la Honte : présentation interactive de mauvaises pratiques comme les images non compressées, les dépendances inutiles, le code dupliqué ou les polices excessives. Un clic sur une carte révèle la solution et une comparaison avant après.

Défi du Dernier Mégaoctet : un mini jeu dans lequel le visiteur compose un site avec un budget fictif maximal de 1 Mo. Le joueur doit sélectionner des ressources sans dépasser ce budget.

Tableau de bord : affichage en temps réel des choix du visiteur et du budget utilisé.

Progression : conservation locale des choix du visiteur via le stockage local du navigateur.

Certificat : génération d'un certificat nominatif intitulé Gardien du Futur 2046, avec possibilité de l'imprimer.

## Objectif du hackathon

Ce projet est réalisé dans le cadre du défi Le dRAMe de la pénurie proposé par le hub de Montpellier pour la Nuit de l'Info.

Le défi consiste à produire une image Docker contenant un véritable projet, aussi petite que possible, et capable de fonctionner sans accès à Internet pendant les essais.

Les éléments attendus sont les suivants.

1. Une image Docker contenant l'application.
2. Une image publiée sur un registre public.
3. Le dépôt contenant le code source et le fichier Dockerfile.
4. La possibilité de vérifier la taille réelle de l'image localement.
5. Le fonctionnement de l'application sans connexion Internet.

Le budget de 1 Mo du mini jeu est une règle pédagogique fictive. Il est distinct de la taille réelle de l'image Docker.

## Technologies utilisées

Frontend : React 18 avec Vite. Aucun framework UI externe n'est utilisé. Les animations sont réalisées en CSS pur et les illustrations en SVG.

Backend : Go, avec utilisation de la bibliothèque standard et de la fonctionnalité embed pour intégrer le frontend compilé directement dans le binaire.

Conteneurisation : Docker, avec une construction multi étapes et une image finale basée sur scratch.
Stockage local : stockage local du navigateur pour conserver la progression du défi.

Le projet privilégie les technologies légères et les ressources locales. Aucune technologie n'est déclarée comme utilisée si elle n'est pas présente dans le code.

## Équipe
Membres : GIRLS_POWER_ESSTHS
Dépôt : https://github.com/eyabouebsa/museum-of-1mb
Image Docker : https://hub.docker.com/r/eyabouebsa/museum-1mb
Événement : Nuit de l'Info, Hub de Montpellier

