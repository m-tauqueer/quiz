// Main Quiz Application Logic
let quizState = {
    isRunning: false,
    currentQuestionIndex: 0,
    timer: null,
    startTime: null,
    totalTime: 0
};

// Global variables
window.currentQuiz = null;
window.currentQuestions = [];
window.userAnswers = [];
window.currentQuestionIndex = 0;
window.customQuizQuestions = [];
window.selectedSubject = null;
window.selectedQuestionCount = null;

// Initialize app on load
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    DOM.renderSubjects();
});

// Initialize all event listeners
function initializeEventListeners() {
    // Home screen buttons
    document.getElementById('preBuiltBtn').addEventListener('click', () => {
        DOM.showScreen('quizSelectionScreen');
    });

    document.getElementById('createBtn').addEventListener('click', () => {
        window.customQuizQuestions = [];
        DOM.renderQuestionForm(0);
        DOM.showScreen('createQuizScreen');
    });

    // Back buttons
    document.getElementById('backFromSelection').addEventListener('click', () => DOM.showScreen('homeScreen'));
    document.getElementById('backFromCount').addEventListener('click', () => DOM.showScreen('quizSelectionScreen'));
    document.getElementById('backFromCreate').addEventListener('click', () => DOM.showScreen('homeScreen'));
    document.getElementById('backFromSettings').addEventListener('click', () => DOM.showScreen('homeScreen'));
    document.getElementById('backFromHistory').addEventListener('click', () => DOM.showScreen('homeScreen'));

    // Navigation buttons
    document.getElementById('historyBtn').addEventListener('click', () => {
        DOM.renderHistory();
        DOM.showScreen('historyScreen');
    });

    document.getElementById('settingsBtn').addEventListener('click', () => {
        const settings = Storage.getSettings();
        document.getElementById('timePerQuestion').value = settings.timePerQuestion;
        document.getElementById('totalTime').value = settings.totalTime;
        updateSettingsDisplay();
        DOM.showScreen('settingsScreen');
    });

    // Settings
    document.getElementById('timePerQuestion').addEventListener('change', updateSettingsDisplay);
    document.getElementById('totalTime').addEventListener('change', updateSettingsDisplay);

    document.getElementById('applySettingsBtn').addEventListener('click', () => {
        const settings = {
            timePerQuestion: parseInt(document.getElementById('timePerQuestion').value),
            totalTime: parseInt(document.getElementById('totalTime').value)
        };
        Storage.saveSettings(settings);
        DOM.showNotification('Settings saved successfully!', 'success');
        DOM.showScreen('homeScreen');
    });

    // Start quiz button
    document.getElementById('startQuizBtn').addEventListener('click', startPrebuiltQuiz);

    // Create custom quiz
    document.getElementById('addQuestionBtn').addEventListener('click', () => {
        window.customQuizQuestions.push({ question: '', options: ['', '', '', ''], correct: 0 });
        DOM.renderQuestionForm(window.customQuizQuestions.length - 1);
    });

    document.getElementById('saveCustomQuizBtn').addEventListener('click', saveAndStartCustomQuiz);

    // Quiz navigation
    document.getElementById('prevBtn').addEventListener('click', previousQuestion);
    document.getElementById('nextBtn').addEventListener('click', nextQuestion);
    document.getElementById('submitAnswerBtn').addEventListener('click', submitAnswer);
    document.getElementById('submitQuizBtn').addEventListener('click', submitQuiz);

    // Report actions
    document.getElementById('retakeBtn').addEventListener('click', () => {
        startPrebuiltQuiz();
    });

    document.getElementById('homeBtn').addEventListener('click', () => {
        DOM.showScreen('homeScreen');
    });

    document.getElementById('clearHistoryBtn').addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all quiz history?')) {
            Storage.clearAllHistory();
            DOM.renderHistory();
            DOM.showNotification('History cleared!', 'success');
        }
    });
}

// Update settings display
function updateSettingsDisplay() {
    const timePerQ = document.getElementById('timePerQuestion').value;
    const totalTime = document.getElementById('totalTime').value;
    document.getElementById('timeDisplay').textContent = timePerQ + ' seconds';
    document.getElementById('totalTimeDisplay').textContent = totalTime + ' minutes';
}

// Start prebuilt quiz
function startPrebuiltQuiz() {
    const subject = QUESTION_BANK[window.selectedSubject];
    const questions = getRandomQuestions(window.selectedSubject, window.selectedQuestionCount);
    
    window.currentQuiz = {
        id: window.selectedSubject,
        name: subject.name,
        type: 'prebuilt',
        questionCount: questions.length
    };

    window.currentQuestions = questions;
    window.userAnswers = new Array(questions.length).fill(null);
    window.currentQuestionIndex = 0;

    const settings = Storage.getSettings();
    quizState.totalTime = settings.totalTime * 60; // Convert to seconds
    quizState.startTime = Date.now();
    quizState.isRunning = true;

    DOM.renderQuestion(questions[0], 0, questions.length);
    DOM.showScreen('quizScreen');
    startTimer();
}

