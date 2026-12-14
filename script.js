const startBtn = document.getElementById('start-btn');
const progressBar = document.getElementById('progress-bar');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const questionText = document.getElementById('question');
const answersContainer = document.getElementById('answers-container');
const qustionNumber = document.getElementById('question-num');
const score = document.getElementById('score');
const resultInfo = document.getElementById('result-info');
const totalScore = document.getElementById('total-score');
const resultMessage = document.getElementById('result-message');
const restartBtn = document.getElementById('restart-btn');
const totalQuestions = document.getElementById('total-questions');
const resultContainer = document.getElementById('result-container')

const quizQuestions = [
  {
    question: "What is the largest continent in the world?",
    answers: [
      { text: "Africa", correct: false },
      { text: "Asia", correct: true },
      { text: "Europe", correct: false },
      { text: "North America", correct: false },
    ],
  },
  {
    question: "What is the capital of Spain?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: false },
      { text: "Madrid", correct: true },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Excel", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

let currentQuestionIndex = 0;
let quizScore = 0;
let answersDisabled = false;
totalQuestions.textContent = quizQuestions.length;

startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', restartQuiz);

function startQuiz () {
    currentQuestionIndex = 0;
    quizScore = 0;
    score.textContent = 0;
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');

    showQuestion();
}
function showQuestion () {
    answersDisabled = false;

    const currentQuestion = quizQuestions[currentQuestionIndex];
    qustionNumber.textContent = currentQuestionIndex + 1;

    const ProgressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
    progressBar.style.width = ProgressPercent +"%";

    questionText.textContent = currentQuestion.question;
    answersContainer.innerHTML = "";
    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement('button');
        button.textContent = answer.text;
        button.classList.add("answers-btn");
        button.dataset.correct = answer.correct;
        button.addEventListener('click', selectAnswer);
        answersContainer.appendChild(button);
    })

}
function selectAnswer (event) {
    if (answersDisabled) return;
    answersDisabled = true;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";
    Array.from(answersContainer.children).forEach((button) => {
        if (button.dataset.correct === "true") {
            button.classList.add('correct-btn');
        }
        else if(button === selectedButton) {
            button.classList.add('incorrect-btn');
        }
    })
    if (isCorrect) {
        quizScore++;
        score.textContent = quizScore;
    }
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
            showQuestion();
        }else {
            showResult();
        }
    }, 1000)
}
function showResult() {
    quizScreen.classList.remove('active');
    resultContainer.classList.add('active');

    totalScore.textContent = quizScore;

    const percentage = (quizScore / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}

function restartQuiz() {
    resultContainer.classList.remove('active');
    startQuiz();
}

