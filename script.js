const quizData = [
  {
    category: "Genel Kültür",
    question: "Türkiye'nin başkenti neresidir?",
    answers: ["İstanbul", "Ankara", "İzmir", "Bursa"],
    correct: "Ankara"
  },
  {
    category: "Teknoloji",
    question: "HTML ne için kullanılır?",
    answers: [
      "Veritabanı yönetmek için",
      "Web sayfasının yapısını oluşturmak için",
      "Sunucu kurmak için",
      "Fotoğraf düzenlemek için"
    ],
    correct: "Web sayfasının yapısını oluşturmak için"
  },
  {
    category: "Yazılım",
    question: "CSS'in temel görevi nedir?",
    answers: [
      "Stil ve görünümü düzenlemek",
      "Veri şifrelemek",
      "Sunucu tarafı kod çalıştırmak",
      "API oluşturmak"
    ],
    correct: "Stil ve görünümü düzenlemek"
  },
  {
    category: "JavaScript",
    question: "Aşağıdakilerden hangisi JavaScript ile yapılabilir?",
    answers: [
      "Sayfadaki butonlara etkileşim eklemek",
      "Monitör üretmek",
      "İnternet kablosu değiştirmek",
      "Bilgisayar kasası toplamak"
    ],
    correct: "Sayfadaki butonlara etkileşim eklemek"
  },
  {
    category: "Frontend",
    question: "Semantic HTML neden kullanılır?",
    answers: [
      "Kodun anlamlı ve düzenli olması için",
      "Ekranı mavi yapmak için",
      "JavaScript'i silmek için",
      "İnterneti hızlandırmak için"
    ],
    correct: "Kodun anlamlı ve düzenli olması için"
  }
];

const questionCounter = document.getElementById("questionCounter");
const scoreCounter = document.getElementById("scoreCounter");
const progressBar = document.getElementById("progressBar");

const questionCategory = document.getElementById("questionCategory");
const answersList = document.getElementById("answersList");
const statusText = document.getElementById("statusText");
const nextBtn = document.getElementById("nextBtn");
const quizTitle = document.getElementById("quiz-title");

const resultScreen = document.getElementById("resultScreen");
const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const restartBtn = document.getElementById("restartBtn");

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

function updateTopInfo() {
  questionCounter.textContent = `${currentQuestionIndex + 1} / ${quizData.length}`;
  scoreCounter.textContent = score;

  const progress = ((currentQuestionIndex) / quizData.length) * 100;
  progressBar.style.width = `${progress}%`;
}

function renderQuestion() {
  const currentQuestion = quizData[currentQuestionIndex];

  answered = false;
  nextBtn.disabled = true;
  statusText.textContent = "Bir cevap seç ve devam et.";

  questionCategory.textContent = currentQuestion.category;
  quizTitle.textContent = currentQuestion.question;

  answersList.innerHTML = "";

  currentQuestion.answers.forEach(answer => {
    const listItem = document.createElement("li");
    const button = document.createElement("button");

    button.className = "answer-btn";
    button.type = "button";
    button.textContent = answer;

    button.addEventListener("click", function () {
      if (answered) return;
      handleAnswer(button, answer, currentQuestion.correct);
    });

    listItem.appendChild(button);
    answersList.appendChild(listItem);
  });

  updateTopInfo();
}

function handleAnswer(clickedButton, selectedAnswer, correctAnswer) {
  answered = true;

  const allButtons = document.querySelectorAll(".answer-btn");

  allButtons.forEach(button => {
    button.disabled = true;

    if (button.textContent === correctAnswer) {
      button.classList.add("correct");
    } else if (button === clickedButton && selectedAnswer !== correctAnswer) {
      button.classList.add("wrong");
    } else {
      button.classList.add("dimmed");
    }
  });

  if (selectedAnswer === correctAnswer) {
    score++;
    scoreCounter.textContent = score;
    statusText.textContent = "Doğru cevap!";
  } else {
    statusText.textContent = `Yanlış cevap. Doğru cevap: ${correctAnswer}`;
  }

  nextBtn.disabled = false;
}

function showResults() {
  document.querySelector(".stage").classList.add("hidden");
  resultScreen.classList.remove("hidden");
  progressBar.style.width = "100%";

  finalScore.textContent = `${score} / ${quizData.length}`;

  if (score === quizData.length) {
    resultMessage.textContent = "Mükemmel! Tüm soruları doğru cevapladın.";
  } else if (score >= 3) {
    resultMessage.textContent = "Gayet iyi! Güçlü bir performans gösterdin.";
  } else {
    resultMessage.textContent = "Fena değil. Tekrar deneyip skorunu yükseltebilirsin.";
  }
}

nextBtn.addEventListener("click", function () {
  currentQuestionIndex++;

  if (currentQuestionIndex < quizData.length) {
    renderQuestion();
  } else {
    showResults();
  }
});

restartBtn.addEventListener("click", function () {
  currentQuestionIndex = 0;
  score = 0;
  answered = false;

  resultScreen.classList.add("hidden");
  document.querySelector(".stage").classList.remove("hidden");

  renderQuestion();
});

renderQuestion();