// Save and start custom quiz
function saveAndStartCustomQuiz() {
    const quizName = document.getElementById('quizName').value.trim();

    if (!quizName) {
        DOM.showNotification('Please enter a quiz name!', 'error');
        return;
    }

    if (window.customQuizQuestions.length === 0 || window.customQuizQuestions.length > 20) {
        DOM.showNotification('Please add 1-20 questions to your quiz!', 'error');
        return;
    }

    // Collect questions from form
    const questions = [];
    window.customQuizQuestions.forEach((_, index) => {
        const questionText = document.getElementById(`q-text-${index}`).value.trim();
        const options = [];
        let correctIndex = -1;

        for (let i = 0; i < 4; i++) {
            const optionText = document.getElementById(`q-opt-${index}-${i}`).value.trim();
            const isCorrect = document.querySelector(`input[name="correct-${index}"]:checked`);
            
            if (!optionText) {
                DOM.showNotification(`Please fill all options for Question ${index + 1}!`, 'error');
                throw new Error('Incomplete question');
            }

            options.push(optionText);

            if (isCorrect && parseInt(isCorrect.value) === i) {
                correctIndex = i;
            }
        }

        if (correctIndex === -1) {
            DOM.showNotification(`Please select correct answer for Question ${index + 1}!`, 'error');
            throw new Error('No correct answer selected');
        }

        if (!questionText) {
            DOM.showNotification(`Please enter question text for Question ${index + 1}!`, 'error');
            throw new Error('No question text');
        }

        questions.push({
            id: index,
            question: questionText,
            options: options,
            correct: correctIndex
        });
    });

    // Save custom quiz
    const savedQuiz = Storage.saveCustomQuiz({
        name: quizName,
        questions: questions
    });

    // Start the custom quiz
    window.currentQuiz = {
        id: savedQuiz.id,
        name: quizName,
        type: 'custom',
        questionCount: questions.length
    };

    window.currentQuestions = questions;
    window.userAnswers = new Array(questions.length).fill(null);
    window.currentQuestionIndex = 0;

    const settings = Storage.getSettings();
    quizState.totalTime = settings.totalTime * 60;
    quizState.startTime = Date.now();
    quizState.isRunning = true;

    DOM.renderQuestion(questions[0], 0, questions.length);
    DOM.showScreen('quizScreen');
    startTimer();
}

// Quiz navigation functions
function previousQuestion() {
    if (window.currentQuestionIndex > 0) {
        window.currentQuestionIndex--;
        DOM.renderQuestion(window.currentQuestions[window.currentQuestionIndex], window.currentQuestionIndex, window.currentQuestions.length);
    }
}

function nextQuestion() {
    if (window.currentQuestionIndex < window.currentQuestions.length - 1) {
        window.currentQuestionIndex++;
        DOM.renderQuestion(window.currentQuestions[window.currentQuestionIndex], window.currentQuestionIndex, window.currentQuestions.length);
    }
}

function submitAnswer() {
    DOM.showNotification('Answer submitted! ✓', 'success');
    if (window.currentQuestionIndex < window.currentQuestions.length - 1) {
        setTimeout(() => nextQuestion(), 500);
    }
}

// Submit quiz
function submitQuiz() {
    if (confirm('Are you sure you want to submit the quiz? You cannot change answers after submission.')) {
        const timeUsed = Math.floor((Date.now() - quizState.startTime) / 1000);
        const settings = Storage.getSettings();

        // Calculate score
        const scoreResult = Scoring.calculateScore(
            window.userAnswers,
            window.currentQuestions,
            timeUsed,
            settings
        );

        // Save result
        const result = {
            quizId: window.currentQuiz.id,
            quizName: window.currentQuiz.name,
            quizType: window.currentQuiz.type,
            score: scoreResult.score,
            correctCount: scoreResult.correctCount,
            incorrectCount: scoreResult.incorrectCount,
            unansweredCount: scoreResult.unansweredCount,
            accuracy: scoreResult.accuracy,
            timeUsed: scoreResult.timeUsed,
            totalTime: scoreResult.totalTime
        };

        Storage.saveQuizResult(result);

        // Stop timer
        clearInterval(quizState.timer);
        quizState.isRunning = false;

        // Show report
        DOM.renderReport(result);
        DOM.showScreen('reportScreen');
    }
}

// Timer function
function startTimer() {
    let timeRemaining = quizState.totalTime;
    DOM.updateTimer(timeRemaining);

    quizState.timer = setInterval(() => {
        timeRemaining--;
        DOM.updateTimer(timeRemaining);

        if (timeRemaining <= 0) {
            clearInterval(quizState.timer);
            DOM.showNotification('Time is up! Quiz will be submitted.', 'error');
            setTimeout(submitQuiz, 2000);
        }
    }, 1000);
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (!quizState.isRunning) return;

    if (e.key === 'ArrowLeft') previousQuestion();
    if (e.key === 'ArrowRight') nextQuestion();
});

console.log('Quiz Master App Initialized ✓');
