// Scoring System - Calculates quiz scores and performance metrics
const Scoring = {
    // Calculate score based on answers, time, and settings
    calculateScore(answers, questions, timeUsed, settings) {
        const totalQuestions = questions.length;
        let correctCount = 0;
        let incorrectCount = 0;
        let unansweredCount = 0;

        // Count correct and incorrect answers
        questions.forEach((question, index) => {
            if (!answers[index] && answers[index] !== 0) {
                unansweredCount++;
            } else if (answers[index] === question.correct) {
                correctCount++;
            } else {
                incorrectCount++;
            }
        });

        // Base score: (Correct / Total) * 100
        const baseScore = (correctCount / totalQuestions) * 100;

        // Time bonus: 50% extra if answered faster
        const totalTimeAllowed = settings.totalTime * 60; // Convert minutes to seconds
        const timeRemaining = Math.max(0, totalTimeAllowed - timeUsed);
        const timeBonus = (timeRemaining / totalTimeAllowed) * 50;

        // Final score: base + bonus (capped at 100)
        const finalScore = Math.min(100, baseScore + timeBonus);

        return {
            score: Math.round(finalScore),
            correctCount,
            incorrectCount,
            unansweredCount,
            accuracy: ((correctCount / totalQuestions) * 100).toFixed(2),
            baseScore: Math.round(baseScore),
            timeBonus: Math.round(timeBonus),
            timeUsed,
            totalTime: totalTimeAllowed
        };
    },

    // Evaluate individual answer
    evaluateAnswer(userAnswer, correctAnswer) {
        if (userAnswer === null || userAnswer === undefined) {
            return 'unanswered';
        }
        return userAnswer === correctAnswer ? 'correct' : 'incorrect';
    },

    // Get performance level based on score
    getPerformanceLevel(score) {
        if (score >= 90) return { level: 'Excellent', emoji: '🌟', color: '#10b981' };
        if (score >= 75) return { level: 'Good', emoji: '👍', color: '#3b82f6' };
        if (score >= 60) return { level: 'Average', emoji: '📌', color: '#f59e0b' };
        if (score >= 40) return { level: 'Below Average', emoji: '⚠️', color: '#f97316' };
        return { level: 'Poor', emoji: '❌', color: '#ef4444' };
    },

    // Generate detailed performance analysis
    getPerformanceAnalysis(score, correctCount, totalCount, timeUsed, settings) {
        const accuracy = (correctCount / totalCount) * 100;
        const timePerQuestion = timeUsed / totalCount;
        const avgTimePerQuestion = (settings.totalTime * 60) / totalCount;

        let analysis = [];

        if (accuracy >= 80) {
            analysis.push("Outstanding accuracy! You have a strong grasp of the material.");
        } else if (accuracy >= 60) {
            analysis.push("Good performance. Review topics where you struggled.");
        } else {
            analysis.push("Consider reviewing the material more thoroughly.");
        }

        if (timePerQuestion < avgTimePerQuestion) {
            analysis.push("Great pace! You answered questions efficiently.");
        } else {
            analysis.push("Take more time to think through complex questions.");
        }

        return analysis;
    },

    // Rank performance
    getRank(score, totalAttempts = 1) {
        if (totalAttempts < 5) return 'Beginner';
        if (score >= 80) return 'Expert';
        if (score >= 60) return 'Intermediate';
        if (score >= 40) return 'Novice';
        return 'Learner';
    }
};
