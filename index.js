let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let list = Math.random();
    if (list <= 0.34) return "rock";
    else if (list >= 0.67) return "paper";
    else return "scissors";
}

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {
        return ("it's a draw");
    } else if (humanChoice === "rock" && computerChoice === "paper") {
        computerScore++;
        return ("you lost! computer won!");
    } else if (humanChoice === "rock" && computerChoice === "scissors") {
        humanScore++;
        return ("you won! computer lost.");
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        humanScore++;
        return ("you won! Computer loses.");
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        computerScore++;
        return ("you lose! computer won");
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        computerScore++;
        return ("you lose! computer won.");
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        humanScore++;
        return ("you won! computer loses.");
    }
}

document.querySelectorAll(".choice-btn").forEach(function(btn) {
    btn.addEventListener("click", function() {
        const humanChoice = btn.dataset.choice;
        const computerChoice = getComputerChoice();
        const result = playRound(humanChoice, computerChoice);

        document.getElementById("result-text").textContent = result;
        document.getElementById("human-score").textContent = humanScore;
        document.getElementById("computer-score").textContent = computerScore;

        if (humanScore >= 5) {
            document.getElementById("result-text").textContent = "You won the game!";
            document.querySelectorAll(".choice-btn").forEach(function(btn) {
                btn.disabled = true;
            });
        } else if (computerScore >= 5) {
            document.getElementById("result-text").textContent = "Computer won the game!";
            document.querySelectorAll(".choice-btn").forEach(function(btn) {
                btn.disabled = true;
            });
        }
    });
});