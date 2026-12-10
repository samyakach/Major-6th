
document.addEventListener("DOMContentLoaded", function () {

    const style = document.createElement("style");
    style.textContent = `
        body {
            font-family: Arial, sans-serif;
            background: #e9e9e9;
            margin: 0;
        }

        .terror-container {
            max-width: 700px;
            margin: 50px auto;
            padding: 30px;
            background: #191919;
            color: white;
            border-radius: 15px;
            text-align: center;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        }

        .terror-container h1 {
            color: #b94b4b;
        }

        .terror-question {
            font-size: 21px;
            margin: 25px 0;
        }

        .terror-answers button, .terror-next {
            display: block;
            width: 100%;
            padding: 13px;
            margin: 10px 0;
            border: none;
            border-radius: 8px;
            background: #393939;
            color: white;
            cursor: pointer;
            font-size: 16px;
        }

        .terror-answers button:hover {
            background: #595959;
        }

        .terror-answers button:disabled {
            cursor: default;
        }

        .terror-next {
            background: #9b3030;
            display: none;
        }

        .terror-feedback {
            font-weight: bold;
            margin: 20px;
        }
    `;
    document.head.appendChild(style);

    const container = document.createElement("div");
    container.className = "terror-container";
    document.body.appendChild(container);

    const questions = [
        {
            question: "Which collective pioneered Terror Plugg?",
            answers: ["Slime Krew", "Odd Future", "Brockhampton", "Drain Gang"],
            correct: 0
        },
        {
            question: "Around what year did Terror Plugg emerge?",
            answers: ["2015", "2018", "2023", "2026"],
            correct: 2
        },
        {
            question: "Which artist is associated with Terror Plugg?",
            answers: ["Boolymon", "Drake", "Ed Sheeran", "Post Malone"],
            correct: 0
        },
        {
            question: "What is the name of the bass sound mentioned in your page?",
            answers: ["808 Kaveman", "Kaveman 808", "Deep Bass 900", "Slime Bass"],
            correct: 1
        },
        {
            question: "Which of these artists is listed on your Terror Plugg page?",
            answers: ["Hollowtiphero", "Taylor Swift", "Bruno Mars", "Adele"],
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
            <h1>Terror Plugg Quiz</h1>
            <p>Question ${currentQuestion + 1} of ${questions.length}</p>
            <div class="terror-question">${q.question}</div>
            <div class="terror-answers"></div>
            <p class="terror-feedback"></p>
            <button class="terror-next">Next Question</button>
        `;

        const answerArea = container.querySelector(".terror-answers");
        const feedback = container.querySelector(".terror-feedback");
        const nextButton = container.querySelector(".terror-next");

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
                ? "Perfect score! You know your Terror Plugg!"
                : "Nice try! Keep exploring Terror Plugg."}</p>
            <button class="terror-next" style="display:block" id="restartQuiz">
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
