// DOM Manager - Handles all DOM manipulation
const DOM = {
    // Screen navigation
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        const screen = document.getElementById(screenId);
        if (screen) {
            screen.classList.add('active');
            window.scrollTo(0, 0);
        }
    },

    // Render subject grid
    renderSubjects() {
        const subjects = getAllSubjects();
        const grid = document.getElementById('subjectGrid');
        grid.innerHTML = '';

        subjects.forEach(subject => {
            const card = document.createElement('div');
            card.className = 'subject-card';
            card.innerHTML = `
                <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">${subject.icon}</div>
                <h3>${subject.name}</h3>
                <p>${subject.questionCount} questions</p>
            `;
            card.addEventListener('click', () => {
                window.selectedSubject = subject.id;
                DOM.renderQuestionCountOptions(subject.questionCount);
                DOM.showScreen('questionCountScreen');
            });
            grid.appendChild(card);
        });
    },

    // Render question count options
    renderQuestionCountOptions(maxQuestions) {
        const container = document.getElementById('questionCountOptions');
        container.innerHTML = '';

        const options = [5, 10, 15, 20];
        const validOptions = options.filter(opt => opt <= maxQuestions);

        validOptions.forEach(count => {
            const option = document.createElement('div');
            option.className = 'count-option';
            option.innerHTML = `<span>${count}</span>`;
            option.addEventListener('click', () => {
                document.querySelectorAll('.count-option').forEach(o => o.classList.remove('selected'));
                option.classList.add('selected');
                window.selectedQuestionCount = count;
                document.getElementById('startQuizBtn').disabled = false;
            });
            container.appendChild(option);
        });
    },

    // Render quiz question
    renderQuestion(question, currentIndex, totalQuestions) {
        document.getElementById('quizTitle').textContent = window.currentQuiz.name || 'Quiz';
        document.getElementById('questionProgress').textContent = `Question ${currentIndex + 1} of ${totalQuestions}`;

        const questionText = document.getElementById('questionText');
        questionText.textContent = question.question;

        const optionsContainer = document.getElementById('optionsContainer');
        optionsContainer.innerHTML = '';

        question.options.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';

            const radioId = `option_${index}`;
            const isSelected = window.userAnswers[window.currentQuestionIndex] === index;

            optionDiv.innerHTML = `
                <input type="radio" id="${radioId}" name="answer" value="${index}" ${isSelected ? 'checked' : ''}>
                <label for="${radioId}">${option}</label>
            `;

            optionDiv.addEventListener('change', () => {
                window.userAnswers[window.currentQuestionIndex] = index;
                optionDiv.parentElement.querySelectorAll('.option').forEach(o => o.classList.remove('selected'));
                optionDiv.classList.add('selected');
            });

            if (isSelected) {
                optionDiv.classList.add('selected');
            }

            optionsContainer.appendChild(optionDiv);
        });

        // Update progress bar
        const progress = ((currentIndex + 1) / totalQuestions) * 100;
        document.getElementById('progressFill').style.width = progress + '%';

        // Update button states
        document.getElementById('prevBtn').disabled = currentIndex === 0;
        document.getElementById('nextBtn').disabled = currentIndex === totalQuestions - 1;
    },

    // Update timer display
    updateTimer(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        const display = `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        const timerElement = document.getElementById('timer');
        timerElement.textContent = display;

        // Change color based on time remaining
        timerElement.classList.remove('warning', 'danger');
        if (seconds <= 10) {
            timerElement.classList.add('danger');
        } else if (seconds <= 30) {
            timerElement.classList.add('warning');
        }
    },

    // Render report card
    renderReport(result) {
        document.getElementById('finalScore').textContent = result.score;
        document.getElementById('correctCount').textContent = result.correctCount;
        document.getElementById('incorrectCount').textContent = result.incorrectCount;
        document.getElementById('unansweredCount').textContent = result.unansweredCount;
        document.getElementById('accuracyPercent').textContent = result.accuracy + '%';

        // Render detailed question review
        const reportItemsContainer = document.getElementById('reportItems');
        reportItemsContainer.innerHTML = '';

        window.currentQuestions.forEach((question, index) => {
            const userAnswer = window.userAnswers[index];
            const correctAnswer = question.correct;
            const status = userAnswer === undefined || userAnswer === null ? 'unanswered' :
                          userAnswer === correctAnswer ? 'correct' : 'incorrect';

            const item = document.createElement('div');
            item.className = `report-item ${status}`;

            let statusIcon = '❌';
            let statusText = 'Unanswered';

            if (status === 'correct') {
                statusIcon = '✅';
                statusText = 'Correct';
            } else if (status === 'incorrect') {
                statusIcon = '❌';
                statusText = 'Incorrect';
            }

            item.innerHTML = `
                <div class="report-item-question">${statusIcon} Q${index + 1}: ${question.question}</div>
                <div class="report-item-answer"><strong>Status:</strong> ${statusText}</div>
                <div class="report-item-answer"><strong>Your Answer:</strong> ${userAnswer !== undefined && userAnswer !== null ? question.options[userAnswer] : 'Not answered'}</div>
                <div class="report-item-answer"><strong>Correct Answer:</strong> ${question.options[correctAnswer]}</div>
            `;

            reportItemsContainer.appendChild(item);
        });
    },

    // Render custom quiz creation form
    renderQuestionForm(questionIndex) {
        const container = document.getElementById('questionsContainer');
        const questions = window.customQuizQuestions || [];
        const question = questions[questionIndex] || {};

        const questionCard = document.createElement('div');
        questionCard.className = 'question-card';
        questionCard.id = `question-${questionIndex}`;

        questionCard.innerHTML = `
            <h4>Question ${questionIndex + 1}</h4>
            <div class="question-input-group">
                <textarea placeholder="Enter question text" id="q-text-${questionIndex}" class="input-field" rows="2">${question.question || ''}</textarea>
            </div>

            <div id="options-${questionIndex}">
                ${['Option 1', 'Option 2', 'Option 3', 'Option 4'].map((opt, i) => `
                    <div class="option-input-group">
                        <input type="text" placeholder="${opt}" id="q-opt-${questionIndex}-${i}" class="input-field" value="${question.options ? question.options[i] || '' : ''}">
                        <input type="radio" name="correct-${questionIndex}" value="${i}" id="q-correct-${questionIndex}-${i}" ${question.correct === i ? 'checked' : ''}>
                        <label for="q-correct-${questionIndex}-${i}" style="margin: 0;">Correct</label>
                    </div>
                `).join('')}
            </div>

            <button class="remove-btn" onclick="DOM.removeQuestion(${questionIndex})">Remove Question</button>
        `;

        if (questionIndex === 0) {
            container.innerHTML = '';
        }
        container.appendChild(questionCard);
    },

    // Remove question from custom quiz
    removeQuestion(questionIndex) {
        window.customQuizQuestions.splice(questionIndex, 1);
        document.getElementById('questionsContainer').innerHTML = '';
        window.customQuizQuestions.forEach((_, i) => {
            DOM.renderQuestionForm(i);
        });
    },

    // Render history screen
    renderHistory() {
        const results = Storage.getQuizResults();
        const historyList = document.getElementById('historyList');
        historyList.innerHTML = '';

        if (results.length === 0) {
            historyList.innerHTML = '<p style="text-align: center; color: #cbd5e1;">No quiz attempts yet. Start a quiz!</p>';
            return;
        }

        results.reverse().forEach(result => {
            const item = document.createElement('div');
            item.className = 'history-item';
            const date = new Date(result.completedAt).toLocaleDateString();

            item.innerHTML = `
                <div class="history-item-info">
                    <div class="history-item-title">${result.quizName}</div>
                    <div class="history-item-meta">
                        ${result.correctCount}/${result.correctCount + result.incorrectCount + result.unansweredCount} correct • ${date}
                    </div>
                </div>
                <div class="history-item-score">${result.score}</div>
            `;

            historyList.appendChild(item);
        });
    },

    // Show notification
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    },

    // Format time display
    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
};
