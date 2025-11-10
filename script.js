


const questions = [
  {
    question: "Em qual linguagem a sintaxe print('Olá, mundo!') é usada?",
    answers: [
      { id: 1, text: "C", correct: false },
      { id: 2, text: "Java", correct: false },
      { id: 3, text: "Python", correct: true },
      { id: 4, text: "HTML", correct: false },
    ]
  },
  {
    question: "Qual estrutura de repetição executa um bloco de código enquanto uma condição for verdadeira?",
    answers: [
      { id: 1, text: "if", correct: false },
      { id: 2, text: "for", correct: false },
      { id: 3, text: "while", correct: true },
      { id: 4, text: "switch", correct: false },
    ],
  },
  {
    question: "Em JavaScript, qual comando é usado para declarar uma variável?",
    answers: [
      { id: 1, text: "let", correct: true },
      { id: 2, text: "varname", correct: false },
      { id: 3, text: "sete", correct: false },
      { id: 4, text: "define", correct: false },
    ],
  },
  {
    question: "O que significa HTML?",
    answers: [
      { id: 1, text: "Hyperlinks and Text Markup Language", correct: false },
      { id: 2, text: "Hyper Text Marking Language", correct: false },
      { id: 3, text: "Hyper Text Markup Language", correct: true },
      { id: 4, text: "Hyper Transfer Markup Language", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answersButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Próxima";
  showQuestion();
}

function resetState() {
  nextButton.style.display = "none";
  while (answersButtons.firstChild) {
    answersButtons.removeChild(answersButtons.firstChild);
  }
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.dataset.id = answer.id;
    button.classList.add("btn");
    button.addEventListener("click", selectAnswer);
    answersButtons.appendChild(button);
  });
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const currentAnswers = questions[currentQuestionIndex].answers;
  const correctAnswer = currentAnswers.find((a) => a.correct);

  const isCorrect = selectedBtn.dataset.id == correctAnswer.id;
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }

  Array.from(answersButtons.children).forEach((button) => {
    button.disabled = true;
    const answer = currentAnswers.find(a => a.id == button.dataset.id);
    if (answer.correct) {
      button.classList.add("correct");
    }
  });

  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `Você acertou ${score} de ${questions.length}!`;
  nextButton.innerHTML = "Jogar novamente";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();
