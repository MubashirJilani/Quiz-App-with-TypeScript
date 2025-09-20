
  (() => {
    interface Question {
        question: string;
        options: (string | number)[];
        correctAnswer: string | number;
      }
      
      const questions: Question[] = [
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
      
      let currentQuestion = 0;
      let score = 0;
      let userAnswer: string | number | null = null;
      
      const scoreElement = document.getElementById("score") as HTMLElement;
      const nextQuestionButton = document.getElementById("nextBtn") as HTMLButtonElement;
      const finishQuizButton = document.getElementById("finishQuiz") as HTMLButtonElement;
      const quizContainer = document.getElementById("quiz-container") as HTMLElement;
      const restartQuizButton = document.getElementById("restartQuiz") as HTMLButtonElement;
      const resultContainer = document.getElementById("result-container") as HTMLElement;
      const questionElement = document.getElementById("question") as HTMLElement;
      const optionsElement = document.getElementById("options") as HTMLElement;
      
      function showQuestions(): void {
        const current = questions[currentQuestion];
        questionElement.textContent = current.question;
        optionsElement.innerHTML = "";
      
        current.options.forEach((option) => {
          const optionDiv = document.createElement("div");
          optionDiv.textContent = String(option);
          optionDiv.classList.add("option");
          optionDiv.addEventListener("click", (event: MouseEvent) => saveAnswer(event));
          optionsElement.appendChild(optionDiv);
        });
      }
      
      function saveAnswer(event: MouseEvent): void {
        const target = event.target as HTMLElement;
        userAnswer = target.textContent?.trim() ?? null;
      
        document.querySelectorAll(".option").forEach((el) => {
          el.classList.remove("active");
        });
        target.classList.add("active");
      
        nextQuestionButton.disabled = false;
      }
      
      function incrementQuestion(): void {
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
      
      function finishQuiz(): void {
        if (userAnswer === questions[currentQuestion].correctAnswer) {
          score += 10;
        }
      
        scoreElement.textContent = String(score);
        quizContainer.style.display = "none";
        resultContainer.style.display = "block";
        restartQuizButton.style.display = "block";
      }
      
      function restartQuiz(): void {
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

  })();
  