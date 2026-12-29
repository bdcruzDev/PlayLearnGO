/* ==========================================================================
   1. SERVICIOS COMPARTIDOS
   El controlador recibe implementaciones reutilizables sin acoplarse a sus detalles.
   ========================================================================== */
const PlayLearnGoEffects = window.PlayLearnGoEffects;
const PlayLearnGoStorage = window.PlayLearnGoStorage;
const PlayLearnGoUtils = window.PlayLearnGoUtils;
const SoundFX = PlayLearnGoEffects.sound;
const Confetti = PlayLearnGoEffects.confetti;

/* ==========================================================================
   2. ORQUESTADOR PLAYLEARN GO
   Conserva estado compartido y expone fachadas compatibles con el HTML existente.
   La lógica especializada vive en servicios y features independientes.
   ========================================================================== */
    const App = {
      verbs: [],
      exercises: [],
      jsonTab: "verbs",
      achFilter: "all",
      selectedGenderTemp: "m",
      config: { count: 10, form: "all" },
      state: {
        profile: null,
        theme: "light",
        xp: 0,
        dailyXp: 0,
        dailyDate: null,
        dailyGoalHits: 0,
        goalXp: 30,
        goalFreq: "Todos los días",
        streak: 0,
        lastStudyDate: null,
        totalCorrect: 0,
        noHintTests: 0,
        perfectTests: 0,
        passedTests: 0,
        hasStreak5: false,
        reviewRuns: 0,
        audioPlays: 0,
        topicStats: {},
        unlockedAchievements: [],
        categoryBests: {},
        mistakes: [],
        history: []
      },
      session: null,

      // Punto de arranque: carga datos, normaliza estado y prepara la primera vista.
      init() {
        this.loadData();
        this.auditJsonData();
        this.loadState();
        this.applyTheme(this.state.theme);
        this.checkDailyReset();
        this.renderHeader();
        this.renderDashboard();
        if (!this.state.profile) this.openProfileModal(true);
      },

      getVerbMeaningForTense(verb, tense) {
        return window.PlayLearnGoVerbQuestions.getMeaningForTense(verb, tense);
      },

      auditJsonData() {
        window.PlayLearnGoDataLoader.audit({
          verbs: this.verbs,
          exercises: this.exercises
        });
      },

      loadData() {
        try {
          this.verbs = window.PlayLearnGoDataLoader.loadVerbs(DEFAULT_VERBS);
          this.exercises = window.PlayLearnGoDataLoader.loadExercises(DEFAULT_EXERCISES);
        } catch {
          this.verbs = DEFAULT_VERBS;
          this.exercises = DEFAULT_EXERCISES;
        }
      },

      // Persistencia de estado aislada en el repositorio local.
      loadState() {
        this.state = PlayLearnGoStorage.loadState(this.state);
      },

      saveState() {
        PlayLearnGoStorage.saveState(this.state);
        this.renderHeader();
      },

      checkDailyReset() {
        const today = new Date().toISOString().slice(0, 10);
        if (this.state.dailyDate !== today) {
          this.state.dailyDate = today;
          this.state.dailyXp = 0;
        }
      },

      getWelcomeWord() {
        const g = this.state.profile?.gender || "n";
        return g === "m" ? "Bienvenido" : g === "f" ? "Bienvenida" : "Hola";
      },
      getReadyWord() {
        const g = this.state.profile?.gender || "n";
        return g === "m" ? "listo" : g === "f" ? "lista" : "listo/a";
      },
      getUserName() { return this.state.profile?.name || "Jugador"; },

      speak(text) {
        if (!("speechSynthesis" in window)) return this.toast("Tu navegador no soporta voz.");
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "en-US";
        u.rate = 0.92;
        window.speechSynthesis.speak(u);
        this.state.audioPlays++;
        const newly = this.checkAchievements([]);
        this.saveState();
        if (newly.length) this.showAchievementBanners(newly);
      },

      toggleTheme() {
        const next = this.state.theme === "dark" ? "light" : "dark";
        this.state.theme = next;
        this.applyTheme(next);
        this.saveState();
      },
      applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        document.getElementById("themeBtn").textContent = theme === "dark" ? "☀️" : "🌙";
      },

      toggleSound() {
        SoundFX.enabled = !SoundFX.enabled;
        document.getElementById("soundBtn").textContent = SoundFX.enabled ? "🔊" : "🔇";
        this.toast(SoundFX.enabled ? "Sonido activado" : "Sonido silenciado");
      },

      // Navegación de vistas: solo controla visibilidad y delega el contenido.
      navigate(view) {
        ["dashboardView", "quizView", "resultsView", "achievementsView", "recordsView"].forEach(id => {
          document.getElementById(id).classList.add("hidden");
        });
        document.querySelectorAll(".nav-tab").forEach(t => t.classList.toggle("active", t.dataset.nav === view));
        if (view === "dashboard") { document.getElementById("dashboardView").classList.remove("hidden"); this.renderDashboard(); }
        else if (view === "achievements") { document.getElementById("achievementsView").classList.remove("hidden"); this.renderAchievements(); }
        else if (view === "records") { document.getElementById("recordsView").classList.remove("hidden"); this.renderRecords(); }
        else if (view === "quiz") { document.getElementById("quizView").classList.remove("hidden"); }
        else if (view === "results") { document.getElementById("resultsView").classList.remove("hidden"); }
      },

      renderHeader() {
        document.getElementById("topStreak").textContent = this.state.streak;
        document.getElementById("topXP").textContent = this.state.xp;
      },

      renderDashboard() {
        document.getElementById("greetingTitle").textContent = `¡${this.getWelcomeWord()}, ${this.getUserName()}!`;
        const ready = this.getReadyWord();
        document.getElementById("greetingSubtitle").textContent = `¿${ready.charAt(0).toUpperCase() + ready.slice(1)} para jugar y practicar inglés?`;

        const pctDaily = Math.min(100, Math.round((this.state.dailyXp / Math.max(1, this.state.goalXp)) * 100));
        document.getElementById("dailyXpText").textContent = `${this.state.dailyXp} / ${this.state.goalXp} XP`;
        document.getElementById("dailyFreqText").textContent = this.state.goalFreq;
        document.getElementById("dailyXpFill").style.width = `${pctDaily}%`;

        ["presentSimple", "presentContinuous", "pastSimple", "verbs", "mixed"].forEach(k => {
          const el = document.getElementById(`best-${k}`);
          if (!el) return;
          const b = this.state.categoryBests[k];
          el.textContent = b ? `Récord: ${b.pct}% (${b.pts} pts)` : "Récord: —";
        });

        const mc = this.state.mistakes.length;
        document.getElementById("mistakeCountTitle").textContent = mc;
        document.getElementById("mistakeCountBadge").textContent = `${mc} pendiente${mc === 1 ? "" : "s"}`;
        document.getElementById("reviewMistakesBtn").disabled = mc === 0;
        this.updateMixCount();
      },

      // Configuración compartida por todas las rutas de práctica.
      setConfig(key, val) {
        this.config[key] = val;
        if (key === "count") document.querySelectorAll("[data-count]").forEach(c => c.classList.toggle("active", Number(c.dataset.count) === val));
        else document.querySelectorAll("[data-form]").forEach(c => c.classList.toggle("active", c.dataset.form === val));
      },

      updateMixCount() {
        document.getElementById("mixCountText").textContent = document.querySelectorAll(".mix-check:checked").length;
      },

      // Fachada pública para el generador especializado de preguntas verbales.
      generateVerbQuestions(submode = "classic") {
        return window.PlayLearnGoVerbQuestions.generate({
          submode,
          verbs: this.verbs,
          count: this.config.count
        });
      },

      // Construcción de sesión delegada al servicio de práctica.
      startVerbPractice() {
        window.PlayLearnGoSessionService.startVerbPractice(this);
      },

      pickDistractors(arr, key, exclude, n) {
        return window.PlayLearnGoVerbQuestions.pickDistractors(arr, key, exclude, n);
      },

      // Inicia rutas compuestas sin construir internamente las preguntas.
      startMixed() {
        const mods = Array.from(document.querySelectorAll(".mix-check:checked")).map(c => c.value);
        if (!mods.length) return this.toast("Selecciona al menos un tema.");
        this.startLesson(mods, "Modo Mixto", "mixed");
      },

      // Inicio y límites del repaso delegados al servicio de sesión.
      startMistakeReview() {
        window.PlayLearnGoSessionService.startMistakeReview(this);
      },

      // Mezcla y validación del pool delegadas al servicio de sesión.
      startLesson(modules, title, categoryKey) {
        window.PlayLearnGoSessionService.startLesson(this, modules, title, categoryKey);
      },

      // Reintento conservando el tipo original de la sesión.
      retryLesson() {
        window.PlayLearnGoSessionService.retryLesson(this);
      },

      renderQuestion() {
        const s = this.session;
        const q = s.questions[s.index];
        s.checked = false; s.usedHint = false; s.userAnswer = null; s.selectedWords = []; s.pairState = null; s.matrixState = null;

        document.getElementById("quizProgressFill").style.width = `${(s.index / s.questions.length) * 100}%`;
        document.getElementById("liveScore").textContent = `${s.points} pts`;
        document.getElementById("heartsCount").textContent = s.hearts;

        const modNames = { presentSimple: "Presente Simple", presentContinuous: "Presente Continuo", pastSimple: "Pasado Simple", verbs: "Verbos" };
        const kindNames = { choice: "Selección", reorder: "Ordenar oración", cloze: "Completar párrafo", structure: "Estructura", pairs: "Emparejar", recall: "Escribir forma", tense_matrix: "Asignar 3 tiempos" };
        const formNames = { "+": "Afirmación (+)", "-": "Negación (-)", "?": "Pregunta (?)" };

        document.getElementById("qBadges").innerHTML = `
          <span class="q-badge tense">${modNames[q.module] || "Repaso"}</span>
          <span class="q-badge kind">${kindNames[q.kind]}</span>
          ${q.module !== "verbs" ? `<span class="q-badge form">${formNames[q.form] || q.form}</span>` : ""}
        `;

        const qTitle = document.getElementById("qTitle");
        const qContent = document.getElementById("qContent");
        qContent.innerHTML = "";

        const card = document.createElement("div");
        card.className = "prompt-card";
        const speechBtn = q.speech ? `<button type="button" class="speak-btn" onclick="App.speak('${q.speech.replace(/'/g, "\\'")}')">🔊 Escuchar</button>` : "";
        card.innerHTML = `<div class="prompt-main-row"><span>${q.kind === "reorder" ? `🗣️ "${q.prompt}"` : q.prompt}</span>${speechBtn}</div>`;

        if (q.formula) {
          const hintLabel = q.kind === "recall" ? "💡 Ver pista de significado (-3 pts)" : "💡 Ver pista de estructura (-3 pts)";
          card.innerHTML += `
            <div>
              <button type="button" class="hint-btn" id="hintBtn" onclick="App.revealHint()">${hintLabel}</button>
              <div class="hint-box hidden" id="hintBox">📐 ${q.formula}</div>
            </div>
          `;
        }
        qContent.appendChild(card);

        if (q.kind === "choice" || q.kind === "structure") {
          qTitle.textContent = q.kind === "structure" ? "Identifica la estructura gramatical" : "Elige la respuesta correcta";
          const grid = document.createElement("div");
          grid.className = "options-grid";
          q.options.forEach((opt, i) => {
            const btn = document.createElement("button");
            btn.className = "option-btn";
            btn.innerHTML = `<span class="option-key">${i + 1}</span><span>${opt}</span>`;
            btn.onclick = () => {
              if (s.checked) return;
              SoundFX.click();
              grid.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));
              btn.classList.add("selected");
              s.userAnswer = opt;
              document.getElementById("quizActionBtn").disabled = false;
            };
            grid.appendChild(btn);
          });
          qContent.appendChild(grid);
        } else if (q.kind === "recall") {
          qTitle.textContent = "Escribe la forma verbal solicitada en inglés";
          const input = document.createElement("input");
          input.type = "text";
          input.className = "recall-input";
          input.placeholder = q.placeholder || "Escribe aquí en inglés...";
          input.autocomplete = "off";
          input.oninput = () => {
            s.userAnswer = input.value.trim().replace(/\s+/g, " ");
            document.getElementById("quizActionBtn").disabled = s.userAnswer.length === 0;
          };
          input.onkeydown = e => {
            if (e.key === "Enter" && !document.getElementById("quizActionBtn").disabled) this.handleQuizAction();
          };
          qContent.appendChild(input);
        } else if (q.kind === "tense_matrix") {
          qTitle.textContent = "Asigna una opción del banco a cada tiempo";
          const slots = [
            { key: "presentSimple", label: "Presente Simple (3ra)" },
            { key: "presentContinuous", label: "Presente Continuo (-ing)" },
            { key: "pastSimple", label: "Pasado Simple" }
          ];
          s.matrixState = {
            activeKey: "presentSimple",
            assignments: { presentSimple: null, presentContinuous: null, pastSimple: null }
          };

          const layout = document.createElement("div");
          layout.className = "matrix-layout";

          const slotsCol = document.createElement("div");
          slotsCol.className = "matrix-slots";
          slotsCol.innerHTML = `<div class="matrix-panel-title">Casillas de tiempo</div>`;

          const poolCol = document.createElement("div");
          poolCol.className = "matrix-pool";
          poolCol.innerHTML = `<div class="matrix-panel-title">Opciones disponibles</div>`;

          const poolGrid = document.createElement("div");
          poolGrid.className = "matrix-pool-grid";

          const syncMatrixUI = () => {
            const st = s.matrixState;
            slotsCol.querySelectorAll(".matrix-slot").forEach(slotEl => {
              const key = slotEl.dataset.slotKey;
              slotEl.classList.toggle("active-slot", st.activeKey === key);
              const valEl = slotEl.querySelector(".matrix-slot-value");
              valEl.textContent = st.assignments[key] || "— Seleccionar —";
            });
            const assignedSet = new Set(Object.values(st.assignments).filter(Boolean));
            poolGrid.querySelectorAll(".matrix-chip").forEach(chipEl => {
              chipEl.classList.toggle("used", assignedSet.has(chipEl.dataset.value));
            });
            const complete = slots.every(sl => Boolean(st.assignments[sl.key]));
            s.userAnswer = complete ? { ...st.assignments } : null;
            document.getElementById("quizActionBtn").disabled = !complete;
          };

          slots.forEach(sl => {
            const row = document.createElement("div");
            row.className = "matrix-slot";
            row.dataset.slotKey = sl.key;
            row.innerHTML = `
              <span class="matrix-slot-label">${sl.label}</span>
              <span class="matrix-slot-value">— Seleccionar —</span>
              <button type="button" class="matrix-clear-btn" aria-label="Limpiar ${sl.label}">✕</button>
            `;
            row.onclick = () => {
              if (s.checked) return;
              SoundFX.click();
              s.matrixState.activeKey = sl.key;
              syncMatrixUI();
            };
            row.querySelector(".matrix-clear-btn").onclick = e => {
              e.stopPropagation();
              if (s.checked) return;
              SoundFX.click();
              s.matrixState.assignments[sl.key] = null;
              s.matrixState.activeKey = sl.key;
              syncMatrixUI();
            };
            slotsCol.appendChild(row);
          });

          q.options.forEach(opt => {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "matrix-chip";
            chip.dataset.value = opt;
            chip.textContent = opt;
            chip.onclick = () => {
              if (s.checked) return;
              SoundFX.click();
              const st = s.matrixState;
              const prevKey = Object.keys(st.assignments).find(k => st.assignments[k] === opt);
              if (prevKey) st.assignments[prevKey] = null;
              st.assignments[st.activeKey] = opt;
              const nextEmpty = slots.find(sl => !st.assignments[sl.key]);
              if (nextEmpty) st.activeKey = nextEmpty.key;
              syncMatrixUI();
            };
            poolGrid.appendChild(chip);
          });

          poolCol.appendChild(poolGrid);
          layout.appendChild(slotsCol);
          layout.appendChild(poolCol);
          qContent.appendChild(layout);
          syncMatrixUI();
        } else if (q.kind === "pairs") {
          qTitle.textContent = "Selecciona una forma y luego su significado";
          const leftItems = this.shuffle(q.pairs.map(p => ({ id: p.id, text: p.left })));
          const rightItems = this.shuffle(q.pairs.map(p => ({ id: p.id, text: p.right })));
          s.pairState = { selectedLeft: null, selectedRight: null, matchedIds: new Set(), total: q.pairs.length };

          const grid = document.createElement("div");
          grid.className = "pairs-grid";
          const leftCol = document.createElement("div"); leftCol.className = "pair-col";
          const rightCol = document.createElement("div"); rightCol.className = "pair-col";

          const tryMatch = () => {
            const st = s.pairState;
            if (!st.selectedLeft || !st.selectedRight) return;
            if (st.selectedLeft.dataset.pairId === st.selectedRight.dataset.pairId) {
              SoundFX.click();
              st.matchedIds.add(st.selectedLeft.dataset.pairId);
              st.selectedLeft.classList.remove("selected");
              st.selectedRight.classList.remove("selected");
              st.selectedLeft.classList.add("matched");
              st.selectedRight.classList.add("matched");
              st.selectedLeft.disabled = true;
              st.selectedRight.disabled = true;
              st.selectedLeft = null;
              st.selectedRight = null;
              if (st.matchedIds.size === st.total) {
                s.userAnswer = true;
                document.getElementById("quizActionBtn").disabled = false;
              }
            } else {
              SoundFX.supportiveError();
              st.selectedLeft.classList.add("shake-soft");
              st.selectedRight.classList.add("shake-soft");
              setTimeout(() => {
                st.selectedLeft?.classList.remove("selected", "shake-soft");
                st.selectedRight?.classList.remove("selected", "shake-soft");
                st.selectedLeft = null;
                st.selectedRight = null;
              }, 320);
            }
          };

          leftItems.forEach(item => {
            const b = document.createElement("button");
            b.className = "pair-tile";
            b.dataset.pairId = item.id;
            b.textContent = item.text;
            b.onclick = () => {
              if (s.checked || b.disabled) return;
              leftCol.querySelectorAll(".pair-tile").forEach(x => x.classList.remove("selected"));
              b.classList.add("selected");
              s.pairState.selectedLeft = b;
              tryMatch();
            };
            leftCol.appendChild(b);
          });

          rightItems.forEach(item => {
            const b = document.createElement("button");
            b.className = "pair-tile";
            b.dataset.pairId = item.id;
            b.textContent = item.text;
            b.onclick = () => {
              if (s.checked || b.disabled) return;
              rightCol.querySelectorAll(".pair-tile").forEach(x => x.classList.remove("selected"));
              b.classList.add("selected");
              s.pairState.selectedRight = b;
              tryMatch();
            };
            rightCol.appendChild(b);
          });

          grid.appendChild(leftCol);
          grid.appendChild(rightCol);
          qContent.appendChild(grid);
        } else if (q.kind === "reorder") {
          qTitle.textContent = "Ordena las palabras para formar la oración";
          const dz = document.createElement("div");
          dz.className = "dropzone";
          dz.id = "dropzone";
          const bank = document.createElement("div");
          bank.className = "word-bank";
          this.shuffle([...q.answer, ...(q.distractors || [])]).forEach(word => {
            const t = document.createElement("button");
            t.className = "word-tile";
            t.textContent = word;
            t.onclick = () => {
              if (s.checked) return;
              SoundFX.click();
              t.classList.add("used");
              const clone = document.createElement("button");
              clone.className = "word-tile in-answer";
              clone.textContent = word;
              clone.onclick = () => {
                if (s.checked) return;
                SoundFX.click();
                clone.remove();
                t.classList.remove("used");
                s.selectedWords = Array.from(dz.querySelectorAll(".word-tile")).map(x => x.textContent);
                document.getElementById("quizActionBtn").disabled = s.selectedWords.length === 0;
              };
              dz.appendChild(clone);
              s.selectedWords = Array.from(dz.querySelectorAll(".word-tile")).map(x => x.textContent);
              document.getElementById("quizActionBtn").disabled = s.selectedWords.length === 0;
            };
            bank.appendChild(t);
          });
          qContent.appendChild(dz);
          qContent.appendChild(bank);
        } else if (q.kind === "cloze") {
          qTitle.textContent = "Completa el párrafo correctamente";
          const box = document.createElement("div");
          box.className = "cloze-box";
          let html = q.text;
          q.blanks.forEach((b, i) => {
            const opts = this.shuffle([...b.options]);
            html = html.replace(`___${i}___`, `<select class="cloze-select" data-i="${i}" onchange="App.checkCloze()"><option value="">___</option>${opts.map(o => `<option value="${o}">${o}</option>`).join("")}</select>`);
          });
          box.innerHTML = html;
          qContent.appendChild(box);
        }

        const f = document.getElementById("quizFooter");
        f.className = "quiz-footer";
        document.getElementById("feedbackArea").innerHTML = `<div style="color:var(--text-muted); font-weight:700; font-size:0.88rem;">Responde y presiona <strong>Verificar</strong>.</div>`;
        const ab = document.getElementById("quizActionBtn");
        ab.className = "btn btn-green";
        ab.textContent = "Verificar";
        ab.disabled = true;
      },

      // Actualiza el estado habilitado del botón para preguntas tipo cloze.
      checkCloze() {
        const all = Array.from(document.querySelectorAll(".cloze-select")).every(s => s.value !== "");
        document.getElementById("quizActionBtn").disabled = !all;
      },

      revealHint() {
        if (this.session.checked || this.session.usedHint) return;
        this.session.usedHint = true;
        this.session.hints++;
        SoundFX.hint();
        document.getElementById("hintBtn")?.classList.add("hidden");
        document.getElementById("hintBox")?.classList.remove("hidden");
      },

      handleQuizAction() {
        if (!this.session.checked) this.verifyAnswer();
        else this.nextQuestion();
      },

      // Validación aislada en el motor de quiz.
      verifyAnswer() {
        window.PlayLearnGoQuizEngine.verify(this);
      },

      // Avanza la sesión o delega el cierre al motor.
      nextQuestion() {
        window.PlayLearnGoQuizEngine.next(this);
      },

      // Consolidación de resultados delegada al motor de quiz.
      finishLesson() {
        window.PlayLearnGoQuizEngine.finish(this);
      },

      checkAchievements(acc) {
        return window.PlayLearnGoAchievements.check(this.state, ACHIEVEMENTS_CATALOG);
      },

      // Presentación de logros delegada a la vista de progreso.
      showAchievementBanners(achievements) {
        window.PlayLearnGoProgressViews.showAchievementBanners(this, achievements);
      },

      setAchFilter(f) {
        this.achFilter = f;
        document.querySelectorAll("[data-ach]").forEach(b => b.classList.toggle("active", b.dataset.ach === f));
        this.renderAchievements();
      },

      // Renderizado de la cuadrícula de logros delegado a ProgressViews.
      renderAchievements() {
        window.PlayLearnGoProgressViews.renderAchievements(this);
      },

      // Renderizado de récords e historial delegado a ProgressViews.
      renderRecords() {
        window.PlayLearnGoProgressViews.renderRecords(this);
      },

      // Apertura de perfil delegada al controlador de ajustes.
      openProfileModal(isOnboarding) {
        window.PlayLearnGoSettingsController.openProfile(this, isOnboarding);
      },
      selectGender(g) { this.selectedGenderTemp = g; document.querySelectorAll(".gender-opt").forEach(b => b.classList.toggle("selected", b.dataset.gender === g)); },
      // Guardado del perfil delegado al controlador de ajustes.
      saveProfile() {
        window.PlayLearnGoSettingsController.saveProfile(this);
      },
      // Apertura de meta diaria delegada al controlador de ajustes.
      openGoalModal() {
        window.PlayLearnGoSettingsController.openGoal(this);
      },
      // Persistencia de meta diaria delegada al controlador de ajustes.
      saveGoalSettings() {
        window.PlayLearnGoSettingsController.saveGoal(this);
      },
      // Permiso de notificaciones delegado al controlador de ajustes.
      requestNotificationPermission() {
        window.PlayLearnGoSettingsController.requestNotifications(this);
      },
      // Prueba de notificación delegada al controlador de ajustes.
      testNotification() {
        window.PlayLearnGoSettingsController.testNotification(this);
      },
      // Exportación de progreso delegada al controlador de ajustes.
      exportFullProgress() {
        window.PlayLearnGoSettingsController.exportProgress(this);
      },
      // Importación de progreso delegada al controlador de ajustes.
      importFullProgress(event) {
        window.PlayLearnGoSettingsController.importProgress(this, event);
      },
      // Inspector JSON delegado al controlador de ajustes.
      openJsonModal() {
        window.PlayLearnGoSettingsController.openJson(this);
      },
      // Cambio de pestaña JSON delegado al controlador de ajustes.
      switchJsonTab(tab) {
        window.PlayLearnGoSettingsController.switchJsonTab(this, tab);
      },
      // Validación JSON delegada al controlador de ajustes.
      validateCurrentJson() {
        window.PlayLearnGoSettingsController.validateJson(this);
      },
      // Guardado JSON delegado al controlador de ajustes.
      saveCustomJson() {
        window.PlayLearnGoSettingsController.saveJson(this);
      },
      // Descarga JSON delegada al controlador de ajustes.
      downloadCurrentJson() {
        window.PlayLearnGoSettingsController.downloadJson(this);
      },
      closeModal(id) { document.getElementById(id).classList.add("hidden"); },
      shuffle(arr) { return PlayLearnGoUtils.shuffle(arr); },
      toast(msg) {
        const el = document.getElementById("toast");
        el.textContent = msg; el.classList.remove("hidden");
        clearTimeout(this._t); this._t = setTimeout(() => el.classList.add("hidden"), 2500);
      }
    };

    // Exposición explícita para conservar los manejadores inline del HTML.
    // Mantener App como constante local simplifica el uso interno del objeto.
    window.App = App;

    window.addEventListener("DOMContentLoaded", () => App.init());