# Capstone The Ultimate AI Assistant: Command Palette Sketch

A Manifest V3 Chrome extension sketch: highlight text on a page, press Ctrl+Space, run one of four commands (summarize, translate, reply, explain) in a Shadow DOM palette, and read the model answer without leaving the page. The interaction shape is right. The trust layer underneath is not finished yet.

Write-up with honest limits: https://muhammadrauf.com/ai-assistant-chrome-extension-command-palette/

## Honest scope first

This is an educational sketch, not a daily assistant for real mail or documents. Read this before installing it on a profile you care about.

- The manifest declares no host permission for the model API origin, so the one network call the product depends on is set up to fail in a clean install.
- The content script matches all urls and wakes on every page, including banking, webmail, and admin panels. activeTab and scripting permissions are requested and never used. Top frame only, so iframes, editors, PDFs, and browser internal pages do not work despite the any webpage claim.
- Your model key is stored in plain local extension storage and filled back into the popup field on open. No validation, no test, no delete button, and saving an empty field still says Saved. The error message points to an options page that does not exist.
- Highlighted text is sent to a third party model provider with no privacy notice, no first run consent, and no length cap. A select all on a confidential page ships the whole document in one billed request.
- The model result, the error message, and the command name are inserted as raw HTML, not text. Hostile page text can steer the model toward markup that renders inside a palette you trust. Shadow DOM guards styling, not injected markup.
- The command list is duplicated: four rows hardcoded in the palette, four prompts hardcoded in the background. Adding a command means editing both. Unknown or mistyped commands silently fall back to a generic prompt and still bill.
- No arrow key navigation, Enter runs typed text even when the filter hid it, and clicking a command row reads the selection after the click may have collapsed it. No typed or pasted input, no target language choice (translate guesses English and Spanish), no reply tone, no follow up, no copy button.
- Older hardcoded model, high temperature for translation, no timeout, retry, cancel, or streaming, response choice read without a shape check, message sender never verified.
- The icon file is 11 bytes of dummy text, not an image. Ctrl+Space conflicts with keyboard input source switching and cannot be rebound because the browser commands system is not used. No tests, no accessibility semantics.

## What is in the code

- Content script: closed Shadow DOM palette, command filter, selection capture, result rendering.
- Background service worker: command prompt config, key lookup, model API fetch.
- Popup: key entry and save to local storage.

## Installation

```bash
git clone https://github.com/muhammadrauf786/Capstone-The-Ultimate-AI-Assistant.git
cd Capstone-The-Ultimate-AI-Assistant
# Open the extensions page in Chrome, enable Developer mode,
# choose Load unpacked, select this folder, then add your key in the popup.
```

## Configuration

The popup stores one value, your model provider key, in local extension storage. Use a restricted key with a spending cap. Never commit a real key to this repository, and never paste one into an issue.

## Testing

No tests exist in this repository. Command routing, selection capture, rendering safety, and the missing host permission are all unverified by automation.

No browser, extension, dependency, or model was run in the 27 December 2026 check. This README is based on a static trace of the committed source.

## Build order

1. Declare the API host permission, verify the sender, check the response shape, add timeout, retry, and cancel.
2. Render model output as text or through a strict sanitizer, never raw HTML.
3. On demand injection with activeTab, drop the all urls script and unused permissions.
4. Key handling like a secret: mask after entry, never echo back, validate, test, delete, reject empty saves.
5. State the data path before first send, cap selection length, warn on oversized text.
6. One command registry for palette and prompts, unknown commands as named errors, arrow key navigation, selection captured on open.
7. Typed input, language and tone choices, copy answer, follow up questions.
8. Real icon, rebindable shortcut, dialog semantics, focus trap, tests.

## Disclaimer

Highlighted text leaves your browser when a command runs. Do not use this sketch on confidential, medical, legal, or customer text until the privacy notice, length cap, and safe rendering above are in place.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Safe rendering and honest permissions come before new commands.

## License

MIT, see [LICENSE](LICENSE).
