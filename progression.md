## Session 164 — Ouverture du chapitre Next.js : choix du cours, pnpm, installation, chapitres 01 à 03

**Durée** : ~4h (mercredi, 10h50-19h05 avec pauses). Énergie bonne. Pas d'arrêt net.
*(Mardi soir après la S163, ~15 min : exercice Provider `FavorisProvider` → 🔴 2ᵉ rechute, le Provider appelait `useFavoris()` ; correction demandée et donnée.)*

**🎹 Raccourci** : `Ctrl+Alt+↓` / `↑` — pas encore eu l'occasion, reconduit.

---

### Révision éclair (3 items, indépendants)

- **Écrire — Provider `ModeProvider`** 🟢 : `useState<Mode>` + `basculer` en forme `prev =>`, ne lit pas son propre Context. Juste à froid le lendemain de la rechute.
- **Prédire — event loop (N+2)** 🟢 : `A C F D E B` juste. Rappel demandé sur `Promise` / `Promise.resolve()` (donné : états, `.then` → microtâche, promesse déjà tenue reste asynchrone).
- **Prédire — `memo` à froid** 🟢 : seul `Fiche` se rend, juste. Raison demandée : primitive comparée par valeur / objet littéral = nouvelle référence → tableau donné.

### Décisions d'organisation (Next.js)

- **Cours officiel « Learn Next.js »** (nextjs.org/learn, source vérifiée : dashboard Acme, chapitres 00 → 16) = projet d'ancrage. React Foundations sauté. Méthode : il lit le chapitre → reprise ensemble (pourquoi, questions) → il code → exercice optique pour rejouer.
- **Dépôts** : `nextjs-dashboard` (le cours) · `nextjs-atelier` (exercices, une route par notion, **à créer au premier exercice**) · dépôt du SaaS plus tard.
- **pnpm adopté pour le cours** (expliqué : entrepôt central + raccourcis, rigueur des dépendances, un seul gestionnaire par projet). Projets Vite restent sur npm. Équivalent de `npm ci` = `pnpm install --frozen-lockfile` (**de mémoire, à vérifier**).
- **Vercel** : compte à créer au chapitre 6 seulement, plan Hobby gratuit. Question de la visibilité publique du déploiement à reposer au chapitre 6.
- ⚠️ Traduction Chrome du site : lire le code et les noms d'API en anglais.

### Vision SaaS — discussion produit

Origine de la reconversion : outil de recherche des besoins visuels pour son groupe (~80 opticiens). Enjeux RGPD / données de santé / hébergement HDS posés. Trois architectures (fiche complète · rien stocké · **pseudonymisée, pressentie par Frédéric**). À trancher à la conception, avec le DPO du groupe.
📄 **Fiche : `vision-saas.md`** dans les documents du projet.

### Installation — `nextjs-dashboard`

