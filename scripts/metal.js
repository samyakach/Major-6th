
document.addEventListener("DOMContentLoaded", function () {

    const style = document.createElement("style");
    style.textContent = `
        body {
            font-family: Arial, sans-serif;
            background: #e5e5e5;
            margin: 0;
        }

        .metal-container {
            max-width: 700px;
            margin: 50px auto;
            padding: 30px;
            background: #222;
            color: white;
            border-radius: 15px;
            text-align: center;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        }

        .metal-container h1 {
            color: #e34b4b;
        }

        .metal-question {
            font-size: 21px;
            margin: 25px 0;
        }

        .metal-answers button, .metal-next {
            display: block;
            width: 100%;
            padding: 13px;
            margin: 10px 0;
            border: none;
            border-radius: 8px;
            background: #444;
            color: white;
            cursor: pointer;
            font-size: 16px;
        }

        .metal-answers button:hover {
            background: #666;
        }

        .metal-answers button:disabled {
            cursor: default;
        }

        .metal-next {
            background: #b52e2e;
            display: none;
        }

        .metal-feedback {
            font-weight: bold;
            margin: 20px;
        }
    `;
    document.head.appendChild(style);

    const container = document.createElement("div");
    container.className = "metal-container";
    document.body.appendChild(container);

    const questions = [
        {
            question: "Which band released the album The Number of the Beast?",
            answers: ["Pantera", "Iron Maiden", "Metallica", "Meshuggah"],
            correct: 1
        },
        {
            question: "Which genre is Dream Theater especially known for?",
            answers: ["Pop Metal", "Progressive Metal", "Black Metal", "Thrash Metal"],
            correct: 1
        },
        {
            question: "Which band is known for groove metal?",
            answers: ["Pantera", "ABBA", "Nirvana", "Coldplay"],
            correct: 0
        },
        {
            question: "Which band is known for complex rhythms and unusual time signatures?",
            answers: ["Sevendust", "Iron Maiden", "Meshuggah", "Queen"],
            correct: 2
        },
        {
            question: "What is a common feature of heavy metal music?",
            answers: ["Distorted guitar riffs", "Only acoustic instruments", "No drums", "Spoken dialogue only"],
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
            <h1>Metal Music Quiz</h1>
            <p>Question ${currentQuestion + 1} of ${questions.length}</p>
            <div class="metal-question">${q.question}</div>
            <div class="metal-answers"></div>
            <p class="metal-feedback"></p>
            <button class="metal-next">Next Question</button>
        `;

        const answerArea = container.querySelector(".metal-answers");
        const feedback = container.querySelector(".metal-feedback");
        const nextButton = container.querySelector(".metal-next");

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
                ? "Perfect score! You know your metal music!"
                : "Nice try! Keep exploring metal music."}</p>
            <button class="metal-next" style="display:block" id="restartQuiz">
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
