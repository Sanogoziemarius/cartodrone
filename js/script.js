// =========================================================
// CartoDrone — script.js (À ÉCRIRE)
// Un seul script pour toutes les pages : il est chargé partout.
// Chaque partie commence donc par vérifier que ses éléments existent :
// sur les pages où ils sont absents, querySelector renvoie null,
// et null.addEventListener(…) casse tout le reste du script.
//
// Règles du jeu (comme au sprint 1) :
// - const par défaut, let si la valeur change, jamais var ; === plutôt que == ;
// - addEventListener, jamais onclick="…" dans le HTML ;
// - classes plutôt que style : le JS décide QUAND, le CSS décide COMMENT ;
// - textContent plutôt qu'innerHTML pour afficher des données ;
// - noms en français et en camelCase (boutonMenu, afficherResultat) ;
// - des fonctions courtes, commentées : expliquez le POURQUOI ;
// - console propre avant le rendu : 0 erreur, 0 console.log oublié.
//
// Sur pages/recommandation.html, js/donnees.js est chargé AVANT ce fichier :
// les constantes analyseSol et besoinsCultures y sont donc utilisables.
// =========================================================

// ===== MENU burger=====

const boutonBurger = document.querySelector(".burger");
const menuBurger = document.querySelector(".nav-bar");

boutonBurger.addEventListener("click", function () {
  const estOuvert = menuBurger.classList.toggle("ouvert");
  boutonBurger.classList.toggle("actif");
  boutonBurger.setAttribute("aria-expanded", estOuvert);
});
// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====


// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====


//j'appel tout les élément de mon formulaire

const formulaire = document.getElementById("formulaire-contact");
const confirmation = document.getElementById("confirmation");

// j'appelle les élements des champs de mon formulaire 
const champNom = document.getElementById("nom");
const champCourriel = document.getElementById("courriel");
const champProfil = document.getElementById("profil");
const champMessage = document.getElementById("message");

// j'appelle les éléments qui renvoie les zone d'erreur de mon formulaire
const erreurNom = document.getElementById("erreur-nom");
const erreurCourriel = document.getElementById("erreur-courriel");
const erreurProfil = document.getElementById("erreur-profil");
const erreurMessage = document.getElementById("erreur-message");

// ecouter le click sur le bouton submit de mon formulaire et empêche la page de se rafraichir
if (formulaire) {
  formulaire.addEventListener("submit", function (event) {
    event.preventDefault();

    // on va lire ce que l'utilisateur va saisir avec le .value et on va les stocker dans une variable
    const nom = champNom.value;
    const courriel = champCourriel.value;
    const profil = champProfil.value;
    const message = champMessage.value;

    // si tout les champs sont bien saisie (on va supporser que tout est vrai avec let car si les champs sont pas vrai elle devindra false) 
    let valide = true;

    // on va vider les erreur dans les champs si la saisie n'est pas correcte
    erreurNom.textContent = "";
    erreurCourriel.textContent = "";
    erreurProfil.textContent = "";
    erreurMessage.textContent = "";

    //  on verifie les champs pour voir si elle ont été rempli
    if (nom === "") {
      erreurNom.textContent = "Écrivez votre nom.";
      valide = false;
    }

    if (courriel === "") {
      erreurCourriel.textContent = "Écrivez votre e-mail.";
      valide = false;
    }

    if (profil === "") {
      erreurProfil.textContent = "Choisissez votre profil.";
      valide = false;
    }

    if (message === "") {
      erreurMessage.textContent = "Écrivez un message.";
      valide = false;
    }

    // Si tout est bon, on affiche la confirmation et on ouvre WhatsApp
    if (valide === true) {
      confirmation.hidden = false;

      const texte = "Bonjour, je suis " + nom + " (" + profil + "). " + message;
      const lien = "https://wa.me/2250767784713?text=" + encodeURIComponent(texte);
      window.open(lien, "_blank");
    } else {
      confirmation.hidden = true;
    }
  });
}