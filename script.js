/* ==========================================
   OPEN ENVELOPE
========================================== */

seal.addEventListener("click", openEnvelope);

function openEnvelope() {

    if (opened) return;

    opened = true;

    envelope.classList.add("open");

    if (sound) {
        sound.currentTime = 0;
        sound.play().catch(() => {});
    }

    breakSeal();

    createHearts();

    setTimeout(typeMessage, 900);

}

/* ==========================================
   TYPEWRITER (LINE BY LINE)
========================================== */

function typeMessage() {

    message.innerHTML = "";

    const lines = text.split("\n");

    let line = 0;

    function showNextLine() {

        if (line >= lines.length) return;

        const div = document.createElement("div");

        div.style.opacity = "0";
        div.style.transform = "translateY(10px)";
        div.style.transition = "all .45s ease";

        div.textContent = lines[line];

        message.appendChild(div);

        requestAnimationFrame(() => {

            div.style.opacity = "1";
            div.style.transform = "translateY(0)";

        });

        line++;

        setTimeout(showNextLine, 450);

    }

    showNextLine();

}
/* ==========================================
   FLOATING HEARTS
========================================== */

function createHearts() {

    const rect = envelope.getBoundingClientRect();

    for (let i = 0; i < 18; i++) {

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.textContent = Math.random() > 0.5 ? "❤️" : "🤍";

        heart.style.left =
            rect.left + rect.width / 2 + (Math.random() * 100 - 50) + "px";

        heart.style.top =
            rect.top + rect.height / 2 + "px";

        heart.style.setProperty(
            "--moveX",
            (Math.random() * 240 - 120) + "px"
        );

        heart.style.animationDuration =
            (2.4 + Math.random()).toFixed(1) + "s";

        hearts.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 3500);

    }

}

/* ==========================================
   BREAK WAX SEAL
========================================== */

function breakSeal() {

    const rect = seal.getBoundingClientRect();

    for (let i = 0; i < 25; i++) {

        const piece = document.createElement("div");

        piece.style.position = "fixed";

        piece.style.left =
            rect.left + rect.width / 2 + "px";

        piece.style.top =
            rect.top + rect.height / 2 + "px";

        piece.style.width = "8px";
        piece.style.height = "8px";

        piece.style.borderRadius = "50%";

        piece.style.background = "#d91d63";

        piece.style.pointerEvents = "none";

        piece.style.zIndex = "9999";

        document.body.appendChild(piece);

        const angle = Math.random() * Math.PI * 2;
        const distance = 35 + Math.random() * 70;

        piece.animate(
            [
                {
                    transform: "translate(0,0) scale(1)",
                    opacity: 1
                },
                {
                    transform:
                        `translate(${Math.cos(angle) * distance}px,
                                   ${Math.sin(angle) * distance}px)
                         scale(0)`,

                    opacity: 0
                }
            ],
            {
                duration: 700,
                easing: "ease-out",
                fill: "forwards"
            }
        );

        setTimeout(() => {

            piece.remove();

        }, 700);

    }

}
/* ==========================================
   PETAL CANVAS
========================================== */

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

/* ==========================================
   PETAL CLASS
========================================== */

const petals = [];

class Petal {

    constructor() {

        this.reset(true);

    }

    reset(first = false) {

        this.x = Math.random() * canvas.width;

        this.y = first
            ? Math.random() * canvas.height
            : -30;

        this.size = 12 + Math.random() * 10;

        this.speed = 0.6 + Math.random() * 1.1;

        this.swing = Math.random() * Math.PI * 2;

        this.rotate = Math.random() * 360;

        this.rotateSpeed = -1 + Math.random() * 2;

    }

    update() {

        this.y += this.speed;

        this.swing += 0.02;

        this.x += Math.sin(this.swing) * 0.8;

        this.rotate += this.rotateSpeed;

        if (this.y > canvas.height + 40) {

            this.reset();

        }

    }

    draw() {

        ctx.save();

        ctx.translate(this.x, this.y);

        ctx.rotate(this.rotate * Math.PI / 180);

        ctx.font = `${this.size}px serif`;

        ctx.fillText("🌸", 0, 0);

        ctx.restore();

    }

}

/* ==========================================
   CREATE PETALS
========================================== */

for (let i = 0; i < 35; i++) {

    petals.push(new Petal());

}

/* ==========================================
   ANIMATION LOOP
========================================== */

function animatePetals() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    petals.forEach((petal) => {

        petal.update();

        petal.draw();

    });

    requestAnimationFrame(animatePetals);

}

animatePetals();

/* ==========================================
   PARALLAX (DESKTOP)
========================================== */

document.addEventListener("mousemove", (e) => {

    if (opened) return;

    const x = (e.clientX / window.innerWidth - 0.5) * 8;
    const y = (e.clientY / window.innerHeight - 0.5) * 8;

    envelope.style.transform =
        `rotateY(${x}deg) rotateX(${-y}deg)`;

});

/* ==========================================
   PARALLAX (MOBILE)
========================================== */

document.addEventListener("touchmove", (e) => {

    if (opened) return;

    const touch = e.touches[0];

    if (!touch) return;

    const x = (touch.clientX / window.innerWidth - 0.5) * 6;
    const y = (touch.clientY / window.innerHeight - 0.5) * 6;

    envelope.style.transform =
        `rotateY(${x}deg) rotateX(${-y}deg)`;

}, {
    passive: true
});

/* ==========================================
   RESET PARALLAX AFTER OPEN
========================================== */

function resetEnvelope() {

    envelope.style.transform =
        "rotateX(0deg) rotateY(0deg)";

}

seal.addEventListener("click", () => {

    setTimeout(resetEnvelope, 600);

});
/* ==========================================
   SMOOTH OPEN ANIMATION
========================================== */

envelope.addEventListener("transitionend", () => {

    if (!opened) return;

    envelope.style.transition =
        "transform .5s ease";

    envelope.style.transform =
        "translateY(-8px)";

});

/* ==========================================
   PAPER POP EFFECT
========================================== */

const letter = document.querySelector(".letter");

function popLetter() {

    if (!letter) return;

    letter.animate(
        [
            {
                transform: "translateY(-75px) scale(.96)"
            },
            {
                transform: "translateY(-75px) scale(1.03)"
            },
            {
                transform: "translateY(-75px) scale(1)"
            }
        ],
        {
            duration: 550,
            easing: "ease-out"
        }
    );

}

seal.addEventListener("click", () => {

    setTimeout(popLetter, 850);

});

/* ==========================================
   MESSAGE GLOW
========================================== */

function glowMessage() {

    message.animate(
        [
            {
                opacity: .8
            },
            {
                opacity: 1
            },
            {
                opacity: .9
            },
            {
                opacity: 1
            }
        ],
        {
            duration: 1800
        }
    );

}

seal.addEventListener("click", () => {

    setTimeout(glowMessage, 1200);

});

/* ==========================================
   PREVENT DOUBLE CLICK
========================================== */

seal.style.userSelect = "none";

seal.style.webkitTapHighlightColor = "transparent";

/* ==========================================
   CONSOLE
========================================== */

console.log("🤍 Letter Loaded Successfully");
