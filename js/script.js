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

// ===== OUTIL DE RECOMMANDATION =====
//  si le formulaire existe sur la page le bloc s'exécute
document.querySelectorAll("#formulaire-recommandation").forEach(function (formulaire) {
  const zone = document.querySelector("#resultat-recommandation");

  // Lit la valeur d'un champ
  function lire(id) {
    return document.querySelector(id).value;
  }

  // Ajoute une ligne de texte dans la case blanche a droite
  function ajouter(balise, texte, classe) {
    const element = document.createElement(balise);
    element.textContent = texte;
    element.className = classe;
    zone.append(element);
  }

  // Apport en kg : (besoin - sol) x surface et ne dois jamais être sous zero
  function apport(besoin, id) {
    return Math.max(0, besoin - Number(lire(id))) * Number(lire("#sol-surface"));
  }

  function afficher(culture) {
    const ph = Number(lire("#sol-ph"));

    // Contrôles des différents valeur 
    const phBon = ph >= culture.phMin && ph <= culture.phMax;
    const phProche = ph >= culture.phMin - 0.5 && ph <= culture.phMax + 0.5;
    const textureBonne = culture.textures.includes(lire("#sol-texture"));
    const moBonne = Number(lire("#sol-mo")) >= culture.matiereOrganiqueMin;

    // mise en place du système de scoring. Score : 0 = déconseillée, 1 ou 2 = corrections, 3 = adaptée
    const score = textureBonne * phProche * (1 + phBon + moBonne);
    const classes = ["verdict-deconseille", "verdict-corrections", "verdict-corrections", "verdict-adapte"];
    const titres = ["Culture déconseillée", "Possible avec corrections", "Possible avec corrections", "Culture adaptée"];
    const oui = { true: "oui", false: "non" };

    const n = apport(culture.azote, "#sol-azote");
    const p = apport(culture.phosphore, "#sol-phosphore");
    const k = apport(culture.potassium, "#sol-potassium");

    // vider la boîte après chaque tour
    zone.textContent = ""; 
    ajouter("h3", culture.nom + " : " + titres[score], classes[score]);
    ajouter("p", "pH favorable : " + oui[phBon], "");
    ajouter("p", "Texture favorable : " + oui[textureBonne], "");
    ajouter("p", "Matière organique suffisante : " + oui[moBonne], "");
    ajouter("h4", "À ajouter pour " + lire("#sol-surface") + " ha", "");

    // Quantité d'engrais = élément / teneur
    ajouter("p", "Azote : " + n.toFixed(1) + " kg (urée : " + (n / engraisUsuels.azote.teneur).toFixed(1) + " kg)", "");
    ajouter("p", "Phosphore : " + p.toFixed(1) + " kg (superphosphate triple : " + (p / engraisUsuels.phosphore.teneur).toFixed(1) + " kg)", "");
    ajouter("p", "Potassium : " + k.toFixed(1) + " kg (chlorure de potassium : " + (k / engraisUsuels.potassium.teneur).toFixed(1) + " kg)", "");
  }

  function calculer() {
    const champs = [lire("#sol-ph"), lire("#sol-mo"), lire("#sol-azote"),
    lire("#sol-phosphore"), lire("#sol-potassium"), lire("#sol-surface")];

    zone.textContent = "Choisissez une culture et remplissez tous les champs.";

    // on garder la culture choisie, si aucun champ n'est vide, puis on l'affiche
    besoinsCultures.filter(function (culture) {
      return culture.id === lire("#culture") && !champs.includes("");
    }).forEach(afficher);
  }

  // on recalcule à chaque choix ou saisie
  formulaire.addEventListener("input", calculer);

  // empêcher la page de recharge 
  formulaire.addEventListener("submit", function (event) {
    event.preventDefault();
  });
});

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
  {
    titre: "Horizon A : Horizon de surface",
    texte: "Riche en matière organique et très actif : vers de terre, petits insectes. C'est la couche qui nourrit les jeunes plantes.",
    profondeur: "0 à 20 cm",
    epaisseur: "20 cm",
    couleur: "Brun foncé (10YR 3/3)",
    texture: "Sablo-limoneuse",
    structure: "Grumeleuse",
    racines: "Abondantes"
  },
  {
    titre: "Horizon B : Horizon d'accumulation",
    texte: "Plus riche en argile : il retient l'eau et les éléments nutritifs. Les racines profondes y trouvent leur réserve.",
    profondeur: "20 à 55 cm",
    epaisseur: "35 cm",
    couleur: "Brun jaune (10YR 5/6)",
    texture: "Limono-argileuse",
    structure: "Polyédrique subangulaire",
    racines: "Assez nombreuses"
  },
  {
    titre: "Horizon BC : Horizon de transition",
    texte: "Des taches de rouille signalent une alternance entre sol humide et sol sec. L'eau circule lentement.",
    profondeur: "55 à 90 cm",
    epaisseur: "35 cm",
    couleur: "Rouge jaunâtre (5YR 5/8)",
    texture: "Argileuse",
    structure: "Massive à fissures",
    racines: "Rares"
  },
  {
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
  {
    image: "../images/geste-1.png",
    titre: "1. Choisir l'emplacement",
    texte: "Choisissez une zone représentative de la parcelle, loin des tas de terre, des passages fréquents ou des endroits perturbés. Repérez un emplacement suffisamment dégagé pour creuser et observer correctement le sol."
  },
  {
    image: "../images/geste-2.png",
    titre: "2. Creuser",
    texte: "Creusez une fosse rectangulaire suffisamment profonde pour observer les différentes couches du sol. Gardez une face verticale et intacte pour l'observation. Déposez la terre de surface d'un côté et la terre profonde de l'autre afin de pouvoir reboucher la fosse dans le bon ordre."
  },
  {
    image: "../images/geste-3.png",
    titre: "3. Nettoyer la paroi",
    texte: "À l'aide d'un couteau ou d'un outil adapté, dégagez délicatement la face verticale de la fosse. Retirez les parties détachées sans lisser la surface. Cette opération permet de mieux distinguer les couches et d'observer leur structure, leurs racines et leurs différentes couleurs."
  },
  {
    image: "../images/geste-4.png",
    titre: "4. Décrire les horizons",
    texte: "Observez attentivement les différentes couches visibles sur la paroi. Repérez les limites entre les horizons et notez pour chacun sa profondeur, sa couleur, sa texture, sa structure et la présence de racines. Ces observations permettent de mieux comprendre l'organisation et les caractéristiques du sol."
  },
  {
    image: "../images/geste-5.png",
    titre: "5. Prélever",
    texte: "Prélevez un échantillon de terre dans chaque horizon en utilisant un outil propre. Commencez par les couches les plus profondes et remontez progressivement pour éviter de mélanger les terres. Placez chaque échantillon dans un sachet identifié avec sa profondeur avant de reboucher soigneusement la fosse."
  }
];

