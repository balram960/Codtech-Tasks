const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Home Tool Markup Language",
            "Hyperlinks and Text Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which CSS property is used to change the text color?",
        options: ["text-color", "font-color", "color", "text-style"],
        correct: 2
    },
    {
        question: "What is the correct syntax for referring to an external JavaScript file?",
        options: [
            "<script href='script.js'>",
            "<script name='script.js'>",
            "<script src='script.js'>",
            "<script file='script.js'>"
        ],
        correct: 2
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["//", "/*", "#", "<!--"],
        correct: 0
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Colorful Style Sheets",
            "Cascading Style Sheets",
            "Computer Style Sheets",
            "Creative Style Sheets"
        ],
        correct: 1
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        options: ["<css>", "<script>", "<style>", "<link>"],
        correct: 2
    },
    {
        question: "Which JavaScript method is used to write into the browser console?",
        options: ["console.log()", "print()", "write()", "display()"],
        correct: 0
    },
    {
        question: "What is the correct HTML element for the largest heading?",
        options: ["<heading>", "<h6>", "<h1>", "<head>"],
        correct: 2
    },
    {
        question: "Which operator is used to assign a value to a variable in JavaScript?",
        options: ["*", "=", "-", "x"],
        correct: 1
    },
    {
        question: "How do you create a function in JavaScript?",
        options: [
            "function = myFunction()",
            "function:myFunction()",
            "function myFunction()",
            "create myFunction()"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');
const currentEl = document.getElementById('current');
const totalEl = document.getElementById('total');
const progressEl = document.getElementById('progress');
const quizContent = document.getElementById('quiz-content');
const resultContainer = document.getElementById('result-container');
const restartBtn = document.getElementById('restart-btn');

function initQuiz() {
    totalEl.textContent = quizData.length;
    loadQuestion();
}

function loadQuestion() {
    selectedAnswer = null;
    nextBtn.disabled = true;
    
    const current = quizData[currentQuestion];
    questionEl.textContent = current.question;
    currentEl.textContent = currentQuestion + 1;
    
    const progressPercent = ((currentQuestion) / quizData.length) * 100;
    progressEl.style.width = progressPercent + '%';
    
    optionsEl.innerHTML = '';
    current.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.classList.add('option');
        optionDiv.textContent = option;
        optionDiv.addEventListener('click', () => selectOption(index, optionDiv));
        optionsEl.appendChild(optionDiv);
    });
}

function selectOption(index, optionElement) {
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    optionElement.classList.add('selected');
    selectedAnswer = index;
    nextBtn.disabled = false;
}

function checkAnswer() {
    const correct = quizData[currentQuestion].correct;
    const options = document.querySelectorAll('.option');
    
    options.forEach(opt => opt.classList.add('disabled'));
    
    if (selectedAnswer === correct) {
        options[selectedAnswer].classList.add('correct');
        score++;
    } else {
        options[selectedAnswer].classList.add('wrong');
        options[correct].classList.add('correct');
    }
}

function nextQuestion() {
    checkAnswer();
    
    setTimeout(() => {
        currentQuestion++;
        
        if (currentQuestion < quizData.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

function showResults() {
    quizContent.classList.add('hidden');
    resultContainer.classList.remove('hidden');
    
    const finalScore = document.getElementById('final-score');
    const resultMessage = document.getElementById('result-message');
    const correctCount = document.getElementById('correct-count');
    const wrongCount = document.getElementById('wrong-count');
    const accuracy = document.getElementById('accuracy');
    
    finalScore.textContent = score;
    correctCount.textContent = score;
    wrongCount.textContent = quizData.length - score;
    accuracy.textContent = Math.round((score / quizData.length) * 100);
    
    progressEl.style.width = '100%';
    
    if (score === quizData.length) {
        resultMessage.textContent = "Perfect Score! You're a JavaScript Master! 🏆";
    } else if (score >= quizData.length * 0.8) {
        resultMessage.textContent = "Excellent Work! You know your stuff! 🌟";
    } else if (score >= quizData.length * 0.6) {
        resultMessage.textContent = "Good Job! Keep practicing! 👍";
    } else {
        resultMessage.textContent = "Keep Learning! You'll get better! 💪";
    }
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    quizContent.classList.remove('hidden');
    resultContainer.classList.add('hidden');
    initQuiz();
}

nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

initQuiz();
