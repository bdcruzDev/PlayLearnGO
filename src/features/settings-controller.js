/* Gestión de perfil, metas, respaldos y datos JSON editables. */

window.PlayLearnGoSettingsController = {
  openProfile(app, isOnboarding) {
    document.getElementById("profileCloseBtn").classList.toggle("hidden", isOnboarding);
    document.getElementById("backupSection").classList.toggle("hidden", isOnboarding);
    document.getElementById("profileModalTitle").textContent = isOnboarding
      ? "👋 ¡Bienvenido a PlayLearn Go!"
      : "👤 Perfil y Respaldo";
    document.getElementById("profileNameInput").value = app.state.profile?.name || "";
    app.selectGender(app.state.profile?.gender || "m");
    document.getElementById("profileModal").classList.remove("hidden");
  },

  saveProfile(app) {
    const name = document.getElementById("profileNameInput").value.trim();
    if (!name) return app.toast("Escribe tu nombre.");

    app.state.profile = { name, gender: app.selectedGenderTemp };
    app.saveState();
    app.closeModal("profileModal");
    app.renderDashboard();
    app.toast(`¡${app.getWelcomeWord()}, ${name}!`);
  },

  openGoal(app) {
    document.getElementById("goalXpSelect").value = String(app.state.goalXp);
    document.getElementById("goalFreqSelect").value = app.state.goalFreq;
    document.getElementById("goalModal").classList.remove("hidden");
  },

  saveGoal(app) {
    app.state.goalXp = Number(document.getElementById("goalXpSelect").value);
    app.state.goalFreq = document.getElementById("goalFreqSelect").value;
    app.saveState();
    app.renderDashboard();
    app.closeModal("goalModal");
    app.toast("🎯 Meta diaria guardada.");
  },

  requestNotifications(app) {
    if (!("Notification" in window)) return app.toast("Navegador sin soporte.");
    Notification.requestPermission().then(result => {
      app.toast(result === "granted" ? "🔔 Notificaciones activadas" : "Permiso denegado.");
    });
  },

  testNotification(app) {
    if (!("Notification" in window) || Notification.permission !== "granted") {
      return app.toast("Activa primero las notificaciones.");
    }
    new Notification("PlayLearn Go", {
      body: `¡Hola ${app.getUserName()}! Meta: ${app.state.goalXp} XP (${app.state.goalFreq}).`
    });
  },

  exportProgress(app) {
    const blob = new Blob([JSON.stringify(app.state, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "playlearn_go_progreso.json";
    link.click();
  },

  importProgress(app, event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = loaded => {
      try {
        app.state = { ...app.state, ...JSON.parse(loaded.target.result) };
        app.saveState();
        app.renderDashboard();
        app.toast("✅ Progreso importado.");
      } catch {
        app.toast("❌ JSON inválido.");
      }
    };
    reader.readAsText(file);
  },

  openJson(app) {
    document.getElementById("jsonVerbsCount").textContent = app.verbs.length;
    document.getElementById("jsonExCount").textContent = app.exercises.length;
    document.getElementById("jsonValidationMsg").textContent = "";
    app.switchJsonTab("verbs");
    document.getElementById("jsonModal").classList.remove("hidden");
  },

  switchJsonTab(app, tab) {
    app.jsonTab = tab;
    document.getElementById("jsonArea").value = JSON.stringify(tab === "verbs" ? app.verbs : app.exercises, null, 2);
  },

  validateJson(app) {
    const message = document.getElementById("jsonValidationMsg");

    try {
      const values = JSON.parse(document.getElementById("jsonArea").value);
      if (!Array.isArray(values) || !values.length) {
        throw new Error("Debe ser un arreglo no vacío.");
      }

      if (app.jsonTab === "verbs") {
        const invalid = values.filter(verb =>
          !verb.base || !verb.past || !verb.continuous || !verb.meaningEs
          || !verb.meaningPastEs || !verb.meaningContinuousEs
          || !["regular", "irregular"].includes(verb.type)
        );
        if (invalid.length) throw new Error(`${invalid.length} verbo(s) con campos incompletos.`);

        message.style.color = "var(--green-dark)";
        message.textContent = `✅ Válido: ${values.length} verbos verificados (con tiempos y significados).`;
      } else {
        const invalid = values.filter(exercise =>
          !exercise.id || !exercise.module || !exercise.kind || !exercise.explanation
        );
        if (invalid.length) throw new Error(`${invalid.length} ejercicio(s) con campos incompletos.`);

        message.style.color = "var(--green-dark)";
        message.textContent = `✅ Válido: ${values.length} ejercicios verificados.`;
      }
    } catch (error) {
      message.style.color = "var(--red-dark)";
      message.textContent = `❌ ${error.message}`;
    }
  },

  saveJson(app) {
    try {
      const values = JSON.parse(document.getElementById("jsonArea").value);
      if (!Array.isArray(values)) throw new Error("Debe ser un arreglo JSON.");

      if (app.jsonTab === "verbs") {
        app.verbs = values;
        PlayLearnGoStorage.saveVerbs(values);
      } else {
        app.exercises = values;
        PlayLearnGoStorage.saveExercises(values);
      }
      app.toast("✅ JSON guardado.");
    } catch (error) {
      app.toast("❌ " + error.message);
    }
  },

  downloadJson(app) {
    const data = app.jsonTab === "verbs" ? app.verbs : app.exercises;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${app.jsonTab}.json`;
    link.click();
  }
};
