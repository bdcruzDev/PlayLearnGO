/* Motor de respuestas, puntuación y finalización de una sesión. */

window.PlayLearnGoQuizEngine = {
  /** Convierte la respuesta de cada tipo de pregunta en acierto y texto esperado. */
  evaluate(app) {
    const session = app.session;
    const question = session.questions[session.index];

    let correct = false;
    let expected = "";

    if (question.kind === "choice" || question.kind === "structure") {
      correct = session.userAnswer === question.correct;
      expected = question.correct;
    } else if (question.kind === "recall") {
      const answer = window.PlayLearnGoUtils.normalizeText(session.userAnswer || "");
      correct = Array.isArray(question.accept) && question.accept.map(window.PlayLearnGoUtils.normalizeText).includes(answer);
      expected = question.accept?.[0] || "";
    } else if (question.kind === "tense_matrix") {
      const assignments = session.matrixState?.assignments || {};
      correct = assignments.presentSimple === question.expected.presentSimple
        && assignments.presentContinuous === question.expected.presentContinuous
        && assignments.pastSimple === question.expected.pastSimple;
      expected = `PS: ${question.expected.presentSimple}, PC: ${question.expected.presentContinuous}, Pasado: ${question.expected.pastSimple}`;
    } else if (question.kind === "pairs") {
      correct = Boolean(session.pairState && session.pairState.matchedIds.size === session.pairState.total);
      expected = "todos los pares";
    } else if (question.kind === "reorder") {
      correct = session.selectedWords.join(" ") === question.answer.join(" ");
      expected = question.answer.join(" ");
    } else if (question.kind === "cloze") {
      const selections = Array.from(document.querySelectorAll(".cloze-select"));
      correct = selections.every((element, index) => element.value === question.blanks[index].answer);
      expected = question.blanks.map(blank => blank.answer).join(" / ");
    }

    return { correct, expected };
  },

  /** Actualiza puntos, vidas, errores y el feedback mostrado al usuario. */
  verify(app) {
    const session = app.session;
    const question = session.questions[session.index];
    const result = this.evaluate(app);

    session.checked = true;
    const hintButton = document.getElementById("hintBtn");
    if (hintButton) hintButton.disabled = true;

    const footer = document.getElementById("quizFooter");
    const feedback = document.getElementById("feedbackArea");
    const action = document.getElementById("quizActionBtn");

    if (result.correct) {
      session.correct++;
      session.streakInTest++;
      session.maxStreakInTest = Math.max(session.maxStreakInTest, session.streakInTest);

      const points = session.usedHint ? 7 : 10;
      session.points += points;
      SoundFX.success();
      app.state.mistakes = app.state.mistakes.filter(mistake => mistake.id !== question.id);

      const topic = app.state.topicStats[question.module] || { runs: 0, passes: 0, perfects: 0, noHintPasses: 0, hits: 0 };
      topic.hits++;
      app.state.topicStats[question.module] = topic;

      footer.className = session.usedHint ? "quiz-footer correct-hint" : "quiz-footer correct";
      feedback.innerHTML = `<div class="feedback-icon">✓</div><div><div class="feedback-title">${session.usedHint ? "¡Bien con pista!" : "¡Excelente!"} ${app.getUserName()} (+${points} pts)</div><div class="feedback-detail">${question.explanation}</div></div>`;
      action.className = session.usedHint ? "btn btn-orange" : "btn btn-green";
    } else {
      session.errors++;
      session.streakInTest = 0;
      session.points -= 5;
      session.hearts = Math.max(0, session.hearts - 1);
      document.getElementById("heartsCount").textContent = session.hearts;
      SoundFX.supportiveError();

      if (!app.state.mistakes.some(mistake => mistake.id === question.id)) {
        app.state.mistakes.push(question);
      }

      footer.className = "quiz-footer wrong";
      document.getElementById("quizBody").classList.add("shake-soft");
      setTimeout(() => document.getElementById("quizBody").classList.remove("shake-soft"), 380);
      feedback.innerHTML = `<div class="feedback-icon">💪</div><div><div class="feedback-title">¡No pasa nada, ${app.getUserName()}! (-5 pts) • Correcta: ${result.expected}</div><div class="feedback-detail">${question.explanation}</div></div>`;
      action.className = "btn btn-red";
    }

    document.getElementById("liveScore").textContent = `${session.points} pts`;
    action.textContent = (session.index + 1 >= session.questions.length || session.hearts === 0) ? "Ver resultados" : "Continuar";
    action.disabled = false;
  },

  next(app) {
    if (app.session.hearts === 0 || app.session.index + 1 >= app.session.questions.length) {
      this.finish(app);
      return;
    }

    app.session.index++;
    app.renderQuestion();
  },

  /** Consolida XP, rachas, récords, historial y logros al terminar. */
  finish(app) {
    const session = app.session;
    const total = session.questions.length;
    const maxPoints = total * 10;
    const percentage = Math.max(0, Math.min(100, Math.round((session.points / Math.max(1, maxPoints)) * 100)));
    const gainedXp = Math.max(0, session.points);

    app.state.xp += gainedXp;
    app.state.dailyXp += gainedXp;
    if (app.state.dailyXp >= app.state.goalXp) app.state.dailyGoalHits++;

    app.state.totalCorrect += session.correct;
    if (session.categoryKey === "review") app.state.reviewRuns++;
    if (session.hints === 0) app.state.noHintTests++;
    if (percentage === 100) app.state.perfectTests++;
    if (percentage >= 70) app.state.passedTests++;
    if (session.maxStreakInTest >= 5) app.state.hasStreak5 = true;

    const today = new Date().toISOString().slice(0, 10);
    if (app.state.lastStudyDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      app.state.streak = app.state.lastStudyDate === yesterday ? app.state.streak + 1 : 1;
      app.state.lastStudyDate = today;
    }

    if (session.categoryKey !== "review") {
      const topic = app.state.topicStats[session.categoryKey] || { runs: 0, passes: 0, perfects: 0, noHintPasses: 0, hits: 0 };
      topic.runs++;
      if (percentage >= 70) topic.passes++;
      if (percentage === 100) topic.perfects++;
      if (percentage >= 70 && session.hints === 0) topic.noHintPasses++;
      app.state.topicStats[session.categoryKey] = topic;
    }

    let isNewBest = false;
    if (session.categoryKey !== "review") {
      const previous = app.state.categoryBests[session.categoryKey];
      if (!previous || percentage > previous.pct || (percentage === previous.pct && session.points > previous.pts)) {
        app.state.categoryBests[session.categoryKey] = { pct: percentage, pts: session.points };
        isNewBest = true;
      }
    }

    app.state.history.unshift({
      date: new Date().toLocaleDateString("es-ES", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }),
      module: session.title,
      pct: percentage,
      pts: session.points,
      maxPts: maxPoints,
      correct: `${session.correct}/${total}`,
      hints: session.hints,
      errors: session.errors
    });
    app.state.history = app.state.history.slice(0, 50);

    const newlyUnlocked = app.checkAchievements([]);
    app.saveState();

    document.getElementById("resEmoji").textContent = percentage >= 80 ? "🎉" : percentage >= 50 ? "💪" : "📚";
    document.getElementById("resTitle").textContent = session.hearts === 0 ? "¡Se acabaron las vidas!" : `¡Buen trabajo, ${app.getUserName()}!`;
    document.getElementById("resSub").textContent = `Ganaste +${gainedXp} XP. Estás ${app.getReadyWord()} para el siguiente reto.`;
    document.getElementById("newRecordTag").classList.toggle("hidden", !isNewBest);
    document.getElementById("resPct").textContent = `${percentage}%`;
    document.getElementById("resPts").textContent = `${session.points}/${maxPoints}`;
    document.getElementById("resOk").textContent = `${session.correct}/${total}`;
    document.getElementById("resHints").textContent = session.hints;
    document.getElementById("resErr").textContent = session.errors;

    if (percentage >= 70 || newlyUnlocked.length > 0) {
      SoundFX.fanfare();
      Confetti.launch();
    }
    if (newlyUnlocked.length > 0) app.showAchievementBanners(newlyUnlocked);
    app.navigate("results");
  }
};
