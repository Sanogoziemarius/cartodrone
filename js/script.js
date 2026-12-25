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



// ===== TABLEAU DES COUCHES DU SOL =====
const couches = [
  { // numéro 0
    titre: "Horizon A : Horizon de surface",
    texte: "Riche en matière organique et très actif : vers de terre, petits insectes. C'est la couche qui nourrit les jeunes plantes.",
    profondeur: "0 à 20 cm",
    epaisseur: "20 cm",
    couleur: "Brun foncé (10YR 3/3)",
    texture: "Sablo-limoneuse",
    structure: "Grumeleuse",
    racines: "Abondantes"
  },
  { // numéro 1
    titre: "Horizon B : Horizon d'accumulation",
    texte: "Plus riche en argile : il retient l'eau et les éléments nutritifs. Les racines profondes y trouvent leur réserve.",
    profondeur: "20 à 55 cm",
    epaisseur: "35 cm",
    couleur: "Brun jaune (10YR 5/6)",
    texture: "Limono-argileuse",
    structure: "Polyédrique subangulaire",
    racines: "Assez nombreuses"
  },
  { // numéro 2
    titre: "Horizon BC : Horizon de transition",
    texte: "Des taches de rouille signalent une alternance entre sol humide et sol sec. L'eau circule lentement.",
    profondeur: "55 à 90 cm",
    epaisseur: "35 cm",
    couleur: "Rouge jaunâtre (5YR 5/8)",
    texture: "Argileuse",
    structure: "Massive à fissures",
    racines: "Rares"
  },
  { // numéro 3
    titre: "Horizon C : Matériau d'altération",
    texte: "La roche mère y est en cours de transformation. C'est l'origine minérale du sol.",
    profondeur: "90 à 120 cm",
    epaisseur: "30 cm",
    couleur: "Beige clair (10YR 7/4)",
    texture: "Argileuse",
    structure: "Massive",
    racines: "Très rares"
  }
];

// ===== TABLEAU DES CINQ GESTES =====
const gestes = [
  { // numéro 0
    image: "../images/geste-1.png",
    titre: "1. Choisir l'emplacement",
    texte: "Choisissez une zone représentative de la parcelle, loin des tas de terre, des passages fréquents ou des endroits perturbés. Repérez un emplacement suffisamment dégagé pour creuser et observer correctement le sol."
  },
  { // numéro 1
    image: "../images/geste-2.png",
    titre: "2. Creuser",
    texte: "Creusez une fosse rectangulaire suffisamment profonde pour observer les différentes couches du sol. Gardez une face verticale et intacte pour l'observation. Déposez la terre de surface d'un côté et la terre profonde de l'autre afin de pouvoir reboucher la fosse dans le bon ordre."
  },
  { // numéro 2
    image: "../images/geste-3.png",
    titre: "3. Nettoyer la paroi",
    texte: "À l'aide d'un couteau ou d'un outil adapté, dégagez délicatement la face verticale de la fosse. Retirez les parties détachées sans lisser la surface. Cette opération permet de mieux distinguer les couches et d'observer leur structure, leurs racines et leurs différentes couleurs."
  },
  { // numéro 3
    image: "../images/geste-4.png",
    titre: "4. Décrire les horizons",
    texte: "Observez attentivement les différentes couches visibles sur la paroi. Repérez les limites entre les horizons et notez pour chacun sa profondeur, sa couleur, sa texture, sa structure et la présence de racines. Ces observations permettent de mieux comprendre l'organisation et les caractéristiques du sol."
  },
  { // numéro 4
    image: "../images/geste-5.png",
    titre: "5. Prélever",
    texte: "Prélevez un échantillon de terre dans chaque horizon en utilisant un outil propre. Commencez par les couches les plus profondes et remontez progressivement pour éviter de mélanger les terres. Placez chaque échantillon dans un sachet identifié avec sa profondeur avant de reboucher soigneusement la fosse."
  }
];

// Clic sur une couche
function afficherCouche(numero, bouton) {
  const couche = couches[numero]; // on prend la bonne case du tableau

  document.querySelector("#titre-couche").textContent = couche.titre;
  document.querySelector("#texte-couche").textContent = couche.texte;
  document.querySelector("#profondeur").textContent = couche.profondeur;
  document.querySelector("#epaisseur").textContent = couche.epaisseur;
  document.querySelector("#couleur").textContent = couche.couleur;
  document.querySelector("#texture").textContent = couche.texture;
  document.querySelector("#structure").textContent = couche.structure;
  document.querySelector("#racines").textContent = couche.racines;

  // déplacer le contour
  document.querySelector(".couche.choisi").classList.remove("choisi");
  bouton.classList.add("choisi");
}

// Clic sur une image
function afficherGeste(numero, bouton) {
  const geste = gestes[numero];

  document.querySelector("#gestes").style.backgroundImage =
    "linear-gradient(rgba(5,13,22,0.55), rgba(5,13,22,0.55)), url('" + geste.image + "')";
  document.querySelector("#titre-geste").textContent = geste.titre;
  document.querySelector("#texte-geste").textContent = geste.texte;

  // déplacer le contour
  document.querySelector(".vignette.choisi").classList.remove("choisi");
  bouton.classList.add("choisi");
}