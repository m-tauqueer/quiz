# Quiz Master - Interactive Quiz Web Application

## 📋 Overview
A comprehensive, responsive quiz web application built with vanilla JavaScript, HTML, and CSS. Features pre-built quizzes across 6 subjects, custom quiz creation, performance tracking, and detailed analytics.

## ✨ Features

### Core Features
- ✅ **6 Pre-built Quiz Subjects**: General Knowledge, Physics, Chemistry, Mathematics, Web Development, Data Structures & Algorithms
- ✅ **25-30 Questions Per Subject**: Extensive question bank for comprehensive learning
- ✅ **Random Question Selection**: Get random questions from selected subject (5-20 questions per quiz)
- ✅ **Custom Quiz Creation**: Create personalized quizzes (1-20 questions) with MCQ format
- ✅ **Full Quiz Settings**: Configure time per question and total quiz time
- ✅ **Real-time Timer**: Countdown timer with visual warnings
- ✅ **Question Navigation**: Previous/Next buttons to browse through questions
- ✅ **Answer Submission**: Submit answers per question with immediate feedback
- ✅ **Local Storage**: Persistent data for quizzes and quiz attempts

### Scoring System
- **Scoring Formula**: `Base Score (Correct/Total × 100) + Time Bonus (50% if answered early)`
- **Performance Metrics**: 
  - Accuracy percentage
  - Correct/Incorrect/Unanswered count
  - Time efficiency analysis
  - Performance level indicators

### Analytics & History
- ✅ **Detailed Report Cards**: Question-by-question review with correct answers
- ✅ **Quiz History**: View all previous attempts with scores and dates
- ✅ **Performance Analysis**: Visual breakdown of results
- ✅ **Clear History Option**: Manage stored quiz attempts

