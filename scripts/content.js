let paletteContainer = null;
let shadow = null;

function createPalette() {
  if (paletteContainer) return;

  paletteContainer = document.createElement('div');
  paletteContainer.id = 'ai-capstone-palette-host';
  paletteContainer.style.position = 'fixed';
  paletteContainer.style.top = '0';
  paletteContainer.style.left = '0';
  paletteContainer.style.width = '100vw';
  paletteContainer.style.height = '100vh';
  paletteContainer.style.zIndex = '2147483647';
  paletteContainer.style.display = 'none';
  paletteContainer.style.justifyContent = 'center';
  paletteContainer.style.alignItems = 'center';
  paletteContainer.style.backgroundColor = 'rgba(0,0,0,0.5)';
  paletteContainer.style.backdropFilter = 'blur(4px)';

  shadow = paletteContainer.attachShadow({ mode: 'closed' });

  const style = document.createElement('style');
  style.textContent = `
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
    #palette {
      width: 600px;
      max-width: 90%;
      background: #1e1e1e;
      border-radius: 12px;
      box-shadow: 0 16px 40px rgba(0,0,0,0.5);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      animation: popIn 0.2s ease-out;
    }
    @keyframes popIn {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }
    .input-row {
      display: flex;
      align-items: center;
      padding: 15px 20px;
      border-bottom: 1px solid #333;
    }
    #cmdInput {
      flex: 1;
      background: transparent;
      border: none;
      color: #fff;
      font-size: 20px;
      outline: none;
      padding-left: 10px;
    }
    #cmdInput::placeholder { color: #888; }
    .commands {
      padding: 10px 0;
      max-height: 200px;
      overflow-y: auto;
    }
    .cmd-item {
      padding: 10px 20px;
      color: #ccc;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .cmd-item:hover, .cmd-item.active {
      background: #2d2d2d;
      color: #fff;
    }
    .cmd-badge {
      background: #444;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 12px;
      color: #fff;
    }
    #resultArea {
      padding: 20px;
      color: #e0e0e0;
      font-size: 14px;
      line-height: 1.6;
      background: #252525;
      display: none;
      max-height: 300px;
      overflow-y: auto;
      border-top: 1px solid #333;
      white-space: pre-wrap;
    }
  `;
  shadow.appendChild(style);

  const palette = document.createElement('div');
  palette.id = 'palette';
  palette.innerHTML = `
    <div class="input-row">
      <span style="font-size:20px;">✨</span>
      <input type="text" id="cmdInput" placeholder="Type a command (e.g. /summarize)" autocomplete="off" />
    </div>
    <div class="commands" id="cmdList">
      <div class="cmd-item" data-cmd="summarize"><span class="cmd-badge">/summarize</span> Summarize highlighted text</div>
      <div class="cmd-item" data-cmd="translate"><span class="cmd-badge">/translate</span> Translate text</div>
      <div class="cmd-item" data-cmd="reply"><span class="cmd-badge">/reply</span> Draft a reply</div>
      <div class="cmd-item" data-cmd="explain"><span class="cmd-badge">/explain</span> Explain code or concept</div>
    </div>
    <div id="resultArea"></div>
  `;
  shadow.appendChild(palette);
  document.body.appendChild(paletteContainer);

  const cmdInput = shadow.getElementById('cmdInput');
  const resultArea = shadow.getElementById('resultArea');
  const cmdList = shadow.getElementById('cmdList');

  paletteContainer.addEventListener('click', (e) => {
    if (e.target === paletteContainer) closePalette();
  });

  cmdInput.addEventListener('input', () => {
    const val = cmdInput.value.toLowerCase().replace('/', '');
    const items = shadow.querySelectorAll('.cmd-item');
    items.forEach(item => {
      if (item.dataset.cmd.includes(val)) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    });
  });

  cmdInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closePalette();
    }
    if (e.key === 'Enter') {
      let command = cmdInput.value.toLowerCase().replace('/', '').trim();
      const firstVisible = Array.from(shadow.querySelectorAll('.cmd-item')).find(el => el.style.display !== 'none');
      if (!command && firstVisible) {
        command = firstVisible.dataset.cmd;
      }
      
      const selection = window.getSelection().toString().trim();
      if (!selection) {
        resultArea.style.display = 'block';
        resultArea.innerHTML = `<span style="color:#ff6b6b;">Please highlight some text on the page first to use /${command}.</span>`;
        return;
      }

      executeCommand(command, selection);
    }
  });

  shadow.querySelectorAll('.cmd-item').forEach(item => {
    item.addEventListener('click', () => {
      const command = item.dataset.cmd;
      const selection = window.getSelection().toString().trim();
      if (!selection) {
        resultArea.style.display = 'block';
        resultArea.innerHTML = `<span style="color:#ff6b6b;">Please highlight some text on the page first to use /${command}.</span>`;
        return;
      }
      executeCommand(command, selection);
    });
  });
}

function executeCommand(command, text) {
  const resultArea = shadow.getElementById('resultArea');
  const cmdInput = shadow.getElementById('cmdInput');
  const cmdList = shadow.getElementById('cmdList');
  
  cmdInput.value = `Running /${command}...`;
  cmdInput.disabled = true;
  cmdList.style.display = 'none';
  resultArea.style.display = 'block';
  resultArea.innerHTML = `<span style="color:#aaa;">AI is thinking...</span>`;

  chrome.runtime.sendMessage({ action: 'executeCommand', command: command, text: text }, (response) => {
    cmdInput.disabled = false;
    cmdInput.value = '';
    cmdInput.focus();

    if (response && response.error) {
      resultArea.innerHTML = `<span style="color:#ff6b6b;">Error: ${response.error}</span>`;
      return;
    }

    if (response && response.result) {
      resultArea.innerHTML = `<strong>Result for /${command}:</strong><br/><br/>${response.result}`;
    }
  });
}

function openPalette() {
  createPalette();
  const resultArea = shadow.getElementById('resultArea');
  const cmdList = shadow.getElementById('cmdList');
  const cmdInput = shadow.getElementById('cmdInput');
  
  resultArea.style.display = 'none';
  cmdList.style.display = 'block';
  cmdInput.value = '';
  
  paletteContainer.style.display = 'flex';
  cmdInput.focus();
}

function closePalette() {
  if (paletteContainer) {
    paletteContainer.style.display = 'none';
  }
}

document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.code === 'Space') {
    e.preventDefault();
    if (paletteContainer && paletteContainer.style.display === 'flex') {
      closePalette();
    } else {
      openPalette();
    }
  }
});
