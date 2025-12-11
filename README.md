# CLI Study Helper

## Overview

This project is a command-line application written in TypeScript designed to help me practice core TypeScript concepts while building something useful and interactive. The program provides three main study-related tools:

1. **Study Timer** – includes a recursive countdown function and motivational messages.  
2. **Quiz Module** – implemented using a TypeScript class (`Question`) and an array of objects.  
3. **Study Tasks Manager** – demonstrates asynchronous programming using `async/await`, simulated data loading, and error handling.

My purpose in creating this software is to deepen my understanding of TypeScript fundamentals (such as classes, recursion, async functions, modularization, and CLI interactions) and to practice organizing a real project that runs in the terminal.

### Video Demonstration (5 minutes)
 
[Video Demo](https://https://youtu.be/__r2cf5FgRQ)

---

## Development Environment

The project was developed using the following tools:

- **TypeScript 5.x**
- **Node.js 18+**
- **ts-node** for development
- **VS Code** as the main editor
- **prompt-sync** for terminal input
- **npm** for dependency and build management

### Running the Project

Install dependencies:

```sh
npm install
```

Run in development mode:

```sh
npm run dev
```

Or compile and run:

```sh
npm run build
npm start
```

---

## Useful Websites

The following resources were instrumental in completing this project:

- [TypeScript Official Documentation](https://www.typescriptlang.org/docs/) – comprehensive reference for TypeScript syntax and features
- [Node.js Documentation](https://nodejs.org/docs/latest/api/) – essential for understanding Node.js runtime APIs
- [MDN Web Docs - JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) – helpful for reviewing core JavaScript concepts
- [prompt-sync on npm](https://www.npmjs.com/package/prompt-sync) – documentation for synchronous terminal input
- [TypeScript Handbook - Classes](https://www.typescriptlang.org/docs/handbook/2/classes.html) – detailed guide on TypeScript classes

---

## Future Work

Here are some features and improvements I plan to add in future iterations:

- [ ] Add persistent storage using JSON files to save quiz scores and task lists
- [ ] Implement more quiz categories and allow users to select categories
- [ ] Add a Pomodoro timer feature with automatic break intervals
- [ ] Create a study statistics dashboard showing total study time and quiz performance trends
- [ ] Add command-line arguments to directly launch specific features (e.g., `--timer 25`)
- [ ] Implement task editing and completion toggling functionality
- [ ] Add color output using a package like `chalk` for better visual appeal
- [ ] Create unit tests using Jest to ensure code reliability
- [ ] Add a flashcard study feature with spaced repetition algorithm
- [ ] Export quiz results and study logs to CSV format
