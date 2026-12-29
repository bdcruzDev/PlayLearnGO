/* Reglas de desbloqueo y presentación de logros. */

window.PlayLearnGoAchievements = {
  check(state, catalog) {
    const newlyUnlocked = [];

    catalog.forEach(achievement => {
      if (!state.unlockedAchievements.includes(achievement.id) && achievement.getVal(state) >= achievement.goal) {
        state.unlockedAchievements.push(achievement.id);
        newlyUnlocked.push(achievement);
      }
    });

    return newlyUnlocked;
  }
};
