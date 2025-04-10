# T4

- Nom du groupe : Un groupe
- Membres du groupe : Rakotomahefa Dylan , Paulin Faivre, Nikita Magzoumov
- Liens vers les évaluations T4 :
  - lien 1
  - lien 2
  - ...

## Instructions de fork :

- forker ce dépôt
- le nommer du code complet du groupe t4
- ajouter le lien dans le doc des groupes
- supprimer les instructions de fork du README.md

## Présentation du projet

### Autit

Un simulateur d'auditeur interne qui simule l'audit complet d'une grande organisation avec également des stats de son personnage. Il permet au joueur de comprendre l'enjeu de ce que c'est d'être auditeur interne junior au sein d'une grande organisation.

### Captures d'écran

...

### Procédures d'installation et d'exécution

- cloner le projet
- aller dans Projet/Jeu/Autit
- $ npm install
- $ npm run dev
- aller à http://localhost:5174/

## Cahier des charges

Pour un exemple de ce qui est attenu, voir https://gitlab.unistra.fr/T234/t4-exemple

### Objectifs pédagogiques

- **Le concept de planification d'audit**

  On établis l'ordre dans lequel on passe dans les différents pôle d'une l'entreprise pour s'assurer d'avoir un rapport de qualité

#### Objectifs pédagogiques avancés

- **L'importance de la planification d'audit**

  Pour faire l'audit d'une grande organisation , un nouvel auditeur ne peut se permettre d'aller demander toutes choses au risque d'avoir de fausses informations et de donc produire un mauvais rapport.
  Ainsi il faut pouvoir se créer une image de confiance et compétence au sein de l'entrerpise pour facilemement briser la glace avec les collèques des différents pôles et ainsi d'avoir des informations de qualités résultant en un rapport de qualité

#### Références

### Description des fonctionnalités

#### Le concept du jeu

Tu incarne un nouvel auditeur dans une grande organisation. Tu dois faire l'audit complet de cette organisation.

Tu as donc **2 stats** :

- points de compétence
- points de crédibilité dans l'organisation.

Ton **objectif est** :

- Avoir les meilleurs stats en ayant fait l'audit de toute l'entreprie

Chaques pôle à auditer te rapporte des **récompenses** (pts de compétence et/ou crédibilité) si tu réussi ton audit et des malus si tu le rate.

**Réussir un audit** signifit que tes stats sont assez hautes pour attaquer un pôle. Moins le %tage de santé d'un pôle est haut, plus les requis sont conséquents mais meilleure est la récompense ( mais tu ne voit pas la santé des pôle, se sera ta chance qui jouera et les "?" aussi t'indiqueront les pôles qui puent)

**Rater un audit** signifit que tes stats ne correspondent pas aux requis. Tu reçois donc un/des malus en crédibilité/compétence

**(Attaquer) Auditer un pôle** rélève (ou pas) des suspicions sur l'état des pôles adjacents en fonction de son état de santé. On peut donc deviner quel pôle ne va pas bien et qu'il faudra l'auditer MAIS pour le faire , il nous faudra monter en stats.

### Scénarios

1. l'oganisation générée a de bonne stats déjà de base. Le joueur ne peux donc pas augmenter ses propres stats et en fin de partie, fini par avoir peu de points de compétences et crédibilités
2. l'organisation générée va totalement mal. Ainsi le joueur ne peut auditer qui que se soit

### Actions du joueur

- cliquer sur un pôle pour effectuer son audit

### Contraintes de développement

Aucune contraint particulière , vous etes **libre**

### Fonctionnalités et scénarios avancés

- Carte spécial move "Pré-audit" pour voir le %tage de santé d'un pôle à l'avance

- Système de niveau avec difficultés : Facile , Hard
- Barre de progession
