const noBtn = document.getElementById("noBtn");
const modal = document.getElementById("modal");
const final = document.getElementById("final");
const hearts = document.getElementById("hearts");

function scrollToQuestion() {
  document.getElementById("question").scrollIntoView({ behavior: "smooth" });
}

function sayYes() {
  modal.classList.add("show");
  burstHearts();
}

function closeModal() {
  modal.classList.remove("show");
  final.scrollIntoView({ behavior: "smooth" });
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton, { passive: true });

function moveNoButton() {
  const maxX = Math.min(window.innerWidth * 0.32, 180);
  const maxY = 130;
  const x = (Math.random() * maxX * 2) - maxX;
  const y = (Math.random() * maxY * 2) - maxY;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > .25 ? "♥" : "♡";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 25) + "px";
  heart.style.animationDuration = (5 + Math.random() * 6) + "s";
  heart.style.animationDelay = Math.random() * 2 + "s";
  hearts.appendChild(heart);
  setTimeout(() => heart.remove(), 13000);
}

setInterval(createHeart, 850);

function burstHearts() {
  for (let i = 0; i < 35; i++) {
    setTimeout(createHeart, i * 45);
  }
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: .15 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
