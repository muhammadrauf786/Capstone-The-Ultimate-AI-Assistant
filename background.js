const COMMAND_CONFIG = {
  "summarize": "You are an expert summarizer. Summarize the following text concisely.",
  "translate": "You are a professional translator. Translate the following text to English, or if it is in English, to Spanish.",
  "reply": "You are a polite assistant. Draft a professional reply based on the following context.",
  "explain": "You are a senior developer. Explain the following code or technical concept clearly."
};

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'executeCommand') {
    chrome.storage.local.get(['openaiApiKey'], async (result) => {
      const apiKey = result.openaiApiKey;
      if (!apiKey) {
        sendResponse({ error: 'Missing API Key in extension options.' });
        return;
      }

      const systemPrompt = COMMAND_CONFIG[request.command] || "You are a helpful assistant. Process the following text.";
      const prompt = `Text to process:\n"${request.text}"`;

      try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: prompt }
            ],
            temperature: 0.7
          })
        });

        const data = await response.json();
        if (data.error) throw new Error(data.error.message);

        const resultText = data.choices[0].message.content.trim();
        sendResponse({ result: resultText });
      } catch (err) {
        sendResponse({ error: err.message });
      }
    });
    return true; 
  }
});
