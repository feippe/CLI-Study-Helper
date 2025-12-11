/**
 * Timer module for the CLI Study Helper
 * Implements a recursive countdown timer for study sessions
 */

import { displayHeader, displaySeparator, padNumber, sleep } from "./utils";

/**
 * RECURSIVE FUNCTION: Counts down from a given number of seconds
 * This function calls itself recursively until the countdown reaches zero
 */
async function countdownRecursive(seconds: number, totalSeconds: number): Promise<void> {
  // Base case: when countdown reaches zero
  if (seconds <= 0) {
    console.log("\nTime's up! Great job studying!\n");
    return;
  }
  // Calculate minutes and seconds for display
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  // Display the current time
  const timeDisplay = `${padNumber(minutes, 2)}:${padNumber(remainingSeconds, 2)}`;
  const progressBar = createProgressBar(seconds, totalSeconds);
  // Clear line and display countdown (using carriage return for same-line update)
  process.stdout.write(`\rTime remaining: ${timeDisplay} ${progressBar}`);
  // Wait for 1 second
  await sleep(1000);
  // Recursive call: count down by 1 second
  await countdownRecursive(seconds - 1, totalSeconds);
}

/**
 * Creates a visual progress bar for the countdown
 */
function createProgressBar(current: number, total: number): string {
  const barLength = 20;
  const progress = (total - current) / total;
  const filledLength = Math.floor(barLength * progress);
  const emptyLength = barLength - filledLength;
  const filled = "█".repeat(filledLength);
  const empty = "░".repeat(emptyLength);
  
  return `[${filled}${empty}]`;
}

/**
 * Starts a study timer with the specified duration in minutes
 */
export async function startStudyTimer(minutes: number): Promise<void> {
  displayHeader("Study Timer");
  console.log(`Starting a ${minutes}-minute study session...`);
  console.log("Stay focused and avoid distractions!\n");
  displaySeparator();
  const totalSeconds = minutes * 60;
  // Call the recursive countdown function
  await countdownRecursive(totalSeconds, totalSeconds);
  displaySeparator();
}

/**
 * RECURSIVE FUNCTION: Calculates factorial using recursion
 * This is an additional recursive function for demonstration
 */
export function factorialRecursive(n: number): number {
  // Base case: factorial of 0 or 1 is 1
  if (n <= 1) {
    return 1;
  }
  // Recursive case: n! = n * (n-1)!
  return n * factorialRecursive(n - 1);
}

/**
 * Displays a motivational message based on study duration
 */
export function displayMotivation(minutes: number): void {
  if (minutes >= 60) {
    console.log("Incredible dedication! You're a study champion!");
  } else if (minutes >= 30) {
    console.log("Great work! You're building excellent study habits!");
  } else if (minutes >= 15) {
    console.log("Nice session! Every minute counts!");
  } else {
    console.log("Good start! Even short sessions help!");
  }
}
