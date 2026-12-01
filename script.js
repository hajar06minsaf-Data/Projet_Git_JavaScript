/* ==========================================================
   script.js – Interactions JavaScript (DOM + événements)
   Chaque bloc correspond à un exercice du projet.
   ========================================================== */

"use strict"; // Mode strict : JavaScript signale plus d'erreurs

/* ----------------------------------------------------------
   SÉLECTION DES ÉLÉMENTS (étape 3 du cours)
   getElementById  -> un élément grâce à son id
   querySelector   -> le premier élément qui correspond à un sélecteur CSS
   querySelectorAll-> tous les éléments qui correspondent
   ---------------------------------------------------------- */
const titre = document.getElementById("titre");
const boite = document.getElementById("boite");
const saisie = document.querySelector("#saisie");
const compteurAffiche = document.querySelector("#compteur");
const toutesLesCartes = document.querySelectorAll(".carte");

/* ----------------------------------------------------------
   1. CHANGER LE CONTENU D'UN TITRE
   textContent modifie le texte d'un élément.
   ---------------------------------------------------------- */
const titres = [
  "Bienvenue dans ma démo JavaScript",
  "Le DOM, c'est facile !",
  "Git + JavaScript = 💪",
  "Bravo, le titre a changé !"
];
let indexTitre = 0;

document.getElementById("btn-titre").addEventListener("click", function () {
  indexTitre = (indexTitre + 1) % titres.length; // revient à 0 après le dernier
  titre.textContent = titres[indexTitre];
});

// Événement "mouseover" : survol du titre avec la souris
titre.addEventListener("mouseover", function () {
  titre.classList.add("survol");      // ajoute une classe CSS
});
titre.addEventListener("mouseout", function () {
  titre.classList.remove("survol");   // enlève la classe CSS
});

/* ----------------------------------------------------------
   2. MODIFIER LA COULEUR / LE STYLE D'UN ÉLÉMENT
   - element.style.xxx  : modifie un style directement
   - classList.toggle() : ajoute la classe si absente, l'enlève sinon
   ---------------------------------------------------------- */
const couleurs = ["#e74c3c", "#2ecc71", "#3498db", "#f1c40f", "#9b59b6"];

document.getElementById("btn-couleur").addEventListener("click", function () {
  const hasard = Math.floor(Math.random() * couleurs.length);
  boite.style.backgroundColor = couleurs[hasard];
});

document.getElementById("btn-classe").addEventListener("click", function () {
  boite.classList.toggle("arrondie");
});

// Événement "change" : se déclenche quand on choisit une option de la liste
document.getElementById("choix-couleur").addEventListener("change", function (evenement) {
  const couleurChoisie = evenement.target.value; // valeur de l'option choisie
  if (couleurChoisie !== "") {
    boite.style.backgroundColor = couleurChoisie;
    // Modification d'un attribut HTML avec setAttribute
    boite.setAttribute("title", "Couleur : " + couleurChoisie);
  }
});

/* ----------------------------------------------------------
   3. CHAMP DE SAISIE AVEC AFFICHAGE DYNAMIQUE
   L'événement "input" se déclenche à chaque lettre tapée.
   ---------------------------------------------------------- */
const affichage = document.getElementById("affichage");
const nbCaracteres = document.getElementById("nb-caracteres");

saisie.addEventListener("input", function () {
  const texte = saisie.value;
  // innerHTML interprète le HTML : on utilise textContent ici par sécurité
  affichage.textContent = texte === "" ? "..." : texte;
  nbCaracteres.textContent = texte.length;
});

/* ----------------------------------------------------------
   4. COMPTEUR QUI S'INCRÉMENTE À CHAQUE CLIC
   ---------------------------------------------------------- */
let compteur = 0; // variable qui garde la valeur

document.getElementById("btn-plus").addEventListener("click", function () {
  compteur++; // équivaut à compteur = compteur + 1
  compteurAffiche.textContent = compteur;
});

document.getElementById("btn-reset").addEventListener("click", function () {
  compteur = 0;
  compteurAffiche.textContent = compteur;
});

