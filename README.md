
---

# 🤖 Modern React Chatbot (Vite Edition)

A high-performance chatbot application built using **React** and bundled with **Vite**. This project marks the transition from a simple browser-based script to a professional-grade development workflow.

## 🚀 The Modern Setup

Unlike basic HTML/CDN setups, this project utilizes a "Build Step" to ensure code quality, speed, and maintainability.

### Key Technical Milestones

1. **Proper React Setup:** Built using the command line and **Vite** for lightning-fast Hot Module Replacement (HMR).
2. **Command Line Powered:** Leveraged terminal commands to manage the project lifecycle.
3. **NPM Ecosystem:** Used `npm` (Node Package Manager) to handle external dependencies.
4. **`create-vite` Scaffold:** Used the official `create-vite` package to generate a standardized React project structure.
5. **Project Migration:** Successfully moved logic from a single-file setup into a modular React environment.
6. **External Libraries:** Integrated the `@supersimpledev` chatbot library via `npm install` for advanced AI logic.
7. **ESLint Integration:** Configured ESLint to catch syntax errors and enforce best practices in real-time.
8. **JavaScript Modules (ESM):** Organized code using `import` and `export` statements to keep logic separated and readable.
9. **Separation of Concerns:** Each component now lives in its own `.jsx` file with a corresponding `.css` file for better styling management.

---

## 🛠 Project Structure

The project is organized to separate logic from presentation:

```text
src/
├── components/
│   ├── ChatInput/
│   │   ├── ChatInput.jsx
│   │   └── ChatInput.css
│   ├── ChatMessage/
│   │   ├── ChatMessage.jsx
│   │   └── ChatMessage.css
│   └── Tooltip/
│       ├── ChatInputTooltip.jsx
│       └── ChatInputTooltip.css
├── App.jsx
├── main.jsx
└── index.css

```

---

## 💻 Getting Started

To run this project locally, you must have [Node.js](https://nodejs.org/) installed.

1. **Clone the Repository:**
```bash
git clone [your-repo-url]

```


2. **Install Dependencies:**
```bash
npm install

```


3. **Run Development Server:**
```bash
npm run dev

```


4. **Open in Browser:** Navigate to the local URL provided in your terminal (usually `http://localhost:5173`).

---

## 🛡 Code Quality

We use **ESLint** to ensure our JavaScript remains clean and error-free. To run the linter manually:

```bash
npm run lint

```

---

## 💡 Why Vite?

Standard React setups can be slow. Vite uses native browser ES modules to serve your code, meaning:

* **Instant Server Start:** No waiting for a huge bundle to build.
* **Fast Updates:** Only the changed file is reloaded when you save code.
* **Better Build:** Uses Rollup under the hood for a highly optimized production version.
