// Assignment 3: Interactive JavaScript Quiz
// Script file: script_assignment3_MalikiCornwallDouglas.js
//
// Features implemented:
// - Fake authentication using a JavaScript constant PASSWORD
// - Question / option rendering from an array of question objects
// - Immediate feedback on each selection
// - Running score tally
// - Question counter + animated progress bar
// - Clean, commented code for readability and grading

// -----------------------------
//  Fake Authentication
// -----------------------------

// Simple password variable used for "fake" authentication.
// In a real app this would NOT be hard-coded or checked only on the client.
const PASSWORD = "1234";

// -----------------------------
//  Quiz State
// -----------------------------

// Array of quiz question objects.
// Each object includes:
//  - text: question text
//  - options: array of possible answers
//  - answerIndex: index of the correct answer in options[]
const quizQuestions = [
  {
    text: "What does 'JS' usually stand for in web development?",
    options: ["Java Source", "JavaScript", "Jumbo Style Sheet", "Just Syntax"],
    answerIndex: 1
  },
  {
    text: "Which keyword is commonly used to declare a variable in modern JavaScript?",
    options: ["var", "int", "let", "define"],
    answerIndex: 2
  },
  {
    text: "Where is it best practice to place a <script> tag that loads JavaScript?",
    options: [
      "At the very top of the HTML, before <head>",
      "Inside the CSS file",
      "Near the end of the <body> so content loads first",
      "In a .txt file"
    ],
    answerIndex: 2
  }
];

// Current question index
let currentIndex = 0;

// User's score
let score = 0;

// Flag to avoid multiple answers for the same question
let questionAnswered = false;

// -----------------------------
//  DOM Helpers
// -----------------------------

/**
 * Convenience function: get an element by id.
 * @param {string} id - Element id
 * @returns {HTMLElement} - Matching element
 */
function $(id) {
  return document.getElementById(id);
}

// -----------------------------
//  Authentication Logic
// -----------------------------

/**
 * Called when the user clicks "Start Quiz".
 * Checks the password and, if correct, hides the auth panel
 * and displays the quiz panel.
 */
function startQuiz() {
  const inputValue = $("passwordInput").value.trim();
  const authMessage = $("authMessage");

  if (inputValue === "") {
    authMessage.textContent = "Please enter the quiz password.";
    authMessage.className = "message error";
    return;
  }

  if (inputValue !== PASSWORD) {
    authMessage.textContent = "Incorrect password. Try again.";
    authMessage.className = "message error";
    return;
  }

  // Password is correct: show success and reveal quiz.
  authMessage.textContent = "Access granted! Loading quiz...";
  authMessage.className = "message success";

  // Small timeout just for visual feedback, optional.
  setTimeout(() => {
    $("authPanel").classList.add("hidden");
    $("quizPanel").classList.remove("hidden");
    resetQuiz();
    renderQuestion();
  }, 400);
}

// -----------------------------
//  Quiz Core Logic
// -----------------------------

/**
 * Resets quiz state variables and UI elements.
 * Useful if the quiz ever needs to restart.
 */
function resetQuiz() {
  currentIndex = 0;
  score = 0;
  questionAnswered = false;
  $("scoreDisplay").textContent = score.toString();
  $("feedback").textContent = "";
  $("feedback").className = "feedback";
  $("nextBtn").classList.add("hidden");
}

/**
 * Renders the current question and its answer options
 * into the DOM using quizQuestions[currentIndex].
 */
function renderQuestion() {
  const questionObj = quizQuestions[currentIndex];
  const questionContainer = $("questionContainer");
  const optionsContainer = $("optionsContainer");

  // Clear any previous feedback / next button visibility
  questionAnswered = false;
  $("feedback").textContent = "";
  $("feedback").className = "feedback";
  $("nextBtn").classList.add("hidden");

  // Update question counter + progress bar
  updateProgress();

  // Insert question text
  questionContainer.textContent = questionObj.text;

  // Remove previous options
  optionsContainer.innerHTML = "";

  // Generate a button for each option
  questionObj.options.forEach((optionText, index) => {
    const button = document.createElement("button");
    button.textContent = optionText;
    button.className = "option-btn";
    button.type = "button";

    // When clicked, call handleAnswer with the index of the option
    button.addEventListener("click", () => handleAnswer(index));

    optionsContainer.appendChild(button);
  });
}