### UI/UX
- 🎨 **Glassmorphism Design**: Modern frosted glass effect with backdrop blur
- 🎨 **Color Scheme**: Parrot Blue (#3e4196) & Dark Slate (#182e47) with vibrant accents
- 📱 **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- ⌨️ **Keyboard Shortcuts**: Arrow keys for question navigation
- 🎯 **Clean & Minimalist**: Distraction-free interface

## 📁 Project Structure

```
quiz-app/
├── index.html          # Main HTML structure
├── style.css          # Glassmorphism styling & responsive design
├── app.js             # Main application logic & event handling
├── dom.js             # DOM manipulation & rendering functions
├── questionBank.js    # All questions for 6 subjects
├── storage.js         # LocalStorage management
├── scoring.js         # Score calculation & analytics
└── README.md          # This file
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build tools required!

### Installation

1. **Clone or download** all files to a folder
2. **Keep the folder structure** intact (all files in same directory)
3. **Open `index.html`** in your web browser

That's it! The app is ready to use. 🎉

## 📖 How to Use

### Taking a Pre-built Quiz
1. Click "📚 Pre-built Quizzes" on home screen
2. Select a subject (General Knowledge, Physics, Chemistry, Math, Web Dev, DSA)
3. Choose number of questions (5, 10, 15, or 20)
4. Review/configure settings if needed
5. Start answering questions using Previous/Next buttons
6. Submit each answer and continue
7. Submit the entire quiz to see results

### Creating a Custom Quiz
1. Click "✨ Create Custom Quiz" on home screen
2. Enter quiz name
3. Click "+ Add Question" to add questions (max 20)
4. For each question:
   - Enter question text
   - Add 4 options
   - Select the correct answer (radio button)
5. Click "Save & Start Quiz"
6. Complete and submit the custom quiz

### Configuring Settings
1. Click "Settings" in header
2. Adjust **Time per Question** (10-300 seconds)
3. Adjust **Total Quiz Time** (1-120 minutes)
4. Click "Apply Settings"

### Viewing History
1. Click "History" in header
2. See all previous quiz attempts with:
   - Quiz name
   - Score obtained
   - Correct/Total answers
   - Date of attempt
3. Click "Clear History" to remove all records

## 🎯 Scoring System Details

### Formula
```
Base Score = (Correct Answers / Total Questions) × 100
Time Bonus = (Time Remaining / Total Time) × 50
Final Score = Min(Base Score + Time Bonus, 100)
```

### Example
- 8 out of 10 questions correct = 80 points base
- Finished in 3 min with 10 min total = 3.5 min bonus time = 35% bonus = 35 points
- Final Score = 80 + 35 = 115, capped at 100

## 💾 Data Storage

The app uses **LocalStorage** to save:
- ✅ Custom quizzes created by user
- ✅ Quiz attempt history and scores
- ✅ User settings (time preferences)
- ❌ Partial quiz progress is NOT saved (intentional)

**Storage Limits**:
- Typically 5-10 MB per domain (browser dependent)
- Usually sufficient for 100+ quiz attempts

## 📱 Responsive Design

The app adapts to all screen sizes:
- **Desktop** (1024px+): Full multi-column layouts
- **Tablet** (768px-1023px): Optimized touch interfaces
- **Mobile** (360px-767px): Single column, touch-friendly buttons

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `←` | Previous Question |
| `→` | Next Question |
| `Enter` | Submit Answer |

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Glassmorphism, Flexbox, Grid, Media Queries
- **JavaScript ES6+**: Modern JS with no external dependencies
- **LocalStorage API**: Browser data persistence

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🎨 Color Palette

| Purpose | Color | Hex |
|---------|-------|-----|
| Primary | Dark Blue | #182e47 |
| Secondary | Deep Purple | #3e4196 |
| Accent | Bright Blue | #0066FF |
| Success | Green | #10b981 |
| Error | Red | #ef4444 |
| Warning | Amber | #f59e0b |
| Glass BG | Semi-transparent White | rgba(255,255,255,0.1) |

## 🤝 Contributing

Feel free to:
- Add more questions to `questionBank.js`
- Customize the color scheme in `style.css`
- Add new subjects to the quiz bank
- Extend scoring formulas in `scoring.js`

## 📝 Question Bank Structure

```javascript
const QUESTION_BANK = {
    subject_id: {
        name: "Subject Name",
        icon: "😊",
        color: "#HEXCODE",
        questions: [
            {
                id: 1,
                question: "Question text?",
                options: ["Option 1", "Option 2", "Option 3", "Option 4"],
                correct: 0  // Index of correct option
            }
        ]
    }
};
```

## 🚀 Future Enhancements (Ideas)

- [ ] Multiple choice answers (checkboxes)
- [ ] Difficulty levels (Easy, Medium, Hard)
- [ ] Question categories filtering
- [ ] Leaderboard/rankings
- [ ] Social sharing of results
- [ ] Dark/Light theme toggle
- [ ] Progress saving (for incomplete quizzes)
- [ ] PDF report export
- [ ] Audio/Video questions
- [ ] Question image support
- [ ] Time-based challenges
- [ ] Streak tracking

## 🐛 Known Limitations

- No backend/server (all data stored locally)
- LocalStorage limited to ~5-10MB
- Questions must be MCQ (single answer only)
- No multi-device sync (data stays on browser)

## 💡 Tips for Best Experience

1. **Use a modern browser** for best performance
2. **Clear browser cache** if experiencing issues
3. **Enable 3rd-party cookies** (LocalStorage requires it)
4. **Use keyboard shortcuts** for faster navigation
5. **Create backups** by exporting quiz history
6. **Test on mobile** for touch responsiveness

## 📄 License

This project is free to use, modify, and distribute. No attribution required!

## 👨‍💻 Created By

Built as a practice project for learning web development fundamentals.

---

## 🎓 Learning Path

This project demonstrates:
- DOM manipulation without frameworks
- Event handling and listeners
- LocalStorage API usage
- CSS Grid and Flexbox layouts
- Responsive web design
- Algorithm scoring systems
- State management patterns
- Separation of concerns (DOM, Logic, Storage)

---

**Happy Quizzing! 🚀**
