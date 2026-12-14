# Journal d’usage de l’IA — Projet final Portfolio

- **Étudiant :** Oussama Messaoudi
- **Cours :** Introduction à la programmation Web client
- **Outil utilisé :** ChatGPT
- **Utilisation de l’IA :** Oui

---

## 7 décembre 2026 — Début du projet

- **Besoin / demande :** Comprendre le projet final et commencer l’organisation du portfolio.
- **Aide de l’IA :** L’IA m’a aidé à identifier les principales parties du portfolio et à organiser les fichiers du projet.
- **Ce que j’ai gardé ou adapté :** J’ai créé une structure avec `index.html`, `styles.css`, `script.js`, un dossier `assets`, ainsi que `README.md` et `JOURNAL-IA.md`.
- **Ce que j’ai appris ou vérifié moi-même :** J’ai compris la séparation entre HTML pour la structure, CSS pour le design et JavaScript pour les interactions.
- **Vérification personnelle :** J’ai créé le projet dans Visual Studio Code et commencé à utiliser Git pour enregistrer mes modifications.

---

## 8 décembre 2026 — Structure HTML du portfolio

- **Besoin / demande :** Construire les différentes sections du site.
- **Aide de l’IA :** L’IA m’a aidé à organiser les sections Accueil, À propos, Compétences, Projets, Contact et pied de page.
- **Ce que j’ai gardé ou adapté :** J’ai personnalisé les textes avec mes propres informations, mes compétences et mes projets.
- **Ce que j’ai appris ou vérifié moi-même :** J’ai mieux compris l’utilisation de balises comme `header`, `nav`, `main`, `section`, `article`, `form` et `footer`.

J’ai également compris la relation entre les liens de navigation et les identifiants des sections.

Exemple :

`href="#projets"` permet d’aller vers la section ayant `id="projets"`.

---

## 9 décembre 2026 — Navigation et contenu

- **Besoin / demande :** Faire fonctionner la navigation entre les différentes parties du portfolio et améliorer le contenu.
- **Aide de l’IA :** L’IA m’a aidé à vérifier les liens Accueil, À propos, Compétences, Projets et Contact.
- **Ce que j’ai gardé ou adapté :** J’ai gardé une navigation sur une seule page avec des liens vers les différentes sections.
- **Ce que j’ai appris ou vérifié moi-même :** J’ai testé chaque lien dans le navigateur et vérifié que les valeurs `href` correspondent bien aux `id` des sections.

---

## 10 décembre 2026 — Mise en forme avec CSS

- **Besoin / demande :** Donner une apparence plus professionnelle au portfolio.
- **Aide de l’IA :** L’IA m’a proposé un design sombre avec des accents violets et une mise en page avec Flexbox.
- **Ce que j’ai gardé ou adapté :** J’ai gardé le thème sombre et violet, ma photo dans la section Accueil, les boutons et les cartes.
- **Ce que j’ai appris ou vérifié moi-même :** J’ai travaillé avec plusieurs propriétés CSS, notamment :
  - `display: flex`
  - `gap`
  - `padding`
  - `margin`
  - `border-radius`
  - `color`
  - `background-color`
  - `transition`
  - `transform`
  - `:hover`

J’ai également appris à mieux organiser les différentes parties de mon fichier `styles.css`.

---

## 11 décembre 2026 — Amélioration du design

- **Besoin / demande :** Améliorer les différentes sections du portfolio.
- **Aide de l’IA :** L’IA m’a aidé à styliser la section Accueil, la photo, À propos, les compétences, les cartes de projets et le formulaire Contact.
- **Ce que j’ai gardé ou adapté :** J’ai conservé les éléments qui correspondaient au modèle visuel que je voulais.
- **Ce que j’ai appris ou vérifié moi-même :** J’ai compris comment appliquer des styles différents à des éléments précis avec les classes et les identifiants CSS.

J’ai également utilisé `:focus` pour améliorer l’affichage des champs du formulaire lorsque l’utilisateur clique dedans.

---

## 12 décembre 2026 — Responsive et adaptation mobile

