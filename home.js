const questions = [
    {
        question: "A flashing red traffic light means you should:",
        choices: [
            "Slow down and go through carefully",
            "Stop completely, then go when it's safe",
            "Stop and wait for the light to turn green",
            "Yield only to pedestrians"
        ],
        answer: 1,
        why: "Treat a flashing red light exactly like a stop sign."
    },
    {
        question: "A school bus stops ahead with red lights flashing on a two-lane road. You must:",
        choices: [
            "Pass slowly on the left",
            "Stop only if you're behind the bus",
            "Stop, no matter which direction you're going",
            "Honk and keep going"
        ],
        answer: 2,
        why: "On an undivided road, traffic both ways stops until the lights go off."
    },
    {
        question: "A solid yellow line on your side of the center line means:",
        choices: [
            "You can pass when the road is clear",
            "The lane is for turning only",
            "The road ahead is one-way",
            "You can't pass"
        ],
        answer: 3,
        why: "A solid line on your side means no passing. A broken line means you can if it's clear."
    }
];

let current = 0;

const questionText = document.getElementById("sample-question");
const choicesBox = document.getElementById("sample-choices");
const whyText = document.getElementById("sample-why");
const nextButton = document.getElementById("sample-next");
const countText = document.getElementById("sample-count");

function showQuestion() {
    const q = questions[current];

    questionText.textContent = q.question;
    countText.textContent = `${current + 1} / ${questions.length}`;
    whyText.textContent = "";
    whyText.classList.remove("show");
    nextButton.hidden = true;
    choicesBox.innerHTML = "";

    q.choices.forEach((choice, i) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "choice";
        button.textContent = choice;
        button.style.animationDelay = `${i * 60}ms`;
        button.addEventListener("click", () => pick(i));
        choicesBox.append(button);
    });
}

function pick(i) {
    const q = questions[current];
    const buttons = choicesBox.querySelectorAll(".choice");

    buttons.forEach((button) => {
        button.disabled = true;
    });
    buttons[q.answer].classList.add("right");

    if (i !== q.answer) {
        buttons[i].classList.add("wrong");
        whyText.textContent = "Not quite. " + q.why;
    } else {
        whyText.textContent = "Nice. " + q.why;
    }

    whyText.classList.add("show");
    nextButton.textContent = current === questions.length - 1 ? "Start over" : "Next question";
    nextButton.hidden = false;
}

nextButton.addEventListener("click", () => {
    current = (current + 1) % questions.length;
    showQuestion();
});

showQuestion();

const grid = document.getElementById("state-grid");

Object.keys(states).forEach((code) => {
    const state = getState(code);
    const link = document.createElement("a");

    link.href = "signup.html";
    link.className = "state";
    link.innerHTML = `<strong>${code}</strong><span class="state-name"></span><span class="state-info"></span>`;
    link.querySelector(".state-name").textContent = state.name;
    link.querySelector(".state-info").textContent = `${state.questions} questions · ${state.passMark}% to pass`;
    grid.append(link);
});

const extra = document.createElement("a");
extra.href = "signup.html";
extra.className = "state-extra";
extra.innerHTML = "<strong>Haven't picked a state yet?</strong><span>Start with the 15 question general rules quiz. It works everywhere.</span>";
grid.append(extra);

const watched = document.querySelectorAll(".step, .panel, .state-grid");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("seen");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

watched.forEach((el) => observer.observe(el));
