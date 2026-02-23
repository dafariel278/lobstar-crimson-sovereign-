const startBtn = document.getElementById("startBtn");
const hero = document.querySelector(".hero");
const gameSection = document.querySelector(".game-section");

startBtn.onclick = () => {
    hero.style.display = "none";
    gameSection.classList.remove("hidden");
};

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let player = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    size: 18,
    hp: 100
};

let enemies = [];
let bullets = [];
let score = 0;
let gameOver = false;

canvas.addEventListener("click", e => {
    if (gameOver) return;

    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const angle = Math.atan2(my - player.y, mx - player.x);

    bullets.push({
        x: player.x,
        y: player.y,
        dx: Math.cos(angle),
        dy: Math.sin(angle),
        speed: 8
    });
});

function spawnEnemy() {
    if (gameOver) return;

    let x = Math.random() * canvas.width;
    let y = Math.random() * canvas.height;

    enemies.push({
        x,
        y,
        size: 15,
        speed: 0.6 + Math.random()
    });
}

setInterval(spawnEnemy, 2000);

function update() {
    if (gameOver) return;

    bullets.forEach(b => {
        b.x += b.dx * b.speed;
        b.y += b.dy * b.speed;
    });

    enemies.forEach((enemy, ei) => {
        const dx = player.x - enemy.x;
        const dy = player.y - enemy.y;
        const dist = Math.sqrt(dx*dx + dy*dy);

        enemy.x += dx / dist * enemy.speed;
        enemy.y += dy / dist * enemy.speed;

        if (dist < player.size + enemy.size) {
            player.hp -= 0.5;
        }

        bullets.forEach((b, bi) => {
            const dx2 = b.x - enemy.x;
            const dy2 = b.y - enemy.y;
            const d2 = Math.sqrt(dx2*dx2 + dy2*dy2);

            if (d2 < enemy.size) {
                enemies.splice(ei, 1);
                bullets.splice(bi, 1);
                score += 25;
            }
        });
    });

    document.getElementById("hp").innerText = Math.floor(player.hp);
    document.getElementById("score").innerText = score;

    if (player.hp <= 0) {
        gameOver = true;
        alert("The Sovereign Has Fallen.\nFinal Score: " + score);
        location.reload();
    }

    score++;
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#d4af37";
    ctx.beginPath();
    ctx.arc(player.x, player.y, player.size, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "crimson";
    bullets.forEach(b => {
        ctx.beginPath();
        ctx.arc(b.x, b.y, 5, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.fillStyle = "#a67c00";
    enemies.forEach(enemy => {
        ctx.beginPath();
        ctx.arc(enemy.x, enemy.y, enemy.size, 0, Math.PI * 2);
        ctx.fill();
    });
}

function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

loop();
