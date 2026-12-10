
document.addEventListener("DOMContentLoaded", function () {

    const style = document.createElement("style");
    style.textContent = `
        body {
            font-family: Arial, sans-serif;
            background: #eee8f5;
            margin: 0;
        }

        .rb-container {
            max-width: 700px;
            margin: 50px auto;
            padding: 30px;
            background: #29213b;
            color: white;
            border-radius: 15px;
            text-align: center;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }

        .rb-container h1 {
            color: #c5a0ed;
        }

        .rb-question {
            font-size: 21px;
            margin: 25px 0;
        }

        .rb-answers button, .rb-next {
            display: block;
            width: 100%;
            padding: 13px;
            margin: 10px 0;
            border: none;
            border-radius: 8px;
            background: #514269;
            color: white;
            cursor: pointer;
            font-size: 16px;
        }

        .rb-answers button:hover {
            background: #765b96;
        }

        .rb-answers button:disabled {
            cursor: default;
        }

        .rb-next {
            background: #8e65b8;
            display: none;
        }

        .rb-feedback {
            font-weight: bold;
            margin: 20px;
        }
    `;
    document.head.appendChild(style);

    const container = document.createElement("div");
    container.className = "rb-container";
    document.body.appendChild(container);

    const questions = [
        {
            question: "What does R&B stand for?",
            answers: ["Rock and Beats", "Rhythm and Blues", "Rap and Bass", "Rhythm and Beats"],
            correct: 1
        },
        {
            question: "Around which decade did the term R&B originate?",
            answers: ["1920s", "1940s", "1970s", "1990s"],
            correct: 1
        },
        {
            question: "Which artist is known for the song No Scrubs?",
            answers: ["TLC", "Adele", "Taylor Swift", "Beyonce"],
            correct: 0
        },
        {
            question: "Which of these is a common feature of R&B?",
            answers: ["Soulful vocals", "Only instrumental music", "No rhythm", "Only orchestral music"],
            correct: 0
        },
        {
            question: "Which artist released the album 21?",
            answers: ["Rihanna", "Adele", "SZA", "Mariah Carey"],
            correct: 1
        }
    ];

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    function showQuestion() {
        answered = false;
        const q = questions[currentQuestion];

        container.innerHTML = `
            <h1>R&B Music Quiz</h1>
            <p>Question ${currentQuestion + 1} of ${questions.length}</p>
            <div class="rb-question">${q.question}</div>
            <div class="rb-answers"></div>
            <p class="rb-feedback"></p>
            <button class="rb-next">Next Question</button>
        `;

        const answerArea = container.querySelector(".rb-answers");
        const feedback = container.querySelector(".rb-feedback");
        const nextButton = container.querySelector(".rb-next");

        q.answers.forEach(function(answer, index) {
            const button = document.createElement("button");
            button.textContent = answer;

            button.addEventListener("click", function() {
                if (answered) return;
                answered = true;

                if (index === q.correct) {
                    score++;
                    feedback.textContent = "Correct!";
                } else {
                    feedback.textContent = "Not quite! The answer is " + q.answers[q.correct] + ".";
                }

                answerArea.querySelectorAll("button").forEach(function(btn) {
                    btn.disabled = true;
                });

                nextButton.style.display = "block";
            });

            answerArea.appendChild(button);
        });

        nextButton.addEventListener("click", function() {
            currentQuestion++;

            if (currentQuestion < questions.length) {
                showQuestion();
            } else {
                showResults();
            }
        });
    }

    function showResults() {
        container.innerHTML = `
            <h1>Quiz Complete!</h1>
            <h2>You scored ${score} out of ${questions.length}!</h2>
            <p>${score === questions.length
                ? "Perfect score! You know your R&B!"
                : "Nice try! Keep exploring R&B music."}</p>
            <button class="rb-next" style="display:block" id="restartQuiz">
                Try Again
            </button>
        `;

        document.getElementById("restartQuiz").addEventListener("click", function() {
            currentQuestion = 0;
            score = 0;
            showQuestion();
        });
    }

    showQuestion();
});
