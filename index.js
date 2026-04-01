
function getComputerChoice () {
    let list = Math.random()
   
if (list <= 0.34) {
 return "rock"
}
 else if (list >= 0.67) {
 return "paper" 
}

else {
 return "scissors"
}

}


function  getHumanChoice (){
return (prompt("Kindly input any word from rock, paper or scissors"));
}


function playGame(){

let humanScore = 0;
let computerScore = 0;

function playRound (humanChoice, computerChoice) {
 humanChoice = humanChoice.toLowerCase()

 if (humanChoice === computerChoice) {
     return ("it's a draw") 
}
 else if (humanChoice === "rock" && computerChoice === "paper")  {
    computerScore++
return ("you lost!  computer won!")
 }
else if (humanChoice === "rock" && computerChoice === "scissors"){
    humanScore++
    return ("you won! computer lost.")
}

else if (humanChoice === "paper" && computerChoice === "rock") {
    humanScore++
    return ("you won! Computer loses.")
}
else if (humanChoice === "paper" && computerChoice === "scissors"){
    computerScore++
    return ("you lose! computer won")
}
else if (humanChoice === "scissors" && computerChoice === "rock") {
computerScore++
return ("you lose! computer won.")
}
else if (humanChoice === "scissors" && computerChoice === "paper") {
    humanScore++ 
    return ("you won!, computer loses.")
}
 }

 let humanSelection = getHumanChoice();
 let computerSelection = getComputerChoice();

 console.log(playRound(humanSelection, computerSelection));

   humanSelection = getHumanChoice();
  computerSelection = getComputerChoice();

 console.log(playRound(humanSelection, computerSelection));

   humanSelection = getHumanChoice();
  computerSelection = getComputerChoice();

 console.log(playRound(humanSelection, computerSelection));

   humanSelection = getHumanChoice();
  computerSelection = getComputerChoice();

 console.log(playRound(humanSelection, computerSelection));

humanSelection = getHumanChoice();
 computerSelection = getComputerChoice();

 console.log(playRound(humanSelection, computerSelection));

 if (humanScore > computerScore) {
    console.log ("you won the game")
 }

 else if (humanScore < computerScore) {
    console.log ("Computer won the game")
 }

 else {
    console.log("it's a tie")
 }
}

 (playGame());




