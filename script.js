
function goToPage(number) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById("page" + number)
        .classList.add("active");
}

// Hapja e zarfit
function openEnvelope() {
    const letter = document.getElementById("letterContent");
    const hint = document.getElementById("hint");

    if (!letter.classList.contains("hidden")) return;

    letter.classList.remove("hidden");
    hint.innerText = "Letra u hap! ❤️";

    document.querySelector(".envelope").style.transform =
        "scale(0.9) rotate(-5deg)";
}

// Butoni JO që largohet
const noBtn = document.getElementById("noBtn");

function escapeButton() {
    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    noBtn.style.position = "fixed";
    noBtn.style.left =
        Math.max(10, Math.random() * maxX) + "px";

    noBtn.style.top =
        Math.max(10, Math.random() * maxY) + "px";
}

noBtn.addEventListener("mouseenter", escapeButton);

noBtn.addEventListener("touchstart", function(e) {
    e.preventDefault();
    escapeButton();
});

noBtn.addEventListener("click", escapeButton);

// Zemra që fluturojnë
function createHeart() {
    const heart = document.createElement("div");

    heart.className = "heart";

    const emojis = ["❤️", "💕", "💖", "💗", "💘"];

    heart.innerText =
        emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize =
        (15 + Math.random() * 20) + "px";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
}

setInterval(createHeart, 500);
