const startBtn = document.getElementById('start-btn');
const progressBar = document.getElementById('pregress-bar');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const questionText = document.getElementById('question');
const answersContainer = document.getElementById('answers-container');
const qustionNumber = document.getElementById('qustion-num');
const score = document.getElementById('score');
const resultInfo = document.getElementById('result-info');
const totalScore = document.getElementById('total-score');
const resultMessage = document.getElementById('result-message');
const restartBtn = document.getElementById('restart-btn');
const totalQuestions =document.getElementById('total-questions')

const quizQuestions = [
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
    

}

