# 🧠 Quizify — Interactive Quiz Web Application

**Quizify** is a modern, responsive React-based quiz application designed to deliver timed or category-based trivia challenges with real-time score tracking, authentication flows, and instant performance summaries.

---

## 🏗️ Overall System Architecture

Quizify follows a **Component-Driven Architecture** powered by **React** and centralized state management via the **React Context API**. 

```mermaid
graph TD
    subgraph Client_Layer ["Frontend Client (React SPA)"]
        App["App.jsx (Router & Layout)"]
        Nav["Navbar Component"]
        
        subgraph Pages ["Application Views"]
            Home["Home / Category Selection"]
            Auth["Login / Signup"]
            Quiz["Quiz Arena (Active Questions)"]
            Result["Result Summary Page"]
        end

        subgraph State_Management ["Global State (Context API)"]
            QuizCtx["QuizContext (score, questions, currentIdx, answers)"]
            AuthCtx["AuthContext (user, token, isAuthenticated)"]
        end
    end

    subgraph Data_Layer ["Data & Persistence"]
        API["Quiz API / Local Question Bank"]
        Storage["Browser LocalStorage (Session & High Scores)"]
    end

    App --> Nav
    App --> Pages
    Pages <-->|useQuiz / useAuth| State_Management
    State_Management <-->|Fetch Questions| API
    AuthCtx <-->|Persist Token| Storage
```

---

## ⚙️ How It Works (Application Lifecycle)

The application operates across four core stages:

### 1. Initialization & Authentication
* When the app boots, `AuthContext` checks `localStorage` for an active user session.
* The `Navbar` dynamically renders navigation links (`Home`, `Logout`) based on the authentication state.

### 2. Quiz Selection & State Hydration
* On the **Home** screen, the user selects a quiz category or difficulty.
* `QuizContext` fetches the relevant question set, resets `score` to `0`, and sets the active question index to `0`.

### 3. Question Evaluation Loop
```mermaid
sequenceDiagram
    actor User
    participant QuizUI as Quiz Component
    participant Context as QuizContext
    participant ResultUI as Result Component

    User->>QuizUI: Selects an Answer Option
    QuizUI->>Context: dispatch(SUBMIT_ANSWER, selectedOption)
    Context->>Context: Validate against correct answer
    alt Answer is Correct
        Context->>Context: Increment score (+10)
    else Answer is Incorrect
        Context->>Context: Keep current score
    end
    alt More Questions Remain
        Context-->>QuizUI: Advance to next question
    else Quiz Completed
        Context-->>ResultUI: Navigate to /result
        ResultUI->>Context: Read final { score } via useQuiz()
        ResultUI-->>User: Render Score Card & Congratulations
    end
```

### 4. Score Calculation & Result Rendering
* Once the final question is answered, the router redirects the user to the **`Result`** view.
* The `Result` component consumes the global `score` directly from `useQuiz()`, displays the final tally inside a styled summary card, and provides a reset trigger to return to `/`.

---

## 📂 Project Directory Structure

```text
quizify/
├── public/
│   └── index.html              # Root HTML template
├── src/
│   ├── component/              # Reusable UI components
│   │   ├── Navbar.jsx          # Top navigation bar (Logo, Home, Logout)
│   │   └── index.js            # Component barrel exports
│   ├── context/                # Global state providers
│   │   ├── QuizContext.jsx     # Manages score, active quiz, and answers
│   │   ├── AuthContext.jsx     # Manages user authentication state
│   │   └── index.js            # Context hooks (useQuiz, useAuth)
│   ├── pages/                  # Route-level page components
│   │   ├── Home/               # Landing & category selection
│   │   ├── Quiz/               # Interactive question & timer interface
│   │   └── Result/             # Final score celebration screen
│   ├── App.jsx                 # Route definitions & context wrappers
│   └── main.jsx                # Application entry point
├── package.json
└── README.md
```

---

## 🧩 Core Modules Breakdown

| Module | Path | Responsibility |
| :--- | :--- | :--- |
| **Quiz Context** | `src/context/QuizContext.jsx` | Holds `score`, `questions`, `selectedCategory`, and exposes `useQuiz()`. |
| **Navbar** | `src/component/Navbar.jsx` | Persistent header providing quick navigation to `Home` and session `Logout`. |
| **Result View** | `src/pages/Result/Result.jsx` | Subscribes to `useQuiz()` to display the user's final score and reset flow. |

---

## 🚀 Getting Started

### Prerequisites
* **Node.js** (v16 or higher)
* **npm** or **yarn**

### Installation & Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com
   cd quizify
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or if using Vite:
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000` (or `http://localhost:5173` for Vite).

---

## 🛠️ Tech Stack
* **Frontend:** React.js (Hooks, Context API)
* **Routing:** React Router DOM
* **Styling:** CSS3 / Inline Component Styling

## **📸 Screenshots & Demo**

 <img width="1526" height="640" alt="Screenshot 2026-12-09 161530" src="https://github.com/user-attachments/assets/15f12c09-22c9-4b53-9f08-e9be20dad10d" />

 <img width="1430" height="685" alt="Screenshot 2026-12-09 161620" src="https://github.com/user-attachments/assets/156c54b5-dab1-4299-b51f-7772f2b8ef70" />










