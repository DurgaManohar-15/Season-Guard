// Season Guard - Shared Renderer for Seasonal & All-Diseases Explorer Pages

window.initSeasonExplorer = function (options) {
  const { fixedSeason = null, containerId = "diseaseGrid", kitContainerId = "seasonKitList" } = options || {};
  const data = window.SEASON_GUARD_DATA;
  if (!data) return;

  const grid = document.getElementById(containerId);
  const searchInput = document.getElementById("diseaseSearch");
  const severitySelect = document.getElementById("severityFilter");
  const categorySelect = document.getElementById("categoryFilter");
  const seasonFilterEl = document.getElementById("seasonFilter");
  const countBadge = document.getElementById("resultsCount");

  // Populate category dropdown dynamically
  if (categorySelect) {
    const pool = fixedSeason ? data.diseases.filter((d) => d.season === fixedSeason) : data.diseases;
    const cats = [...new Set(pool.map((d) => d.category))].sort();
    cats.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      categorySelect.appendChild(opt);
    });
  }

  // Render Season Preparedness Kit if applicable
  if (fixedSeason && kitContainerId) {
    const kitEl = document.getElementById(kitContainerId);
    const sInfo = data.seasons[fixedSeason];
    if (kitEl && sInfo) {
      kitEl.innerHTML = sInfo.kit
        .map((item) => `<li style="margin-bottom:0.35rem;">✅ ${item}</li>`)
        .join("");
    }
  }

  function render() {
    if (!grid) return;
    const q = (searchInput?.value || "").trim().toLowerCase();
    const sev = severitySelect?.value || "all";
    const cat = categorySelect?.value || "all";
    const seasonVal = fixedSeason || seasonFilterEl?.value || "all";
    const bookmarks = window.getBookmarks();

    const filtered = data.diseases.filter((d) => {
      if (seasonVal !== "all" && d.season !== seasonVal) return false;
      if (sev !== "all" && d.severity !== sev) return false;
      if (cat !== "all" && d.category !== cat) return false;
      if (q) {
        const hay = `${d.name} ${d.category} ${d.symptoms.join(" ")} ${d.medicationAndCure}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (countBadge) countBadge.textContent = `${filtered.length} condition${filtered.length === 1 ? "" : "s"}`;

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="sg-card" style="grid-column:1/-1;text-align:center;padding:2.5rem;">
        <h3>No matching seasonal conditions found</h3>
        <p style="color:var(--text-muted);margin-top:0.4rem;">Try clearing your search or filters, or ask the AI Health Agent.</p>
      </div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((d) => {
        const isSaved = bookmarks.includes(d.id);
        return `
          <article class="sg-card disease-card">
            <div class="disease-card-top">
              <div>
                <div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-bottom:0.4rem;">
                  <span class="badge badge-${d.season}">${d.season.toUpperCase()}</span>
                  <span class="badge badge-${d.severity.toLowerCase()}">${d.severity}</span>
                  <span class="badge badge-neutral">${d.category}</span>
                </div>
                <h3>${d.name}</h3>
              </div>
              <button class="sg-icon-btn" title="${isSaved ? "Remove bookmark" : "Save condition"}"
                onclick="window.toggleBookmark('${d.id}', '${d.name.replace(/'/g, "\\'")}')">
                ${isSaved ? "★" : "☆"}
              </button>
            </div>

            <div class="symptom-tags">
              ${d.symptoms.slice(0, 5).map((s) => `<span class="symptom-tag">${s}</span>`).join("")}
            </div>

            <div class="disease-details-block">
              <strong>Care & Medication</strong>
              ${d.medicationAndCure}
            </div>

            <div class="disease-details-block">
              <strong>Top Prevention</strong>
              ${d.prevention[0]}
            </div>

            <div class="disease-card-actions">
              <button class="btn btn-primary btn-sm" onclick="window.openDiseaseModal('${d.id}')">Full Guide</button>
              <button class="btn btn-secondary btn-sm" onclick="window.askAIAboutDisease('${d.name.replace(/'/g, "\\'")}')">🤖 Ask AI</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  searchInput?.addEventListener("input", render);
  severitySelect?.addEventListener("change", render);
  categorySelect?.addEventListener("change", render);
  seasonFilterEl?.addEventListener("change", render);
  document.addEventListener("sg:bookmarksChanged", render);

  render();
};
