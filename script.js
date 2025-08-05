const container = document.getElementById("game-container");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");
let score = 0;
let gameDuration = 30;
let gameInterval;
let bubbleInterval;

function randomPosition() {
  const x = Math.random() * (container.clientWidth - 40);
  const y = Math.random() * (container.clientHeight - 40);
  return { x, y };
}

function createBubble() {
  const bubble = document.createElement("div");
  bubble.className = "bubble";

  const { x, y } = randomPosition();
  bubble.style.left = `${x}px`;
  bubble.style.top = `${y}px`;

  bubble.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = score;
    bubble.remove();
  });

  container.appendChild(bubble);

  // Auto remove bubble after 3 sec
  setTimeout(() => bubble.remove(), 3000);
}

function startGame() {
  let timeLeft = gameDuration;
  score = 0;
  scoreDisplay.textContent = score;

  bubbleInterval = setInterval(createBubble, 700);
  gameInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `Time left: ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(gameInterval);
      clearInterval(bubbleInterval);
      alert("Game Over! Your score: " + score);
    }
  }, 1000);
}

window.onload = startGame;