- **Besoin / demande :** Adapter le portfolio aux petits écrans.
- **Aide de l’IA :** L’IA m’a expliqué comment utiliser `@media` pour changer la disposition du site selon la largeur de l’écran.
- **Ce que j’ai gardé ou adapté :** J’ai adapté la section Accueil, les projets, les compétences, la navigation et le formulaire.
- **Ce que j’ai appris ou vérifié moi-même :** J’ai compris le principe du responsive design et l’utilisation de `flex-direction: column` sur les petits écrans.
- **Vérification personnelle :** J’ai utilisé le mode téléphone des outils de développement Chrome pour tester le portfolio à une petite largeur.

---

## 13 décembre 2026 — Validation du formulaire avec JavaScript

- **Besoin / demande :** Faire fonctionner le formulaire Contact sans recharger la page.
- **Aide de l’IA :** L’IA m’a aidé à récupérer les champs du formulaire et à ajouter une validation JavaScript.
- **Ce que j’ai gardé ou adapté :** J’ai gardé :
  - la vérification des champs vides ;
  - la vérification du format du courriel ;
  - le message d’erreur ;
  - le message de succès ;
  - la remise à zéro du formulaire.
- **Ce que j’ai appris ou vérifié moi-même :** J’ai utilisé :
  - `getElementById()`
  - `addEventListener()`
  - `preventDefault()`
  - `if`
  - `value`
  - `trim()`
  - `includes()`
  - `textContent`
  - `reset()`

J’ai testé plusieurs situations :
- un champ vide ;
- une adresse courriel incorrecte ;
- tous les champs correctement remplis.

---

## 13 décembre 2026 — Filtrage des projets

- **Besoin / demande :** Pouvoir filtrer les projets selon leur catégorie.
- **Aide de l’IA :** L’IA m’a aidé à créer les boutons Tous, Web, Mobile et Données et à utiliser `data-categorie`.
- **Ce que j’ai gardé ou adapté :** J’ai associé chaque projet à sa propre catégorie.
- **Ce que j’ai appris ou vérifié moi-même :** J’ai travaillé avec :
  - `querySelectorAll()`
  - `forEach()`
  - `getAttribute()`
  - `style.display`

Pendant les tests, j’ai trouvé et corrigé une erreur : les trois projets avaient initialement la catégorie `web`.

Après correction :
- Site Web → `web`
- Application Android → `mobile`
- Projet de base de données → `donnees`

---

## 13 décembre 2026 — Menu hamburger

- **Besoin / demande :** Créer un menu adapté aux petits écrans.
- **Aide de l’IA :** L’IA m’a aidé à ajouter le bouton `☰` et à utiliser JavaScript pour ouvrir et fermer la navigation.
- **Ce que j’ai gardé ou adapté :** J’ai gardé le menu hamburger et ajouté la fermeture automatique lorsqu’un lien du menu est sélectionné.
- **Ce que j’ai appris ou vérifié moi-même :** J’ai utilisé :
  - `classList.toggle()`
  - `classList.remove()`
  - `querySelector()`
  - `querySelectorAll()`
  - `addEventListener()`

J’ai testé le menu avec le mode téléphone de Chrome.

---

# Bilan de l’utilisation de l’IA

J’ai utilisé ChatGPT comme outil d’aide pendant le développement de mon portfolio.

L’IA m’a aidé principalement à :

- comprendre certaines consignes du projet ;
- organiser le HTML, le CSS et le JavaScript ;
- proposer des exemples de code ;
- expliquer les notions utilisées ;
- trouver et corriger certaines erreurs ;
- tester progressivement les différentes fonctionnalités.

Je n’ai pas seulement copié le code. J’ai également effectué plusieurs tests moi-même dans Visual Studio Code et dans Chrome et corrigé certaines erreurs pendant le développement.

Les parties qui m’ont demandé le plus de vérifications sont :

- la validation du formulaire ;
- le filtrage des projets ;
- le menu hamburger ;
- le responsive ;
- l’organisation du CSS.

Je suis maintenant capable d’expliquer :

- la structure générale du portfolio ;
- le rôle du HTML, du CSS et du JavaScript ;
- les liens de navigation avec `href` et `id` ;
- l’utilisation de Flexbox ;
- l’utilisation de `@media` ;
- la validation du formulaire ;
- le filtrage des projets ;
- le fonctionnement du menu hamburger.