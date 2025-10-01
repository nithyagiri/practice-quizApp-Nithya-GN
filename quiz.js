//DOM elements
const questionEl = document.getElementById("question");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const choiceButtons = document.querySelectorAll(".choice-btn");

let current = 0;

//Questios and answers options for the quiz
const questions = [
    {
        text: "Q1. HTML stands for __________",
        choices: ["HyperText Markup Language", "HyperText Machine Language", "HyperText Marking Language", "HighText Marking Language"],
        correctIndex: 0
    },
    {
        text: "Q2. Which of the following tag is used for inserting the largest heading in HTML?",
        choices: ["<head>", "<h1>", "<h2>", "<header>"],
        correctIndex: 1
    },
    {
        text: "Q3. In which part of the HTML metadata is contained?",
        choices: ["body tag", "title tag", "html tag", "head tag"],
        correctIndex: 3
    },
    {
        text: "Q4. Which tag is used to insert an image in HTML?",
        choices: ["<img>", "<picture>", "<src>", "<image>"],
        correctIndex: 0
    }
];

// Start quiz
showQuestion();
nextBtn.addEventListener("click", handleNext);

//loading questions and ansewer
function showQuestion() {
    const loadq = questions[current];
    questionEl.textContent = loadq.text;

    choiceButtons.forEach((btn, i) => {
        btn.textContent = loadq.choices[i];
        btn.disabled = false;
        btn.classList.remove("correct", "wrong");
        btn.dataset.index = i;
        btn.onclick = selectAnswers; 
    });

    feedbackEl.textContent = "";
    nextBtn.disabled = true;
}

// Select Answer
function selectAnswers(event) {
    const selectedIndex = Number(event.target.dataset.index);
    const correctIndex = questions[current].correctIndex;

    if (selectedIndex === correctIndex) {
        event.target.classList.add("correct");
        feedbackEl.textContent = "Correct!";
    } else {
        event.target.classList.add("wrong");
        feedbackEl.textContent = "Incorrect!";
    }

    // disable all choices after selection
    choiceButtons.forEach(btn => btn.disabled = true);

    // enable Next button
    nextBtn.disabled = false;
}

// Next Question
function handleNext() {
    current++;
    if (current < questions.length) {
        showQuestion();
    } else {
        questionEl.textContent = "Thank you for completing the quiz!";
        feedbackEl.textContent = "";
        choiceButtons.forEach(btn => btn.style.display = "none");
        nextBtn.style.display = "none";
    }
}