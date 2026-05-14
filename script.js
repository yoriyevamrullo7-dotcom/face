const game = document.getElementById("game");
const player = document.getElementById("player");
const scoreText = document.getElementById("score");
const gameOverScreen = document.getElementById("gameOver");

let playerX = 175;
let score = 0;
let gameRunning = true;

document.addEventListener("keydown", (e) => {
    if (!gameRunning) return;

    if (e.key === "ArrowLeft" && playerX > 0) {
        playerX -= 25;
    }

    if (e.key === "ArrowRight" && playerX < 350) {
        playerX += 25;
    }

    player.style.left = playerX + "px";
});

function createEnemy() {
    if (!gameRunning) return;

    const enemy = document.createElement("div");
    enemy.classList.add("enemy");

    let enemyX = Math.floor(Math.random() * 350);
    enemy.style.left = enemyX + "px";

    game.appendChild(enemy);

    let enemyY = -60;

    const fall = setInterval(() => {
        if (!gameRunning) {
            clearInterval(fall);
            return;
        }

        enemyY += 5;
        enemy.style.top = enemyY + "px";

        const playerRect = player.getBoundingClientRect();
        const enemyRect = enemy.getBoundingClientRect();

        if (
            playerRect.left < enemyRect.right &&
            playerRect.right > enemyRect.left &&
            playerRect.top < enemyRect.bottom &&
            playerRect.bottom > enemyRect.top
        ) {
            gameOver();
        }

        if (enemyY > 600) {
            enemy.remove();
            clearInterval(fall);

            score++;
            scoreText.textContent = score;
        }

    }, 20);
}

function gameOver() {
    gameRunning = false;
    gameOverScreen.classList.remove("hidden");
}

function restartGame() {
    location.reload();
}

setInterval(createEnemy, 1000);