"use strict";
// Les choix possibles et leurs symboles.
const choices = ["pierre", "feuille", "ciseaux"];
const symbols = { pierre: "n", feuille: "n", ciseaux: ",n" };
const labels = { pierre: "Pierre", feuille: "Feuille", ciseaux: "Ciseaux" };
// Récupération des éléments HTML.
const choiceButtons = document.querySelectorAll(".choice");
const resetButton = document.getElementById("resetButton");
const playerScoreView = document.getElementById("playerScore");
const computerScoreView = document.getElementById("computerScore");
const playerEmoji = document.getElementById("playerEmoji");
const computerEmoji = document.getElementById("computerEmoji");
const playerChoiceView = document.getElementById("playerChoice");
const computerChoiceView = document.getElementById("computerChoice");
const roundTitle = document.getElementById("roundTitle");
const resultView = document.getElementById("result");
const roundNumberView = document.getElementById("roundNumber");
const historyList = document.getElementById("historyList");
const historyCount = document.getElementById("historyCount");
const gameMessage = document.getElementById("gameMessage");
// État de la partie.
let playerScore = 0;
let computerScore = 0;
let roundNumber = 0;
let gameOver = false;
const targetScore = 5;
// L'ordinateur choisit au hasard un des trois coups.
function getComputerChoice() {
  const index = Math.floor(Math.random() * choices.length);
  return choices[index];
}
// Retourne "win", "lose" ou "draw".
function getResult(player, computer) {
  if (player === computer) return "draw";
  const playerWins =
    (player === "pierre" && computer === "ciseaux") ||
    (player === "feuille" && computer === "pierre") ||
    (player === "ciseaux" && computer === "feuille");
  return playerWins ? "win" : "lose";
}
// Affiche les deux choix.
function showChoices(player, computer) {
  playerEmoji.textContent = symbols[player];
  computerEmoji.textContent = symbols[computer];
  playerChoiceView.textContent = labels[player];
  computerChoiceView.textContent = labels[computer];
}
// Ajoute une manche en haut de l'historique.
function addHistory(player, computer, result) {
  const row = document.createElement("li");
  const description = document.createElement("span");
  const outcome = document.createElement("span");
  description.textContent =
    "Manche " + roundNumber + " : " + labels[player] +
    " contre " + labels[computer];
  outcome.className = "outcome";
  outcome.textContent =
    result === "win" ? "Gagnée" :
    result === "lose" ? "Perdue" : "Égalité";
  row.append(description, outcome);
  const emptyMessage = historyList.querySelector(".empty");
  if (emptyMessage) emptyMessage.remove();
  historyList.prepend(row);
  historyCount.textContent =
    roundNumber + (roundNumber > 1 ? " manches" : " manche");
}
// Met à jour les scores dans la page.
function updateScores() {
  playerScoreView.textContent = playerScore;
  computerScoreView.textContent = computerScore;
}
// Vérifie si un joueur a atteint 5 points.
function checkGameOver() {
  if (playerScore < targetScore && computerScore < targetScore) return;
  gameOver = true;
  if (playerScore === targetScore) {
    roundTitle.textContent = "Bravo ! Tu as gagné la partie !";
    resultView.textContent = "Félicitations, tu as atteint 5 points.";
    gameMessage.textContent = "Partie gagnée ! Clique sur recommencer pour rejouer.";
  } else {
    roundTitle.textContent = "L'ordinateur a gagné la partie.";
    resultView.textContent = "Essaie encore, tu peux prendre ta revanche !";
    gameMessage.textContent = "Partie terminée. Clique sur recommencer pour rejouer.";
  }
  // Les boutons sont désactivés seulement après la fin de la partie.
  choiceButtons.forEach(function (button) {
Page 4
Jomaa Salma — Pierre / Feuille / Ciseaux
    button.disabled = true;
  });
}
// Fonction appelée quand la joueuse clique sur un choix.
function playRound(playerChoice) {
  if (gameOver) return;
  if (!choices.includes(playerChoice)) return;
  const computerChoice = getComputerChoice();
  const result = getResult(playerChoice, computerChoice);
  roundNumber += 1;
  showChoices(playerChoice, computerChoice);
  resultView.className = "result";
  if (result === "win") {
    playerScore += 1;
    resultView.textContent = "Bravo ! Tu gagnes cette manche.";
    resultView.classList.add("win");
  } else if (result === "lose") {
    computerScore += 1;
    resultView.textContent = "L'ordinateur gagne cette manche.";
    resultView.classList.add("lose");
  } else {
    resultView.textContent = "Égalité ! Aucun point n'est ajouté.";
  }
  updateScores();
  addHistory(playerChoice, computerChoice, result);
  roundNumberView.textContent = "Manche " + (roundNumber + 1);
  checkGameOver();
}
// Chaque bouton possède un événement click.
choiceButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    playRound(button.dataset.choice);
  });
});
// Réinitialisation de tous les éléments de la partie.
resetButton.addEventListener("click", function () {
  playerScore = 0;
  computerScore = 0;
  roundNumber = 0;
  gameOver = false;
  updateScores();
  playerEmoji.textContent = "?";
  computerEmoji.textContent = "?";
  playerChoiceView.textContent = "En attente";
  computerChoiceView.textContent = "En attente";
  roundTitle.textContent = "À toi de jouer !";
  resultView.textContent = "Nouvelle partie : bonne chance !";
  resultView.className = "result";
  roundNumberView.textContent = "Manche 1";
  historyList.innerHTML = '<li class="empty">Les résultats apparaîtront ici.</li>';
  historyCount.textContent = "0 manche";
  gameMessage.textContent = "Objectif : atteindre 5 points.";
  choiceButtons.forEach(function (button) {
    button.disabled = false;
  });
});

