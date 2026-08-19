const noBtn = document.getElementById("noBtn");
const modal = document.getElementById("modal");
const final = document.getElementById("final");
const hearts = document.getElementById("hearts");

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

/* Música */
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const musicStatus = document.getElementById("musicStatus");

musicBtn.addEventListener("click", async () => {
  try {
    if (music.paused) {
      await music.play();
      musicBtn.textContent = "❚❚";
      musicStatus.textContent = "Tocando";
    } else {
      music.pause();
      musicBtn.textContent = "♫";
      musicStatus.textContent = "Música";
    }
  } catch {
    musicStatus.textContent = "Adicione assets/musica.mp3";
  }
});

function sayYes() {
  modal.classList.add("show");
  burstHearts();
}

function closeModal() {
  modal.classList.remove("show");
  final.scrollIntoView({ behavior: "smooth" });
}

/* Botão não */
noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton, { passive: true });

function moveNoButton() {
  const maxX = Math.min(window.innerWidth * 0.32, 180);
  const maxY = 130;
  const x = (Math.random() * maxX * 2) - maxX;
  const y = (Math.random() * maxY * 2) - maxY;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

/* Corações */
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
  for (let i = 0; i < 35; i++) setTimeout(createHeart, i * 45);
}

/* Quiz */
const questions = [
  {
    q: "Qual é a melhor parte de fazer esse quiz?",
    options: [
      "Descobrir coisas novas",
      "Passar o tempo",
      "Chegar até a pergunta final ❤️",
      "Tentar fugir das perguntas"
    ],
    answer: 2,
    feedback: "Exatamente. O quiz era só uma desculpa para chegar até aqui. 😌"
  },
  {
    q: "Qual dessas combina mais com um pedido de namoro?",
    options: [
      "Uma planilha de Excel",
      "Um site feito com carinho",
      "Uma multa de trânsito",
      "Um manual de impressora"
    ],
    answer: 1,
    feedback: "Essa aqui era praticamente de graça. 😂"
  },
  {
    q: "Se alguém fez um site inteiro para uma pessoa especial, isso demonstra:",
    options: [
      "Preguiça",
      "Falta de criatividade",
      "Que ele não tinha nada melhor para fazer",
      "Carinho e esforço"
    ],
    answer: 3,
    feedback: "Pois é... alguém realmente se esforçou para fazer isso. ❤️"
  },
  {
    q: "Qual é a resposta mais esperada na próxima seção?",
    options: [
      "Talvez",
      "Não sei",
      "SIM! ❤️",
      "Vou pensar"
    ],
    answer: 2,
    feedback: "Olha... estamos chegando perto da parte importante. 👀"
  },
  {
    q: "Última pergunta: você está pronta para descobrir o motivo desse site existir?",
    options: [
      "Sim",
      "Com certeza",
      "Agora fiquei curiosa",
      "Todas as anteriores"
    ],
    answer: 3,
    feedback: "Então acabou a enrolação. A próxima pergunta é a importante. ❤️"
  }
];

let current = 0;
let score = 0;

const quizNumber = document.getElementById("quizNumber");
const progressBar = document.getElementById("progressBar");
const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuestion = document.getElementById("nextQuestion");
const quizCard = document.getElementById("quizCard");
const quizResult = document.getElementById("quizResult");
const resultTitle = document.getElementById("resultTitle");
const resultText = document.getElementById("resultText");

function loadQuestion() {
  const item = questions[current];
  quizNumber.textContent = `${current + 1} / ${questions.length}`;
  progressBar.style.width = `${((current + 1) / questions.length) * 100}%`;
  quizQuestion.textContent = item.q;
  quizOptions.innerHTML = "";
  quizFeedback.textContent = "";
  nextQuestion.hidden = true;

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "quiz-option";
    button.textContent = option;
    button.addEventListener("click", () => chooseAnswer(index, button));
    quizOptions.appendChild(button);
  });
}

function chooseAnswer(index, clicked) {
  const item = questions[current];
  const buttons = [...quizOptions.querySelectorAll("button")];

  buttons.forEach(b => b.disabled = true);

  if (index === item.answer) {
    score++;
    clicked.classList.add("correct");
    quizFeedback.textContent = item.feedback;
  } else {
    clicked.classList.add("wrong");
    buttons[item.answer].classList.add("correct");
    quizFeedback.textContent = `Quase! A resposta que eu estava esperando era "${item.options[item.answer]}". ${item.feedback}`;
  }

  nextQuestion.hidden = false;
}

nextQuestion.addEventListener("click", () => {
  current++;

  if (current < questions.length) {
    loadQuestion();
  } else {
    quizCard.hidden = true;
    quizResult.hidden = false;

    if (score === 5) {
      resultTitle.textContent = "5/5! Perfeita. ❤️";
      resultText.textContent = "Acho que você merece desbloquear a próxima parte do site.";
    } else if (score >= 3) {
      resultTitle.textContent = `${score}/5! Muito bem. ❤️`;
      resultText.textContent = "O importante é que você chegou até a parte mais importante.";
    } else {
      resultTitle.textContent = `${score}/5! 😂`;
      resultText.textContent = "O quiz não era exatamente o mais importante mesmo. Agora vamos ao que interessa.";
    }
  }
});

loadQuestion();

/* Animações de entrada */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: .15 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
