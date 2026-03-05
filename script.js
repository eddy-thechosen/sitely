const words = [
    "Software Developer",
    "Self-Help Enthusiast",
    "Game Developer",
    "Tech Explorer",
    "Thrill-Seeker"
]

let i = 0
let j = 0
let currentWord = ""
let isDeleting = false

function type() {

    currentWord = words[i]

    if (isDeleting) {

        j--

    } else {

        j++

    }

    document.querySelector(".typing").textContent =
        currentWord.substring(0, j)

    if (!isDeleting && j === currentWord.length) {

        isDeleting = true
        setTimeout(type, 1000)
        return

    }

    if (isDeleting && j === 0) {

        isDeleting = false
        i++

        if (i === words.length) {

            i = 0

        }

    }

    setTimeout(type, 120)

}

type()

const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

let particlesArray = [];
const colors = ['#38bdf8', '#94a3b8', '#0ff'];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.size, this.size);
    }
}

function initParticles(count) {
    particlesArray = [];
    for (let i = 0; i < count; i++) {
        particlesArray.push(new Particle());
    }
}
initParticles(100);

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particlesArray.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();
