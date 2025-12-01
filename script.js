let playerScore = 0;
let computerScore = 0;
let rounds = 0;
const maxRounds = 5;

function playGame(player) {
  if (rounds >= maxRounds) return;

  let computer = Math.floor(Math.random() * 3) + 1;
  let choices = {1: "Stone", 2: "Paper", 3: "Scissor"};
  let resultText = "";

  rounds++;

  if (player === computer) {
    resultText = `Round ${rounds}: 🤝 It's a Draw!\nBoth chose ${choices[player]}`;
  } else if (
    (player === 1 && computer === 3) ||
    (player === 2 && computer === 1) ||
    (player === 3 && computer === 2)
  ) {
    playerScore++;
    resultText = `Round ${rounds}: 🎉 You Win!\n${choices[player]} beats ${choices[computer]}`;
  } else {
    computerScore++;
    resultText = `Round ${rounds}: 💻 Computer Wins!\n${choices[computer]} beats ${choices[player]}`;
  }

  document.getElementById("result").innerText = resultText;
  document.getElementById("playerScore").innerText = "Player: " + playerScore;
  document.getElementById("computerScore").innerText = "Computer: " + computerScore;

  if (rounds === maxRounds) {
    setTimeout(() => {
      let finalResult = "\n===== Final Result =====\n";
      if (playerScore > computerScore) {
        finalResult += ` 🏆 Congratulations! You won ${playerScore} - ${computerScore}`;
      } else if (computerScore > playerScore) {
        finalResult += ` 💻 Computer wins ${computerScore} - ${playerScore}`;
      } else {
        finalResult += ` 🤝 It's a Draw! ${playerScore} - ${computerScore}`;
      }
      document.getElementById("result").innerText = finalResult;

      // Show Play Again button
      document.getElementById("playAgainBtn").style.display = "inline-block";
    }, 500);
  }
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  rounds = 0;

  document.getElementById("playerScore").innerText = "Player: 0";
  document.getElementById("computerScore").innerText = "Computer: 0";
  document.getElementById("result").innerText = "";
  document.getElementById("playAgainBtn").style.display = "none";
}