// Clic sur une couche pour afficher les infos de la fosse
function afficherCouche(numero, bouton) {
  const couche = couches[numero];

  document.querySelector("#titre-couche").textContent = couche.titre;
  document.querySelector("#texte-couche").textContent = couche.texte;
  document.querySelector("#profondeur").textContent = couche.profondeur;
  document.querySelector("#epaisseur").textContent = couche.epaisseur;
  document.querySelector("#couleur").textContent = couche.couleur;
  document.querySelector("#texture").textContent = couche.texture;
  document.querySelector("#structure").textContent = couche.structure;
  document.querySelector("#racines").textContent = couche.racines;


  document.querySelector(".couche.choisi").classList.remove("choisi");
  bouton.classList.add("choisi");
}

// Clic sur une image pour changer le texte et le background
function afficherGeste(numero, bouton) {
  const geste = gestes[numero];

  document.querySelector("#gestes").style.backgroundImage =
    "linear-gradient(rgba(5,13,22,0.55), rgba(5,13,22,0.55)), url('" + geste.image + "')";
  document.querySelector("#titre-geste").textContent = geste.titre;
  document.querySelector("#texte-geste").textContent = geste.texte;


  document.querySelector(".vignette.choisi").classList.remove("choisi");
  bouton.classList.add("choisi");
};






