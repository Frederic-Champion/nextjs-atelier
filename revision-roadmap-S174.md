# Révision de la roadmap — Session 174 (13 décembre 2026)

## Contexte

Au chapitre 11 du cours « Learn Next.js » (mutations : actions serveur, `INSERT`, cache, `redirect`), Frédéric constate qu'il ne comprend « quasiment rien » au chemin des données, malgré la lecture complète du chapitre. Sentiment exprimé de « ne pas être à sa place ».

**Diagnostic** : le blocage ne vient pas de Next.js (qui est surtout du React déjà maîtrisé), mais de la **couche back-end** que le cours introduit sans l'enseigner : HTTP (requête / réponse, GET / POST, cookies), SQL, fonctionnement d'un serveur. Le parcours est passé directement de React à Next.js en sautant ces deux marches.

## Ce que préconisent les parcours de référence (sources consultées le 13/12/2026)

- **The Odin Project** (Full Stack JavaScript) : … → React → **Databases** → **NodeJS** (Express + PostgreSQL) → Getting Hired. La base de données passe avant le serveur ; Next.js n'est pas enseigné.
- **roadmap.sh, Backend Beginner** : modèle client-serveur → bases de données (relationnel, SQL de base `SELECT` / `INSERT` / `UPDATE` / `DELETE`, connexion d'une application, migrations) → variables d'environnement → …
- **Scrimba, Boot.dev** : HTTP en premier (« qu'est-ce qu'un serveur HTTP ? »), puis SQL. L'ordre compte plus que la stack.
- **Consensus** : HTTP → SQL → connecter l'application à la base → authentification → tests → déploiement.

## Décision (validée par Frédéric)

Insérer un **bloc « fondations back-end »** avant la suite du cours Next.js, et réordonner la fin de la Phase 2.

### Nouvel ordre de la Phase 2 (à partir de S174)

1. **Exercices du chapitre 11** (action serveur, `[id]` + `params`, `bind`) + **révision des chapitres 1 à 11**.
2. **Fondations back-end** (~15-25h, estimation) :
   - **HTTP** : client / serveur, requête / réponse, méthodes (GET, POST, PUT, DELETE), codes de statut, en-têtes, cookies.
   - **SQL de base** sur la base Neon : `SELECT` / `WHERE` / `ORDER BY`, `INSERT` / `UPDATE` / `DELETE`, puis `JOIN` et **modélisation de tables simples** (clé primaire, clé étrangère).
3. **Zod seul** (validation à l'exécution des données qui entrent), avant la reprise du cours qui l'utilise.
4. **Cours Next.js, chapitres 12 à 16** (titres à vérifier : erreurs, accessibilité / validation, authentification, métadonnées).
5. **Séance « plan de candidature »**.
6. Prisma / Supabase → React Hook Form → shadcn/ui (Calendar).
7. **Séance de conception**, puis **SaaS optique**.
8. Tests (Vitest, RTL, Playwright) → déploiement + CI + Sentry → Figma → Phase 3.

### Écarté

- **Détour Node + Express** (comme Odin) : Next.js reste le serveur (`route.ts`, actions serveur). Le manque est la **compréhension** de HTTP et du SQL, pas un second outil.
- **Cours théorique d'architecture séparé** : trop abstrait sans pratique. L'architecture est intégrée au parcours (ci-dessous).

## Architecture : niveau visé et intégration

Niveau attendu d'un bon junior : découpage du code et des responsabilités · trajet des données (navigateur / serveur / base) · choix de l'outil (Server / Client Component, action serveur / `route.ts`) · modélisation des tables · validation et sécurité à l'entrée · **savoir expliquer chaque choix**. L'architecture « senior » (systèmes distribués, montée en charge) n'est pas visée.

Intégration :
- modélisation des tables dans le bloc SQL ;
- **séance de conception avant le SaaS** (schéma des données, trajet des données, découpage des écrans) ;
- **fiches de décision** pendant le SaaS (décision · pourquoi · alternatives écartées), qui serviront de base aux réponses d'entretien.

## IA dans le travail de développement

Constat partagé : la valeur du développeur se déplace de « taper le code » vers comprendre, découper, vérifier, corriger et décider. Comprendre le code reste indispensable pour piloter un agent.

**Décision** : réintroduire l'IA **dès le SaaS** (et non plus en Phase 3), en mode encadré : Frédéric conçoit → l'agent écrit une partie → Frédéric relit, explique chaque ligne, corrige. Objectif : savoir diriger et contrôler un agent, compétence attendue en 2026. Pendant les fondations et le cours, l'écriture reste manuelle.

## Objectif de candidature : précisé

- Objectif de Frédéric : junior ++ de qualité, « déjà en capacité », un atout réel pour le recruteur.
- Avis franc de Claude : un niveau intermédiaire d'ici avril n'est pas réaliste ; un **junior nettement au-dessus du lot** l'est.
- **Atout principal à viser** : un SaaS optique **testé par 2 ou 3 magasins réels** du groupe (~80 opticiens), avec des choix techniques que Frédéric sait expliquer.

## Impact sur le calendrier

- +1 à 2 semaines par rapport à l'estimation précédente (fin de Phase 2 ≈ mars 2027).
- Objectif de prospection au **20 avril 2027** : maintenu, avec moins de marge. À recalculer en fin de bloc base de données + authentification.

## Instructions du projet à mettre à jour

- **§3** : objectif précisé (junior au-dessus du lot, SaaS testé par des magasins réels) · calendrier (fin de Phase 2 ≈ mars 2027, prospection le 20/04/2027).
- **§4, Phase 2** : remplacer l'ordre par le nouvel ordre ci-dessus (fondations back-end, Zod avancé, séance de conception, fiches de décision).
- **§5** : politique IA — Copilot et agents réintroduits au début du SaaS, en mode encadré (et non plus en Phase 3).