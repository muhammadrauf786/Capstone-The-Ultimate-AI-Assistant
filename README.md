# Capstone: The Ultimate AI Assistant

The Month 5 Capstone Project! "The Ultimate AI Assistant" is an omni-tool Chrome Extension that brings a beautiful, Raycast-style command palette to any webpage in your browser. It perfectly encapsulates all your AI needs (summarizing, translating, replying) into one native feeling UI.

## Features
- **Shadow DOM Encapsulation:** The command palette is injected into the webpage using a Shadow DOM, meaning the host website's CSS can never break the palette's beautiful dark-mode styling.
- **Context-Aware:** Highlight any text on the page, press `Ctrl+Space`, and type `/summarize`. The extension automatically captures your highlighted context.
- **Extensible Architecture:** Adding new commands is as simple as adding a new key-value pair to the JSON configuration in the background script.

## Setup & Installation
1. Clone this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable "Developer mode" in the top right.
4. Click "Load unpacked" and select this project directory.
5. Provide your OpenAI API Key in the extension popup.

## Usage
- Visit any webpage.
- Highlight some text that you want to work with.
- Press **Ctrl+Space** to open the Command Palette.
- Type a command like `/translate`, `/summarize`, or `/explain` and hit Enter!
- The AI will process the highlighted text and display the result beautifully inside the palette.

> **White-Hat Educational Disclaimer:** This extension is for educational and productivity purposes only. All code is ethical and complies with GitHub's TOS.
