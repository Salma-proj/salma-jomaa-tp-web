// ===== Jeu Pierre - Feuille - Ciseaux =====
// Correspondance entre les valeurs JavaScript et les noms affichés.
const labels = {
  rock: "Pierre",
  paper: "Feuille",
  scissors: "Ciseaux"
};
// Chaque valeur indique ce qu'elle bat.
const beats = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper"
};
// Variables du jeu.
let playerScore = 0;
let computerScore = 0;
let finished = false;
// Récupération des éléments HTML.
const playerScoreElement = document.querySelector("#player-score");
const computerScoreElement = document.querySelector("#computer-score");
const roundResult = document.querySelector("#round-result");
const movesElement = document.querySelector("#moves");
const winnerElement = document.querySelector("#winner");
const historyElement = document.querySelector("#history");
const choiceButtons = document.querySelectorAll(".choice");
const resetButton = document.querySelector("#reset");
// Retourne un choix aléatoire de l'ordinateur.
function getComputerChoice() {
  const options = Object.keys(labels);
  const randomIndex = Math.floor(Math.random() * options.length);
  return options[randomIndex];
}
// Joue une manche à partir du choix du joueur.
function play(playerChoice) {
  // Empêche de jouer après la fin de la partie.
  if (finished) {
    return;
  }
  const computerChoice = getComputerChoice();
  let message = "";
  let outcome = "draw";
  if (playerChoice === computerChoice) {
    message = "Égalité !";
    outcome = "draw";
  } else if (beats[playerChoice] === computerChoice) {
    playerScore++;
    message = "Bravo, vous gagnez cette manche !";
    outcome = "win";
  } else {
    computerScore++;
    message = "L'ordinateur gagne cette manche !";
    outcome = "lose";
  }
  // Mise à jour des scores et du résultat.
  playerScoreElement.textContent = playerScore;
  computerScoreElement.textContent = computerScore;
  roundResult.textContent = message;
  roundResult.className = `round-result ${outcome}`;
  movesElement.textContent =
    `Vous : ${labels[playerChoice]} · Ordinateur : ${labels[computerChoice]}`;
  // Ajout de la manche à l'historique.
  const historyItem = document.createElement("li");
  historyItem.textContent =
    `Vous : ${labels[playerChoice]} — Ordinateur : ${labels[computerChoice]} : ${message}`;
  historyElement.querySelector(".empty")?.remove();
  historyElement.prepend(historyItem);
  // Vérification de la victoire finale.
  if (playerScore === 5 || computerScore === 5) {
    finished = true;
    if (playerScore === 5) {
      winnerElement.textContent = "Félicitations, vous remportez la partie !";
    } else {
      winnerElement.textContent = "Partie terminée : l'ordinateur a gagné.";
Page 6
    }
}
  }
    choiceButtons.forEach((button) => {
      button.disabled = true;
    });
// Écoute du clic sur chaque bouton de choix.
choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    play(button.dataset.choice);
  });
});
// Réinitialisation complète de la partie.
resetButton.addEventListener("click", () => {
  playerScore = 0;
  computerScore = 0;
  finished = false;
  playerScoreElement.textContent = "0";
  computerScoreElement.textContent = "0";
  roundResult.textContent = "Nouvelle partie. Bonne chance !";
  roundResult.className = "round-result";
  movesElement.textContent = "Vous : — · Ordinateur : —";
  winnerElement.textContent = "";
  historyElement.innerHTML = '<li class="empty">Aucune manche jouée.</li>';
  choiceButtons.forEach((button) => {
    button.disabled = false;
  });
});
