# Guide JavaScript : DOM et événements (en français simple)

## 1. Rôle de JavaScript
HTML = la structure, CSS = l'apparence, **JavaScript = le comportement**. Il permet à la page de réagir quand l'utilisateur clique, écrit ou survole un élément.

## 2. Le DOM
Le **DOM** (Document Object Model) est l'arbre des éléments de la page que le navigateur construit à partir du HTML :

```
document
 └─ html
     ├─ head
     └─ body
         ├─ header → h1#titre
         ├─ main   → sections .carte
         └─ footer
```

JavaScript utilise l'objet `document` pour lire et modifier cet arbre.

## 3. Sélectionner des éléments

```js
document.getElementById("titre");     // un élément par son id
document.querySelector(".carte");     // le PREMIER élément qui correspond au sélecteur CSS
document.querySelectorAll(".carte");  // TOUS les éléments (liste, parcourue avec forEach)
```

## 4. Modifier le contenu

```js
titre.textContent = "Nouveau titre";            // change le texte (sûr)
message.innerHTML = "Merci <strong>Ali</strong>"; // interprète le HTML
boite.setAttribute("title", "Info");           // change un attribut HTML
```

Attention : `innerHTML` avec du texte tapé par l'utilisateur peut être dangereux (injection de code). Préfère `textContent`.

## 5. Modifier le style

```js
boite.style.backgroundColor = "red";  // style direct
boite.classList.add("arrondie");      // ajoute une classe CSS
boite.classList.remove("arrondie");   // enlève la classe
boite.classList.toggle("arrondie");   // ajoute si absente, enlève si présente
```

Bonne pratique : définir l'apparence dans le CSS et utiliser `classList` en JavaScript.

## 6. Les événements utilisés

| Événement | Quand se déclenche-t-il ? | Où dans le projet |
|-----------|---------------------------|-------------------|
| `click` | Clic sur un élément | Boutons titre, couleur, compteur |
| `change` | Une valeur est choisie / validée | Liste de couleurs |
| `input` | À chaque caractère tapé | Champ de saisie dynamique |
| `submit` | Envoi d'un formulaire | Validation du formulaire |
| `mouseover` | La souris entre sur l'élément | Titre et cartes |

## 7. Gérer un événement

```js
bouton.addEventListener("click", function () {
  // code exécuté à chaque clic
});
```
Trois parties : **l'élément**, **le type d'événement**, **la fonction à exécuter**. La fonction reçoit parfois un paramètre `evenement` (par ex. `evenement.target.value`, `evenement.preventDefault()`).

## 8. Les 5 exercices du projet expliqués

1. **Changer le titre** : un tableau `titres` contient plusieurs textes ; à chaque clic, on passe au suivant avec `(index + 1) % titres.length` (le `%` revient à 0 à la fin).
2. **Changer le style** : une couleur est tirée au hasard (`Math.random()`) et appliquée avec `style.backgroundColor` ; un second bouton utilise `classList.toggle`. La liste déroulante utilise l'événement `change`.
3. **Saisie dynamique** : l'événement `input` copie `saisie.value` dans un `<strong>` et compte les caractères avec `.length`.
4. **Compteur** : une variable `compteur` augmente de 1 (`compteur++`) puis est affichée.
5. **Formulaire** : à l'événement `submit`, `preventDefault()` bloque l'envoi ; on vérifie le nom (≥ 2 lettres), l'e-mail (expression régulière `x@y.z`) et le mot de passe (≥ 6 caractères). Les erreurs s'affichent en rouge, les champs corrects en vert.

## 9. Mode sombre (branche Git `feature/mode-sombre`)
Un bouton ajoute ou enlève la classe `sombre` sur `<body>` (`classList.toggle`). Le CSS redéfinit les variables de couleur quand cette classe est présente. Le choix est mémorisé avec `localStorage`.

## 10. Astuces de débogage
- Ouvre la console du navigateur avec **F12**.
- `console.log(variable)` affiche une valeur.
- Une erreur « Cannot read properties of null » veut souvent dire que l'`id` n'existe pas ou que le script est chargé avant le HTML.
