"use strict";
// Score à atteindre pour gagner la partie
const SCORE_MAX = 5;
// Les choix possibles : nom affiché et choix battu
const CHOIX = {
    pierre: { nom: "Pierre", bat: "ciseaux" },
    feuille: { nom: "Feuille", bat: "pierre" },
    ciseaux: { nom: "Ciseaux", bat: "feuille" }
};
// Messages affichés selon le résultat d'une manche
const MESSAGES = {
    gagne: "Gagné !",
    perdu: "Perdu !",
    egalite: "Égalité !"
};
// Éléments de la page (DOM)
const boutonsChoix = document.querySelectorAll(".btn-choix");
const boutonRejouer = document.querySelector("#btn-rejouer");
const zoneScoreJoueur = document.querySelector("#score-joueur");
const zoneScoreOrdinateur = document.querySelector("#score-ordinateur");
const zoneDetails = document.querySelector("#details");
const zoneMessage = document.querySelector("#message");
const listeHistorique = document.querySelector("#liste-historique");
let scoreJoueur = 0;
let scoreOrdinateur = 0;
// L'ordinateur choisit au hasard
function choixOrdinateur() {
    const cles = Object.keys(CHOIX);
    const indice = Math.floor(Math.random() * cles.length);
    return cles[indice];
}
// Renvoie "gagne", "perdu" ou "egalite"
function determinerResultat(joueur, ordinateur) {
    if (joueur === ordinateur) {
        return "egalite";
    }
    return CHOIX[joueur].bat === ordinateur ? "gagne" : "perdu";
}
// Met à jour les deux scores à l'écran
function afficherScores() {
    zoneScoreJoueur.textContent = scoreJoueur;
    zoneScoreOrdinateur.textContent = scoreOrdinateur;
}
// Relance l'animation CSS du message
function animerMessage() {
    zoneMessage.classList.remove("animation");
    void zoneMessage.offsetWidth; // force le navigateur à recalculer
    zoneMessage.classList.add("animation");
}
// Ajoute une manche en haut de l'historique
function ajouterHistorique(texte) {
    const element = document.createElement("li");
    element.textContent = texte;
    listeHistorique.prepend(element);
}
// Active ou désactive les trois boutons de choix
function bloquerBoutons(etat) {
    boutonsChoix.forEach((bouton) => {
        bouton.disabled = etat;
    });
}
// Termine la partie quand un des deux atteint SCORE_MAX
function verifierFinPartie() {
    if (scoreJoueur < SCORE_MAX && scoreOrdinateur < SCORE_MAX) {
        return;
    }
    zoneMessage.textContent = scoreJoueur === SCORE_MAX
        ? "Vous avez remporté la partie !"
        : "L'ordinateur remporte la partie !";
    bloquerBoutons(true);
}
// Déroulement d'une manche
function jouer(joueur) {
    const ordinateur = choixOrdinateur();
    const resultat = determinerResultat(joueur, ordinateur);
    if (resultat === "gagne") {
        scoreJoueur++;
    } else if (resultat === "perdu") {
        scoreOrdinateur++;
    }
    const details = `Vous : ${CHOIX[joueur].nom} | `
        + `Ordinateur : ${CHOIX[ordinateur].nom}`;
    zoneDetails.textContent = details;
    zoneMessage.textContent = MESSAGES[resultat];
    zoneMessage.className = resultat;
    afficherScores();
    ajouterHistorique(`${details} → ${MESSAGES[resultat]}`);
    verifierFinPartie();
    animerMessage();
}
// Remet la partie à zéro
function reinitialiser() {
    scoreJoueur = 0;
    scoreOrdinateur = 0;
    afficherScores();
    zoneDetails.textContent = "La partie n'a pas encore commencé.";
    zoneMessage.textContent = "À vous de jouer !";
    zoneMessage.className = "";
    listeHistorique.replaceChildren();
    bloquerBoutons(false);
}
// Événements
boutonsChoix.forEach((bouton) => {
    bouton.addEventListener("click", () => jouer(bouton.dataset.choix));
});
boutonRejouer.addEventListener("click", reinitialiser);
