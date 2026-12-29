/* Construye y controla el ciclo de inicio de una sesión de práctica. */

window.PlayLearnGoSessionService = {
  createSession(options) {
    return {
      modules: options.modules,
      categoryKey: options.categoryKey,
      verbSubmode: options.verbSubmode || null,
      title: options.title,
      questions: options.questions,
      index: 0,
      correct: 0,
      hints: 0,
      errors: 0,
      points: 0,
      streakInTest: 0,
      maxStreakInTest: 0,
      hearts: 5,
      checked: false,
      usedHint: false,
      userAnswer: null,
      selectedWords: [],
      pairState: null,
      matrixState: null
    };
  },

  startVerbPractice(app) {
    const submode = document.getElementById("verbSubmodeSelect")?.value || "classic";
    const labels = {
      classic: "Solo Verbos (Mix)",
      meaning: "Verbos: Significado",
      pairs: "Verbos: Emparejar",
      write_form: "Verbos: Escribir Forma",
      tense_matrix: "Verbos: Asignar 3 Tiempos"
    };

    app.session = this.createSession({
      modules: ["verbs"],
      categoryKey: "verbs",
      verbSubmode: submode,
      title: labels[submode] || "Solo Verbos",
      questions: app.shuffle(app.generateVerbQuestions(submode)).slice(0, app.config.count)
    });

    app.navigate("quiz");
    app.renderQuestion();
  },

  startMistakeReview(app) {
    if (!app.state.mistakes.length) return;

    app.session = this.createSession({
      modules: ["review"],
      categoryKey: "review",
      title: "Repaso de Errores",
      questions: app.shuffle([...app.state.mistakes]).slice(0, app.config.count)
    });

    app.navigate("quiz");
    app.renderQuestion();
  },

  startLesson(app, modules, title, categoryKey) {
    let pool = [];

    modules.forEach(moduleName => {
      if (moduleName === "verbs") {
        pool = pool.concat(app.generateVerbQuestions("classic"));
        return;
      }

      let exercises = app.exercises.filter(exercise => exercise.module === moduleName);
      if (app.config.form !== "all") {
        const filtered = exercises.filter(exercise => exercise.form === app.config.form);
        if (filtered.length) exercises = filtered;
      }
      pool = pool.concat(exercises);
    });

    pool = app.shuffle(pool).slice(0, app.config.count);
    if (!pool.length) return app.toast("No hay ejercicios para ese filtro.");

    app.session = this.createSession({ modules, categoryKey, title, questions: pool });
    app.navigate("quiz");
    app.renderQuestion();
  },

  retryLesson(app) {
    if (app.session.categoryKey === "review") return this.startMistakeReview(app);
    if (app.session.categoryKey === "verbs" && app.session.verbSubmode) return this.startVerbPractice(app);
    return this.startLesson(app, app.session.modules, app.session.title, app.session.categoryKey);
  }
};
