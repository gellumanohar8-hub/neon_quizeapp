// ===============================
// QUESTIONS
// ===============================

const questions = [

  {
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
    question: "Which language is used for styling web pages?",
    options: [
      "HTML",
      "CSS",
      "Python",
      "Java"
    ],
    answer: "CSS"
  },

  {
    question: "What does AI stand for?",
    options: [
      "Artificial Intelligence",
      "Automatic Internet",
      "Advanced Interface",
      "Artificial Internet"
    ],
    answer: "Artificial Intelligence"
  },

  {
    question: "Which company created Android?",
    options: [
      "Apple",
      "Google",
      "Samsung",
      "Microsoft"
    ],
    answer: "Google"
  },

  {
    question: "Which symbol is used for comments in JavaScript?",
    options: [
      "//",
      "#",
      "<!-- -->",
      "**"
    ],
    answer: "//"
  },

  {
    question: "Which planet is known as the Red Planet?",
    options: [
      "Mars",
      "Earth",
      "Venus",
      "Jupiter"
    ],
    answer: "Mars"
  },

  {
    question: "Which method converts JSON into object?",
    options: [
      "JSON.parse()",
      "JSON.stringify()",
      "JSON.convert()",
      "JSON.object()"
    ],
    answer: "JSON.parse()"
  },

  {
    question: "Which ocean is largest?",
    options: [
      "Pacific",
      "Indian",
      "Atlantic",
      "Arctic"
    ],
    answer: "Pacific"
  },

  {
    question: "Which company made ChatGPT?",
    options: [
      "OpenAI",
      "Google",
      "Meta",
      "Microsoft"
    ],
    answer: "OpenAI"
  },

  {
    question: "What does RAM stand for?",
    options: [
      "Random Access Memory",
      "Read Access Memory",
      "Rapid Action Memory",
      "Run Access Memory"
    ],
    answer: "Random Access Memory"
  }

];

// ===============================
// ELEMENTS
// ===============================

const questionText =
  document.getElementById("question");

const optionsContainer =
  document.getElementById("options");

const scoreElement =
  document.getElementById("score");

const currentQuestionElement =
  document.getElementById("currentQuestion");

const timerElement =
  document.getElementById("timer");

const progressFill =
  document.querySelector(".progress-fill");

const nextBtn =
  document.querySelector(".next-btn");

// ===============================
// CREATE PREVIOUS BUTTON
// ===============================

const prevBtn =
  document.createElement("button");

prevBtn.innerText = "Previous Question";

prevBtn.classList.add("next-btn");

document
  .querySelector(".quiz-card")
  .appendChild(prevBtn);

// ===============================
// VARIABLES
// ===============================

let currentQuestion = 0;

let score = 0;

let timer;

let timeLeft = 15;

let userAnswers = new Array(
  questions.length
).fill(null);

// ===============================
// LOAD QUESTION
// ===============================

function loadQuestion(){

  clearInterval(timer);

  timeLeft = 15;

  timerElement.innerText = timeLeft;

  startTimer();

  const q = questions[currentQuestion];

  questionText.innerText =
    q.question;

  currentQuestionElement.innerText =
    currentQuestion + 1;

  optionsContainer.innerHTML = "";

  // Progress
  progressFill.style.width =
    ((currentQuestion + 1) /
    questions.length) * 100 + "%";

  q.options.forEach(option => {

    const button =
      document.createElement("button");

    button.classList.add("option-btn");

    button.innerText = option;

    // Restore selected answer
    if(userAnswers[currentQuestion] === option){

      button.classList.add("selected");

      if(option === q.answer){
        button.classList.add("correct");
      }else{
        button.classList.add("wrong");
      }

    }

    button.addEventListener(
      "click",
      () => selectAnswer(button, option)
    );

    optionsContainer.appendChild(button);

  });

  // Hide Previous on first question
  if(currentQuestion === 0){
    prevBtn.style.display = "none";
  }else{
    prevBtn.style.display = "block";
  }

  // Change button text
  if(currentQuestion === questions.length - 1){
    nextBtn.innerText = "Finish Quiz";
  }else{
    nextBtn.innerText = "Next Question";
  }

}

// ===============================
// SELECT ANSWER
// ===============================

function selectAnswer(button, option){

  const q = questions[currentQuestion];

  // Remove previous styles
  document
    .querySelectorAll(".option-btn")
    .forEach(btn => {

      btn.classList.remove(
        "correct",
        "wrong",
        "selected"
      );

    });

  userAnswers[currentQuestion] = option;

  button.classList.add("selected");

  if(option === q.answer){

    button.classList.add("correct");

  }else{

    button.classList.add("wrong");

  }

  calculateScore();

}

// ===============================
// CALCULATE SCORE
// ===============================

function calculateScore(){

  score = 0;

  questions.forEach((q, index) => {

    if(userAnswers[index] === q.answer){
      score++;
    }

  });

  scoreElement.innerText = score;

}

// ===============================
// NEXT BUTTON
// ===============================

nextBtn.addEventListener(
  "click",
  () => {

    if(currentQuestion < questions.length - 1){

      currentQuestion++;

      loadQuestion();

    }else{

      showResult();

    }

  }
);

// ===============================
// PREVIOUS BUTTON
// ===============================

prevBtn.addEventListener(
  "click",
  () => {

    if(currentQuestion > 0){

      currentQuestion--;

      loadQuestion();

    }

  }
);

// ===============================
// TIMER
// ===============================

function startTimer(){

  timer = setInterval(() => {

    timeLeft--;

    timerElement.innerText = timeLeft;

    if(timeLeft <= 0){

      clearInterval(timer);

    }

  },1000);

}

// ===============================
// RESULT SCREEN
// ===============================

function showResult(){

  clearInterval(timer);

  document.querySelector(
    ".quiz-screen"
  ).innerHTML = `

    <div class="quiz-card">

      <h1 class="result-title">
        🎉 QUIZ COMPLETE
      </h1>

      <div class="final-score">
        Your Score:
        ${score}/${questions.length}
      </div>

      <button class="next-btn restart-btn">
        Restart Quiz
      </button>

    </div>

  `;

  // High Score
  let highScore =
    localStorage.getItem(
      "highScore"
    ) || 0;

  if(score > highScore){

    localStorage.setItem(
      "highScore",
      score
    );

  }

  // Restart
  document
    .querySelector(".restart-btn")
    .addEventListener(
      "click",
      () => {

        currentQuestion = 0;

        score = 0;

        userAnswers =
          new Array(
            questions.length
          ).fill(null);

        location.reload();

      }
    );

}

// ===============================
// START APP
// ===============================

loadQuestion();