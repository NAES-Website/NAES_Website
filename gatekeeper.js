// =========================================================================
// StoryPaws v5 Gatekeeper — Cloud Sync (Supabase), Multi-Child Profiles,
// Retention Rewards (20 Milestones, Stars, Streak Freeze), Family Insights,
// Anti-Churn Printable Gates & Child-Safe Parent Gate Modal.
// =========================================================================
(function () {
  var STORAGE_KEY = "storypaws_state_v5";
  var OLD_STORAGE_KEY = "storypaws_state_v4";
  var WAITLIST_KEY = "storypaws_waitlist_v5";
  var supabaseClient = null;
  var syncTimer = null;

  var MILESTONES = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100];
  var WORLD_MILESTONES = { 1: 20, 2: 35, 3: 55, 4: 75, 5: 90, 6: 100 };
  var AVATARS = ["tiger", "elephant", "monkey", "peacock", "panda", "dragon"];

  var VALID_REGIONS = ["IN", "CN", "US", "ID", "PK", "NG", "BR", "BD", "ET", "MX"];

  function detectRegion() {
    try {
      var tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || "").toLowerCase();
      var langs = (navigator.languages || [navigator.language || ""]).join(",").toLowerCase();
      if (/kolkata|calcutta/.test(tz) || /\b(en-in|hi)\b/.test(langs)) return "IN";
      if (/shanghai|chongqing|urumqi|harbin/.test(tz) || /\bzh(-cn|-hans)?\b/.test(langs)) return "CN";
      if (/jakarta|makassar|jayapura|pontianak/.test(tz) || /\bid(-id)?\b/.test(langs)) return "ID";
      if (/karachi/.test(tz) || /\bur(-pk)?\b/.test(langs)) return "PK";
      if (/lagos/.test(tz) || /\ben-ng\b/.test(langs)) return "NG";
      if (/sao_paulo|fortaleza|recife|manaus|belem|bahia/.test(tz) || /\bpt(-br)?\b/.test(langs)) return "BR";
      if (/dhaka/.test(tz) || /\bbn(-bd)?\b/.test(langs)) return "BD";
      if (/addis_ababa/.test(tz) || /\bam(-et)?\b/.test(langs)) return "ET";
      if (/mexico_city|monterrey|guadalajara|tijuana|cancun|merida/.test(tz) || /\bes-mx\b/.test(langs)) return "MX";
      if (/america\/(new_york|chicago|denver|los_angeles|phoenix|anchorage|honolulu)/.test(tz) || /\ben-us\b/.test(langs)) return "US";
    } catch (e) {}
    return "US";
  }

  function defaultRegion() {
    return detectRegion();
  }

  function makeChild(name, avatarKey, id) {
    return {
      id: id || ("child_" + Date.now() + "_" + Math.floor(Math.random() * 1000)),
      name: (name || "Explorer").trim(),
      avatarKey: avatarKey || "tiger",
      completedLessons: [],
      lessonStars: {},
      trickyWords: [],
      wordMastery: {},
      masteredSounds: [],
      earnedBadges: [],
      earnedMilestones: [],
      streakDays: 0,
      lastStudyDate: null,
      lastLessonId: 1,
      totalMinutes: 0,
      weeklyGoalMinutes: 40,
      weeklyMinutes: 0,
      weeklyLessons: 0,
      weeklyKey: null
    };
  }

  function defaultState() {
    var first = makeChild("Explorer", "tiger", "local_default");
    return {
      user: null,
      cloudMode: false,
      parentConsentAt: null,
      plan: "free",
      region: defaultRegion(),
      regionManual: false,
      uiLang: "en",
      referralCode: "PAWS-" + Math.random().toString(36).slice(2, 6).toUpperCase(),
      referredBy: null,
      streakFreezes: 1,
      lastFreezeWeek: null,
      activeChildId: first.id,
      children: [first]
    };
  }

  function hydrateChild(c) {
    var base = makeChild(c && c.name, c && c.avatarKey, c && c.id);
    if (!c) return base;
    base.completedLessons = Array.isArray(c.completedLessons) ? c.completedLessons.slice() : [];
    base.lessonStars = c.lessonStars && typeof c.lessonStars === "object" ? Object.assign({}, c.lessonStars) : {};
    base.trickyWords = Array.isArray(c.trickyWords) ? c.trickyWords.slice() : [];
    base.wordMastery = c.wordMastery && typeof c.wordMastery === "object" ? Object.assign({}, c.wordMastery) : {};
    base.masteredSounds = Array.isArray(c.masteredSounds) ? c.masteredSounds.slice() : [];
    base.earnedBadges = Array.isArray(c.earnedBadges) ? c.earnedBadges.slice() : [];
    base.earnedMilestones = Array.isArray(c.earnedMilestones) ? c.earnedMilestones.slice() : [];
    base.streakDays = Number(c.streakDays || 0);
    base.lastStudyDate = c.lastStudyDate || null;
    base.lastLessonId = Number(c.lastLessonId || 1);
    base.totalMinutes = Number(c.totalMinutes || 0);
    base.weeklyGoalMinutes = Number(c.weeklyGoalMinutes || 40);
    base.weeklyMinutes = Number(c.weeklyMinutes || 0);
    base.weeklyLessons = Number(c.weeklyLessons || 0);
    base.weeklyKey = c.weeklyKey || null;
    return base;
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        var base = Object.assign(defaultState(), parsed);
        if (!Array.isArray(base.children) || !base.children.length) {
          var first = makeChild(base.user && base.user.name ? base.user.name : "Explorer", "tiger", "local_default");
          base.children = [first];
          base.activeChildId = first.id;
        } else {
          base.children = base.children.map(hydrateChild);
        }
        return base;
      }
      // Smoothly migrate v4 progress if a family already started Lesson 1
      var oldRaw = localStorage.getItem(OLD_STORAGE_KEY);
      if (oldRaw) {
        var old = JSON.parse(oldRaw);
        var migrated = defaultState();
        migrated.region = old.region || defaultRegion();
        migrated.plan = old.plan || "free";
        if (old.user && old.user.name) migrated.user = old.user;
        var child = migrated.children[0];
        child.name = (old.user && old.user.name) ? old.user.name : "Explorer";
        child.completedLessons = Array.isArray(old.completedLessons) ? old.completedLessons : [];
        child.earnedBadges = Array.isArray(old.earnedBadges) ? old.earnedBadges : [];
        child.streakDays = Number(old.streakDays || 0);
        child.lastStudyDate = old.lastStudyDate || null;
        child.lastLessonId = Number(old.lastLessonId || 1);
        saveState(migrated);
        return migrated;
      }
    } catch (e) {}
    return defaultState();
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function getActiveChildFrom(state) {
    var found = state.children.filter(function (c) { return c.id === state.activeChildId; })[0];
    return found || state.children[0];
  }

  function getSupabase() {
    if (supabaseClient) return supabaseClient;
    var cfg = window.STORYPAWS_CONFIG && window.STORYPAWS_CONFIG.supabase;
    if (!cfg || !cfg.url || !cfg.anonKey || !window.supabase || typeof window.supabase.createClient !== "function") {
      return null;
    }
    try {
      supabaseClient = window.supabase.createClient(cfg.url, cfg.anonKey);
    } catch (e) {
      supabaseClient = null;
    }
    return supabaseClient;
  }

  function weekKey(dateStr) {
    var d = dateStr ? new Date(dateStr + "T00:00:00Z") : new Date();
    var start = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    var week = Math.ceil((((d - start) / 86400000) + start.getUTCDay() + 1) / 7);
    return d.getUTCFullYear() + "-W" + week;
  }

  function dayDiff(a, b) {
    if (!a || !b) return 999;
    var d1 = new Date(a + "T00:00:00Z");
    var d2 = new Date(b + "T00:00:00Z");
    return Math.round((d2 - d1) / 86400000);
  }

  function scheduleCloudSync() {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(function () { syncToCloud(); }, 400);
  }

  function syncToCloud() {
    var sb = getSupabase();
    var state = loadState();
    if (!sb || !state.user || !state.user.id || !state.cloudMode) return Promise.resolve(false);

    var child = getActiveChildFrom(state);
    var famPayload = {
      id: state.user.id,
      parent_email: state.user.email || "",
      parent_consent_at: state.parentConsentAt || new Date().toISOString(),
      region: state.region,
      ui_lang: state.uiLang || "en",
      plan: state.plan || "free",
      streak_freezes: Number(state.streakFreezes || 0),
      updated_at: new Date().toISOString()
    };

    return sb.from("family_profiles").upsert(famPayload, { onConflict: "id" })
      .then(function () {
        if (!child || child.id.indexOf("local_") === 0 || child.id.indexOf("child_") === 0) {
          return sb.from("child_profiles").insert({
            family_id: state.user.id,
            name: child.name,
            avatar_key: child.avatarKey || "tiger",
            completed_lessons: child.completedLessons,
            lesson_stars: child.lessonStars,
            tricky_words: child.trickyWords,
            mastered_sounds: child.masteredSounds,
            earned_badges: child.earnedBadges,
            streak_days: child.streakDays,
            last_study_date: child.lastStudyDate,
            last_lesson_id: child.lastLessonId,
            total_minutes: child.totalMinutes
          }).select().single().then(function (res) {
            if (res && res.data && res.data.id) {
              var s = loadState();
              var c = getActiveChildFrom(s);
              if (c && c.id === child.id) {
                c.id = res.data.id;
                s.activeChildId = res.data.id;
                saveState(s);
              }
            }
          });
        }
        return sb.from("child_profiles").update({
          name: child.name,
          avatar_key: child.avatarKey || "tiger",
          completed_lessons: child.completedLessons,
          lesson_stars: child.lessonStars,
          tricky_words: child.trickyWords,
          mastered_sounds: child.masteredSounds,
          earned_badges: child.earnedBadges,
          streak_days: child.streakDays,
          last_study_date: child.lastStudyDate,
          last_lesson_id: child.lastLessonId,
          total_minutes: child.totalMinutes,
          updated_at: new Date().toISOString()
        }).eq("id", child.id);
      })
      .then(function () { return true; })
      .catch(function (err) {
        if (window.STORYPAWS_MONITOR) window.STORYPAWS_MONITOR.reportError(err, "supabase_sync");
        return false;
      });
  }

  function hydrateFromCloud(userObj) {
    var sb = getSupabase();
    if (!sb || !userObj || !userObj.id) return Promise.resolve(false);
    return Promise.all([
      sb.from("family_profiles").select("*").eq("id", userObj.id).maybeSingle(),
      sb.from("child_profiles").select("*").eq("family_id", userObj.id).order("created_at", { ascending: true })
    ]).then(function (results) {
      var fam = results[0] && results[0].data;
      var kids = results[1] && results[1].data;
      var state = loadState();
      state.user = { id: userObj.id, email: userObj.email, name: (kids && kids[0] ? kids[0].name : (state.user && state.user.name) || "Explorer") };
      state.cloudMode = true;
      if (fam) {
        state.plan = fam.plan || state.plan;
        state.region = fam.region || state.region;
        state.uiLang = fam.ui_lang || state.uiLang;
        state.parentConsentAt = fam.parent_consent_at || state.parentConsentAt;
        if (typeof fam.streak_freezes === "number") state.streakFreezes = fam.streak_freezes;
      }
      if (Array.isArray(kids) && kids.length > 0) {
        state.children = kids.map(function (k) {
          var earnedMs = MILESTONES.filter(function (m) {
            return Array.isArray(k.completed_lessons) && k.completed_lessons.indexOf(m) >= 0;
          });
          return hydrateChild({
            id: k.id,
            name: k.name,
            avatarKey: k.avatar_key,
            completedLessons: k.completed_lessons,
            lessonStars: k.lesson_stars,
            trickyWords: k.tricky_words,
            masteredSounds: k.mastered_sounds,
            earnedBadges: k.earned_badges,
            earnedMilestones: earnedMs,
            streakDays: k.streak_days,
            lastStudyDate: k.last_study_date,
            lastLessonId: k.last_lesson_id,
            totalMinutes: k.total_minutes
          });
        });
        state.activeChildId = state.children[0].id;
        state.user.name = state.children[0].name;
      }
      saveState(state);
      return true;
    }).catch(function () { return false; });
  }

  function openParentGate(onPass) {
    var existing = document.getElementById("parentGateBackdrop");
    if (existing) existing.remove();
    var a = 3 + Math.floor(Math.random() * 6);
    var b = 4 + Math.floor(Math.random() * 6);
    var expected = a * b;
    var T = window.STORYPAWS_I18N ? window.STORYPAWS_I18N.t : function (k, d) { return d || k; };

    var wrap = document.createElement("div");
    wrap.id = "parentGateBackdrop";
    wrap.className = "modal-backdrop open";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-labelledby", "pgTitle");
    wrap.innerHTML =
      '<div class="modal">' +
        '<button type="button" class="modal-close" id="pgClose" aria-label="Close">×</button>' +
        '<span class="pill pill-navy" style="margin-bottom:8px;">🔒 ' + T("parentGateTitle", "Grown-Up Check") + '</span>' +
        '<h2 id="pgTitle" style="font-size:1.38rem;margin-bottom:6px;">' + a + ' × ' + b + ' = ?</h2>' +
        '<p style="color:var(--muted);font-size:0.9rem;margin-bottom:14px;">' + T("parentGateDesc", "Ask a parent or guardian to answer this quick math question to continue.") + '</p>' +
        '<form id="pgForm">' +
          '<div class="form-group">' +
            '<label for="pgAnswer">Answer</label>' +
            '<input id="pgAnswer" type="number" inputmode="numeric" placeholder="Enter answer" required />' +
          '</div>' +
          '<p id="pgErr" style="color:#991B1B;font-weight:700;font-size:0.86rem;margin-bottom:10px;display:none;"></p>' +
          '<button type="submit" class="btn btn-primary btn-block">' + T("parentGateConfirm", "Unlock") + '</button>' +
        '</form>' +
      '</div>';
    document.body.appendChild(wrap);
    var inp = document.getElementById("pgAnswer");
    var err = document.getElementById("pgErr");
    inp.focus();

    function close() { wrap.remove(); }
    document.getElementById("pgClose").onclick = close;
    wrap.onclick = function (e) { if (e.target === wrap) close(); };
    document.addEventListener("keydown", function onEsc(e) {
      if (e.key === "Escape") {
        document.removeEventListener("keydown", onEsc);
        close();
      }
    });
    document.getElementById("pgForm").onsubmit = function (e) {
      e.preventDefault();
      if (Number(inp.value) === expected) {
        close();
        if (typeof onPass === "function") onPass();
      } else {
        err.textContent = T("parentGateWrong", "Not quite—ask a grown-up to try again!");
        err.style.display = "block";
        inp.value = "";
        inp.focus();
      }
    };
  }

  var GATEKEEPER = {
    MILESTONES: MILESTONES,
    WORLD_MILESTONES: WORLD_MILESTONES,
    getState: loadState,
    isCloudActive: function () { return Boolean(getSupabase()); },
    isCloudSynced: function () {
      var s = loadState();
      return Boolean(s.cloudMode && s.user && s.user.id);
    },
    getUser: function () { return loadState().user; },
    isLoggedIn: function () { return Boolean(loadState().user); },
    isPro: function () { return loadState().plan === "pro"; },
    canAccessLesson: function (lessonId) {
      var freeLimit = (window.STORYPAWS_CONFIG && window.STORYPAWS_CONFIG.freeLessonsCount) || 10;
      if (Number(lessonId) <= freeLimit) return true;
      return this.isPro();
    },
    getChildren: function () { return loadState().children; },
    getActiveChild: function () { return getActiveChildFrom(loadState()); },
    switchChild: function (childId) {
      var state = loadState();
      var target = state.children.filter(function (c) { return c.id === childId; })[0];
      if (!target) return null;
      state.activeChildId = target.id;
      if (state.user) state.user.name = target.name;
      saveState(state);
      return target;
    },
    addChild: function (name, avatarKey) {
      var state = loadState();
      if (state.children.length >= 3) return { ok: false, message: "Up to 3 child profiles per family." };
      var clean = (name || "").trim();
      if (!clean) return { ok: false, message: "Please enter a first name." };
      var kid = makeChild(clean, avatarKey || AVATARS[state.children.length % AVATARS.length]);
      state.children.push(kid);
      state.activeChildId = kid.id;
      if (state.user) state.user.name = kid.name;
      saveState(state);
      scheduleCloudSync();
      return { ok: true, child: kid };
    },
    login: function (name, email, consentAccepted) {
      var state = loadState();
      var cleanEmail = (email || "").trim().toLowerCase();
      var cleanName = (name || "Explorer").trim();
      if (state.user && state.user.email && state.user.email !== cleanEmail) {
        var fresh = makeChild(cleanName, "tiger", "local_" + Date.now());
        state.children = [fresh];
        state.activeChildId = fresh.id;
      } else {
        var active = getActiveChildFrom(state);
        active.name = cleanName;
      }
      state.user = { name: cleanName, email: cleanEmail, joinedAt: new Date().toISOString() };
      state.parentConsentAt = consentAccepted ? new Date().toISOString() : state.parentConsentAt;
      state.cloudMode = false;
      saveState(state);
      return state.user;
    },
    signUpParent: function (email, password, childName, region, consentAccepted) {
      var sb = getSupabase();
      var self = this;
      if (!consentAccepted) {
        return Promise.resolve({ ok: false, message: "Parent or guardian consent is required to continue." });
      }
      this.setRegion(region);
      if (!sb || !password) {
        this.login(childName, email, true);
        return Promise.resolve({ ok: true, mode: "local", message: "Profile saved on this device!" });
      }
      return sb.auth.signUp({ email: email.trim().toLowerCase(), password: password })
        .then(function (res) {
          if (res.error) return { ok: false, message: res.error.message };
          var u = res.data && res.data.user;
          var hasSession = Boolean(res.data && res.data.session);
          self.login(childName, email, true);
          if (u && hasSession) {
            var state = loadState();
            state.user = { id: u.id, email: u.email, name: childName.trim() };
            state.cloudMode = true;
            state.parentConsentAt = new Date().toISOString();
            saveState(state);
            return syncToCloud().then(function () {
              return { ok: true, mode: "cloud", message: "Family account created & synced to cloud!" };
            });
          }
          return { ok: true, mode: "confirm", message: "Account created! Check your email to confirm cloud sync—meanwhile you can jump right into Lesson 1!" };
        })
        .catch(function (err) {
          self.login(childName, email, true);
          return { ok: true, mode: "local", message: "Saved locally (offline fallback)." };
        });
    },
    signInParent: function (email, password) {
      var sb = getSupabase();
      if (!sb) return Promise.resolve({ ok: false, message: "Cloud sign-in unavailable right now. Use Guest or Create Profile." });
      return sb.auth.signInWithPassword({ email: email.trim().toLowerCase(), password: password })
        .then(function (res) {
          if (res.error) return { ok: false, message: res.error.message };
          return hydrateFromCloud(res.data.user).then(function () {
            return { ok: true, mode: "cloud", message: "Welcome back! Progress synced from the cloud." };
          });
        })
        .catch(function (err) { return { ok: false, message: err.message || "Sign-in failed." }; });
    },
    sendMagicLink: function (email) {
      var sb = getSupabase();
      if (!sb) return Promise.resolve({ ok: false, message: "Magic link unavailable offline." });
      return sb.auth.signInWithOtp({
        email: email.trim().toLowerCase(),
        options: { emailRedirectTo: window.location.origin + "/dashboard.html" }
      }).then(function (res) {
        if (res.error) return { ok: false, message: res.error.message };
        return { ok: true, message: "Magic link sent! Open your inbox to sign in securely across devices." };
      });
    },
    logout: function () {
      var sb = getSupabase();
      if (sb) { try { sb.auth.signOut(); } catch (e) {} }
      var region = loadState().region || defaultRegion();
      var uiLang = loadState().uiLang || "en";
      var fresh = defaultState();
      fresh.region = region;
      fresh.uiLang = uiLang;
      saveState(fresh);
    },
    setRegion: function (regionCode) {
      var code = VALID_REGIONS.indexOf(regionCode) >= 0 ? regionCode : "US";
      var state = loadState();
      state.region = code;
      state.regionManual = true;
      saveState(state);
      if (window.STORYPAWS_MONITOR && typeof window.STORYPAWS_MONITOR.setRegionTag === "function") {
        window.STORYPAWS_MONITOR.setRegionTag(code);
      }
      scheduleCloudSync();
    },
    getRegion: function () {
      var s = loadState();
      if (VALID_REGIONS.indexOf(s.region) >= 0) {
        if (s.regionManual || s.region !== "US") return s.region;
      }
      if (s.region === "AU" || s.region === "NZ" || s.region === "TR" || s.region === "GLOBAL") return "US";
      return detectRegion();
    },
    detectRegion: detectRegion,
    setUiLang: function (langCode) {
      var state = loadState();
      state.uiLang = langCode || "en";
      saveState(state);
      scheduleCloudSync();
    },
    isCompleted: function (lessonId) {
      var child = getActiveChildFrom(loadState());
      return child.completedLessons.indexOf(Number(lessonId)) >= 0;
    },
    getLessonStars: function (lessonId) {
      var child = getActiveChildFrom(loadState());
      return Number(child.lessonStars[String(lessonId)] || 0);
    },
    getEarnedBadges: function () {
      return getActiveChildFrom(loadState()).earnedBadges || [];
    },
    getEarnedMilestones: function () {
      return getActiveChildFrom(loadState()).earnedMilestones || [];
    },
    recordTrickyWord: function (word) {
      var clean = String(word || "").trim().toLowerCase();
      if (!clean) return;
      var state = loadState();
      var child = getActiveChildFrom(state);
      var today = new Date().toISOString().slice(0, 10);
      if (!child.wordMastery || typeof child.wordMastery !== "object") child.wordMastery = {};
      child.wordMastery[clean] = { box: 1, nextDue: today, lessonId: child.lastLessonId || 1 };
      if (child.trickyWords.indexOf(clean) < 0) {
        child.trickyWords.unshift(clean);
        if (child.trickyWords.length > 24) child.trickyWords.length = 24;
      }
      saveState(state);
      scheduleCloudSync();
    },
    clearTrickyWord: function (word) {
      var clean = String(word || "").trim().toLowerCase();
      var state = loadState();
      var child = getActiveChildFrom(state);
      var idx = child.trickyWords.indexOf(clean);
      if (idx >= 0) {
        child.trickyWords.splice(idx, 1);
        saveState(state);
        scheduleCloudSync();
      }
    },
    getSpacedReviewQueue: function (limit) {
      var maxItems = Math.max(1, Number(limit || 6));
      var child = getActiveChildFrom(loadState());
      var today = new Date().toISOString().slice(0, 10);
      var wm = child.wordMastery && typeof child.wordMastery === "object" ? child.wordMastery : {};
      var queue = [];
      var seen = {};

      (child.trickyWords || []).forEach(function (w) {
        var clean = String(w || "").trim().toLowerCase();
        if (!clean || seen[clean]) return;
        seen[clean] = true;
        var entry = wm[clean] || { box: 1, nextDue: today };
        queue.push({ word: clean, box: Number(entry.box || 1), isTricky: true, due: entry.nextDue || today });
      });

      Object.keys(wm).forEach(function (w) {
        var clean = String(w || "").trim().toLowerCase();
        if (!clean || seen[clean]) return;
        var entry = wm[clean];
        if (entry && (!entry.nextDue || entry.nextDue <= today)) {
          seen[clean] = true;
          queue.push({ word: clean, box: Number(entry.box || 1), isTricky: false, due: entry.nextDue || today });
        }
      });

      if (queue.length === 0 && window.STORYPAWS_LESSONS) {
        var latestId = child.completedLessons.length ? child.completedLessons[child.completedLessons.length - 1] : 1;
        var rev = window.STORYPAWS_LESSONS.filter(function (l) { return l.id === latestId; })[0] || window.STORYPAWS_LESSONS[0];
        (rev.words || []).slice(0, 4).forEach(function (w) {
          var clean = String(w || "").trim().toLowerCase();
          if (!clean || seen[clean]) return;
          seen[clean] = true;
          queue.push({ word: clean, box: 1, isTricky: false, due: today });
        });
      }
      return queue.slice(0, maxItems);
    },
    markWordReviewed: function (word, remembered) {
      var clean = String(word || "").trim().toLowerCase();
      if (!clean) return;
      var state = loadState();
      var child = getActiveChildFrom(state);
      if (!child.wordMastery || typeof child.wordMastery !== "object") child.wordMastery = {};
      var today = new Date().toISOString().slice(0, 10);
      var prev = child.wordMastery[clean] || { box: 1, nextDue: today, lessonId: child.lastLessonId || 1 };
      var d = new Date(today + "T00:00:00Z");
      if (remembered) {
        var nextBox = Math.min(3, Number(prev.box || 1) + 1);
        var daysAhead = nextBox === 2 ? 3 : (nextBox === 3 ? 7 : 14);
        d.setUTCDate(d.getUTCDate() + daysAhead);
        child.wordMastery[clean] = { box: nextBox, nextDue: d.toISOString().slice(0, 10), lessonId: prev.lessonId || 1 };
        var idx = child.trickyWords.indexOf(clean);
        if (idx >= 0) child.trickyWords.splice(idx, 1);
      } else {
        child.wordMastery[clean] = { box: 1, nextDue: today, lessonId: prev.lessonId || 1 };
        if (child.trickyWords.indexOf(clean) < 0) {
          child.trickyWords.unshift(clean);
          if (child.trickyWords.length > 24) child.trickyWords.length = 24;
        }
      }
      saveState(state);
      scheduleCloudSync();
    },
    saveGuestEmail: function (email, lessonId) {
      var clean = String(email || "").trim().toLowerCase();
      if (!clean || clean.indexOf("@") < 1) return Promise.resolve({ ok: false, message: "Please enter a valid email." });
      var state = loadState();
      state.parentEmail = clean;
      saveState(state);
      this.trackEvent("retention_email_due", {
        email: clean,
        template: "storypaws_l1_welcome",
        lessonId: Number(lessonId || 1),
        region: state.region
      });
      return this.saveWaitlist(clean, state.region);
    },
    markComplete: function (lessonId, starsEarned, minutesSpent) {
      var id = Number(lessonId);
      var stars = Math.max(1, Math.min(3, Number(starsEarned || 3)));
      var state = loadState();
      var child = getActiveChildFrom(state);
      if (child.completedLessons.indexOf(id) < 0) {
        child.completedLessons.push(id);
        child.completedLessons.sort(function (a, b) { return a - b; });
      }
      var prevStars = Number(child.lessonStars[String(id)] || 0);
      if (stars > prevStars) child.lessonStars[String(id)] = stars;
      var mins = Math.max(3, Number(minutesSpent || 8));
      child.totalMinutes = (child.totalMinutes || 0) + mins;

      var todayWk = weekKey(new Date().toISOString().slice(0, 10));
      if (child.weeklyKey !== todayWk) {
        child.weeklyKey = todayWk;
        child.weeklyMinutes = 0;
        child.weeklyLessons = 0;
      }
      child.weeklyMinutes = (child.weeklyMinutes || 0) + mins;
      child.weeklyLessons = (child.weeklyLessons || 0) + 1;

      // Auto-record mastered sounds and seed spaced-review words from curriculum data
      if (window.STORYPAWS_LESSONS) {
        var les = window.STORYPAWS_LESSONS.filter(function (l) { return l.id === id; })[0];
        if (les && Array.isArray(les.sounds)) {
          les.sounds.forEach(function (s) {
            if (child.masteredSounds.indexOf(s) < 0) child.masteredSounds.push(s);
          });
        }
        if (les && Array.isArray(les.words)) {
          if (!child.wordMastery || typeof child.wordMastery !== "object") child.wordMastery = {};
          var tomorrowDate = new Date();
          tomorrowDate.setUTCDate(tomorrowDate.getUTCDate() + 1);
          var tomorrowStr = tomorrowDate.toISOString().slice(0, 10);
          les.words.slice(0, 4).forEach(function (w) {
            var cleanW = String(w || "").trim().toLowerCase();
            if (cleanW && !child.wordMastery[cleanW]) {
              child.wordMastery[cleanW] = { box: 1, nextDue: tomorrowStr, lessonId: id };
            }
          });
        }
      }

      // Check 20 Milestone Stickers (every 5 lessons) & 6 World Trophies
      var newMilestone = null;
      MILESTONES.forEach(function (m) {
        if (child.completedLessons.indexOf(m) >= 0 && child.earnedMilestones.indexOf(m) < 0) {
          child.earnedMilestones.push(m);
          newMilestone = m;
        }
      });
      Object.keys(WORLD_MILESTONES).forEach(function (wid) {
        var req = WORLD_MILESTONES[wid];
        var numW = Number(wid);
        if (child.completedLessons.indexOf(req) >= 0 && child.earnedBadges.indexOf(numW) < 0) {
          child.earnedBadges.push(numW);
        }
      });
      // Award early Tiger Explorer badge at L5 too for joyful free trial moment
      if (id === 5 && child.earnedBadges.indexOf(1) < 0) child.earnedBadges.push(1);

      // Streak calculation with weekly Streak Freeze (1/week auto-save!)
      var today = new Date().toISOString().slice(0, 10);
      var wk = weekKey(today);
      if (state.lastFreezeWeek !== wk) {
        state.streakFreezes = 1;
        state.lastFreezeWeek = wk;
      }
      if (child.lastStudyDate !== today) {
        var gap = dayDiff(child.lastStudyDate, today);
        if (gap <= 1 || !child.lastStudyDate) {
          child.streakDays = (child.streakDays || 0) + 1;
        } else if (gap === 2 && state.streakFreezes > 0) {
          state.streakFreezes -= 1;
          child.streakDays = (child.streakDays || 0) + 1;
        } else {
          child.streakDays = 1;
        }
        child.lastStudyDate = today;
      }

      child.lastLessonId = Math.min(100, Math.max(child.lastLessonId || 1, id + 1));
      saveState(state);
      scheduleCloudSync();
      this.trackEvent("lesson_completed", { lessonId: id, stars: stars });
      if (id === 1) this.trackEvent("lesson_1_complete", { lessonId: 1 });
      if (id === 5) this.trackEvent("lesson_5_complete", { lessonId: 5 });
      if (id === 10) this.trackEvent("lesson_10_complete", { lessonId: 10 });
      var savedEmail = state.parentEmail || (state.user && state.user.email);
      if (savedEmail && (id === 1 || id === 5 || id === 10)) {
        this.trackEvent("retention_email_due", {
          email: savedEmail,
          template: id === 1 ? "storypaws_l1_welcome" : (id === 5 ? "storypaws_l5_referral" : "storypaws_l10_paywall"),
          lessonId: id,
          region: state.region,
          streakDays: child.streakDays || 0
        });
      }
      return { state: state, child: child, newMilestone: newMilestone, stars: stars };
    },
    getProgress: function () {
      var child = getActiveChildFrom(loadState());
      var done = child.completedLessons.length;
      var totalStars = Object.keys(child.lessonStars).reduce(function (acc, k) {
        return acc + Number(child.lessonStars[k] || 0);
      }, 0);
      return {
        completed: done,
        total: 100,
        percent: Math.round((done / 100) * 100),
        totalStars: totalStars,
        streakDays: child.streakDays || 0,
        nextLessonId: child.lastLessonId || 1,
        earnedBadges: child.earnedBadges || [],
        earnedMilestones: child.earnedMilestones || [],
        trickyWords: child.trickyWords || [],
        masteredSounds: child.masteredSounds || [],
        totalMinutes: child.totalMinutes || 0
      };
    },
    getWeeklyStats: function () {
      var child = getActiveChildFrom(loadState());
      var todayWk = weekKey(new Date().toISOString().slice(0, 10));
      var mins = child.weeklyKey === todayWk ? Number(child.weeklyMinutes || 0) : 0;
      var lessons = child.weeklyKey === todayWk ? Number(child.weeklyLessons || 0) : 0;
      var goal = Number(child.weeklyGoalMinutes || 40);
      var p = this.getProgress();
      return {
        minutes: mins,
        goal: goal,
        remaining: Math.max(0, goal - mins),
        pct: Math.min(100, Math.round((mins / Math.max(1, goal)) * 100)),
        lessons: lessons,
        totalStars: p.totalStars
      };
    },
    getFamilyReport: function () {
      var state = loadState();
      var child = getActiveChildFrom(state);
      var p = this.getProgress();
      var wk = this.getWeeklyStats();
      var worlds = (window.STORYPAWS_WORLDS || []).map(function (w) {
        var ls = (window.STORYPAWS_LESSONS || []).filter(function (l) { return l.stage === w.id; });
        var done = ls.filter(function (l) { return child.completedLessons.indexOf(l.id) >= 0; }).length;
        return { id: w.id, title: w.title, done: done, total: ls.length, pct: ls.length ? Math.round((done / ls.length) * 100) : 0 };
      });
      return {
        childName: child.name,
        avatarKey: child.avatarKey,
        completedCount: p.completed,
        totalStars: p.totalStars,
        masteredSounds: p.masteredSounds,
        trickyWords: p.trickyWords,
        totalMinutes: p.totalMinutes,
        weeklyMinutes: wk.minutes,
        weeklyGoalMinutes: wk.goal,
        weeklyLessons: wk.lessons,
        streakDays: p.streakDays,
        streakFreezes: state.streakFreezes || 0,
        earnedMilestones: p.earnedMilestones,
        cloudSynced: this.isCloudSynced(),
        worldBreakdown: worlds
      };
    },
    // Anti-churn creative printable gates: earn your printouts by finishing lessons online!
    canPrintLesson: function (lessonId) {
      return this.isCompleted(Number(lessonId));
    },
    canPrintCertificate: function (worldId) {
      var req = WORLD_MILESTONES[Number(worldId)];
      if (!req) return false;
      return this.isCompleted(req);
    },
    checkCheckoutSuccess: function () {
      var params = new URLSearchParams(window.location.search);
      if (params.get("checkout") === "success") {
        var state = loadState();
        state.plan = "pro";
        saveState(state);
        scheduleCloudSync();
        params.delete("checkout");
        var cleanUrl = window.location.pathname + (params.toString() ? "?" + params.toString() : "") + window.location.hash;
        try { window.history.replaceState({}, "", cleanUrl); } catch (e) {}
        return true;
      }
      return false;
    },
    saveWaitlist: function (email, region) {
      var cleanEmail = (email || "").trim().toLowerCase();
      var reg = region || this.getRegion();
      var uiLang = loadState().uiLang || "en";
      var list = [];
      try { list = JSON.parse(localStorage.getItem(WAITLIST_KEY) || "[]"); } catch (e) {}
      list.push({ email: cleanEmail, region: reg, uiLang: uiLang, at: new Date().toISOString() });
      try { localStorage.setItem(WAITLIST_KEY, JSON.stringify(list)); } catch (e) {}

      var sb = getSupabase();
      if (!sb) return Promise.resolve({ ok: true, mode: "local" });
      return sb.from("waitlist_leads").insert({ email: cleanEmail, region: reg, ui_lang: uiLang })
        .then(function (res) {
          if (res.error) return { ok: true, mode: "local" };
          return { ok: true, mode: "cloud" };
        })
        .catch(function () { return { ok: true, mode: "local" }; });
    },
    syncToCloud: syncToCloud,
    openParentGate: openParentGate,
    trackEvent: function (eventName, meta) {
      var sb = getSupabase();
      var state = loadState();
      if (!sb) return Promise.resolve(false);
      var m = meta || {};
      return sb.from("funnel_events").insert({
        event_name: String(eventName || "event"),
        page: String(window.location.pathname || "/"),
        region: this.getRegion(),
        ui_lang: state.uiLang || "en",
        lesson_id: typeof m.lessonId === "number" ? m.lessonId : null,
        referral_code: state.referredBy || null,
        meta: m
      }).then(function () { return true; }).catch(function () { return false; });
    },
    submitFeedback: function (triggerPoint, rating, comment, lessonId) {
      var sb = getSupabase();
      var state = loadState();
      var payload = {
        trigger_point: String(triggerPoint || "general"),
        rating: rating ? Math.max(1, Math.min(5, Number(rating))) : null,
        comment: comment ? String(comment).slice(0, 500) : null,
        region: this.getRegion(),
        lesson_id: typeof lessonId === "number" ? lessonId : null,
        email: (state.user && state.user.email) || null
      };
      if (!sb) return Promise.resolve({ ok: true, mode: "local" });
      return sb.from("micro_feedback").insert(payload)
        .then(function (res) { return { ok: !res.error, mode: res.error ? "local" : "cloud" }; })
        .catch(function () { return { ok: true, mode: "local" }; });
    },
    submitSupportMessage: function (name, email, topic, message) {
      var sb = getSupabase();
      var payload = {
        name: String(name || "").slice(0, 120),
        email: String(email || "").trim().toLowerCase().slice(0, 180),
        topic: String(topic || "General Support").slice(0, 120),
        message: String(message || "").trim().slice(0, 2000),
        region: this.getRegion(),
        source: "web"
      };
      if (!payload.email || !payload.message) return Promise.resolve({ ok: false, message: "Please include your email and message." });
      if (!sb) return Promise.resolve({ ok: true, mode: "local" });
      return sb.from("support_messages").insert(payload)
        .then(function (res) {
          if (res.error) return { ok: false, message: res.error.message };
          return { ok: true, mode: "cloud" };
        })
        .catch(function () { return { ok: false, message: "Could not reach support right now. Email support@storypawsreading.com directly." }; });
    },
    getOrCreateReferralCode: function () {
      var state = loadState();
      if (!state.referralCode) {
        state.referralCode = "PAWS-" + Math.random().toString(36).slice(2, 6).toUpperCase();
        saveState(state);
      }
      return state.referralCode;
    },
    captureIncomingRef: function () {
      try {
        var params = new URLSearchParams(window.location.search);
        var ref = (params.get("ref") || "").trim().toUpperCase();
        if (ref && /^[A-Z0-9_-]{3,24}$/.test(ref)) {
          var state = loadState();
          if (state.referredBy !== ref) {
            state.referredBy = ref;
            saveState(state);
            this.trackEvent("referral_visit", { refCode: ref });
            var sb = getSupabase();
            if (sb) {
              sb.from("referrals").insert({ ref_code: ref, channel: "link_visit", status: "clicked" }).then(function () {}).catch(function () {});
            }
          }
        }
      } catch (e) {}
    },
    buildWhatsAppShareUrl: function (milestoneText) {
      var code = this.getOrCreateReferralCode();
      var state = loadState();
      var child = getActiveChildFrom(state);
      var shareUrl = "https://storypawsreading.com/?ref=" + encodeURIComponent(code);
      var text = (milestoneText || "My child is loving StoryPaws Structured Literacy!") +
        " Try Lessons 1–10 free + get 14 bonus Pro days with my link: " + shareUrl;
      var sb = getSupabase();
      if (sb) {
        sb.from("referrals").insert({
          ref_code: code,
          referrer_email: (state.user && state.user.email) || null,
          referrer_name: (child && child.name) || null,
          channel: "whatsapp",
          status: "shared"
        }).then(function () {}).catch(function () {});
      }
      this.trackEvent("whatsapp_share", { refCode: code });
      return "https://wa.me/?text=" + encodeURIComponent(text);
    },
    submitPartnerApplication: function (data) {
      var sb = getSupabase();
      var code = "PARTNER-" + Math.random().toString(36).slice(2, 6).toUpperCase();
      var size = String(data.audienceSize || "");
      var tier = /100|200|500|1000|\+/.test(size) ? "30%" : "25%";
      var payload = {
        name: String(data.name || "").trim().slice(0, 120),
        email: String(data.email || "").trim().toLowerCase().slice(0, 180),
        role: String(data.role || "Tutor / Educator").slice(0, 80),
        country: String(data.country || this.getRegion()).slice(0, 80),
        audience_size: size.slice(0, 60),
        channel_url: String(data.channelUrl || "").slice(0, 300),
        china_track: Boolean(data.chinaTrack),
        commission_tier: tier,
        partner_code: code
      };
      if (!payload.name || !payload.email) return Promise.resolve({ ok: false, message: "Please provide your name and email." });
      if (!sb) return Promise.resolve({ ok: true, mode: "local", partnerCode: code, tier: tier });
      return sb.from("partner_applications").insert(payload)
        .then(function (res) {
          if (res.error) return { ok: false, message: res.error.message };
          return { ok: true, mode: "cloud", partnerCode: code, tier: tier };
        })
        .catch(function () { return { ok: true, mode: "local", partnerCode: code, tier: tier }; });
    },
    checkAccess: function (lessonId) {
      if (!this.canAccessLesson(Number(lessonId))) {
        window.location.href = "index.html#pricing";
        return false;
      }
      return true;
    }
  };

  GATEKEEPER.captureIncomingRef();

  // Auto-hydrate Supabase session on page load if signed in
  var sbBoot = getSupabase();
  if (sbBoot) {
    sbBoot.auth.getSession().then(function (res) {
      var session = res && res.data && res.data.session;
      if (session && session.user) hydrateFromCloud(session.user);
    }).catch(function () {});
  }

  window.STORYPAWS_GATEKEEPER = GATEKEEPER;
  window.NAES_GATEKEEPER = GATEKEEPER;
  window.NAES_STATUS = GATEKEEPER;
})();
