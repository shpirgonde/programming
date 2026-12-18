# core-programming-concepts

A personal repository dedicated to studying and practicing fundamental programming syntax, control flows, and structural concepts in TypeScript.

## 📂 Repository Structure

```text
core-programming-concepts/
└── typescript/          # TypeScript Language Practice
    ├── 01_basics/       # Variables, types, and foundational syntax
    └── 02_control_flow/ # Loops, conditionals, and branching
```

---

## 🚀 TypeScript Command Cheatsheet

Always make sure to open your terminal and navigate inside the `typescript/` folder (`cd typescript`) before running these commands.

### 1. Instant Execution (No files generated)
Use this if you just want to run a file to check your console output instantly without cluttering your workspace with generated JavaScript files:
```bash
node 02_control_flow/for_loop.ts
```
*(Requires Node.js v22.18+ / v23.6+ which automatically strips TypeScript types in memory).*

### 2. Manual Compilation (Generates physical `.js` files)
Use this when you explicitly want the compiler to validate your code types and save the output `.js` files onto your disk next to the `.ts` files:
```bash
# Compile a specific file
npx tsc 02_control_flow/for_loop.ts

# Compile everything in the repository at once using tsconfig.json
npx tsc
```

### 3. Continuous Compilation (Watch Mode)
Use this to open a live session that watches your files. The moment you save changes (`Ctrl + S`), it instantly regenerates the `.js` files in milliseconds:
```bash
npx tsc --watch
```
*(Press `Ctrl + C` in the terminal when you want to exit watch mode).*
