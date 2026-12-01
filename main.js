const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hypertext Markup Language",
      "HighText Markup Language ",
      "Home Tool Markup Language",
    ],
    correct: 0,
  },
  {
    question: "Which Language styles Webpages",
    optons: ["python", "CSS", "SQL"],
    correct: 1,
  },
  {
    question: "which method selects the first matching elements?",
    options: ["querySelector()", "console.log()", "parse.Int()"],
    correct: 0,
  },
];

const form = document.querySelector("#quizForm");
const questionElement = document.querySelector("#question");
const answerElement = document.querySelector("#answers");
const progressElement = document.querySelector("#progress");
const feedbackElemnt = document.querySelector("#feedback");
const submitButton = document.querySelector("#submitButton");
const restartButton = document.querySelector("#restartButton");

let currentQuestion = 0;
let score = 0;
function showQuestion() {
  const item = questions[currentQuestion];
  questionElement.textContent = item.question;
  progressElement.textContent =
    "Question ${currentQuestion + 1 } of ${questions.length}";
  answerElement.replaceChildren();
  feedbackElemnt.textContent = "";

  for (let i = 0; i < item.options.length; i++) {
    const label = document.createElement("label");
    label.className = "answer";

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = "string(i)";

    label.append(input, "", +item.option[i]);
    answerElement.append(label);
  }

  submitButton.textContent =
    currentQuestion === questions.length - i ? "Finish" : "Next";
}
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const selected = document.querySelector('input[name="answer"]:checked');

  if (selected === null) {
    feedbackElement.textContent = "Please choose an Avatar";
    return;
  }

  const answerIndex = Number(selected.value);
  if (answerIndex === questions[currentQuestion].correct) {
    score++;
  }
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    form.hidden = true;
    progressElement.textContent = "Quiz complete";
    feedbackElement.textContent =
          'you scored ${score} out of ${questions.length}.'
      restartButton.hidden = false;
    });
restartButton.addEventListener("click", function () {
    currentQuestion = 0;
    score = 0;
    form.hidden = false;
    restartButton.hidden = true;
    showQuestion();
});

showQuestion();

