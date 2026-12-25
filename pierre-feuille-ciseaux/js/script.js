const labels = { rock: "Pierre", paper: "Feuille", scissors: "Ciseaux" };
const beats = { rock: "scissors", paper: "rock", scissors: "paper" };
let playerScore = 0;
let computerScore = 0;
let finished = false;
const playerScoreElement = document.querySelector("#player-score");
const computerScoreElement = document.querySelector("#computer-score");
const roundResult = document.querySelector("#round-result");
const moves = document.querySelector("#moves");
const winner = document.querySelector("#winner");
const history = document.querySelector("#history");
const choiceButtons = [...document.querySelectorAll(".choice")];
function play(playerChoice) {
 if (finished) return;
 const options = Object.keys(labels);
 const computerChoice = options[Math.floor(Math.random() * options.length)];
 let message;
 let outcome;
 if (playerChoice === computerChoice) {
 message = "Égalité !"; outcome = "draw";
 } else if (beats[playerChoice] === computerChoice) {
 playerScore++; message = "Bravo, vous gagnez cette manche !"; outcome = "win";
 } else {
 computerScore++; message = "L'ordinateur gagne cette manche."; outcome = "lose";
 }
 playerScoreElement.textContent = playerScore;
 computerScoreElement.textContent = computerScore;
 roundResult.textContent = message;
 roundResult.className = outcome;
 moves.textContent = `Vous : ${labels[playerChoice]} · Ordinateur : ${labels[computerChoice]}`;
 const item = document.createElement("li");
 item.textContent = `${labels[playerChoice]} contre ${labels[computerChoice]} — ${outcome === "draw" ?
"Égalité" : outcome === "win" ? "Vous gagnez" : "Ordinateur gagne"}`;
 if (history.querySelector(".empty")) history.replaceChildren();
 history.prepend(item);
 if (playerScore === 5 || computerScore === 5) {
 finished = true;
 winner.textContent = playerScore === 5 ? "■ Félicitations, vous remportez la partie !" : "Partie terminée
: l'ordinateur a gagné.";
 choiceButtons.forEach(button => button.disabled = true);
 }
}
choiceButtons.forEach(button => button.addEventListener("click", () => play(button.dataset.choice)));
document.querySelector("#reset").addEventListener("click", () => {
 playerScore = 0; computerScore = 0; finished = false;
 playerScoreElement.textContent = "0"; computerScoreElement.textContent = "0";
 roundResult.textContent = "Nouvelle partie ! Bonne chance.";
 roundResult.className = ""; moves.textContent = "Vous : — · Ordinateur : —";
 winner.textContent = ""; history.innerHTML = '<li class="empty">Aucune manche jouée.</li>';
 choiceButtons.forEach(button => button.disabled = false);
});