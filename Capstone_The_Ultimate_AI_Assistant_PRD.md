# Product Requirements Document (PRD)

**Project Title:** Capstone: The Ultimate AI Assistant
**Category:** Chrome Extensions - AI Productivity
**Target Audience:** Everyone, Power Users.

## 1. Executive Summary & Objective
The Month 5 Capstone! "The Ultimate AI Assistant" is an omni-tool Chrome Extension that combines summarizing, writing, translating, and code-explaining into a single, beautiful command palette (like Apple's Spotlight or Raycast). Triggered by `Ctrl+Space` on any website, it floats over the screen and executes AI commands instantly.

## 2. Core Features & Capabilities
- **Command Palette UI:** A highly polished Vanilla JS overlay featuring a search bar that filters through available AI commands (e.g., `/summarize`, `/translate`, `/reply`).
- **Context Aware:** If the user has text highlighted, the command palette automatically captures it as the input variable.
- **Extensible Architecture:** Designed so developers can easily add new `/commands` by simply adding a new system prompt to a JSON config file.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, JavaScript (ES6+).
- **Paradigm:** Chrome Extension V3.
- **Dependencies:** None (Pure Vanilla JS, Chrome Extension API).

### 3.1 Required Directory Structure
```text
Capstone_The_Ultimate_AI_Assistant/
├── Capstone_The_Ultimate_AI_Assistant_PRD.md
├── README.md
├── manifest.json
├── background.js
├── popup.html
├── popup.js
├── .gitignore
├── LICENSE
├── assets/
│   └── icon.png
└── scripts/
    └── content.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Capstone Project" style. Heavy emphasis on UI polish, GIFs of the command palette in action, and architecture diagrams.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Init Month 5 Capstone: Ultimate Assistant`.
  - **Commit 2:** Message: `Build Raycast-style command palette DOM overlay`.
  - **Commit 3:** Message: `Add modular command routing and LLM execution`.
  - **Commit 4:** Message: `Finalize CSS animations and global hotkeys`.

## 5. Security & Edge Cases
- **CSS Bleeding:** Because the command palette is injected into the host webpage's DOM, the host site's CSS might bleed in and ruin the palette's styling. The UI must be injected inside a Shadow DOM to perfectly encapsulate and protect its CSS rules.
