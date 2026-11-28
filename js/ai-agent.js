// Season Guard AI Health Agent
// Dual-mode: Built-in Offline Clinical Triage & Knowledge Engine + Optional Live Gemini API

(function () {
  const HISTORY_KEY = "sg_ai_history";
  const API_KEY_STORAGE = "sg_gemini_key";

  const RED_FLAGS = [
    "chest pain",
    "difficulty breathing",
    "shortness of breath",
    "can't breathe",
    "cannot breathe",
    "bluish lips",
    "confusion",
    "fainting",
    "unconscious",
    "bloody stool",
    "coughing up blood",
    "seizure",
    "bleeding gums"
  ];

  function getHistory() {
    try {
      return JSON.parse(sessionStorage.getItem(HISTORY_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveHistory(messages) {
    sessionStorage.setItem(HISTORY_KEY, JSON.stringify(messages.slice(-30)));
  }

  function buildLocalResponse(userText) {
    const text = userText.toLowerCase();
    const data = window.SEASON_GUARD_DATA;
    if (!data) return "Knowledge base is loading. Please try again in a moment.";

    // 1. Emergency Red-Flag Triage
    const matchedRedFlags = RED_FLAGS.filter((rf) => text.includes(rf));
    if (matchedRedFlags.length > 0) {
      return (
        `🚨 URGENT MEDICAL NOTICE\n` +
        `You mentioned "${matchedRedFlags.join(", ")}", which can be a warning sign of a serious condition.\n\n` +
        `Please seek immediate medical evaluation or contact local emergency services right away.\n\n` +
        `While awaiting care: sit upright if having breathing trouble, stay hydrated if alert, and avoid self-medicating without a doctor's advice.`
      );
    }

    // 2. Direct Disease Lookup
    const matchedDisease = data.diseases.find((d) => {
      const nameLower = d.name.toLowerCase();
      return text.includes(nameLower) || nameLower.split(/[\s()]+/).some((w) => w.length > 4 && text.includes(w));
    });

    if (matchedDisease) {
      return (
        `🩺 ${matchedDisease.name} (${matchedDisease.season.toUpperCase()} • ${matchedDisease.severity} Severity)\n\n` +
        `• Symptoms: ${matchedDisease.symptoms.join(", ")}\n` +
        `• Care & Medication: ${matchedDisease.medicationAndCure}\n` +
        `• Prevention: ${matchedDisease.prevention.join("; ")}\n` +
        `• ⚠️ When to see a doctor: ${matchedDisease.whenToSeeDoctor}\n\n` +
        `Note: This is educational guidance, not a medical diagnosis.`
      );
    }

    // 3. Symptom Matching Engine
    const words = text.split(/[^a-z]+/).filter((w) => w.length > 2);
    const scored = data.diseases
      .map((d) => {
        let score = 0;
        const matchedSyms = [];
        d.symptoms.forEach((sym) => {
          const symLower = sym.toLowerCase();
          if (text.includes(symLower)) {
            score += 3;
            matchedSyms.push(sym);
          } else if (words.some((w) => symLower.includes(w))) {
            score += 1;
            matchedSyms.push(sym);
          }
        });
        return { disease: d, score, matchedSyms: [...new Set(matchedSyms)] };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    if (scored.length > 0) {
      const lines = scored.map(
        (item, idx) =>
          `${idx + 1}. ${item.disease.name} (${item.disease.season.toUpperCase()}, ${item.disease.severity} severity)\n   Matched: ${item.matchedSyms.join(", ")}\n   Care: ${item.disease.medicationAndCure}`
      );
      return (
        `🔍 Based on the symptoms you described, here are the closest seasonal matches:\n\n` +
        lines.join("\n\n") +
        `\n\n💡 Ask me about any specific disease above (e.g. "Tell me more about ${scored[0].disease.name}") or consult a healthcare provider for an accurate diagnosis.`
      );
    }

    // 4. Season-Specific Preparedness & Prevention
    const seasonKeys = ["winter", "summer", "rainy"];
    const mentionedSeason =
      seasonKeys.find((s) => text.includes(s)) || (text.includes("monsoon") ? "rainy" : null);

    if (mentionedSeason) {
      const sInfo = data.seasons[mentionedSeason];
      const topDiseases = data.diseases
        .filter((d) => d.season === mentionedSeason)
        .slice(0, 4)
        .map((d) => d.name)
        .join(", ");
      return (
        `${sInfo.icon} ${sInfo.name} Health & Preparedness Guide (${sInfo.months})\n\n` +
        `${sInfo.description}\n\n` +
        `• Common Risks: ${topDiseases}\n` +
        `• Essential Kit:\n  - ${sInfo.kit.join("\n  - ")}\n\n` +
        `Ask me about any symptom or disease from ${sInfo.name} for detailed care & prevention!`
      );
    }

    // 5. General Greeting / Help
    const currentSeason = window.getCurrentSeasonId ? window.getCurrentSeasonId() : "winter";
    const sInfo = data.seasons[currentSeason];
    return (
      `👋 Hello! I'm the Season Guard AI Health Agent.\n\n` +
      `Right now we're in ${sInfo.icon} ${sInfo.name} mode. I can help you:\n` +
      `• Check symptoms (e.g., "I have high fever, headache and joint pain")\n` +
      `• Explain any of the 27 seasonal diseases, medications & prevention\n` +
      `• Build a seasonal emergency & preparedness kit\n\n` +
      `Try typing your symptoms or asking about Dengue, Flu, Heat Exhaustion, or Typhoid!`
    );
  }

  let serverProxyActive = false;

  async function checkServerProxy() {
    try {
      const res = await fetch("/api/ai-status");
      if (res.ok) {
        const data = await res.json();
        serverProxyActive = Boolean(data?.configured);
      }
    } catch {
      serverProxyActive = false;
    }
  }

  async function callGeminiIfConfigured(userText, history) {
    const apiKey = localStorage.getItem(API_KEY_STORAGE);
    if (!serverProxyActive && !apiKey) return null;

    const currentSeason = window.getCurrentSeasonId ? window.getCurrentSeasonId() : "winter";
    const diseaseNames = window.SEASON_GUARD_DATA.diseases.map((d) => `${d.name} (${d.season})`).join(", ");

    const systemPrompt =
      `You are the Season Guard AI Health Assistant. Current season context: ${currentSeason}. ` +
      `You help users understand seasonal diseases (${diseaseNames}), symptoms, prevention, and when to seek urgent medical care. ` +
      `Be concise, empathetic, structured with bullet points, and always include a brief reminder that your guidance is educational and not a medical diagnosis. ` +
      `If the user describes red-flag symptoms (chest pain, difficulty breathing, confusion, fainting, severe dehydration), advise immediate emergency medical care.`;

    const contents = [
      ...history.slice(-6).map((m) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.text }]
      })),
      { role: "user", parts: [{ text: userText }] }
    ];

    if (serverProxyActive) {
      try {
        const res = await fetch("/api/ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ systemPrompt, contents })
        });
        if (res.ok) {
          const json = await res.json();
          if (json?.reply) return json.reply;
        }
      } catch {}
    }

    if (!apiKey) return null;

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: systemPrompt }] },
            contents
          })
        }
      );
      if (!res.ok) return null;
      const json = await res.json();
      const reply = json?.candidates?.[0]?.content?.parts?.[0]?.text;
      return reply || null;
    } catch {
      return null;
    }
  }

  function renderWidget() {
    if (document.getElementById("sgAiFab")) return;

    const fab = document.createElement("button");
    fab.id = "sgAiFab";
    fab.className = "ai-fab";
    fab.innerHTML = `<span>🤖</span><span>Ask AI Health Agent</span>`;

    const drawer = document.createElement("aside");
    drawer.id = "sgAiDrawer";
    drawer.className = "ai-drawer";
    drawer.innerHTML = `
      <div class="ai-header">
        <div class="ai-header-title">
          <span style="font-size:1.35rem;">🤖</span>
          <div>
            <h3>Season Guard AI</h3>
            <span id="sgAiModeLabel">Smart Triage Engine • Ready</span>
          </div>
        </div>
        <div class="ai-header-actions">
          <button class="ai-header-btn" id="sgAiSettingsBtn" title="Configure Gemini API Key (Optional)">⚙️</button>
          <button class="ai-header-btn" id="sgAiClearBtn" title="Clear Chat">🗑️</button>
          <button class="ai-header-btn" id="sgAiCloseBtn" title="Close">✕</button>
        </div>
      </div>

      <div class="ai-settings-panel" id="sgAiSettingsPanel">
        <strong>Optional Live AI Mode (Gemini API Key)</strong>
        <span style="color:var(--text-muted);font-size:0.78rem;">Leave blank to use the built-in offline clinical triage engine. Stored only in your browser.</span>
        <div style="display:flex;gap:0.4rem;">
          <input type="password" id="sgAiKeyInput" class="sg-input" placeholder="Paste Gemini API key..." style="padding:0.4rem 0.6rem;font-size:0.82rem;">
          <button class="btn btn-primary btn-sm" id="sgAiSaveKeyBtn">Save</button>
        </div>
      </div>

      <div class="ai-messages" id="sgAiMessages"></div>

      <div class="ai-quick-chips">
        <button data-prompt="I have high fever, headache and joint pain">🤒 Check symptoms</button>
        <button data-prompt="Winter precautions and kit">❄️ Winter guide</button>
        <button data-prompt="Summer heat exhaustion care">☀️ Summer safety</button>
        <button data-prompt="How to prevent Dengue Fever?">🌧️ Dengue prevention</button>
      </div>

      <form class="ai-input-row" id="sgAiForm">
        <input type="text" id="sgAiInput" class="sg-input" placeholder="Describe symptoms or ask a question..." autocomplete="off" required>
        <button type="submit" class="btn btn-primary btn-sm">Send</button>
      </form>
    `;

    document.body.appendChild(fab);
    document.body.appendChild(drawer);

    const messagesEl = document.getElementById("sgAiMessages");
    const modeLabel = document.getElementById("sgAiModeLabel");
    const keyInput = document.getElementById("sgAiKeyInput");

    function updateModeLabel() {
      const hasKey = Boolean(localStorage.getItem(API_KEY_STORAGE));
      if (serverProxyActive) {
        modeLabel.textContent = "Gemini Live AI • Server Connected";
      } else {
        modeLabel.textContent = hasKey ? "Gemini Live AI + Local Triage" : "Smart Triage Engine • Offline Ready";
      }
      if (hasKey && keyInput) keyInput.value = localStorage.getItem(API_KEY_STORAGE);
    }

    function renderMessages() {
      let history = getHistory();
      if (history.length === 0) {
        let user = null;
        try {
          user = JSON.parse(localStorage.getItem("loggedInUser"));
        } catch {}
        const greeting = user?.username ? `Hi ${user.username}! ` : "Hi there! ";
        history = [
          {
            role: "bot",
            text:
              `${greeting}I'm the Season Guard AI Health Agent.\n\n` +
              `Tell me your symptoms (e.g., "fever and sore throat") or ask about any Winter, Summer, or Monsoon illness for instant guidance.`
          }
        ];
        saveHistory(history);
      }

      messagesEl.innerHTML = history
        .map((m) => `<div class="ai-msg ${m.role === "user" ? "user" : "bot"}">${escapeHtml(m.text)}</div>`)
        .join("");
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function escapeHtml(str) {
      return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    }

    async function handleSend(text) {
      const trimmed = text.trim();
      if (!trimmed) return;

      const history = getHistory();
      history.push({ role: "user", text: trimmed });
      saveHistory(history);
      renderMessages();

      const typingEl = document.createElement("div");
      typingEl.className = "ai-msg bot";
      typingEl.textContent = "Analyzing...";
      messagesEl.appendChild(typingEl);
      messagesEl.scrollTop = messagesEl.scrollHeight;

      let reply = await callGeminiIfConfigured(trimmed, history);
      if (!reply) {
        reply = buildLocalResponse(trimmed);
      }

      typingEl.remove();
      history.push({ role: "bot", text: reply });
      saveHistory(history);
      renderMessages();
    }

    fab.addEventListener("click", () => {
      drawer.classList.toggle("open");
      if (drawer.classList.contains("open")) {
        document.getElementById("sgAiInput")?.focus();
      }
    });

    document.getElementById("sgAiCloseBtn").addEventListener("click", () => {
      drawer.classList.remove("open");
    });

    document.getElementById("sgAiSettingsBtn").addEventListener("click", () => {
      document.getElementById("sgAiSettingsPanel").classList.toggle("open");
    });

    document.getElementById("sgAiSaveKeyBtn").addEventListener("click", () => {
      const val = keyInput.value.trim();
      if (val) {
        localStorage.setItem(API_KEY_STORAGE, val);
        window.showToast?.("Gemini API key saved for Live AI mode");
      } else {
        localStorage.removeItem(API_KEY_STORAGE);
        window.showToast?.("Switched to Built-in Offline Triage Engine");
      }
      updateModeLabel();
      document.getElementById("sgAiSettingsPanel").classList.remove("open");
    });

    document.getElementById("sgAiClearBtn").addEventListener("click", () => {
      sessionStorage.removeItem(HISTORY_KEY);
      renderMessages();
      window.showToast?.("Chat history cleared");
    });

    drawer.querySelectorAll(".ai-quick-chips button").forEach((btn) => {
      btn.addEventListener("click", () => handleSend(btn.dataset.prompt));
    });

    document.getElementById("sgAiForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("sgAiInput");
      const val = input.value;
      input.value = "";
      handleSend(val);
    });

    window.openAIAgent = function (initialPrompt) {
      drawer.classList.add("open");
      if (initialPrompt) handleSend(initialPrompt);
    };

    window.askAIAboutDisease = function (diseaseName) {
      window.openAIAgent(`Tell me about ${diseaseName}: symptoms, care, and prevention.`);
    };

    updateModeLabel();
    checkServerProxy().then(updateModeLabel);
    renderMessages();
  }

  document.addEventListener("DOMContentLoaded", renderWidget);
})();