- `npx create-next-app@latest . --example "…/starter-example" --use-pnpm` (dossier déjà créé → `.`).
- 🔴 → 🟢 `ERR_PNPM_IGNORED_BUILDS` (`bcrypt`, `sharp`) → `pnpm approve-builds` → `pnpm install` → `pnpm dev`. Cause comprise (scripts d'installation bloqués par sécurité). Fichier où l'autorisation est inscrite : **non vérifié** (probablement `pnpm-workspace.yaml`).
- Versions lues : **Next.js 16.0.10** (Turbopack), **Tailwind 3.4.17** (v3 dans le starter : `@tailwind base/components/utilities`, `tailwind.config.ts` — on ne met pas à jour), **TypeScript 5.7.3**. Node 24 ✅ (minimum 20.9, doc vérifiée).
- Erreur `baseUrl` deprecated → **« TypeScript: Select TypeScript Version → Use Workspace Version »** (recommandé par la doc), erreur disparue. Différence version embarquée de VS Code / version du projet comprise après explication.
- ⚠️ Ne jamais lancer `npm i` dans ce projet (avertissement `baseline-browser-mapping` ignoré).

### Chapitres 01 → 03 lus, 01 et 02 appliqués

- Visite guidée de l'arborescence (`app/`, `.next/`, `next.config.ts`, `.env.example`, configs) 🟢 compris.
- Chapitre 02 — questions traitées :
  - `RootLayout` (`app/layout.tsx`) : exporté mais importé **par Next.js** (fichiers à noms réservés, `export default` obligatoire) 🟢 compris.
  - **CSS Modules** (`.module.css` → objet, classes renommées) : 🆕 jamais vu, cours donné 🟡.
  - Pourquoi pas `cn(styles.x, "…")` : `twMerge` ne connaît que Tailwind + CSS hors layer gagne toujours en v4 → **la solution au « je ne veux pas répéter mes classes » est le composant** 🟢 compris (« dommage qu'il faille un composant pour du CSS »).
  - Sélecteur d'attribut `input[type='number']` 🟢 · forme objet de `clsx` (`'classes': condition`) 🟡 neuve, `cn` l'accepte aussi.
  - `Button` : `interface … extends React.ButtonHTMLAttributes<HTMLButtonElement>` + `{ children, className, ...rest }` + `{...rest}` sur la balise 🟢 compris · `children` (`ReactNode`) vs `className` (`string`) 🟢. Vérification F12 « `children` optionnel dans le type de base » : **non faite**.
- Chapitre 03 (polices et images) : **lu, questions préparées pour la S165**.

---

**Niveaux** : Provider fabrique / ne lit pas 🔴 (mardi soir) → 🟢 à froid · event loop 🟢 (N+2 tenu) · `memo` raison 🟢 à froid · pnpm 🟢 compris · structure d'un projet Next.js 🟢 compris · CSS Modules 🟡 · forme objet `clsx` 🟡 · `extends` sur une interface + `ButtonHTMLAttributes` 🟢 compris (lecture) · rest + spread de props 🟢.

**🆕 Notions ouvertes ce jour** : Next.js (App Router, fichiers à noms réservés, `layout.tsx` racine) · pnpm (`-g`, `approve-builds`) · CSS Modules · `@tailwind` (v3) · forme objet de `clsx` · `interface extends` un type React.

**✅ Dettes soldées** : aucune (images responsives : chapitre 03 lu, pratique à venir).

**⚠️ Mes erreurs**

**🔄 Cycle de reprise** : event loop → N+5 ≈ S167 · Provider → recroiser une fois sur autre code · `memo` → recroiser une fois · container queries → N+2 ≈ S165 (test 2 `md:` sans `@` toujours non confirmé) · CSS Modules → un exercice dans `nextjs-atelier`.

**🔄 Rotation** : **entrent** — **`data-*` / `dataset` / sélecteur `[data-…]` : mini-cours + révision (demande explicite de Frédéric, « il s'échappe »)** · forme objet de `clsx` · CSS Module vs composant + `cn`. **Restent en priorité haute** — Provider (fabrique, ne lit pas) · `memo` · `useReducer` à écrire.

**⏭️ Prochaine étape — S165**
1. Ouverture : énergie → mini-rappel + révision `data-*` → récap S164.
2. Questions de Frédéric sur le chapitre 03 (polices, `<Image>`).
3. **Relier `nextjs-dashboard` à un dépôt GitHub** + mise en route sur le second PC (pnpm global à installer, puis installation des dépendances).
4. Chapitre 04 (layouts et pages) · container queries N+2 si le temps le permet.

## Session 165 — Révision `data-*` + chapitre 03 (polices, images) + dépôt GitHub + chapitre 04

**Durée** : ~2h. Énergie bonne. Pas d'arrêt net.

---

### Mini-rappel + révision `data-*` (3 items, indépendants)

Mini-cours donné en ouverture (demande S164) : attribut libre, valeur toujours chaîne, `setAttribute` / `getAttribute` (`null`) vs `dataset` (`undefined`), conversion `data-monture-id` ↔ `dataset.montureId`, sélecteur `[data-…]`, usage en délégation.

- **Prédire — `dataset`** 🟢 : 4/4 juste (`"12"`, `"string"`, `"rupture"`, `undefined`), conversion camelCase comprise.
- **Écrire — délégation** 🟡 : bloqué, débloqué en deux indices. (1) `e.getAttribute` au lieu de `e.target.getAttribute` (l'événement ≠ l'élément). (2) Tentative sans `instanceof` → `Property 'getAttribute' does not exist on type 'EventTarget'` : hiérarchie `EventTarget → Node → Element → HTMLElement → HTMLButtonElement` expliquée, `instanceof` = filtre **et** narrowing. Version finale (`Supprimer ${id}`, `!` au lieu de `?.`) **non rendue**.
- **Écrire — sélecteur CSS** 🟡 : `[data-stock="rupture"] li` (l'espace crée un descendant) → corrigé en `li[data-stock="rupture"]` après une question.

### Récap S164 donné en ouverture.

### Chapitre 03 — questions traitées (doc `next/font` + chapitre vérifiés)

- `next/font` vs `@import` de Google Fonts : polices téléchargées au build et auto-hébergées, aucune requête vers Google (performance, CLS, vie privée / RGPD) 🟢 compris.
- Lusitana : `weight` **obligatoire** pour une police non variable, `subsets` accepté (lecture erronée du message d'erreur) 🟢 compris. Bon réflexe : erreurs TS + `Ctrl+Espace` pour trouver les options.
- `.className` = propriété de l'objet renvoyé par la fonction de police (même idée que `styles.x` d'un CSS Module) 🟢.
- `hidden` / `md:block` sur deux images : coût faible ; erreur du cours relevée (`hidden` = `display: none`, l'élément reste dans le DOM) ; solution pro = *art direction* (`<picture>`, `getImageProps`, de mémoire) → à voir sur le SaaS (dette images responsives, non soldée).
- Lectures recommandées triées : docs Next.js images / polices en survol · MDN plus tard · SEO au chapitre 15.

### Dépôt GitHub — `nextjs-dashboard`

- `git status` → pas encore de dépôt (installation interrompue par l'erreur pnpm). `.gitignore` vérifié : `node_modules`, `.next`, **`.env` et `.env*.local` ignorés**, `.env.example` versionné ✅.
- Question de Frédéric : peut-on publier un code qui n'est pas à soi ? → dépôt `vercel/next-learn` sous **licence MIT** (source vérifiée) : publication autorisée en conservant la mention → ligne d'attribution ajoutée au README. Ne pas présenter le dashboard comme un projet personnel dans le portfolio.
- `README.md` supprimé par erreur avant le premier commit → recréé depuis la conversation.
- `git init` → commit → dépôt créé → `branch -M main` / `remote add origin` / `push -u` ✅. Les trois commandes réexpliquées (🟡 : le `<URL du dépôt>` a été pris au pied de la lettre).
- `pnpm install --frozen-lockfile` **vérifié dans la doc pnpm** : refuse d'installer si le lockfile n'est plus synchronisé, ne le réécrit pas. **Rituel deux machines** pour ce projet : `git pull` → `pnpm install --frozen-lockfile` → `pnpm dev`. Second PC : pas encore fait. Contenu de `pnpm-workspace.yaml` : non vérifié.
- `pnpm start` lancé par erreur → `dev` (développement) / `build` (fabrique) / `start` (sert le build) expliqués 🟢.

### Chapitre 04 (layouts et pages)

- `app/dashboard/page.tsx` créé → `/dashboard` fonctionne après avoir retiré un `console.log(document.title)`.
- 🆕 **Server Component par défaut** : un composant de `app/` s'exécute sur le serveur, pas de `document` ni de `window` 🟡 (premier contact, approfondi plus loin dans le cours).
- Chapitre lu en entier. Application complète et questions : **S166**.

---

**Niveaux** : `dataset` 🟢 · délégation + narrowing `EventTarget` 🟡 · sélecteur d'attribut sur l'élément lui-même 🟡 · `next/font` 🟢 compris · `git init` → `push -u` 🟢 (avec guidage) · `dev` / `build` / `start` 🟢 · routes par dossiers 🟢 · Server Component 🟡.

**🆕 Notions ouvertes ce jour** : `next/font` (police variable / non variable, `weight`, `subsets`, `.className`) · licence MIT · `--frozen-lockfile` · `next build` / `next start` · routage par dossiers · Server Component (premier contact).

**✅ Dettes soldées** : aucune.

**⚠️ Mes erreurs**


**🔄 Cycle de reprise** : container queries N+2 **non joué** → S166 · event loop → N+5 ≈ S167 · Provider et `memo` → recroiser une fois · `data-*` (délégation) → recroiser.

**🔄 Rotation** : **entrent** — délégation + `instanceof` (filtre et narrowing) · hiérarchie `EventTarget → Element → HTMLButtonElement` · sélecteur `élément[attribut="valeur"]` vs `[attribut] élément` · police variable / non variable (`weight`). **Restent en priorité haute** — Provider · `memo` · `useReducer` à écrire.

**⏭️ Prochaine étape — S166**
1. Révision éclair (container queries N+2 · délégation · une notion ancienne).
2. Questions de Frédéric sur le chapitre 04, puis application complète (layouts).
3. Chapitre 05 (navigation).
4. Second PC dès qu'il travaille dessus : clone → pnpm global → `pnpm install --frozen-lockfile`.

## Session 166 — Révision + chapitres 04-05 (routes, layouts, `Link`, `"use client"`) + création de `nextjs-atelier` + premier exercice de reprise

**Durée** : ~3h (vendredi). Énergie bonne. Pas d'arrêt net.

---

### Révision éclair (3 items, indépendants)

- **Prédire — container queries (N+2)** 🟢 : `@md:` en colonne (conteneur 256 px < 448 px), `md:` en ligne (écran 1200 px). **Test « `md:` sans `@` » enfin confirmé.** Question posée : pourquoi `md` ne vaut pas la même chose → deux échelles distinctes, écran / conteneur.
- **Déboguer — délégation** 🟡 : `instanceof HTMLButtonElement` posé seul ✅, mais `getAttribute("commande")` au lieu de `"data-commande"` (oubli reconnu) et **`if (id === "C13")` encore là** : 2ᵉ fois qu'il code la valeur du test au lieu du cas général (voir rotation).
- **Écrire — reducer `stockReducer`** 🟢 : juste du premier coup (`switch`, objet complet, union couverte sans `default`).

### Chapitre 04 (layouts et pages) — question de fond

- « Personne n'importe le layout : comment Next.js sait-il qui est `{children}` ? » → **forme longue donnée** : Next.js lit l'adresse, descend dans les dossiers, importe les `export default` de `layout.tsx` / `page.tsx` et les **emboîte en JSX** (`<RootLayout><DashboardLayout><Page /></DashboardLayout></RootLayout>`) → `children` = ce qui est entre les balises, comme son `<Dialog>`. Tableau de correspondance React Router ↔ Next.js (`<Outlet>` ↔ `{children}`, `<Route index>` ↔ `page.tsx` du dossier) + *partial rendering* 🟢 compris.

### Chapitre 05 (navigation)

- Dashboard : `"use: client"` (faute de frappe) → erreur « needs usePathname… Server Component » → corrigé seul après un indice.
- Questions traitées : `<Link href>` (Next.js) vs `<Link to>` (React Router), préchargement des liens 🟢 · `usePathname()` renvoie la chaîne seule, pas d'équivalent de `NavLink` (lien actif fait à la main) 🟢 · **`"use client"`** : frontière (le fichier et ses imports), hooks + événements autorisés, Client Component aussi pré-affiché par le serveur (`document` → `useEffect`), **à placer le plus bas possible** 🟢 compris / 🟡 appliqué (voir exercice).
- Chapitres 04 et 05 lus et appliqués dans `nextjs-dashboard`.

### `nextjs-atelier` — création

- 1ʳᵉ création **dans** `nextjs-dashboard` (terminal resté dans le mauvais dossier) → supprimé et recréé depuis `Repo GitHub` ✅.
- `create-next-app` sans `--yes` (questions expliquées : `src/` = emballage facultatif, alias `@/` = depuis la racine, `AGENTS.md`, Cache Components). Réglages recommandés acceptés.
- `package.json` comparé seul avec `projet-examen-blanc` : **Next.js 16.5.0, Tailwind 4.3.3** (v4, `@tailwindcss/turbopack`), TypeScript 5, `eslint-config-next`, champ `"packageManager": "pnpm@12.25.1"`, versions exactes 🟢 compris.
- `git init` + premier commit faits par `create-next-app` → dépôt GitHub `nextjs-atelier` créé, push ✅.
- **Prettier + `prettier-plugin-tailwindcss`** : `pnpm add -D --save-exact …` (traduction npm → pnpm : `install` → `add`) + `.prettierrc` avec `tailwindStylesheet: "./app/globals.css"` (rôle de la ligne expliqué : tokens `@theme` en v4). Tri vérifié : **non confirmé**. `clsx` ajouté par Frédéric.
- **Mises à jour** (pnpm 12.26 disponible, `create-next-app`, `eslint` obsolète) : non faites. Règle posée : entre deux séances, sur les deux PC le même jour, par la même voie que l'installation (`npm install -g pnpm@latest`), **jamais le script `Invoke-WebRequest | Invoke-Expression`**. Paquets du modèle Next.js : on n'y touche pas.

### Exercice de reprise (chapitres 04-05) — routes `/dashboard`, `/dashboard/montures`, `/dashboard/clients`

- `export default` manquant (layout, puis page) → **pourquoi `default`** : Next.js importe ces fichiers sans connaître le nom de la fonction ; exception imposée par le framework, export nommé partout ailleurs 🟢 compris.
- `page.tsx` obligatoire seulement pour qu'une adresse existe · `layout.tsx` facultatif et hérité (sauf le layout racine) 🟢.
- ESLint `react/no-unescaped-entities` (apostrophes dans le JSX) → apostrophe typographique `’` ou `{"…"}`.
- **Résultat** : fonctionne (lien actif en rouge via `usePathname` + forme objet de `clsx`, réutilisée seul ✅, barre absente de `/`, `===` exact).
- **À reprendre (S167)** : `"use client"` posé sur **tout le layout** → sortir la `<nav>` dans un composant client séparé, le layout redevient Server Component · trois `<Link>` identiques → tableau + `.map()` · `location` → `pathname` (suggestion).
- Questions sur l'arborescence du cours : un dossier de `app/` n'est une adresse que s'il contient `page.tsx` ou `route.ts` · `ui/` (*User Interface*, composants à l'écran, choix de nommage = `components/`) · `lib/` (fonctions sans JSX, cf. `formatEuro`) · `seed/` et `query/` = **routes d'API** (`route.ts` renvoie des données) · `page.tsx` + `route.ts` dans le même dossier = conflit 🟢 compris.

---

**Niveaux** : container queries 🟢 (N+2 tenu) · délégation 🟡 · reducer 🟢 · emboîtement des layouts 🟢 compris · `Link` / `usePathname` 🟢 · `"use client"` 🟢 compris / 🟡 placement · `export default` des fichiers réservés 🟢 · `page.tsx` vs `route.ts` 🟢 compris (lecture) · `pnpm add` 🟢 · forme objet de `clsx` 🟢 (réutilisée seule).

**🆕 Notions ouvertes ce jour** : `"use client"` / Server Component vs Client Component · `<Link href>` et préchargement · `usePathname` · `route.ts` (routes d'API, lecture) · `src/` · alias `@/` · `react/no-unescaped-entities`.

**✅ Dettes soldées** : aucune.

**⚠️ Mes erreurs**

**📌 Décision de Frédéric** : `nextjs-atelier` fonctionnera comme `projet-vite-local` → **un accueil routé qui liste les exercices, une notion = un dossier de route + son `page.tsx`**. L'exercice actuel est à réorganiser en ce sens. Rappel : noms de dossiers en minuscules (`exercice-use-reducer/`), puisqu'ils deviennent des adresses et que Vercel construit sous Linux.

**🔄 Cycle de reprise** : container queries → N+5 ≈ S168 · event loop → N+5 ≈ S167 · notions Next.js des chapitres 01-05 → N+2 ≈ S168 · Provider et `memo` → recroiser une fois · délégation → recroiser.

**🔄 Rotation** : **entrent** — `"use client"` (frontière, placement le plus bas) · `export default` obligatoire dans `page.tsx` / `layout.tsx` (et pourquoi) · `page.tsx` vs `route.ts` · `usePathname` + lien actif · 🔴 **coder le cas général, pas la valeur du test** (`if (id === "C13")`, deux fois en deux jours). **Restent en priorité haute** — Provider · `memo` · `useReducer` · délégation + `instanceof`.

**⏭️ Prochaine étape — S167 (nouvelle conversation)**
1. Ouverture : énergie → révision éclair (event loop N+5, notions Next.js, délégation) → **rappel du fonctionnement des chapitres 01 à 05** (demande de Frédéric).
2. Finir l'exercice : navigation en composant client séparé + tableau de liens + `.map()`.
3. Réorganiser `nextjs-atelier` en accueil routé (une notion = un dossier + `page.tsx`).
4. Chapitre 06 (base de données) : compte Vercel, choix et tarifs du fournisseur à vérifier ensemble, question de la visibilité du déploiement.
5. Hors séance : mise à jour de pnpm sur les deux PC · second PC (clone + `pnpm install --frozen-lockfile`) pour les deux projets.

## Session 167 — Révision + rappel chapitres 01-05 + fin de l'exercice de navigation + réorganisation de `nextjs-atelier`

**Durée** : ~2h15 (samedi, 13h-17h avec pause). Énergie bonne. Arrêt volontaire avant le chapitre 06.

**🎹 Raccourci** : `Ctrl+Alt+↓` / `↑` **utilisé en réel** (vendredi), jugé très pratique → **adopté**. Prochain raccourci : sur un besoin réel exprimé en séance.

---

### Révision éclair (3 items, indépendants)

- **Prédire — event loop (N+5)** 🟢 : `1 3 6 4 5 2` juste du premier coup. **Cycle fermé.**
- **Déboguer — Next.js** 🟢 : `"use client"` manquant (hooks + `onClick`) et `export default` manquant, trouvés tous les deux avec la raison. Formulation juste : un Client Component tourne aussi côté serveur (pré-affichage).
- **Écrire — délégation** 🟢 : `instanceof HTMLButtonElement`, `getAttribute("data-verre-id")` complet, **cas général** (plus de valeur de test codée en dur). Reste : `?.` au lieu de `!` sur un `querySelector` de HTML écrit soi-même (garantie structurelle).

### Rappel des chapitres 01 à 05 (demande de Frédéric)

Donné en tableau par chapitre. Aucune question en retour.

### Polices : `.variable` / `.className` / `@theme inline` — 🔴 bloqué, mis de côté à sa demande

- Découvert dans `nextjs-atelier` : la page s'affichait en **Arial**, parce que la règle `body { font-family: Arial… }` du modèle (hors layer) gagnait sur Tailwind. Constat vérifié par Frédéric dans F12. Suppression de la ligne : donnée, non confirmée.
- **Non compris** malgré cinq explications : d'où vient `.variable`, la différence avec `.className`, `@theme inline`, d'où sort `--font-sans`. Frédéric : « je n'arrive pas à visualiser le chemin ».
- Ressources fournies (Vercel Academy, doc `next/font`, doc Tailwind « Theme variables ») : refusées, trop longues pour un seul point.
- **À reprendre plus tard, uniquement par l'observation** : F12 sur `<html>` (la classe `__variable_…` et la variable `--font-geist-sans` dans Styles) → `<body>` → Computed `font-family`, avant / après. **Pas de nouvelle explication écrite.**

### Exercice de navigation — terminé 🟢

- Nav sortie dans `app/ui/NavDashboard.tsx` (`'use client'`, export nommé), **layout redevenu Server Component** 🟢.
- Tableau `LINKS` hors du composant + `.map()` + `key` fait **dans la foulée sans qu'on le demande** 🟢.
- Retouches faites : `<nav>` déplacé dans le composant (au lieu d'une `<section>` dans une `<nav>`) · `href` au lieu de `pathname` dans `LINKS`.

### Réorganisation de `nextjs-atelier`

- Renommage du dossier bloqué par **`EPERM`** (serveur `pnpm dev` actif et/ou OneDrive) → dossiers imbriqués par erreur, remis en place avec guidage. Pas de retour Git nécessaire (`NavDashboard.tsx` n'était pas commité : danger signalé avant toute commande).
- **Alias `@/app/ui/…`** utilisé pour qu'un import ne casse plus quand on déplace un dossier 🟢.
- Questions traitées : un layout s'applique à son dossier et aux sous-dossiers (d'où un dossier par exercice) 🟢 · des `<Link>` simples fonctionnent dans un Server Component, mais pas `usePathname` 🟢 · 🆕 **`metadata`** (`title`, `description` → `<head>`, Server Component uniquement, type `Metadata`) 🟡 lecture.
- Accueil `app/page.tsx` écrit (Server Component, `<Link>` vers `/dashboard`). Remarques : `{"…"}` utile seulement avec une apostrophe · `ring-white` / `hover:bg-white/20` invisibles en mode clair.
- **📌 Organisation finale non tranchée par Frédéric** : page qui regroupe les exercices, menu déroulant ou recherche sur l'accueil + bouton « home » discret. À improviser au fil des exercices. Remarque juste de Frédéric : l'atelier routé est déjà un exercice de routage, inutile d'en garder un dossier à part.
- ⚠️ Dépôts dans `OneDrive\Bureau\` : source des blocages `EPERM` (et OneDrive synchronise `node_modules`). Déplacement hors OneDrive = **séance dédiée avec sauvegarde vérifiée**, jamais en marge d'une séance.

---

**Niveaux** : event loop 🟢 (cycle fermé) · `"use client"` / `export default` 🟢 · délégation 🟢 (cas général tenu) · `"use client"` le plus bas possible 🟢 (appliqué) · lien actif avec `.map()` 🟢 · alias `@/` 🟢 · `metadata` 🟡 · `next/font` `.variable` / `@theme inline` 🔴 non compris.

**🆕 Notions ouvertes ce jour** : `metadata` / `Metadata` · `.variable` de `next/font` + `@theme inline` (vus, non compris) · erreur `EPERM` sous Windows.

**✅ Dettes soldées** : aucune.

**⚠️ Mes erreurs**
- **Polices** : quatre explications de plus en plus denses (mécanisme, forme longue, tableaux de 7-8 lignes) sur un point secondaire. Ça a fait monter l'agacement jusqu'à « ça me soûle ». Erreur connue : sur une notion abstraite qui ne passe pas, ajouter du mécanisme empire la confusion. **Correctif** : au 2ᵉ échec, passer à l'observation dans F12, ou proposer de mettre le sujet de côté s'il ne bloque pas l'avancée. Un tableau demandé « synthétique » = 4 lignes maximum, un seul fil suivi.
- Consigne de réorganisation lancée sans prévenir qu'un renommage de dossier se fait **serveur arrêté**.

**🔄 Cycle de reprise** : notions Next.js 01-05 → N+2 ≈ S168 (déjà bien tenues en ouverture) · container queries → N+5 ≈ S168 · Provider et `memo` → recroiser une fois · `"use client"` placement → recroiser sur un autre composant.

**🔄 Rotation** : **entrent** — `?.` vs `!` sur un `querySelector` de HTML versionné · `metadata` · un layout couvre son dossier et ses sous-dossiers. **Sort** — coder le cas général (tenu à froid). **Restent en priorité haute** — Provider · `memo` · `useReducer` à écrire.

**⏭️ Prochaine étape — S168**
1. Ouverture : énergie → révision éclair (container queries N+5, notions Next.js, une notion ancienne).
2. Chapitre 06 (base de données) : compte Vercel (Hobby), choix et tarifs du fournisseur **à vérifier ensemble dans la doc**, question de la visibilité du déploiement.
3. Polices **seulement si Frédéric le demande** : par l'observation F12, pas par l'explication.
4. Hors séance : mise à jour de pnpm sur les deux PC · second PC (clone + `pnpm install --frozen-lockfile`) pour les deux projets · supprimer la ligne Arial de `globals.css` si ce n'est pas fait.

## Session 168 — Révision + chapitre 06 (Vercel, base Neon, seed, requête) + mise en route du PC fixe

**Durée** : ~1h50 (dimanche, 10h20-12h10) + ~15 min samedi soir (PC fixe). Énergie bonne. Arrêt volontaire, chapitre terminé.

---

### Samedi soir — mise en route du PC fixe

- **pnpm installé avec `npx get-pnpm`**, la méthode « npm » recommandée sous Windows par la **doc pnpm (vérifiée à l'écran)**. Ma commande `npm install -g pnpm@…`, donnée de mémoire, était périmée.
- `pnpm` introuvable au début : le terminal intégré garde l'ancien `PATH` → il faut fermer et rouvrir VS Code entièrement.
- **Version 12.25.1** = celle du champ `packageManager` de `nextjs-atelier` → les deux PC sont alignés ✅. (`pnpm --v` n'existe pas : `-v` ou `--version`.)
- `nextjs-atelier` cloné sur le fixe. Installation de `nextjs-dashboard` sur le fixe : **non confirmée**.

### Révision éclair (3 items, indépendants)

- **Prédire — container queries (N+5)** 🟢 : colonne / `gap-4` / `text-xl`, juste. **Cycle fermé.**
- **Prédire — routes Next.js (N+2)** 🟢 / 🟡 : `/clients` sans `page.tsx` → rien ✅ · `route.ts` → données, pas une page ✅ · **layouts emboîtés** : réponse écrite « le layout de `app` » seulement (celui de `stock/` oublié). Frédéric affirme l'avoir compris → validé, à **recroiser une fois**.
- **Prédire — closure** 🟢 : `1 2 1 3`, juste.

### Chapitre 06 — base de données (doc du chapitre vérifiée sur nextjs.org)

- **Vercel** : compte déjà créé avec GitHub (plan Hobby). Double authentification activée seul (extension d'authentification dans Chrome + **6 codes de secours** : rôle expliqué, à ranger hors de tout dépôt et de toute conversation). À vérifier plus tard : l'éditeur de l'extension, et une application sur téléphone plutôt qu'un code généré dans le même navigateur.
- **Application GitHub de Vercel** limitée au seul dépôt `nextjs-dashboard` (dépôt **privé**) ✅.
- **Premier déploiement public** (`….vercel.app`, données fictives, code privé) : **décision de Frédéric**, « commencer doucement à se rendre public ». Déploiement réussi en 33 s.
- **Fournisseur** : rôle d'un fournisseur expliqué (il fait tourner PostgreSQL ; Vercel sert d'intermédiaire avec sa Marketplace). Neon et Supabase comparés sur leurs offres gratuites (**tarifs vérifiés aujourd'hui**). **Neon choisi pour le cours** (pas de pause après une semaine d'inactivité, héritier de Vercel Postgres — de mémoire). Supabase gardé pour un de ses propres projets. Idée posée : c'est **PostgreSQL et le SQL** qui comptent sur un CV, pas le fournisseur, et le choix se fait **par projet**.
- Produits Vercel (Global Config, Blob) vs partenaires de la Marketplace : expliqués 🟢.
- Réglages : région **Washington D.C. (iad1)** comme le cours · **Managed Better Auth désactivé** (le cours fait sa propre authentification) · Realtime désactivé · offre **Free** · base `nextjs-dashboard-db` · **préfixe `POSTGRES`** (confirmé ensuite par `process.env.POSTGRES_URL` dans le code) · Sensitive activé · environnement Development ajouté : **non confirmé**.
- `.env` créé en **renommant** `.env.example` (comme le cours) → `git restore .env.example` fait. `git status` : `.env` absent ✅.
- **Seed** : `Database seeded successfully` ✅ · **Requête `/query`** : montant `666` et nom du client ✅.
- `app/seed/route.ts` **pas encore supprimé** (phrase du cours non repérée).

### 🔴 Ressenti : « TRÈS abstrait »

Le chapitre est vécu comme « choisir une base et comprendre Vercel ». Le code de `app/query/route.ts` (`postgres(...)`, requête SQL dans un template literal, `GET`, `Response.json`) n'est **pas compris**. Demande explicite : **réexplication en ouverture de la S169**.

---

**Niveaux** : container queries 🟢 (cycle fermé) · routes et `page.tsx` 🟢 · layouts emboîtés 🟡 (à recroiser) · closure 🟢 · rôle d'un fournisseur de base de données 🟢 compris · Vercel (déploiement, variables d'environnement) 🟡 · `.env` / `.env.example` / `.gitignore` 🟢 · route d'API `GET` + requête SQL 🔴 lecture non comprise.

**🆕 Notions ouvertes ce jour** : Vercel (projet, déploiement de production, Storage, Marketplace, variables d'environnement par environnement) · Neon · seed (amorçage) · `postgres` + requête SQL en template literal · `export async function GET()` + `Response.json` · double authentification et codes de secours.

**✅ Dettes soldées** : aucune.

**⚠️ Mes erreurs**
- **Recommandation de fournisseur en zigzag** (Neon → Supabase → Neon), sans avoir d'abord posé le critère décisif : c'est le projet du cours, pas le sien, donc la tranquillité compte plus que la cohérence avec la feuille de route. **Correctif** : poser le critère avant de recommander, puis recommander une seule fois.
- **Installation de pnpm donnée de mémoire** (`npm install -g`) alors que la doc pnpm 12 recommande `npx get-pnpm`. Règle connue : une procédure d'installation se vérifie dans la doc avant d'être donnée.

**🗑️ Instructions à mettre à jour**
- §2 / §10 (rituel deux machines) : pour les projets Next.js, c'est `git pull` → `pnpm install --frozen-lockfile` → `pnpm dev` ; `npm ci` reste pour les projets Vite.
- Règle S166 « mettre à jour pnpm avec `npm install -g pnpm@latest` » : à revoir. La doc pnpm 12 indique sa propre méthode d'installation et de mise à jour (rubrique « Updating pnpm ») → **vérifier dans la doc** avant la mise à jour sur les deux PC.
- §4 Phase 1 (« Déploiement public et LinkedIn repoussés ») : **premier déploiement public fait** (S168, dashboard du cours).

**🔄 Cycle de reprise** : container queries ✅ fermé · notions Next.js 01-05 → N+5 ≈ S171 · layouts emboîtés → recroiser · Provider et `memo` → recroiser une fois · route d'API `GET` → réexplication S169, puis rejouer.

**🔄 Rotation** : **entrent** — layouts emboîtés (plusieurs `layout.tsx` sur un même chemin) · rôle de `.env` / `.env.example` / `.gitignore`. **Restent en priorité haute** — Provider · `memo` · `useReducer` à écrire.

**⏭️ Prochaine étape — S169**
1. Ouverture : énergie → **réexplication du chapitre 06** (le trajet : site sur Vercel → variable `POSTGRES_URL` → base Neon) **et de `app/query/route.ts` ligne par ligne**, en partant de `fetch` / `async` / `try`-`catch`.
2. **`app/seed/route.ts`** : expliquer ce qu'il fait et pourquoi le supprimer (route publique déployée, inutile une fois la base remplie) → suppression + commit.
3. Révision éclair (layouts emboîtés, une notion ancienne).
4. Chapitre 07 (récupération des données).
5. Hors séance : installer `nextjs-dashboard` sur le PC fixe (clone + `pnpm install --frozen-lockfile` + créer son `.env`, que Git ne transporte pas) · ranger les codes de secours Vercel · supprimer la ligne Arial de `globals.css` dans `nextjs-atelier` si ce n'est pas fait.