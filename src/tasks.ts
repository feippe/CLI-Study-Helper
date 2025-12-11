/**
 * Tasks module for the CLI Study Helper
 * Implements asynchronous task management with async/await
 */

import { displayHeader, displaySeparator, displaySuccess, displayError, sleep } from "./utils";

/**
 * Interface for a study task object
 */
interface Task {
  id: number;
  title: string;
  description: string;
  priority: "High" | "Medium" | "Low";
  completed: boolean;
  dueDate: string;
}

/**
 * ASYNC FUNCTION: Simulates loading tasks from a remote source
 * Uses setTimeout with Promise to demonstrate asynchronous operation
 */
export async function loadTasks(): Promise<Task[]> {
  console.log("Loading your study tasks...\n");
  // Simulate network delay (1-2 seconds)
  await sleep(1500);
  // Return mock task data
  const tasks: Task[] = [
    {
      id: 1,
      title: "Complete TypeScript Module",
      description: "Finish the CSE 310 TypeScript language module project",
      priority: "High",
      completed: false,
      dueDate: "2025-12-15"
    },
    {
      id: 2,
      title: "Study for Algorithms Exam",
      description: "Review sorting algorithms, graph theory, and dynamic programming",
      priority: "High",
      completed: false,
      dueDate: "2025-12-18"
    },
    {
      id: 3,
      title: "Read Chapter 5 - Data Structures",
      description: "Complete reading assignment on trees and heaps",
      priority: "Medium",
      completed: true,
      dueDate: "2025-12-12"
    },
    {
      id: 4,
      title: "Practice Coding Problems",
      description: "Solve 5 problems on LeetCode focusing on arrays and strings",
      priority: "Medium",
      completed: false,
      dueDate: "2025-12-14"
    },
    {
      id: 5,
      title: "Prepare Presentation",
      description: "Create slides for the TypeScript code walkthrough video",
      priority: "High",
      completed: false,
      dueDate: "2025-12-16"
    },
    {
      id: 6,
      title: "Review Database Concepts",
      description: "Study SQL queries, normalization, and indexing",
      priority: "Low",
      completed: false,
      dueDate: "2025-12-20"
    },
    {
      id: 7,
      title: "Complete Math Homework",
      description: "Finish calculus problem set chapter 7",
      priority: "Medium",
      completed: true,
      dueDate: "2025-12-11"
    }
  ];
  
  return tasks;
}

/**
 * ASYNC FUNCTION: Fetches and displays all study tasks
 * Includes error handling with try/catch block
 */
export async function displayTasks(): Promise<void> {
  displayHeader("Study Task List");
  try {
    // Await the async loadTasks function
    const tasks = await loadTasks();
    displaySuccess(`Loaded ${tasks.length} tasks successfully!`);
    displaySeparator();
    // Display tasks grouped by completion status
    console.log("\nPENDING TASKS:\n");
    const pendingTasks = tasks.filter(task => !task.completed);
    if (pendingTasks.length === 0) {
      console.log("No pending tasks! Great job!\n");
    } else {
      pendingTasks.forEach(task => {
        displayTaskDetails(task);
      });
    }
    displaySeparator();
    console.log("\nCOMPLETED TASKS:\n");
    const completedTasks = tasks.filter(task => task.completed);
    if (completedTasks.length === 0) {
      console.log("No completed tasks yet.\n");
    } else {
      completedTasks.forEach(task => {
        displayTaskDetails(task);
      });
    }
    displaySeparator();
    // Display summary statistics
    displayTaskStatistics(tasks);
  } catch (error) {
    // Error handling as required by the project specifications
    displayError(`Failed to load tasks: ${error}`);
    console.log("Please check your connection and try again.\n");
  }
}

/**
 * Displays detailed information for a single task
 */
function displayTaskDetails(task: Task): void {
  const status = task.completed ? "✓" : "○";
  const priorityEmoji = getPriorityEmoji(task.priority);
  console.log(`${status} [${task.id}] ${task.title}`);
  console.log(`   ${priorityEmoji} Priority: ${task.priority} | Due: ${task.dueDate}`);
  console.log(`   Description: ${task.description}\n`);
}

/**
 * Gets an emoji representation for task priority
 */
function getPriorityEmoji(priority: "High" | "Medium" | "Low"): string {
  switch (priority) {
    case "High":
      return "🔴";
    case "Medium":
      return "🟡";
    case "Low":
      return "🟢";
    default:
      return "⚪";
  }
}

/**
 * Displays summary statistics about tasks
 */
function displayTaskStatistics(tasks: Task[]): void {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const completionRate = total > 0 ? ((completed / total) * 100).toFixed(1) : "0.0";
  console.log("\nTASK STATISTICS:\n");
  console.log(`   Total Tasks: ${total}`);
  console.log(`   Completed: ${completed}`);
  console.log(`   Pending: ${pending}`);
  console.log(`   Completion Rate: ${completionRate}%\n`);
}

/**
 * ASYNC FUNCTION: Simulates saving a new task
 */
export async function saveTask(task: Task): Promise<boolean> {
  console.log(`\nSaving task: ${task.title}...`);
  try {
    // Simulate save operation delay
    await sleep(800);
    displaySuccess("Task saved successfully!");
    return true;
  } catch (error) {
    displayError(`Failed to save task: ${error}`);
    return false;
  }
}

/**
 * ASYNC FUNCTION: Fetches tasks by priority level
 */
export async function getTasksByPriority(priority: "High" | "Medium" | "Low"): Promise<Task[]> {
  try {
    const allTasks = await loadTasks();
    return allTasks.filter(task => task.priority === priority);
  } catch (error) {
    displayError(`Failed to filter tasks: ${error}`);
    return [];
  }
}
