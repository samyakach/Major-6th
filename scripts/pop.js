
document.addEventListener("DOMContentLoaded", function () {

    const style = document.createElement("style");
    style.textContent = `
        body {
            font-family: Arial, sans-serif;
            background: #f4e8f5;
            margin: 0;
        }

        .pop-container {
            max-width: 700px;
            margin: 50px auto;
            padding: 30px;
            background: white;
            border-radius: 15px;
            text-align: center;
            box-shadow: 0 4px 12px rgba(0,0,0,0.12);
        }

        .pop-container h1 {
            color: #9b399e;
        }

        .pop-question {
            font-size: 21px;
            margin: 25px 0;
        }

        .pop-answers button, .pop-next {
            display: block;
            width: 100%;
            padding: 13px;
            margin: 10px 0;
            border: none;
            border-radius: 8px;
            background: #ead5ed;
            cursor: pointer;
            font-size: 16px;
        }

        .pop-answers button:hover {
            background: #d8b1df;
        }

        .pop-answers button:disabled {
            cursor: default;
        }

        .pop-next {
            background: #9b399e;
            color: white;
            display: none;
        }

        .pop-feedback {
            font-weight: bold;
            margin: 20px;
        }
    `;
    document.head.appendChild(style);

    const container = document.createElement("div");
    container.className = "pop-container";
    document.body.appendChild(container);

    const questions = [
        {
            question: "Which artist released the album 1989?",
            answers: ["Taylor Swift", "Ariana Grande", "Dua Lipa", "Olivia Rodrigo"],
            correct: 0
        },
        {
            question: "Which artist is known as the King of Pop?",
            answers: ["Bruno Mars", "Michael Jackson", "Justin Bieber", "The Weeknd"],
            correct: 1
        },
        {
            question: "Which singer released the song Bad Romance?",
            answers: ["Lady Gaga", "Beyonce", "Rihanna", "Katy Perry"],
            correct: 0
        },
        {
            question: "Which artist released the album Sour?",
            answers: ["Billie Eilish", "Sabrina Carpenter", "Olivia Rodrigo", "Adele"],
            correct: 2
        },
        {
            question: "Which group released the song Dynamite?",
            answers: ["BLACKPINK", "BTS", "One Direction", "Coldplay"],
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
            <h1>Pop Music Quiz</h1>
            <p>Question ${currentQuestion + 1} of ${questions.length}</p>
            <div class="pop-question">${q.question}</div>
            <div class="pop-answers"></div>
            <p class="pop-feedback"></p>
            <button class="pop-next">Next Question</button>
        `;

        const answerArea = container.querySelector(".pop-answers");
        const feedback = container.querySelector(".pop-feedback");
        const nextButton = container.querySelector(".pop-next");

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
                ? "Perfect score! You know your pop music!"
                : "Nice try! Keep exploring pop music."}</p>
            <button class="pop-next" style="display:block" id="restartQuiz">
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
