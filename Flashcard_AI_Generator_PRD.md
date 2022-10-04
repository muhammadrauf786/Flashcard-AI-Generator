# Product Requirements Document (PRD)

**Project Title:** Flashcard AI Generator
**Category:** Vanilla JS & Node.js - AI Frontend/Backend Utilities
**Target Audience:** Students, Lifelong Learners.

## 1. Executive Summary & Objective
Studying from massive textbooks is inefficient. The "Flashcard AI Generator" is a UI where a student pastes a chapter of notes (or Wikipedia text), and the AI automatically extracts key concepts, generating 10 interactive front-and-back flashcards. The user can flip them in the browser to study.

## 2. Core Features & Capabilities
- **Information Extraction:** The LLM is prompted to return a JSON array of `[{"front": "Concept", "back": "Definition"}]`.
- **CSS 3D Flips:** The frontend uses pure CSS `transform: rotateY(180deg)` to animate the physical flipping of the cards.
- **Export to Anki (Optional):** Generates a downloadable `.csv` file format that can be directly imported into the popular Anki study software.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, Vanilla JS, Node.js.
- **Paradigm:** JSON Generation and CSS 3D Animations.
- **Dependencies (Backend):** `express`, `openai`.

### 3.1 Required Directory Structure
```text
Flashcard_AI_Generator/
├── Flashcard_AI_Generator_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── public/
│   │   ├── index.html
│   │   ├── style.css
│   │   └── app.js
└── tests/
    └── test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "EdTech" style. Highly visual, showing the 3D flipping cards.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Start Flashcard Generator`.
  - **Commit 2:** Message: `Add CSS 3D animations for flashcard flipping`.
  - **Commit 3:** Message: `Add LLM JSON extraction and Anki CSV export`.

## 5. Security & Edge Cases
- **Overly Verbose Backs:** An LLM might generate a 3-paragraph definition for the back of the card, making it unreadable. The prompt must strictly enforce a "max 2 sentences" rule for the back of the flashcard.
