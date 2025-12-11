/**
 * Quiz module for the CLI Study Helper
 * Implements a quiz feature using classes and arrays of objects
 */

import promptSync from "prompt-sync";
import { displayHeader, displaySeparator, shuffleArray, displaySuccess, displayError } from "./utils";

const prompt = promptSync();

/**
 * CLASS: Represents a quiz question with answer validation
 */
export class Question {
  public text: string;
  public correctAnswer: string;
  public options: string[];
  public category: string;

  /**
   * Constructor for the Question class
   */
  constructor(text: string, correctAnswer: string, options: string[], category: string) {
    this.text = text;
    this.correctAnswer = correctAnswer;
    this.options = options;
    this.category = category;
  }

  /**
   * Checks if the provided answer is correct
   */
  isCorrect(answer: string): boolean {
    return answer.toLowerCase().trim() === this.correctAnswer.toLowerCase().trim();
  }

  /**
   * Displays the question and its options
   */
  display(): void {
    console.log(`\n${this.text}\n`);
    this.options.forEach((option, index) => {
      console.log(`   ${index + 1}. ${option}`);
    });
    console.log();
  }
}

/**
 * ARRAY OF OBJECTS: Contains quiz questions for different subjects
 */
const quizQuestions: Question[] = [
  new Question(
    "What is TypeScript?",
    "A typed superset of JavaScript",
    [
      "A typed superset of JavaScript",
      "A new programming language unrelated to JavaScript",
      "A JavaScript framework",
      "A database management system"
    ],
    "Programming"
  ),
  new Question(
    "Which keyword is used to define a variable that cannot be reassigned?",
    "const",
    ["var", "let", "const", "static"],
    "Programming"
  ),
  new Question(
    "What does 'async/await' help with in TypeScript?",
    "Handling asynchronous operations",
    [
      "Creating classes",
      "Handling asynchronous operations",
      "Defining types",
      "Importing modules"
    ],
    "Programming"
  ),
  new Question(
    "What is the capital of France?",
    "Paris",
    ["London", "Berlin", "Paris", "Madrid"],
    "Geography"
  ),
  new Question(
    "What is 5! (5 factorial)?",
    "120",
    ["24", "60", "120", "720"],
    "Mathematics"
  ),
  new Question(
    "Which data structure uses LIFO (Last In First Out)?",
    "Stack",
    ["Queue", "Stack", "Array", "Tree"],
    "Computer Science"
  ),
  new Question(
    "What does HTML stand for?",
    "HyperText Markup Language",
    [
      "HyperText Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language"
    ],
    "Web Development"
  ),
  new Question(
    "What is the time complexity of binary search?",
    "O(log n)",
    ["O(n)", "O(log n)", "O(n^2)", "O(1)"],
    "Algorithms"
  )
];

/**
 * Runs the quiz with a specified number of questions
 */
export function runQuiz(numQuestions: number = 5): void {
  displayHeader("Study Quiz");
  console.log("Test your knowledge! Answer the following questions:\n");
  displaySeparator();
  // Shuffle questions and take the specified number
  const selectedQuestions = shuffleArray(quizQuestions).slice(0, Math.min(numQuestions, quizQuestions.length));
  let score = 0;
  const results: { question: string; userAnswer: string; correct: boolean }[] = [];
  // Iterate through each question
  selectedQuestions.forEach((question, index) => {
    console.log(`\nQuestion ${index + 1} of ${selectedQuestions.length} [Category: ${question.category}]`);
    question.display();
    const answer = prompt("Your answer (enter the number): ");
    if (!answer) {
      console.log("No answer provided. Marked as incorrect.");
      results.push({ question: question.text, userAnswer: "No answer", correct: false });
      return;
    }
    const answerIndex = parseInt(answer) - 1;
    if (answerIndex >= 0 && answerIndex < question.options.length) {
      const userAnswer = question.options[answerIndex];
      const isCorrect = question.isCorrect(userAnswer);
      if (isCorrect) {
        displaySuccess("Correct! Well done!");
        score++;
      } else {
        displayError(`Incorrect. The correct answer was: ${question.correctAnswer}`);
      }
      results.push({ question: question.text, userAnswer, correct: isCorrect });
    } else {
      displayError("Invalid option selected.");
      results.push({ question: question.text, userAnswer: "Invalid", correct: false });
    }
    displaySeparator();
  });
  // Display final results
  displayQuizResults(score, selectedQuestions.length, results);
}

/**
 * Displays the final quiz results with score and breakdown
 */
function displayQuizResults(score: number, total: number, results: { question: string; userAnswer: string; correct: boolean }[]): void {
  displayHeader("Quiz Results");
  const percentage = (score / total) * 100;
  console.log(`Your Score: ${score} out of ${total} (${percentage.toFixed(1)}%)\n`);
  if (percentage >= 90) {
    console.log("Outstanding! You're a true scholar!");
  } else if (percentage >= 70) {
    console.log("Great job! Keep up the good work!");
  } else if (percentage >= 50) {
    console.log("Good effort! Review the material and try again!");
  } else {
    console.log("Keep studying! Practice makes perfect!");
  }
  console.log("\nDetailed Results:");
  displaySeparator();
  results.forEach((result, index) => {
    const status = result.correct ? "✓" : "✗";
    console.log(`${status} Question ${index + 1}: ${result.correct ? "Correct" : "Incorrect"}`);
  });
  console.log();
  displaySeparator();
}

/**
 * Gets all available quiz categories
 */
export function getQuizCategories(): string[] {
  const categories = quizQuestions.map(q => q.category);
  return [...new Set(categories)];
}

/**
 * Gets questions by category
 */
export function getQuestionsByCategory(category: string): Question[] {
  return quizQuestions.filter(q => q.category === category);
}
