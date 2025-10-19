let score = 0;
let timeLeft = 10;
let timer;
let gameArea = document.getElementById("game-area");
let scoreDisplay = document.getElementById("score");
let timeDisplay = document.getElementById("time");
let startButton = document.getElementById("开始");

function startGame() {
  score = 0;
  timeLeft = 10;
  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  startButton.disabled = true;

  timer = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;
    if (timeLeft <= 0) endGame();
  }, 1000);

  spawnBall();
}

function spawnBall() {
  if (timeLeft <= 0) return;
  let ball = document.createElement("div");
  ball.classList.add("ball");

  // 随机位置
  let x = Math.random() * 360;
  let y = Math.random() * 360;
  ball.style.left = `${x}px`;
  ball.style.top = `${y}px`;

  // 点击加分
  ball.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = score;
    gameArea.removeChild(ball);
    spawnBall();
  });

  gameArea.appendChild(ball);

  // 1秒后自动消失换位置
  setTimeout(() => {
    if (gameArea.contains(ball)) {
      gameArea.removeChild(ball);
      spawnBall();
    }
  }, 1000);
}

function endGame() {
  clearInterval(timer);
  startButton.disabled = false;
  gameArea.innerHTML = "";
  alert(`时间到！你的得分是 ${score} 分 🎉`);
}

startButton.addEventListener("click", startGame);
