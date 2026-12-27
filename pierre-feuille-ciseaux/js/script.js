const options = ["pierre", "feuille", "ciseaux"];
const symbols = { pierre: "■", feuille: "■", ciseaux: "✌■" };
let playerScore = 0;
let computerScore = 0;
let roundNumber = 0;
const winningScore = 5;
const playerScoreElement = document.querySelector("#playerScore");
const computerScoreElement = document.querySelector("#computerScore");
const roundMessage = document.querySelector("#roundMessage");
const playerChoiceElement = document.querySelector("#playerChoice");
const computerChoiceElement = document.querySelector("#computerChoice");
const roundOutcome = document.querySelector("#roundOutcome");
const historyList = document.querySelector("#historyList");
const choiceButtons = document.querySelectorAll(".choice");
const resetButton = document.querySelector("#resetButton");
function getWinner(player, computer) {
 if (player === computer) return "égalité";
 if (
 (player === "pierre" && computer === "ciseaux") ||
 (player === "feuille" && computer === "pierre") ||
 (player === "ciseaux" && computer === "feuille")
 ) return "joueur";
 return "ordinateur";
}
function playRound(playerChoice) {
 if (playerScore >= winningScore || computerScore >= winningScore) return;
 const computerChoice = options[Math.floor(Math.random() * options.length)];
 const winner = getWinner(playerChoice, computerChoice);
 roundNumber++;
 if (winner === "joueur") playerScore++;
 if (winner === "ordinateur") computerScore++;
 playerScoreElement.textContent = playerScore;
 computerScoreElement.textContent = computerScore;
 playerChoiceElement.textContent = `${symbols[playerChoice]} ${playerChoice}`;
 computerChoiceElement.textContent = `${symbols[computerChoice]} ${computerChoice}`;
 if (winner === "égalité") {
 roundMessage.textContent = "Égalité !";
 roundOutcome.textContent = "Aucun point marqué.";
 } else if (winner === "joueur") {
 roundMessage.textContent = "Bravo, manche gagnée !";
 roundOutcome.textContent = "+1 point pour toi.";
 } else {
 roundMessage.textContent = "Manche perdue !";
 roundOutcome.textContent = "+1 point pour l’ordinateur.";
 }
 if (historyList.querySelector(".empty")) historyList.innerHTML = "";
 const item = document.createElement("li");
 item.textContent = `Manche ${roundNumber} : ${playerChoice} contre ${computerChoice} — ${winner ===
"égalité" ? "égalité" : winner === "joueur" ? "gagnée par le joueur" : "gagnée par l’ordinateur"}.`;
 historyList.prepend(item);
 if (playerScore === winningScore || computerScore === winningScore) {
 roundMessage.textContent = playerScore === winningScore ? "■ Tu remportes la partie !" : "L’ordinateur
remporte la partie.";
 roundOutcome.textContent = "Partie terminée. Réinitialise pour rejouer.";
 choiceButtons.forEach(button => button.disabled = true);
 }
}
choiceButtons.forEach(button => {
 button.addEventListener("click", () => playRound(button.dataset.choice));
});
resetButton.addEventListener("click", () => {
 playerScore = 0;
 computerScore = 0;
 roundNumber = 0;
 playerScoreElement.textContent = "0";
 computerScoreElement.textContent = "0";
 playerChoiceElement.textContent = "—";
 computerChoiceElement.textContent = "—";
 roundMessage.textContent = "À toi de jouer !";
 roundOutcome.textContent = "Bonne chance !";
 historyList.innerHTML = '<li class="empty">Aucune manche jouée.</li>';
 choiceButtons.forEach(button => button.disabled = false);
});
