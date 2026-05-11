// script.js

// ============================
// QUIZ QUESTIONS
// ============================

const questions = [

  {
    category: "technology",
    difficulty: "easy",
    question: "What does CPU stand for?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Program Utility",
      "Control Processing User"
    ],
    answer: "Central Processing Unit"
  },

  {
    category: "programming",
    difficulty: "easy",
    question: "Which language is used for web styling?",
    options: ["HTML", "Python", "CSS", "Java"],
    answer: "CSS"
  },

  {
    category: "ai",
    difficulty: "medium",
    question: "What does AI stand for?",
    options: [
      "Artificial Intelligence",
      "Automated Internet",
      "Advanced Interface",
      "Artificial Internet"
    ],
    answer: "Artificial Intelligence"
  },

  {
    category: "gk",
    difficulty: "easy",
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Venus", "Jupiter"],
    answer: "Mars"
  },

  {
    category: "programming",
    difficulty: "medium",
    question: "Which symbol is used for comments in JavaScript?",
    options: ["//", "#", "<!-- -->", "**"],
    answer: "//"
  },

  {
    category: "technology",
    difficulty: "medium",
    question: "Which company created Android?",
    options: ["Apple", "Google", "Microsoft", "Samsung"],
    answer: "Google"
  },

  {
    category: "ai",
    difficulty: "hard",
    question: "Which AI model is developed by OpenAI?",
    options: ["Gemini", "ChatGPT", "Claude", "DeepSeek"],
    answer: "ChatGPT"
  },

  {
    category: "gk",
    difficulty: "easy",
    question: "Which is the largest ocean?",
    options: ["Indian", "Pacific", "Atlantic", "Arctic"],
    answer: "Pacific"
  },

  {
    category: "programming",
    difficulty: "hard",
    question: "Which method converts JSON to JavaScript object?",
    options: [
      "JSON.parse()",
      "JSON.stringify()",
      "JSON.convert()",
      "JSON.object()"
    ],
    answer: "JSON.parse()"
  },

  {
    category: "technology",
    difficulty: "medium",
    question: "What does RAM stand for?",
    options: [
      "Read Access Memory",
      "Random Access Memory",
      "Run Access Memory",
      "Rapid Action Memory"
    ],
    answer: "Random Access Memory"
  }

];

// ============================
// ELEMENTS
// ============================

const startScreen = document.querySelector(".start-screen");
const quizScreen = document.querySelector(".quiz-screen");
const resultScreen = document.querySelector(".result-screen");

const startBtn = document.querySelector(".start-btn");
const nextBtn = document.querySelector(".next-btn");
const restartBtn = document.querySelector(".restart-btn");

const questionText = document.getElementById("question");
const optionsContainer = document.getElementById("options");

const scoreElement = document.getElementById("score");
const finalScore = document.getElementById("finalScore");

const currentQuestionElement =
  document.getElementById("currentQuestion");

const progressBar = document.querySelector(".progress-bar");

const timerElement = document.getElementById("timer");

const highScoreElement =
  document.getElementById("highScore");

const categorySelect =
  document.getElementById("category");

const difficultySelect =
  document.getElementById("difficulty");

// ============================
// VARIABLES
// ============================

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;
let filteredQuestions = [];

// ============================
// HIGH SCORE
// ============================

let highScore =
  localStorage.getItem("highScore") || 0;

highScoreElement.innerText = highScore;

// ============================
// START QUIZ
// ============================

startBtn.addEventListener("click", () => {

  const category = categorySelect.value;
  const difficulty = difficultySelect.value;

  filteredQuestions = questions.filter(q => {

    const categoryMatch =
      category === "all" ||
      q.category === category;

    const difficultyMatch =
      q.difficulty === difficulty;

    return categoryMatch && difficultyMatch;

  });

  if(filteredQuestions.length === 0){
    alert("No questions found!");
    return;
  }

  currentQuestion = 0;
  score = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  loadQuestion();

});

