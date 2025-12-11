/**
 * CLI Study Helper - Main Application Entry Point
 * 
 * This application provides three main features:
 * 1. Study Timer - Recursive countdown timer
 * 2. Quiz System - Interactive quiz with classes and object arrays
 * 3. Task Manager - Async task loading and display
 */

import promptSync from "prompt-sync";
import { displayHeader, displaySeparator, isValidMenuChoice, displayError } from "./utils";
import { startStudyTimer, displayMotivation } from "./timer";
import { runQuiz } from "./quiz";
import { displayTasks } from "./tasks";

const prompt = promptSync();

/**
 * Displays the main menu of the application
 */
function displayMainMenu(): void {
  displayHeader("CLI Study Helper");
  console.log("Welcome to your personal study assistant!");
  console.log("Choose an option to get started:\n");
  console.log("1. Study Timer - Set a focus timer with recursive countdown");
  console.log("2. Take a Quiz - Test your knowledge on various subjects");
  console.log("3. View Study Tasks - See your upcoming assignments");
  console.log("4. About This Project");
  console.log("5. Exit\n");
  displaySeparator();
}

/**
 * Handles the Study Timer feature
 */
async function handleTimerOption(): Promise<void> {
  console.log("\nStudy Timer Feature\n");
  const input = prompt("Enter study duration in minutes (1-120): ");
  if (!input) {
    displayError("No input provided.");
    return;
  }
  const minutes = parseInt(input);
  if (isNaN(minutes) || minutes < 1 || minutes > 120) {
    displayError("Please enter a valid number between 1 and 120.");
    return;
  }
  try {
    // Call the async timer function
    await startStudyTimer(minutes);
    displayMotivation(minutes);
  } catch (error) {
    displayError(`Timer error: ${error}`);
  }
  console.log("\nPress Enter to return to main menu...");
  prompt("");
}

/**
 * Handles the Quiz feature
 */
function handleQuizOption(): void {
  console.log("\nQuiz Feature\n");
  const input = prompt("How many questions would you like? (1-8, default is 5): ");
  let numQuestions = 5;
  if (input) {
    const parsed = parseInt(input);
    if (!isNaN(parsed) && parsed >= 1 && parsed <= 8) {
      numQuestions = parsed;
    } else {
      displayError("Invalid number. Using default (5 questions).");
    }
  }
  try {
    runQuiz(numQuestions);
  } catch (error) {
    displayError(`Quiz error: ${error}`);
  }
  console.log("\nPress Enter to return to main menu...");
  prompt("");
}

/**
 * Handles the Task List feature
 */
async function handleTasksOption(): Promise<void> {
  try {
    // Call the async task display function with error handling
    await displayTasks();
  } catch (error) {
    displayError(`Task loading error: ${error}`);
  }
  console.log("\nPress Enter to return to main menu...");
  prompt("");
}

/**
 * Displays information about the project
 */
function displayAboutInfo(): void {
  displayHeader("About This Project");
  console.log("CLI Study Helper v1.0\n");
  console.log("This project demonstrates:");
  console.log("  ✓ Recursive functions (countdown timer)");
  console.log("  ✓ TypeScript classes (Question class)");
  console.log("  ✓ Arrays of objects (quiz questions, tasks)");
  console.log("  ✓ Async/await functions (task loading)");
  console.log("  ✓ Error handling with try/catch");
  console.log("  ✓ 10+ custom functions with documentation");
  console.log("  ✓ 100+ lines of original code\n");
  console.log("Technologies Used:");
  console.log("  • TypeScript 5.3+");
  console.log("  • Node.js");
  console.log("  • prompt-sync for user input\n");
  displaySeparator();
  console.log("\nPress Enter to return to main menu...");
  prompt("");
}

/**
 * Validates user menu choice
 */
function isValidChoice(choice: string): boolean {
  return isValidMenuChoice(choice, 1, 5);
}

/**
 * Main application loop
 * Continuously displays menu and processes user choices
 */
async function runApplication(): Promise<void> {
  let running = true;
  console.clear();
  console.log("\nWelcome to CLI Study Helper!\n");
  while (running) {
    displayMainMenu();
    const choice = prompt("Enter your choice (1-5): ");
    if (!choice) {
      displayError("No input received. Please try again.");
      continue;
    }
    if (!isValidChoice(choice)) {
      displayError("Invalid choice. Please enter a number between 1 and 5.");
      console.log("\nPress Enter to continue...");
      prompt("");
      continue;
    }
    console.log(); // Add spacing
    // Process the user's choice
    switch (choice) {
      case "1":
        await handleTimerOption();
        break;
      case "2":
        handleQuizOption();
        break;
      case "3":
        await handleTasksOption();
        break;
      case "4":
        displayAboutInfo();
        break;
      case "5":
        running = false;
        displayHeader("Goodbye!");
        console.log("Thank you for using CLI Study Helper!");
        console.log("Keep studying and good luck with your courses!\n");
        break;
    }
  }
}

/**
 * Application entry point
 * Starts the CLI Study Helper application
 */
async function main(): Promise<void> {
  try {
    await runApplication();
  } catch (error) {
    console.error("\nAn unexpected error occurred:");
    console.error(error);
    console.log("\nPlease restart the application.\n");
    process.exit(1);
  }
}

// Start the application
main();