/**
 * Updates the question counter text and progress bar width.
 */
function updateProgress() {
  const totalQuestions = quizQuestions.length;
  const humanQuestionNumber = currentIndex + 1; // 1-based display
  $("questionCounter").textContent = `Question ${humanQuestionNumber} of ${totalQuestions}`;

  const percentage = (humanQuestionNumber / totalQuestions) * 100;
  $("progressFill").style.width = `${percentage}%`;
}

/**
 * Handles a user selecting an answer option.
 * Applies visual feedback and updates score if correct.
 * @param {number} selectedIndex - Index of the chosen answer
 */
function handleAnswer(selectedIndex) {
  // Prevent double-answering the same question
  if (questionAnswered) return;
  questionAnswered = true;

  const questionObj = quizQuestions[currentIndex];
  const optionsButtons = $("optionsContainer").querySelectorAll("button");
  const feedbackEl = $("feedback");

  // Loop through each button to apply correct/incorrect classes
  optionsButtons.forEach((button, index) => {
    button.disabled = true;

    if (index === questionObj.answerIndex) {
      // Correct option
      button.classList.add("correct");
    }

    if (index === selectedIndex && selectedIndex !== questionObj.answerIndex) {
      // Selected wrong option
      button.classList.add("incorrect");
    }
  });

  // Determine if user chose the correct answer
  if (selectedIndex === questionObj.answerIndex) {
    score++;
    $("scoreDisplay").textContent = score.toString();
    feedbackEl.textContent = "Nice! That's correct.";
    feedbackEl.className = "feedback correct";
  } else {
    const correctText = questionObj.options[questionObj.answerIndex];
    feedbackEl.textContent = `Not quite. The correct answer was: "${correctText}".`;
    feedbackEl.className = "feedback incorrect";
  }

  // Show "Next" button (or "Finish" on the last question)
  const isLastQuestion = currentIndex === quizQuestions.length - 1;
  const nextBtn = $("nextBtn");
  nextBtn.textContent = isLastQuestion ? "Finish Quiz" : "Next Question";
  nextBtn.classList.remove("hidden");
}

/**
 * Moves to the next question, or shows the final result if
 * the quiz is finished.
 */
function nextQuestion() {
  const isLastQuestion = currentIndex === quizQuestions.length - 1;

  if (isLastQuestion) {
    showFinalResult();
    return;
  }

  // Move to next question and re-render
  currentIndex++;
  renderQuestion();
}

/**
 * Replaces the question area with a summary of the user's score
 * and hides the options / next button.
 */
function showFinalResult() {
  const totalQuestions = quizQuestions.length;
  const questionContainer = $("questionContainer");
  const optionsContainer = $("optionsContainer");
  const feedbackEl = $("feedback");

  // Clear out options and progress visuals
  optionsContainer.innerHTML = "";
  $("progressFill").style.width = "100%";
  $("questionCounter").textContent = "Quiz complete";

  const percentage = Math.round((score / totalQuestions) * 100);

  questionContainer.innerHTML = `
    <strong>Quiz Finished!</strong><br />
    You scored <strong>${score}</strong> out of <strong>${totalQuestions}</strong>.
  `;

  feedbackEl.textContent = `Your final score: ${percentage}%`;
  feedbackEl.className = "feedback final";

  $("nextBtn").classList.add("hidden");
}

// Optional: allow pressing Enter on the password field to start the quiz.
document.addEventListener("DOMContentLoaded", () => {
  const pwInput = $("passwordInput");
  if (pwInput) {
    pwInput.addEventListener("keyup", (event) => {
      if (event.key === "Enter") {
        startQuiz();
      }
    });
  }
});
