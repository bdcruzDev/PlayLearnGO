/* Renderizado de logros, récords y banners de progreso. */

window.PlayLearnGoProgressViews = {
  showAchievementBanners(app, achievements) {
    const stack = document.getElementById("achToastStack");
    if (!stack) return;

    achievements.forEach((achievement, index) => {
      setTimeout(() => {
        const toast = document.createElement("div");
        toast.className = "achievement-toast";
        toast.innerHTML = `
          <div style="font-size:2rem; flex-shrink:0;">${achievement.icon}</div>
          <div style="min-width:0;">
            <span class="ach-toast-tag">🏆 Logro desbloqueado</span>
            <div style="font-weight:900; font-size:0.95rem;">${achievement.name}</div>
            <div style="font-size:0.82rem;">${achievement.desc}</div>
          </div>
          <button type="button" class="ach-toast-close" aria-label="Cerrar logro">✕</button>
        `;

        let timer = null;
        const dismiss = () => {
          clearTimeout(timer);
          toast.classList.add("removing");
          setTimeout(() => toast.remove(), 220);
        };
        const startTimer = () => {
          clearTimeout(timer);
          timer = setTimeout(dismiss, 5200);
        };

        toast.addEventListener("click", dismiss);
        toast.querySelector(".ach-toast-close").addEventListener("click", event => {
          event.stopPropagation();
          dismiss();
        });
        toast.addEventListener("mouseenter", () => clearTimeout(timer));
        toast.addEventListener("mouseleave", startTimer);

        stack.appendChild(toast);
        startTimer();
      }, index * 140);
    });
  },

  renderAchievements(app) {
    const unlocked = app.state.unlockedAchievements.length;
    document.getElementById("achSubtitle").textContent =
      `${app.getUserName()}, has desbloqueado ${unlocked} de ${ACHIEVEMENTS_CATALOG.length} logros (50 generales + 50 por tema).`;

    const items = app.achFilter === "all"
      ? ACHIEVEMENTS_CATALOG
      : ACHIEVEMENTS_CATALOG.filter(achievement => achievement.category === app.achFilter);

    document.getElementById("achievementsGrid").innerHTML = items.map(achievement => {
      const value = Math.min(achievement.goal, achievement.getVal(app.state));
      const percentage = Math.round((value / achievement.goal) * 100);
      const isUnlocked = app.state.unlockedAchievements.includes(achievement.id);

      return `
        <div class="ach-card ${isUnlocked ? "unlocked" : "locked"}">
          <div class="ach-icon">${achievement.icon}</div>
          <div class="ach-info">
            <div class="ach-name">${achievement.name} ${isUnlocked ? "✓" : ""}</div>
            <div class="ach-desc">${achievement.desc} (${value}/${achievement.goal})</div>
            <div class="progress-track" style="height:9px;">
              <div class="progress-fill" style="width:${percentage}%; background:${isUnlocked ? "var(--gold-dark)" : "var(--blue)"};"></div>
            </div>
          </div>
        </div>
      `;
    }).join("");
  },

  renderRecords(app) {
    const labels = {
      presentSimple: "Presente Simple",
      presentContinuous: "Presente Continuo",
      pastSimple: "Pasado Simple",
      verbs: "Verbos",
      mixed: "Modo Mixto"
    };

    document.getElementById("bestsGrid").innerHTML = Object.entries(labels).map(([key, label]) => {
      const best = app.state.categoryBests[key];
      return `
        <div class="best-card">
          <div class="lbl">${label}</div>
          <div class="val">${best ? best.pct + "%" : "—"}</div>
          <div class="sub">${best ? best.pts + " pts récord" : "Sin intentos"}</div>
        </div>
      `;
    }).join("");

    const recent = [...app.state.history].slice(0, 10).reverse();
    const chart = document.getElementById("recordsChart");

    chart.innerHTML = !recent.length
      ? `<div style="margin:auto; color:var(--text-muted); font-size:0.9rem;">Completa un test para ver tu gráfica 📈</div>`
      : recent.map((history, index) => `
          <div class="chart-col">
            <div class="chart-bar" style="height:${Math.max(8, history.pct)}%; background:${history.pct >= 80 ? "var(--green)" : history.pct >= 50 ? "var(--orange)" : "var(--red)"};"><span>${history.pct}%</span></div>
            <div style="font-size:0.7rem; color:var(--text-muted); font-weight:700;">#${index + 1}</div>
          </div>
        `).join("");

    const tableBody = document.getElementById("historyTableBody");
    tableBody.innerHTML = !app.state.history.length
      ? `<tr><td colspan="7" style="text-align:center; color:var(--text-muted);">Aún no hay registros.</td></tr>`
      : app.state.history.map(history => `
          <tr>
            <td>${history.date}</td>
            <td><strong>${history.module}</strong></td>
            <td><strong>${history.pct}%</strong></td>
            <td>${history.pts}/${history.maxPts}</td>
            <td>${history.correct}</td>
            <td>${history.hints}</td>
            <td>${history.errors}</td>
          </tr>
        `).join("");
  }
};
