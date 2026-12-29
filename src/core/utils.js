/* Utilidades puras reutilizables por servicios, controladores y vistas. */

window.PlayLearnGoUtils = {
  normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  },

  shuffle(array) {
    const result = [...array];
    for (let index = result.length - 1; index > 0; index--) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [result[index], result[randomIndex]] = [result[randomIndex], result[index]];
    }
    return result;
  },

  todayKey() {
    return new Date().toISOString().slice(0, 10);
  },

  escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  },

  isChoiceKind(kind) {
    return kind === "choice" || kind === "structure";
  }
};
