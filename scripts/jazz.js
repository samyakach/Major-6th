
document.addEventListener("DOMContentLoaded", function () {

    const style = document.createElement("style");
    style.textContent = `
        body {
            font-family: Arial, sans-serif;
            background: #f5eee2;
            margin: 0;
        }

        .jazz-container {
            max-width: 700px;
            margin: 50px auto;
            padding: 30px;
            background: #30251d;
            color: white;
            border-radius: 15px;
            text-align: center;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }

        .jazz-container h1 {
            color: #d6a85c;
        }

        .jazz-question {
            font-size: 21px;
            margin: 25px 0;
        }

        .jazz-answers button, .jazz-next {
            display: block;
            width: 100%;
            padding: 13px;
            margin: 10px 0;
            border: none;
            border-radius: 8px;
            background: #66503a;
            color: white;
            cursor: pointer;
            font-size: 16px;
        }

        .jazz-answers button:hover {
            background: #947348;
        }

        .jazz-answers button:disabled {
            cursor: default;
        }

        .jazz-next {
            background: #b48745;
            display: none;
        }

        .jazz-feedback {
            font-weight: bold;
            margin: 20px;
        }
    `;
    document.head.appendChild(style);

    const container = document.createElement("div");
    container.className = "jazz-container";
    document.body.appendChild(container);

    const questions = [
        {
            question: "Where did jazz originate?",
            answers: ["New York", "New Orleans", "Chicago", "Los Angeles"],
            correct: 1
        },
        {
            question: "Which artist was known as the First Lady of Song?",
            answers: ["Ella Fitzgerald", "Billie Holiday", "Aretha Franklin", "Nina Simone"],
            correct: 0
        },
        {
            question: "Which instrument is John Coltrane famous for playing?",
            answers: ["Piano", "Trumpet", "Saxophone", "Guitar"],
            correct: 2
        },
        {
            question: "What is improvisation in jazz?",
            answers: ["Playing without planning every note", "Repeating one song", "Using only drums", "Recording music"],
            correct: 0
        },
        {
            question: "Which musician was a famous jazz pianist and composer?",
            answers: ["Duke Ellington", "Jimi Hendrix", "Elvis Presley", "Kurt Cobain"],
            correct: 0
        }
    ];

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    function showQuestion() {
        answered = false;
        const q = questions[currentQuestion];

        container.innerHTML = `
            <h1>Jazz Music Quiz</h1>
            <p>Question ${currentQuestion + 1} of ${questions.length}</p>
            <div class="jazz-question">${q.question}</div>
            <div class="jazz-answers"></div>
            <p class="jazz-feedback"></p>
            <button class="jazz-next">Next Question</button>
        `;

        const answerArea = container.querySelector(".jazz-answers");
        const feedback = container.querySelector(".jazz-feedback");
        const nextButton = container.querySelector(".jazz-next");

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
                ? "Perfect score! You know your jazz!"
                : "Nice try! Keep exploring jazz music."}</p>
            <button class="jazz-next" style="display:block" id="restartQuiz">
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