/* ----------------------------------------------------------
   5. VALIDATION SIMPLE D'UN FORMULAIRE
   L'événement "submit" se déclenche à l'envoi du formulaire.
   preventDefault() empêche le rechargement de la page.
   ---------------------------------------------------------- */
const formulaire = document.getElementById("formulaire");
const message = document.getElementById("message-formulaire");

// Petite fonction réutilisable : affiche ou efface une erreur
function afficherErreur(idChamp, texte) {
  const champ = document.getElementById(idChamp);
  const zoneErreur = document.getElementById("erreur-" + idChamp);
  zoneErreur.textContent = texte;
  if (texte === "") {
    champ.classList.remove("invalide");
    champ.classList.add("valide");
  } else {
    champ.classList.remove("valide");
    champ.classList.add("invalide");
  }
}

formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault(); // on bloque l'envoi réel
  message.textContent = "";

  const nom = document.getElementById("nom").value.trim(); // trim() enlève les espaces
  const email = document.getElementById("email").value.trim();
  const mdp = document.getElementById("mdp").value;
  let formulaireValide = true;

  // Vérification du nom
  if (nom.length < 2) {
    afficherErreur("nom", "Le nom doit contenir au moins 2 caractères.");
    formulaireValide = false;
  } else {
    afficherErreur("nom", "");
  }

  // Vérification de l'e-mail (expression régulière simple : x@y.z)
  const modeleEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!modeleEmail.test(email)) {
    afficherErreur("email", "Merci d'entrer un e-mail valide.");
    formulaireValide = false;
  } else {
    afficherErreur("email", "");
  }

  // Vérification du mot de passe
  if (mdp.length < 6) {
    afficherErreur("mdp", "Le mot de passe doit avoir au moins 6 caractères.");
    formulaireValide = false;
  } else {
    afficherErreur("mdp", "");
  }

  if (formulaireValide) {
    // innerHTML permet d'insérer du HTML (ici, du gras) dans l'élément
    message.innerHTML = "✅ Merci <strong>" + nom.replace(/</g, "&lt;") + "</strong>, formulaire valide !";
    formulaire.reset();
    // On retire les bordures vertes après la réinitialisation
    formulaire.querySelectorAll("input").forEach(function (champ) {
      champ.classList.remove("valide");
    });
  }
});

/* ----------------------------------------------------------
   BONUS : querySelectorAll renvoie une liste ; on la parcourt
   avec forEach pour agir sur chaque carte (effet au survol).
   ---------------------------------------------------------- */
toutesLesCartes.forEach(function (carte) {
  carte.addEventListener("mouseover", function () {
    carte.style.boxShadow = "0 6px 18px rgba(79, 70, 229, 0.35)";
  });
  carte.addEventListener("mouseout", function () {
    carte.style.boxShadow = ""; // retour au style défini dans le CSS
  });
});

/* ----------------------------------------------------------
   MODE SOMBRE (ajouté dans la branche feature/mode-sombre)
   classList.toggle ajoute / enlève la classe "sombre" sur <body>.
   localStorage garde le choix même après avoir fermé la page.
   ---------------------------------------------------------- */
const btnTheme = document.getElementById("btn-theme");

function appliquerTheme(sombre) {
  document.body.classList.toggle("sombre", sombre); // 2e paramètre : forcer ajout/retrait
  btnTheme.textContent = sombre ? "☀️ Mode clair" : "🌙 Mode sombre";
}

// Au chargement : on relit le choix enregistré (try/catch au cas où le stockage est bloqué)
try {
  appliquerTheme(localStorage.getItem("theme") === "sombre");
} catch (e) {
  appliquerTheme(false);
}

btnTheme.addEventListener("click", function () {
  const sombre = !document.body.classList.contains("sombre");
  appliquerTheme(sombre);
  try {
    localStorage.setItem("theme", sombre ? "sombre" : "clair");
  } catch (e) {
    // pas grave si le stockage n'est pas disponible
  }
});
