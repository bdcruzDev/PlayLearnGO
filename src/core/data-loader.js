/* Carga, normaliza y audita datos persistidos o incorporados. */

window.PlayLearnGoDataLoader = {
  loadVerbs(defaultVerbs) {
    const stored = window.PlayLearnGoStorage.loadVerbs(defaultVerbs);
    const seen = new Set();

    return (Array.isArray(stored) ? stored : defaultVerbs)
      .filter(verb => {
        if (!verb || !verb.base || seen.has(verb.base)) return false;
        seen.add(verb.base);
        return true;
      })
      .map(verb => {
        const fallback = defaultVerbs.find(defaultVerb => defaultVerb.base === verb.base) || {};
        const isRegular = typeof verb.isRegular === "boolean" ? verb.isRegular : verb.type === "regular";

        return {
          ...fallback,
          ...verb,
          isRegular,
          type: isRegular ? "regular" : "irregular",
          meaningContinuousEs: verb.meaningContinuousEs || fallback.meaningContinuousEs || verb.meaningEs,
          meaningPastEs: verb.meaningPastEs || fallback.meaningPastEs || verb.meaningEs
        };
      });
  },

  loadExercises(defaultExercises) {
    const stored = window.PlayLearnGoStorage.loadExercises(defaultExercises);
    return Array.isArray(stored) ? stored : defaultExercises;
  },

  audit({ verbs, exercises }) {
    const issues = [];

    verbs.forEach(verb => {
      if (!verb.meaningEs || !verb.meaningPastEs || !verb.meaningContinuousEs) {
        issues.push(`Verbo ${verb.base}: faltan significados por tiempo.`);
      }
      if (verb.meaningPastEs && verb.meaningPastEs.trim().toLowerCase() === verb.meaningEs.trim().toLowerCase()) {
        issues.push(`Verbo ${verb.base}: meaningPastEs coincide con meaningEs.`);
      }
    });

    exercises.forEach(exercise => {
      if (exercise.kind === "choice" || exercise.kind === "structure") {
        exercise.correctIndex = Array.isArray(exercise.options) ? exercise.options.indexOf(exercise.correct) : -1;
        exercise.answerKey = exercise.correct;
        if (exercise.correctIndex === -1) {
          issues.push(`Ejercicio ${exercise.id}: respuesta correcta no encontrada en opciones.`);
        }
      }
    });

    if (issues.length) console.warn("[PlayLearn Go JSON Audit]", issues);
    return issues;
  }
};
