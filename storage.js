// Storage Manager - Handles localStorage operations
const Storage = {
    // Store custom quizzes
    saveCustomQuiz(quiz) {
        const quizzes = this.getCustomQuizzes();
        quiz.id = 'custom_' + Date.now();
        quiz.type = 'custom';
        quiz.createdAt = new Date().toISOString();
        quizzes.push(quiz);
        localStorage.setItem('customQuizzes', JSON.stringify(quizzes));
        return quiz;
    },

    // Get all custom quizzes
    getCustomQuizzes() {
        const quizzes = localStorage.getItem('customQuizzes');
        return quizzes ? JSON.parse(quizzes) : [];
    },

    // Save quiz attempt/result
    saveQuizResult(result) {
        const results = this.getQuizResults();
        result.id = 'result_' + Date.now();
        result.completedAt = new Date().toISOString();
        results.push(result);
        localStorage.setItem('quizResults', JSON.stringify(results));
        return result;
    },

    // Get all quiz results
    getQuizResults() {
        const results = localStorage.getItem('quizResults');
        return results ? JSON.parse(results) : [];
    },

    // Get results for a specific quiz
    getResultsByQuiz(quizId) {
        const results = this.getQuizResults();
        return results.filter(r => r.quizId === quizId);
    },

    // Save quiz settings
    saveSettings(settings) {
        localStorage.setItem('quizSettings', JSON.stringify(settings));
    },

    // Get quiz settings
    getSettings() {
        const settings = localStorage.getItem('quizSettings');
        return settings ? JSON.parse(settings) : {
            timePerQuestion: 30,
            totalTime: 10
        };
    },

    // Clear all history
    clearAllHistory() {
        localStorage.removeItem('quizResults');
    },

    // Clear specific quiz results
    clearQuizResults(quizId) {
        const results = this.getQuizResults();
        const filtered = results.filter(r => r.quizId !== quizId);
        localStorage.setItem('quizResults', JSON.stringify(filtered));
    },

    // Delete custom quiz
    deleteCustomQuiz(quizId) {
        const quizzes = this.getCustomQuizzes();
        const filtered = quizzes.filter(q => q.id !== quizId);
        localStorage.setItem('customQuizzes', JSON.stringify(filtered));
        // Also clear results for this quiz
        this.clearQuizResults(quizId);
    },

    // Save partial quiz progress
    saveProgressQuiz(quizState) {
        localStorage.setItem('currentQuizProgress', JSON.stringify(quizState));
    },

    // Get partial quiz progress
    getProgressQuiz() {
        const progress = localStorage.getItem('currentQuizProgress');
        return progress ? JSON.parse(progress) : null;
    },

    // Clear progress
    clearProgress() {
        localStorage.removeItem('currentQuizProgress');
    },

    // Statistics
    getStatistics() {
        const results = this.getQuizResults();
        const total = results.length;
        const avgScore = total > 0 ? (results.reduce((sum, r) => sum + r.score, 0) / total).toFixed(2) : 0;
        const bestScore = total > 0 ? Math.max(...results.map(r => r.score)) : 0;
        const worstScore = total > 0 ? Math.min(...results.map(r => r.score)) : 0;

        return {
            totalAttempts: total,
            averageScore: avgScore,
            bestScore: bestScore,
            worstScore: worstScore
        };
    }
};
