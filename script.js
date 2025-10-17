let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
  const userGuess = Number(document.getElementById('userGuess').value);
  const message = document.getElementById('message');
  const attemptsDisplay = document.getElementById('attempts');

  if (userGuess < 1 || userGuess > 100 || isNaN(userGuess)) {
    message.textContent = "⚠️ Please enter a number between 1 and 100!";
    return;
  }

  attempts++;

  if (userGuess === randomNumber) {
    message.textContent = `🎉 Congratulations! You guessed it right — ${randomNumber}!`;
    message.style.color = "#00ff99";
    document.getElementById('resetBtn').style.display = "inline-block";
  } else if (userGuess < randomNumber) {
    message.textContent = "📉 Too low! Try again.";
    message.style.color = "#ffcc00";
  } else {
    message.textContent = "📈 Too high! Try again.";
    message.style.color = "#ffcc00";
  }

  attemptsDisplay.textContent = `Attempts: ${attempts}`;
  document.getElementById('userGuess').value = "";
}

function resetGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  document.getElementById('message').textContent = "";
  document.getElementById('attempts').textContent = "";
  document.getElementById('userGuess').value = "";
  document.getElementById('resetBtn').style.display = "none";
}
