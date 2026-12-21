(function () {
  var STORAGE_KEY = "storypaws_state_v4", WAITLIST_KEY = "storypaws_waitlist_v4";
  function defaultRegion() { return (window.STORYPAWS_CONFIG && window.STORYPAWS_CONFIG.checkout && window.STORYPAWS_CONFIG.checkout.defaultRegion) || "IN"; }
  function defaultState() { return { user: null, plan: "free", completedLessons: [], earnedBadges: [], lastLessonId: 1, region: defaultRegion(), streakDays: 0, lastStudyDate: null }; }
  function loadState() { try { var raw = localStorage.getItem(STORAGE_KEY); if (raw) return Object.assign(defaultState(), JSON.parse(raw)); } catch (e) {} return defaultState(); }
  function saveState(state) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {} }
  var BADGE_MILESTONES = { 1: 5, 2: 35, 3: 55, 4: 75, 5: 90, 6: 100 };
  var GATEKEEPER = {
    getState: loadState,
    getUser: function () { return loadState().user; },
    isLoggedIn: function () { return Boolean(loadState().user); },
    isPro: function () { return loadState().plan === "pro"; },
    canAccessLesson: function (lessonId) { var freeLimit = (window.STORYPAWS_CONFIG && window.STORYPAWS_CONFIG.freeLessonsCount) || 10; return Number(lessonId) <= freeLimit || this.isPro(); },
    login: function (name, email) {
      var state = loadState(), cleanEmail = (email || "").trim().toLowerCase();
      if (state.user && state.user.email && state.user.email !== cleanEmail) { state.completedLessons = []; state.earnedBadges = []; state.lastLessonId = 1; state.streakDays = 0; state.lastStudyDate = null; }
      state.user = { name: (name || "").trim(), email: cleanEmail, joinedAt: new Date().toISOString() };
      saveState(state); return state.user;
    },
    logout: function () { var region = loadState().region || defaultRegion(), fresh = defaultState(); fresh.region = region; saveState(fresh); },
    setRegion: function (regionCode) {
      var valid = ["IN", "AU", "NZ", "GLOBAL"], code = valid.indexOf(regionCode) >= 0 ? regionCode : defaultRegion(), state = loadState();
      state.region = code; saveState(state);
      if (window.STORYPAWS_MONITOR && typeof window.STORYPAWS_MONITOR.setRegionTag === "function") window.STORYPAWS_MONITOR.setRegionTag(code);
    },
    getRegion: function () { var r = loadState().region; return ["IN", "AU", "NZ", "GLOBAL"].indexOf(r) >= 0 ? r : defaultRegion(); },
    isCompleted: function (lessonId) { return loadState().completedLessons.indexOf(Number(lessonId)) >= 0; },
    getEarnedBadges: function () { return loadState().earnedBadges || []; },
    markComplete: function (lessonId) {
      var id = Number(lessonId), state = loadState();
      if (state.completedLessons.indexOf(id) < 0) { state.completedLessons.push(id); state.completedLessons.sort(function (a, b) { return a - b; }); }
      Object.keys(BADGE_MILESTONES).forEach(function (worldId) { var numWorld = Number(worldId); if (state.completedLessons.indexOf(BADGE_MILESTONES[worldId]) >= 0 && state.earnedBadges.indexOf(numWorld) < 0) state.earnedBadges.push(numWorld); });
      state.lastLessonId = Math.min(100, id + 1);
      var today = new Date().toISOString().slice(0, 10);
      if (state.lastStudyDate !== today) { state.streakDays = (state.streakDays || 0) + 1; state.lastStudyDate = today; }
      saveState(state); return state;
    },
    getProgress: function () { var state = loadState(), done = state.completedLessons.length; return { completed: done, total: 100, percent: Math.round((done / 100) * 100), streakDays: state.streakDays || 0, nextLessonId: state.lastLessonId || 1, earnedBadges: state.earnedBadges || [] }; },
    saveWaitlist: function (email, region) { var list = []; try { list = JSON.parse(localStorage.getItem(WAITLIST_KEY) || "[]"); } catch (e) {} list.push({ email: (email || "").trim().toLowerCase(), region: region || this.getRegion(), at: new Date().toISOString() }); try { localStorage.setItem(WAITLIST_KEY, JSON.stringify(list)); } catch (e) {} },
    checkAccess: function (lessonId) { if (!this.canAccessLesson(Number(lessonId))) { window.location.href = "index.html#pricing"; return false; } return true; }
  };
  window.STORYPAWS_GATEKEEPER = GATEKEEPER; window.NAES_GATEKEEPER = GATEKEEPER; window.NAES_STATUS = GATEKEEPER;
})();