// ============================
// LOAD QUESTION
// ============================

function loadQuestion(){

  resetState();

  let q = filteredQuestions[currentQuestion];

  questionText.innerText = q.question;

  currentQuestionElement.innerText =
    currentQuestion + 1;

  progressBar.style.width =
    ((currentQuestion) /
    filteredQuestions.length) * 100 + "%";

  q.options.forEach(option => {

    const button =
      document.createElement("button");

    button.innerText = option;

    button.classList.add("option-btn");

    button.addEventListener("click", () =>
      selectAnswer(button, q.answer)
    );

    optionsContainer.appendChild(button);

  });

  startTimer();

}

// ============================
// RESET
// ============================

function resetState(){

  nextBtn.style.display = "none";

  optionsContainer.innerHTML = "";

  clearInterval(timer);

  timeLeft = 15;

  timerElement.innerText = timeLeft;

}

// ============================
// TIMER
// ============================

function startTimer(){

  timer = setInterval(() => {

    timeLeft--;

    timerElement.innerText = timeLeft;

    if(timeLeft <= 0){

      clearInterval(timer);

      disableOptions();

      nextBtn.style.display = "block";

    }

  },1000);

}

// ============================
// SELECT ANSWER
// ============================

function selectAnswer(button, correctAnswer){

  clearInterval(timer);

  const buttons =
    document.querySelectorAll(".option-btn");

  buttons.forEach(btn => {

    if(btn.innerText === correctAnswer){
      btn.classList.add("correct");
    }

    if(btn !== button){
      btn.disabled = true;
    }

  });

  if(button.innerText === correctAnswer){

    button.classList.add("correct");

    score++;

    playCorrectSound();

  }else{

    button.classList.add("wrong");

    playWrongSound();

  }

  scoreElement.innerText = score;

  nextBtn.style.display = "block";

}

// ============================
// DISABLE OPTIONS
// ============================

function disableOptions(){

  const q = filteredQuestions[currentQuestion];

  const buttons =
    document.querySelectorAll(".option-btn");

  buttons.forEach(btn => {

    btn.disabled = true;

    if(btn.innerText === q.answer){
      btn.classList.add("correct");
    }

  });

}

// ============================
// NEXT QUESTION
// ============================

nextBtn.addEventListener("click", () => {

  currentQuestion++;

  if(currentQuestion < filteredQuestions.length){

    loadQuestion();

  }else{

    showResult();

  }

});

// ============================
// RESULT
// ============================

function showResult(){

  quizScreen.classList.remove("active");

  resultScreen.classList.add("active");

  finalScore.innerText = score;

  // Save high score
  if(score > highScore){

    localStorage.setItem("highScore", score);

    highScoreElement.innerText = score;

    launchConfetti();

  }

}

// ============================
// RESTART
// ============================

restartBtn.addEventListener("click", () => {

  resultScreen.classList.remove("active");

  startScreen.classList.add("active");

});

// ============================
// SOUND EFFECTS
// ============================

function playCorrectSound(){

  const audio = new Audio(
    "https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3"
  );

  audio.play();

}

function playWrongSound(){

  const audio = new Audio(
    "https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3"
  );

  audio.play();

}

// ============================
// SIMPLE CONFETTI
// ============================

function launchConfetti(){

  const canvas =
    document.getElementById("confetti");

  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let particles = [];

  for(let i = 0; i < 150; i++){

    particles.push({

      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 5 + 2,
      speedY: Math.random() * 3 + 1

    });

  }

  function animate(){

    ctx.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    particles.forEach(p => {

      ctx.beginPath();

      ctx.arc(
        p.x,
        p.y,
        p.radius,
        0,
        Math.PI * 2
      );

      ctx.fillStyle =
        `hsl(${Math.random()*360},100%,50%)`;

      ctx.fill();

      p.y += p.speedY;

      if(p.y > canvas.height){
        p.y = -10;
      }

    });

    requestAnimationFrame(animate);

  }

  animate();

}