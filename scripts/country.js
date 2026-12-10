
document.addEventListener("DOMContentLoaded", function () {

    const style = document.createElement("style");
    style.textContent = `
        body {
            font-family: Arial, sans-serif;
            background: #f5eee4;
            margin: 0;
        }

        .country-container {
            max-width: 700px;
            margin: 50px auto;
            padding: 30px;
            background: white;
            border-radius: 15px;
            text-align: center;
            box-shadow: 0 4px 12px rgba(0,0,0,0.12);
        }

        .country-container h1 {
            color: #9b6535;
        }

        .country-question {
            font-size: 21px;
            margin: 25px 0;
        }

        .country-answers button, .country-next {
            display: block;
            width: 100%;
            padding: 13px;
            margin: 10px 0;
            border: none;
            border-radius: 8px;
            background: #ead8c3;
            cursor: pointer;
            font-size: 16px;
        }

        .country-answers button:hover {
            background: #d8bd9d;
        }

        .country-answers button:disabled {
            cursor: default;
        }

        .country-next {
            background: #9b6535;
            color: white;
            display: none;
        }

        .country-feedback {
            font-weight: bold;
            margin: 20px;
        }
    `;
    document.head.appendChild(style);

    const container = document.createElement("div");
    container.className = "country-container";
    document.body.appendChild(container);

    const questions = [
        {
            question: "Which instrument is strongly associated with traditional country music?",
            answers: ["Electric piano", "Banjo", "Saxophone", "Synthesizer"],
            correct: 1
        },
        {
            question: "Which artist released the song Before He Cheats?",
            answers: ["Taylor Swift", "Ella Langley", "Carrie Underwood", "Dolly Parton"],
            correct: 2
        },
        {
            question: "Which artist is known for the album Traveller?",
            answers: ["Chris Stapleton", "Luke Bryan", "Morgan Wallen", "Blake Shelton"],
            correct: 0
        },
        {
            question: "Which artist released the album Fearless?",
            answers: ["Carrie Underwood", "Ella Langley", "Stella Lefty", "Taylor Swift"],
            correct: 3
        },
        {
            question: "Which musical traditions influenced the development of country music?",
            answers: ["Only electronic music", "English, Scots-Irish, and African American traditions", "Only classical music", "Only jazz"],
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
            <h1>Country Music Quiz</h1>
            <p>Question ${currentQuestion + 1} of ${questions.length}</p>
            <div class="country-question">${q.question}</div>
            <div class="country-answers"></div>
            <p class="country-feedback"></p>
            <button class="country-next">Next Question</button>
        `;

        const answerArea = container.querySelector(".country-answers");
        const feedback = container.querySelector(".country-feedback");
        const nextButton = container.querySelector(".country-next");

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
                ? "Perfect score! You know your country music!"
                : "Nice try! Keep exploring country music."}</p>
            <button class="country-next" style="display:block" id="restartQuiz">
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
