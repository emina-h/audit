# T4

- Nom du groupe : Un groupe
- Membres du groupe :

  - Rakotomahefa Dylan
  - Paulin Faivre
  - Nikita Magzoumov

- Liens vers les évaluations T4 :
  - [Alexandru_Vlaicu](./Evaluation-T4-Alexandru_Vlaicu.md)
  - [Camil_Oussaid](./Evaluation-T4-Camil_Oussaid.md)
  - [Luka_Moulin](./Evaluation-T4-Luka_Moulin.md)
  - [Nathan_Schmitt](./Evaluation-T4-Nathan_Schmitt.md)
  - [Sarah_Wechselgaertner](./Evaluation-T4-Sarah_Wechselgaertner.md)
  - [Théo_Luthin](./Evaluation-T4-Théo_Luthin.md.md)
  - [Victor_Sihr](./Evaluation-T4-Victor_Sihr.md)

## Présentation du projet

### Autit

Un simulateur d'auditeur interne qui simule l'audit complet d'une grande organisation avec également des stats de son personnage. Il permet au joueur de comprendre l'enjeu de ce que c'est d'être auditeur interne junior au sein d'une grande organisation.

### Captures d'écran

![screenshot](./img/Capture%20d’écran_2025-04-11_09-32-35.png)

### Procédures d'installation et d'exécution

- cloner le projet

```
$ git clone git@git.unistra.fr:dylan-paulin-nikita/t4.git

$ cd Projet/Jeu/Autit

$ npm install

$ npm run dev
```

- aller à http://localhost:5174/ sur un navigateur

## Cahier des charges

Ce cahier des charges n'est pas rigide. Laissez parler votre créativité et ajustez/ajoutez des choses si l'envi vous viens.

### Objectifs pédagogiques

Les objectifs pédagogiques sont de permettre au joueur de comprendre :

- **Le concept de planification d'audit**

  On établis l'ordre dans lequel on passe dans les différents pôle d'une l'entreprise pour s'assurer d'avoir un rapport de qualité

#### Objectifs pédagogiques avancés

- **L'importance de l'image d'un auditeur au sein d'une entreprise**

  Pour faire l'audit d'une grande organisation , un nouvel auditeur ne peut se permettre d'aller demander toutes choses à ui que se soit au risque d'avoir de fausses informations et de donc produire un mauvais rapport.
  Ainsi il faut pouvoir se créer une image de confiance et de compétence au sein de l'entrerpise pour facilemement briser la glace avec les collèques des différents pôles et ainsi d'avoir des informations de qualités résultant en un rapport de qualité.

#### Références

- Monsieur Romain Boully, responsable du service audit interne de l'Unistra

### Description des fonctionnalités

#### Le concept du jeu

Tu incarne un nouvel auditeur dans une grande organisation. Tu dois faire l'audit complet de cette organisation.

Tu as donc **2 stats** :

- points de compétence
- points de crédibilité dans l'organisation.

Ton **objectif est** :

- Avoir les meilleurs stats en ayant fait l'audit de toute l'entreprie

Chaques pôle à auditer te rapporte des **récompenses** (pts de compétence et/ou crédibilité) si tu réussi ton audit et des **malus** si tu le rate.

**Réussir un audit** signifit que tes stats sont assez hautes pour attaquer un pôle. Moins le pourcentage de santé d'un pôle est haut, plus les requis sont conséquents mais meilleure est la récompense ( mais tu ne voit pas la santé des pôle, se sera ta chance qui jouera et des indices aussi t'indiqueront les pôles qui ne vont pas bien).

**Rater un audit** signifit que tes stats ne correspondent pas aux requis. Tu reçois donc un/des malus en crédibilité/compétence

**(Attaquer) Auditer un pôle** rélève (ou pas) des suspicions sur l'état des pôles adjacents en fonction de son état de santé. On peut donc deviner quel pôle ne va pas bien et qu'il faudra l'auditer MAIS pour le faire , il nous faudra monter en stats. C'est comme s'il faut que notre personnage ai le niveau nécéssaire pour attaquer un boss

### Scénarios

Les sénarios sont enfiate les situation de gameplay possibles dans votre jeu. Voici deux scénarios auxquels nous avons pensé :

1. l'oganisation générée a déjà un bon état de base (la santée de chaques pôle est haute). Le joueur ne peux donc pas augmenter ses propres stats et en fin de partie, fini par avoir peu de points de compétences et crédibilités => le joueur est un auditeur médiocre
2. l'organisation générée va totalement mal (la santée de chaques pôle est basse). Ainsi le joueur ne peut auditer qui que se soit et fini par être viré car il produit des rapports falsifiés.

Imaginez en d'autres si vous avez de l'inspiration

### Actions du joueur

**Vous êtes libres de choisir**

### Contraintes de développement

**Vous êtes libres de choisir**

### Fonctionnalités et scénarios avancés

**Fonctionnalités :**

- Capacité spécial "Pré-audit" pour voir le pourcentage de santé d'un pôle à l'avance
- Système de niveau avec difficultés : Facile , Moyen , Hard
- Stats du joueur affichées avec une(des) jauge(s)
