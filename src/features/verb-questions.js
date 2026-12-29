/* Generación de preguntas del módulo de verbos. */

window.PlayLearnGoVerbQuestions = {
  getMeaningForTense(verb, tense) {
    if (tense === "past") return verb.meaningPastEs || verb.meaningEs;
    if (tense === "continuous") return verb.meaningContinuousEs || verb.meaningEs;
    return verb.meaningEs;
  },

  pickDistractors(verbs, key, exclude, count) {
    const unique = [...new Set(verbs.map(verb => verb[key]).filter(value => value && value !== exclude))];
    return window.PlayLearnGoUtils.shuffle(unique).slice(0, count);
  },

  buildContext(verb, target) {
    const alternatives = String(verb[target.key]).split("/").map(form => form.trim()).filter(Boolean);

    for (const form of alternatives) {
      const escaped = window.PlayLearnGoUtils.escapeRegExp(form);
      const match = new RegExp(`\\b${escaped}\\b`, "i");
      if (match.test(verb.example || "")) {
        return verb.example.replace(match, "___");
      }
    }

    const fallback = {
      base: "We ___ the English exercise together after the teacher explains the instructions.",
      thirdPerson: "After class, she ___ the English activity with a partner.",
      continuous: "We are ___ the English activity at our desks right now.",
      past: "After the English lesson, we ___ the activity together before leaving."
    };

    return fallback[target.key];
  },

  generate({ submode = "classic", verbs, count }) {
    const shuffle = window.PlayLearnGoUtils.shuffle;
    const questions = [];
    const pool = shuffle([...verbs]);

    if (submode === "meaning") {
      pool.slice(0, count).forEach((verb, index) => {
        const forms = [
          { tense: "present", label: verb.base, tag: "presente simple (base)", speech: verb.base },
          { tense: "present", label: verb.thirdPerson, tag: "presente simple (3ra persona)", speech: verb.thirdPerson },
          { tense: "continuous", label: verb.continuous, tag: "presente continuo (-ing)", speech: verb.continuous },
          { tense: "past", label: verb.past, tag: verb.past === "was/were" ? "was" : verb.past }
        ];
        const chosen = forms[index % forms.length];
        const correctMeaning = this.getMeaningForTense(verb, chosen.tense);
        const distractors = shuffle(
          verbs
            .filter(other => other.id !== verb.id)
            .map(other => this.getMeaningForTense(other, chosen.tense))
            .filter((value, position, values) => value && value !== correctMeaning && values.indexOf(value) === position)
        ).slice(0, 3);
        const options = shuffle([correctMeaning, ...distractors]);

        questions.push({
          id: `v-mm-${verb.id}-${chosen.tense}-${index}`, module: "verbs", form: "+", kind: "choice", speech: chosen.speech,
          tense: chosen.tense,
          prompt: `¿Cuál es el significado de "${chosen.label}" (${chosen.tag})?`,
          options,
          correct: correctMeaning,
          correctIndex: options.indexOf(correctMeaning),
          answerKey: correctMeaning,
          explanation: `"${chosen.label}" (${chosen.tag}) de "${verb.base}" → "${correctMeaning}".`
        });
      });
      return questions;
    }

    if (submode === "pairs") {
      const rounds = Math.max(1, Math.ceil(count / 2));
      for (let round = 0; round < rounds; round++) {
        const slice = pool.slice(round * 4, round * 4 + 4);
        if (slice.length < 3) break;

        const pairs = slice.map((verb, index) => {
          const variants = [
            { tense: "present", form: verb.base, tag: "base" },
            { tense: "present", form: verb.thirdPerson, tag: "3ra sing." },
            { tense: "continuous", form: verb.continuous, tag: "-ing" },
            { tense: "past", form: verb.past, tag: "pasado" }
          ];
          const chosen = variants[(round + index) % variants.length];
          return {
            id: `p-${round}-${verb.id}`,
            left: `${chosen.form} (${chosen.tag})`,
            right: this.getMeaningForTense(verb, chosen.tense)
          };
        });

        questions.push({
          id: `v-pairs-${round}`, module: "verbs", form: "+", kind: "pairs",
          speech: slice[0].base,
          prompt: "Relaciona cada forma verbal con su significado correspondiente al tiempo:",
          pairs,
          explanation: pairs.map(pair => `${pair.left} = ${pair.right}`).join(" • ")
        });
      }
      return questions;
    }

    if (submode === "write_form") {
      const targets = [
        { key: "base", label: "Presente Simple con sujeto plural", tenseTag: "PS" },
        { key: "thirdPerson", label: "Presente Simple en 3ra persona", tenseTag: "PS 3ra" },
        { key: "continuous", label: "Presente Continuo", tenseTag: "PC" },
        { key: "past", label: "Pasado Simple", tenseTag: "Pasado" }
      ];

      pool.slice(0, count).forEach((verb, index) => {
        const target = targets[index % targets.length];
        const expected = verb[target.key];
        const accept = new Set([expected.toLowerCase()]);

        if (target.key === "past" && expected.includes("/")) {
          expected.split("/").forEach(form => accept.add(form.trim().toLowerCase()));
        }

        const context = this.buildContext(verb, target);
        questions.push({
          id: `v-write-${verb.id}-${target.key}`, module: "verbs", form: "+", kind: "recall",
          speech: verb.base,
          prompt: `Completa la oración: "${context}"\nContexto: la acción significa "${verb.meaningEs}".`,
          formula: `Tiempo: ${target.label}. Tipo: ${verb.type}. Escribe solo la palabra o forma verbal que completa la oración.`,
          placeholder: `Escribe aquí la forma en inglés (${target.tenseTag})...`,
          accept: Array.from(accept),
          explanation: `En contexto: "${context.replace("___", expected)}". Respuesta esperada: "${expected}".`
        });
      });
      return questions;
    }

    if (submode === "tense_matrix") {
      pool.slice(0, count).forEach((verb, index) => {
        const others = verbs.filter(other => other.id !== verb.id);
        const distractors = [];

        for (let position = 0; position < others.length && distractors.length < 3; position++) {
          const candidate = others[(index * 3 + position) % others.length];
          const picked = [candidate.thirdPerson, candidate.continuous, candidate.past][position % 3];
          if (![verb.thirdPerson, verb.continuous, verb.past].includes(picked) && !distractors.includes(picked)) {
            distractors.push(picked);
          }
        }

        const options = shuffle([verb.thirdPerson, verb.continuous, verb.past, ...distractors]);
        questions.push({
          id: `v-matrix-${verb.id}`, module: "verbs", form: "+", kind: "tense_matrix",
          speech: verb.base,
          prompt: `Asigna las 3 formas en inglés para el verbo "${verb.meaningEs}"`,
          formula: `Verbo base de referencia: "${verb.base}" (${verb.type})`,
          expected: {
            presentSimple: verb.thirdPerson,
            presentContinuous: verb.continuous,
            pastSimple: verb.past
          },
          options,
          explanation: `"${verb.meaningEs}" (${verb.base}): PS 3ra = "${verb.thirdPerson}", PC = "${verb.continuous}", Pasado = "${verb.past}".`
        });
      });
      return questions;
    }

    pool.slice(0, 16).forEach((verb, index) => {
      const mode = index % 4;

      if (mode === 0) {
        const options = shuffle([verb.meaningEs, ...this.pickDistractors(verbs, "meaningEs", verb.meaningEs, 3)]);
        questions.push({
          id: `v-mean-${verb.id}`, module: "verbs", form: "+", kind: "choice", speech: verb.example,
          tense: "present",
          prompt: `¿Qué significa "${verb.base.toUpperCase()}" (presente simple)?`,
          options,
          correct: verb.meaningEs,
          correctIndex: options.indexOf(verb.meaningEs),
          answerKey: verb.meaningEs,
          explanation: `"${verb.base}" (presente) = "${verb.meaningEs}" (${verb.type}). Ej: ${verb.example}`
        });
      } else if (mode === 1) {
        const options = shuffle([verb.past, ...this.pickDistractors(verbs, "past", verb.past, 3)]);
        questions.push({
          id: `v-past-${verb.id}`, module: "verbs", form: "+", kind: "choice", speech: verb.past === "was/were" ? "was" : verb.past,
          tense: "past",
          prompt: `¿Cuál es el PASADO SIMPLE de "${verb.base}" (${verb.meaningPastEs})?`,
          options,
          correct: verb.past,
          correctIndex: options.indexOf(verb.past),
          answerKey: verb.past,
          explanation: `Pasado de "${verb.base}" (${verb.meaningPastEs}) → "${verb.past}" (${verb.type}).`
        });
      } else if (mode === 2) {
        const options = shuffle([verb.continuous, ...this.pickDistractors(verbs, "continuous", verb.continuous, 3)]);
        questions.push({
          id: `v-ing-${verb.id}`, module: "verbs", form: "+", kind: "choice", speech: verb.continuous,
          tense: "continuous",
          prompt: `Forma -ing de "${verb.base}" (${verb.meaningContinuousEs}):`,
          options,
          correct: verb.continuous,
          correctIndex: options.indexOf(verb.continuous),
          answerKey: verb.continuous,
          explanation: `Presente Continuo (${verb.meaningContinuousEs}) → "${verb.continuous}".`
        });
      } else {
        const correctType = verb.isRegular ? "Regular" : "Irregular";
        questions.push({
          id: `v-type-${verb.id}`, module: "verbs", form: "+", kind: "choice", speech: verb.base,
          tense: "present",
          prompt: `"${verb.base}" (pasado: "${verb.past}") es un verbo:`,
          options: ["Regular", "Irregular"],
          correct: correctType,
          correctIndex: correctType === "Regular" ? 0 : 1,
          answerKey: correctType,
          explanation: verb.isRegular ? `Regular (-ed): "${verb.past}".` : `Irregular: "${verb.past}".`
        });
      }
    });

    return questions;
  }
};
