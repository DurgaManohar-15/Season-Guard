// Season Guard - Shared Application Utilities, Navbar, Theme & Bookmarks

(function () {
  const THEME_KEY = "sg_theme";
  const BOOKMARK_KEY = "sg_bookmarks";
  const CHECKLIST_KEY = "sg_checklist";

  // 1. Theme Management
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    const btn = document.getElementById("sgThemeToggle");
    if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    applyTheme(saved);
  }

  // 2. Toast Notifications
  window.showToast = function (message) {
    let container = document.getElementById("sgToastContainer");
    if (!container) {
      container = document.createElement("div");
      container.id = "sgToastContainer";
      container.className = "sg-toast-container";
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = "sg-toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 250);
    }, 2800);
  };

  // 3. Bookmarks
  window.getBookmarks = function () {
    try {
      return JSON.parse(localStorage.getItem(BOOKMARK_KEY)) || [];
    } catch {
      return [];
    }
  };

  window.toggleBookmark = function (diseaseId, diseaseName) {
    const list = window.getBookmarks();
    const idx = list.indexOf(diseaseId);
    if (idx === -1) {
      list.push(diseaseId);
      window.showToast(`Saved "${diseaseName}" to bookmarks`);
    } else {
      list.splice(idx, 1);
      window.showToast(`Removed "${diseaseName}" from bookmarks`);
    }
    localStorage.setItem(BOOKMARK_KEY, JSON.stringify(list));
    document.dispatchEvent(new CustomEvent("sg:bookmarksChanged"));
    return idx === -1;
  };

  // 4. Daily Checklist
  window.getChecklistState = function () {
    const today = new Date().toISOString().slice(0, 10);
    try {
      const saved = JSON.parse(localStorage.getItem(CHECKLIST_KEY));
      if (saved && saved.date === today) return saved.items || {};
    } catch {}
    return {};
  };

  window.toggleChecklistItem = function (itemId) {
    const today = new Date().toISOString().slice(0, 10);
    const items = window.getChecklistState();
    items[itemId] = !items[itemId];
    localStorage.setItem(CHECKLIST_KEY, JSON.stringify({ date: today, items }));
    return items[itemId];
  };

  // 5. Current Season Helper
  window.getCurrentSeasonId = function () {
    const month = new Date().getMonth() + 1; // 1-12
    if (month >= 3 && month <= 6) return "summer";
    if (month >= 7 && month <= 10) return "rainy";
    return "winter";
  };

  // 6. Shared Navbar & Footer Injection
  function renderNavbar() {
    const mount = document.getElementById("sgNavbarMount");
    if (!mount) return;

    const currentPage = location.pathname.split("/").pop() || "index.html";
    let user = null;
    try {
      user = JSON.parse(localStorage.getItem("loggedInUser"));
    } catch {}

    const navItems = [
      { href: "index.html", label: "Home" },
      { href: "seasons.html", label: "Seasons" },
      { href: "newsfeeds.html", label: "Newsfeeds" },
      { href: "about.html", label: "About" },
      { href: "contact.html", label: "Contact" }
    ];

    const linksHtml = navItems
      .map(
        (item) =>
          `<li><a href="${item.href}" class="${currentPage === item.href ? "active" : ""}">${item.label}</a></li>`
      )
      .join("");

    const authHtml = user
      ? `<div class="sg-user-pill" title="${user.email}">
           <span>👤</span>
           <span class="user-name-text">${user.username || user.email}</span>
         </div>
         <button class="btn btn-secondary btn-sm" id="sgLogoutBtn">Logout</button>`
      : `<a href="login.html" class="btn btn-primary btn-sm">Login / Sign Up</a>`;

    mount.innerHTML = `
      <nav class="sg-navbar">
        <div class="sg-nav-inner">
          <a href="index.html" class="sg-brand">
            <span class="sg-brand-icon">🛡️</span>
            <span>Season Guard</span>
          </a>
          <ul class="sg-nav-links" id="sgNavLinks">${linksHtml}</ul>
          <div class="sg-nav-actions">
            <button class="sg-icon-btn" id="sgThemeToggle" title="Toggle Dark/Light Mode" aria-label="Toggle theme">🌙</button>
            ${authHtml}
            <button class="sg-hamburger" id="sgHamburger" aria-label="Menu">☰</button>
          </div>
        </div>
      </nav>
    `;

    const themeBtn = document.getElementById("sgThemeToggle");
    themeBtn.textContent = (localStorage.getItem(THEME_KEY) || "light") === "dark" ? "☀️" : "🌙";
    themeBtn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });

    document.getElementById("sgHamburger")?.addEventListener("click", () => {
      document.getElementById("sgNavLinks")?.classList.toggle("open");
    });

    document.getElementById("sgLogoutBtn")?.addEventListener("click", () => {
      localStorage.removeItem("loggedInUser");
      window.showToast("Logged out successfully");
      setTimeout(() => (window.location.href = "login.html"), 500);
    });
  }

  function renderFooter() {
    const mount = document.getElementById("sgFooterMount");
    if (!mount) return;
    mount.innerHTML = `
      <footer class="sg-footer">
        <div class="sg-footer-inner">
          <div>
            <strong>🛡️ Season Guard</strong> — Seasonal Disease Prevention & AI Health Companion.
            <div style="font-size:0.8rem;margin-top:0.25rem;">Educational guidance only. Always consult a qualified healthcare professional for diagnosis or treatment.</div>
          </div>
          <div class="sg-footer-links">
            <a href="index.html">Home</a>
            <a href="seasons.html">Seasons</a>
            <a href="winter.html">Winter</a>
            <a href="summer.html">Summer</a>
            <a href="rainy.html">Rainy</a>
            <a href="newsfeeds.html">Newsfeeds</a>
            <a href="about.html">About</a>
            <a href="contact.html">Contact</a>
          </div>
        </div>
      </footer>
    `;
  }

  // 7. Disease Modal Helper
  window.openDiseaseModal = function (diseaseId) {
    const d = window.SEASON_GUARD_DATA?.diseases.find((x) => x.id === diseaseId);
    if (!d) return;

    let backdrop = document.getElementById("sgDiseaseModal");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "sgDiseaseModal";
      backdrop.className = "sg-modal-backdrop";
      backdrop.innerHTML = `<div class="sg-modal" id="sgDiseaseModalBody"></div>`;
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.classList.remove("open");
      });
      document.body.appendChild(backdrop);
    }

    const sevClass = `badge-${d.severity.toLowerCase()}`;
    const seasonClass = `badge-${d.season}`;
    const bookmarked = window.getBookmarks().includes(d.id);

    document.getElementById("sgDiseaseModalBody").innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;margin-bottom:1rem;">
        <div>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.5rem;">
            <span class="badge ${seasonClass}">${d.season.toUpperCase()}</span>
            <span class="badge ${sevClass}">${d.severity} Severity</span>
            <span class="badge badge-neutral">${d.category}</span>
            <span class="badge badge-neutral">${d.contagious ? "Contagious" : "Non-Contagious"}</span>
          </div>
          <h2 style="font-size:1.5rem;">${d.name}</h2>
        </div>
        <button class="sg-icon-btn" onclick="document.getElementById('sgDiseaseModal').classList.remove('open')">✕</button>
      </div>

      <div style="display:flex;flex-direction:column;gap:1rem;">
        <div>
          <strong>Common Symptoms</strong>
          <div class="symptom-tags" style="margin-top:0.4rem;">
            ${d.symptoms.map((s) => `<span class="symptom-tag">${s}</span>`).join("")}
          </div>
        </div>
        <div>
          <strong>Medication & Care</strong>
          <p style="color:var(--text-secondary);margin-top:0.25rem;">${d.medicationAndCure}</p>
        </div>
        <div>
          <strong>Prevention Checklist</strong>
          <ul style="margin-left:1.25rem;color:var(--text-secondary);margin-top:0.25rem;">
            ${d.prevention.map((p) => `<li>${p}</li>`).join("")}
          </ul>
        </div>
        <div style="background:var(--severity-high-bg);padding:0.85rem;border-radius:10px;">
          <strong style="color:var(--severity-high);">⚠️ When to See a Doctor</strong>
          <p style="margin-top:0.25rem;font-size:0.92rem;">${d.whenToSeeDoctor}</p>
        </div>
      </div>

      <div style="display:flex;gap:0.65rem;flex-wrap:wrap;margin-top:1.25rem;padding-top:1rem;border-top:1px solid var(--border-color);">
        <button class="btn btn-primary" onclick="window.askAIAboutDisease('${d.name}'); document.getElementById('sgDiseaseModal').classList.remove('open');">
          🤖 Ask AI Agent About ${d.name}
        </button>
        <button class="btn btn-secondary" onclick="window.toggleBookmark('${d.id}', '${d.name.replace(/'/g, "\\'")}'); window.openDiseaseModal('${d.id}');">
          ${bookmarked ? "★ Saved" : "☆ Save"}
        </button>
      </div>
    `;

    backdrop.classList.add("open");
  };

  initTheme();
  document.addEventListener("DOMContentLoaded", () => {
    renderNavbar();
    renderFooter();
  });
})();
