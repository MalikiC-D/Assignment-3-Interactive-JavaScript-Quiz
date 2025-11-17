Assignment 3 - Interactive JavaScript Quiz
Student: Maliki Cornwall-Douglas
Files:
- index_assignment3_MalikiCornwallDouglas.html
- style_assignment3_MalikiCornwallDouglas.css
- script_assignment3_MalikiCornwallDouglas.js
- README_assignment3_MalikiCornwallDouglas.txt

Implementation Overview:
------------------------
1. Basic HTML Setup
   - The HTML file contains two main sections:
     * An authentication card where the user enters a password.
     * The quiz card that shows the question, answer options, score, and progress.
   - Semantic elements like <section>, <header>, and <button> are used to structure the page.

2. Styling with CSS
   - A dark theme with a radial gradient background and glass-like cards is used to make the quiz look modern.
   - Buttons, containers, and feedback messages are styled for clarity and readability.
   - Correct and incorrect answers use different background colors (green/red) and subtle shadows as visual feedback.
   - The layout is responsive on smaller screens using media queries.

3. JavaScript Interactivity
   - A constant PASSWORD variable is used for a simple "fake" authentication system.
   - An array of question objects stores the text, options, and correct answer index.
   - Functions:
     * startQuiz() checks the password and switches from the login card to the quiz card.
     * resetQuiz() resets the score, index, and feedback if needed.
     * renderQuestion() displays the current question and generates option buttons.
     * handleAnswer() evaluates the selected answer, updates score, and shows feedback.
     * updateProgress() updates the question counter and progress bar width.
     * nextQuestion() moves to the next question or finishes the quiz.
     * showFinalResult() displays the final score summary at the end.
   - Event listeners are also used so pressing Enter in the password field can start the quiz.

4. Immediate Feedback and Scoring
   - As soon as the user clicks an answer, all option buttons become disabled.
   - The selected button is highlighted red if incorrect.
   - The correct answer is always highlighted green so the user learns from mistakes.
   - The running score is shown in a badge at the top-right of the quiz card.

5. Advanced Features and Creativity
   - A horizontal progress bar shows how far the user is through the quiz.
   - A "Question X of Y" label appears above the bar.
   - The UI uses a card layout with gradients, soft shadows, and pill-shaped buttons to feel more polished
     than a default browser form.

Challenges & Notes:
-------------------
- Designing the state so that each question can only be answered once required a flag (questionAnswered).
- Making sure the progress bar and counter update correctly when moving from question to question.
- Keeping the code readable and well-commented while still being short enough for an assignment.
- The "fake" authentication is intentionally kept simple because it is only meant to demonstrate
  the concept, not provide real security.
