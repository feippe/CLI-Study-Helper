/**
 * Utility functions for the CLI Study Helper application
 * Contains reusable helper functions used throughout the app
 */

/**
 * Displays a formatted header with decorative borders
 */
export function displayHeader(title: string): void {
  const border = "=".repeat(50);
  console.log("\n" + border);
  console.log(title.toUpperCase().padStart((50 + title.length) / 2));
  console.log(border + "\n");
}

/**
 * Displays a separator line for visual organization
 */
export function displaySeparator(): void {
  console.log("-".repeat(50));
}

/**
 * Validates if a string is a valid number
 */
export function isValidNumber(input: string): boolean {
  const num = parseInt(input);
  return !isNaN(num) && isFinite(num);
}

/**
 * Formats a number with leading zeros
 */
export function padNumber(num: number, length: number): string {
  return num.toString().padStart(length, "0");
}

/**
 * Generates a random integer between min and max (inclusive)
 */
export function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Shuffles an array using the Fisher-Yates algorithm
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Capitalizes the first letter of a string
 */
export function capitalizeFirst(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Waits for a specified number of milliseconds
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Validates if a menu choice is within valid range
 */
export function isValidMenuChoice(choice: string, min: number, max: number): boolean {
  if (!isValidNumber(choice)) return false;
  const num = parseInt(choice);
  return num >= min && num <= max;
}

/**
 * Displays a success message with formatting
 */
export function displaySuccess(message: string): void {
  console.log(`\n✓ ${message}\n`);
}

/**
 * Displays an error message with formatting
 */
export function displayError(message: string): void {
  console.log(`\nError: ${message}\n`);
}
