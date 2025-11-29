// Splash screen
document.getElementById("splash").addEventListener("click", () => {
    document.getElementById("splash").style.display = "none";
    document.getElementById("mainContent").style.display = "block";
    startConfetti();
});

// Countdown
function updateCountdown() {
    const birthday = new Date("December 5, 2025 00:00:00");
    const now = new Date();
    const diff = birthday - now;

    if (diff < 0) {
        document.getElementById("timer").innerHTML = "🎉 It's Chiku's Birthday Today! 🎂";
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    document.getElementById("timer").innerHTML =
        `${days}d ${hours}h ${mins}m ${secs}s`;
}

setInterval(updateCountdown, 1000);

// Confetti
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
let confettiPieces = [];

function startConfetti() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    for (let i = 0; i < 150; i++) {
        confettiPieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 8 + 2,
            speed: Math.random() * 3 + 1,
            color: `hsl(${Math.random() * 360}, 100%, 70%)`
        });
    }

    animateConfetti();
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confettiPieces.forEach(p => {
        p.y += p.speed;
        if (p.y > canvas.height) p.y = -10;

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
    });

    requestAnimationFrame(animateConfetti);
}
