/* Persistencia local de PlayLearn Go. No contiene renderizado ni reglas de UI. */

window.PlayLearnGoStorage = {
  stateKey: "playlearn_go_state_v1",
  verbsKey: "playlearn_go_verbs",
  exercisesKey: "playlearn_go_exercises",

  readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  },

  writeJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  loadState(defaultState) {
    const stored = this.readJson(this.stateKey, null);
    return stored ? { ...defaultState, ...stored } : defaultState;
  },

  saveState(state) {
    this.writeJson(this.stateKey, state);
  },

  loadVerbs(defaultVerbs) {
    return this.readJson(this.verbsKey, defaultVerbs);
  },

  saveVerbs(verbs) {
    this.writeJson(this.verbsKey, verbs);
  },

  loadExercises(defaultExercises) {
    return this.readJson(this.exercisesKey, defaultExercises);
  },

  saveExercises(exercises) {
    this.writeJson(this.exercisesKey, exercises);
  }
};
