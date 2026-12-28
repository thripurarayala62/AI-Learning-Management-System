
let enrolled = JSON.parse(localStorage.getItem("enrolled")) || [];
let completed = JSON.parse(localStorage.getItem("completed")) || [];
let latestScore = Number(localStorage.getItem("latestScore")) || 0;

function saveData() {
    localStorage.setItem("enrolled", JSON.stringify(enrolled));
    localStorage.setItem("completed", JSON.stringify(completed));
    localStorage.setItem("latestScore", latestScore);
}

function updateDashboard() {
    document.getElementById("totalCourses").innerText = enrolled.length;
    document.getElementById("completedCourses").innerText = completed.length;
    document.getElementById("quizScore").innerText = latestScore;
}

function enrollCourse(course) {
    if (enrolled.includes(course)) {
        alert("You are already enrolled!");
        return;
    }

    enrolled.push(course);
    saveData();
    updateDashboard();
    alert("Successfully enrolled in " + course);
}

function completeCourse(course) {
    if (!enrolled.includes(course)) {
        alert("Please enroll in this course first!");
        return;
    }

    if (completed.includes(course)) {
        alert("Course already completed!");
        return;
    }

    completed.push(course);
    saveData();
    updateDashboard();
    alert("Course marked as completed!");
}

function searchCourses() {
    const search = document.getElementById("search")
        .value.toLowerCase();

    document.querySelectorAll(".course-card").forEach(card => {
        card.style.display =
            card.innerText.toLowerCase().includes(search)
            ? "block" : "none";
    });
}

const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used for web styling?",
        options: ["Java", "CSS", "Python", "SQL"],
        answer: 1
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["int", "define", "let", "class"],
        answer: 2
    },
    {
        question: "Which language is known for database queries?",
        options: ["HTML", "SQL", "CSS", "XML"],
        answer: 1
    }
];

let current = 0;
let score = 0;
let selected = null;
let quizStarted = false;

function nextQuestion() {
    if (!quizStarted) {
        quizStarted = true;
        current = 0;
        score = 0;
        showQuestion();
        return;
    }

    if (selected === null) {
        alert("Please select an answer!");
        return;
    }

    if (selected === questions[current].answer) {
        score++;
    }

    current++;

    if (current >= questions.length) {
        finishQuiz();
    } else {
        showQuestion();
    }
}

function showQuestion() {
    selected = null;

    const q = questions[current];

    document.getElementById("question").innerText =
        (current + 1) + ". " + q.question;

    const options = document.getElementById("options");
    options.innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.innerText = option;

        button.onclick = function() {
            selected = index;

            document.querySelectorAll("#options button")
                .forEach(btn => btn.classList.remove("selected"));

            button.classList.add("selected");
        };

        options.appendChild(button);
    });

    document.getElementById("nextBtn").innerText =
        current === questions.length - 1
        ? "Finish Quiz" : "Next Question";

    document.getElementById("quizResult").innerText = "";
}

function finishQuiz() {
    const percentage = Math.round(
        (score / questions.length) * 100
    );

    latestScore = percentage;
    saveData();
    updateDashboard();

    document.getElementById("question").innerText =
        "Quiz Completed! 🎉";

    document.getElementById("options").innerHTML = "";

    document.getElementById("quizResult").innerText =
        "Your Score: " + score + "/" + questions.length +
        " (" + percentage + "%)";

    document.getElementById("nextBtn").innerText =
        "Restart Quiz";

    quizStarted = false;
}

// Initial dashboard
updateDashboard();
