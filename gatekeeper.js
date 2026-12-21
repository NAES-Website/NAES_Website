(function () {
  const STORAGE_KEY = "naes_platform_state_v1";
  function loadState() {
    try { const raw = localStorage.getItem(STORAGE_KEY); if (raw) return JSON.parse(raw); } catch (e) {}
    return { user: null, plan: "free", completedLessons: [], lastLessonId: 1, region: "GLOBAL", streakDays: 0, lastStudyDate: null };
  }
  function saveState(state) { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  const NAES = {
    getState: loadState,
    getUser() { return loadState().user; },
    isLoggedIn() { return Boolean(loadState().user); },
    isPro() { return loadState().plan === "pro"; },
    canAccessLesson(lessonId) {
      const freeLimit = (window.NAES_CONFIG && window.NAES_CONFIG.freeLessonsCount) || 10;
      if (lessonId <= freeLimit) return true;
      return this.isPro();
    },
    login(name, email) {
      const state = loadState();
      state.user = { name: (name || "Student").trim(), email: (email || "").trim().toLowerCase(), joinedAt: new Date().toISOString() };
      saveState(state); return state.user;
    },
    logout() { const state = loadState(); state.user = null; saveState(state); },
    activateProDemo() { const state = loadState(); state.plan = "pro"; saveState(state); },
    resetToFreeDemo() { const state = loadState(); state.plan = "free"; saveState(state); },
    setRegion(regionCode) { const state = loadState(); state.region = regionCode; saveState(state); },
    getRegion() { return loadState().region || "GLOBAL"; },
    isCompleted(lessonId) { return loadState().completedLessons.includes(Number(lessonId)); },
    markComplete(lessonId) {
      const id = Number(lessonId); const state = loadState();
      if (!state.completedLessons.includes(id)) { state.completedLessons.push(id); state.completedLessons.sort((a, b) => a - b); }
      state.lastLessonId = Math.min(100, id + 1);
      const today = new Date().toISOString().slice(0, 10);
      if (state.lastStudyDate !== today) { state.streakDays = (state.streakDays || 0) + 1; state.lastStudyDate = today; }
      saveState(state); return state;
    },
    getProgress() {
      const state = loadState(); const done = state.completedLessons.length;
      return { completed: done, total: 100, percent: Math.round((done / 100) * 100), streakDays: state.streakDays || 0, nextLessonId: state.lastLessonId || 1 };
    },
    checkAccess(lessonId) {
      if (!this.canAccessLesson(Number(lessonId))) { window.location.href = "index.html#pricing"; return false; }
      return true;
    }
  };
  window.NAES_GATEKEEPER = NAES;
  window.NAES_STATUS = NAES;
})();
