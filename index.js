var questions = [
    {
        question: "1. What is the sum of 12 + 91 ?",
        options: [101, 102, 103, 104],
        correctAnswer: 103,
    },
    {
        question: "2. Who is the second Prime Minister of Pakistan?",
        options: ["Khawaja Nazimuddin", "Liaqat Ali Khan", "Mian Muhammad Ali", "Zulfiqar Ali Bhutto"],
        correctAnswer: "Khawaja Nazimuddin",
    },
    {
        question: "3. Which PAF Pilot shot down five enemy jets in less than a minute?",
        options: ["Yunus Hussain", "Cecil Chaudhry", "Sarfaraz Rafiqui", "MM Alam"],
        correctAnswer: "MM Alam",
    },
    {
        question: "4. First Pakistani captain who won the world cup?",
        options: ["Sarfaraz Ahmed", "Imran Khan", "Wasim Akram", "Younis Khan"],
        correctAnswer: "Imran Khan",
    },
    {
        question: "5. Who is the Father of Chemistry?",
        options: ["Charles Darwin", "Albert Einstein", "Jabir Bin Hayyan", "Isaac Newton"],
        correctAnswer: "Jabir Bin Hayyan",
    },
];
var currentQuestion = 0;
var score = 0;
var userAnswer = null;
var scoreElement = document.getElementById("score");
var nextQuestionButton = document.getElementById("nextBtn");
var finishQuizButton = document.getElementById("finishQuiz");
var quizContainer = document.getElementById("quiz-container");
var restartQuizButton = document.getElementById("restartQuiz");
var resultContainer = document.getElementById("result-container");
var questionElement = document.getElementById("question");
var optionsElement = document.getElementById("options");
function showQuestions() {
    var current = questions[currentQuestion];
    questionElement.textContent = current.question;
    optionsElement.innerHTML = "";
    current.options.forEach(function (option) {
        var optionDiv = document.createElement("div");
        optionDiv.textContent = String(option);
        optionDiv.classList.add("option");
        optionDiv.addEventListener("click", function (event) { return saveAnswer(event); });
        optionsElement.appendChild(optionDiv);
    });
}
function saveAnswer(event) {
    var _a, _b;
    var target = event.target;
    userAnswer = (_b = (_a = target.textContent) === null || _a === void 0 ? void 0 : _a.trim()) !== null && _b !== void 0 ? _b : null;
    document.querySelectorAll(".option").forEach(function (el) {
        el.classList.remove("active");
    });
    target.classList.add("active");
    nextQuestionButton.disabled = false;
}
function incrementQuestion() {
    if (userAnswer === questions[currentQuestion].correctAnswer) {
        score += 10;
    }
    currentQuestion++;
    userAnswer = null;
    nextQuestionButton.disabled = true;
    if (currentQuestion === questions.length - 1) {
        nextQuestionButton.style.display = "none";
        finishQuizButton.style.display = "block";
    }
    scoreElement.textContent = String(score);
    showQuestions();
}
function finishQuiz() {
    if (userAnswer === questions[currentQuestion].correctAnswer) {
        score += 10;
    }
    scoreElement.textContent = String(score);
    quizContainer.style.display = "none";
    resultContainer.style.display = "block";
    restartQuizButton.style.display = "block";
}
function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    userAnswer = null;
    nextQuestionButton.disabled = true;
    quizContainer.style.display = "block";
    resultContainer.style.display = "none";
    finishQuizButton.style.display = "none";
    nextQuestionButton.style.display = "block";
    scoreElement.textContent = String(score);
    showQuestions();
}
nextQuestionButton.addEventListener("click", incrementQuestion);
finishQuizButton.addEventListener("click", finishQuiz);
restartQuizButton.addEventListener("click", restartQuiz);
showQuestions();

