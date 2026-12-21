// =========================================================================
// StoryPaws Voice Phonics Tuner ("GuitarTuna for Reading")
// - Real-time microphone level analyzer via Web Audio API (AnalyserNode)
// - On-device / browser SpeechRecognition with region-aware accent locale
//   (en-IN, en-AU, en-NZ, en-US) and strict CVC accuracy checks
// - Gentle Web Audio chimes for approval & try-again feedback
// - Clean resource teardown so the browser mic indicator always turns off
// =========================================================================
(function () {
  var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;

  var HOMOPHONES = {
    "at": ["@", "at"],
    "to": ["to", "too", "two", "2"],
    "two": ["two", "to", "too", "2"],
    "too": ["too", "to", "two", "2"],
    "see": ["see", "sea", "c"],
    "sea": ["sea", "see", "c"],
    "sun": ["sun", "son"],
    "son": ["son", "sun"],
    "for": ["for", "four", "4"],
    "four": ["four", "for", "4"],
    "write": ["write", "right", "rite"],
    "right": ["right", "write", "rite"],
    "no": ["no", "know"],
    "know": ["know", "no"],
    "in": ["in", "inn"],
    "be": ["be", "bee", "b"],
    "bee": ["bee", "be", "b"],
    "red": ["red", "read"],
    "read": ["read", "red"],
    "one": ["one", "won", "1"],
    "won": ["won", "one", "1"],
    "by": ["by", "buy", "bye"],
    "blue": ["blue", "blew"],
    "new": ["new", "knew"],
    "pair": ["pair", "pear", "pare"],
    "pear": ["pear", "pair", "pare"],
    "sat": ["sat", "sat."],
    "mat": ["mat", "matt"],
    "pan": ["pan"],
    "man": ["man"],
    "pat": ["pat"],
    "tap": ["tap"],
    "sap": ["sap"],
    "am": ["am", "a m"],
    "as": ["as"],
    "i": ["i", "eye"],
    "a": ["a", "uh", "ay"]
  };

  var STRATEGY_CUES = {
    1: "Tap one finger for each crisp sound, then slide smoothly to say the whole word aloud (no extra 'uh' after consonants!).",
    2: "Listen to the rhyming ending like an echo, then swap only the first sound as you say the word clearly.",
    3: "Spot and peel off the prefix or suffix in your head first, then read the root + affix together smoothly.",
    4: "Spot the vowel team, silent-e, or Pushy R BEFORE you speak—then read the word aloud in one clear voice.",
    5: "Play I SPY—break the longer word into two friendly chunks, then blend both chunks smoothly out loud.",
    6: "Pick your best animal strategy, read aloud with smooth expression, and defend how you unlocked the word."
  };

  function normalize(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[’']/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function levenshtein(a, b) {
    var m = a.length, n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    var dp = [];
    for (var i = 0; i <= m; i++) {
      dp[i] = [i];
      for (var j = 1; j <= n; j++) {
        dp[i][j] = i === 0 ? j : 0;
      }
    }
    for (var r = 1; r <= m; r++) {
      for (var c = 1; c <= n; c++) {
        var cost = a[r - 1] === b[c - 1] ? 0 : 1;
        dp[r][c] = Math.min(dp[r - 1][c] + 1, dp[r][c - 1] + 1, dp[r - 1][c - 1] + cost);
      }
    }
    return dp[m][n];
  }

  function tokenMatches(spoken, target) {
    if (!spoken || !target) return false;
    if (spoken === target) return true;
    var alts = HOMOPHONES[target];
    if (alts && alts.indexOf(spoken) >= 0) return true;
    // Strict on short 2-4 letter CVC words (reject sat vs cat!); allow 1 edit on 5+ letter words
    if (target.length >= 5 && levenshtein(spoken, target) <= 1) return true;
    return false;
  }

  function getLocale(regionCode) {
    if (regionCode === "IN") return "en-IN";
    if (regionCode === "AU") return "en-AU";
    if (regionCode === "NZ") return "en-NZ";
    return "en-US";
  }

  function getStrategyCue(worldId) {
    return STRATEGY_CUES[worldId] || STRATEGY_CUES[1];
  }

  function isSupported() {
    return Boolean(SpeechRec);
  }

  function evaluate(alternatives, targetRaw, mode) {
    var list = (alternatives || []).map(normalize).filter(Boolean);
    var bestHeard = list[0] || "";
    var target = normalize(targetRaw);

    if (!list.length) {
      return { ok: false, score: 12, heard: "", reason: "We did not hear a word yet. Speak a bit closer to the mic and try again!" };
    }

    if (mode === "sentence") {
      var targetTokens = target.split(" ").filter(function (w) {
        return w.length >= 2 || w === "a" || w === "i";
      });
      var bestRatio = 0;
      var bestMatched = [];
      var bestMissed = targetTokens.slice();
      var chosenHeard = bestHeard;

      list.forEach(function (phrase) {
        var spokenTokens = phrase.split(" ").filter(Boolean);
        var matched = [];
        var missed = [];
        targetTokens.forEach(function (tw) {
          var found = spokenTokens.some(function (sw) { return tokenMatches(sw, tw); });
          if (found) matched.push(tw);
          else missed.push(tw);
        });
        var ratio = targetTokens.length ? matched.length / targetTokens.length : 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestMatched = matched;
          bestMissed = missed;
          chosenHeard = phrase;
        }
      });

      var threshold = targetTokens.length >= 6 ? 0.5 : 0.6;
      var ok = bestRatio >= threshold;
      var score = Math.max(15, Math.min(100, Math.round(bestRatio * 100)));
      return {
        ok: ok,
        score: score,
        heard: chosenHeard,
        matchedWords: bestMatched,
        missedWords: bestMissed,
        reason: ok
          ? "Smooth reading! You nailed " + bestMatched.length + " of " + targetTokens.length + " words."
          : "Heard \"" + chosenHeard + "\" (" + bestMatched.length + "/" + targetTokens.length + " words). Try reading slowly: " + (bestMissed.slice(0, 3).join(", ") || targetRaw) + "."
      };
    }

    // Word mode: exact/homophone match, or target inside a short spoken blend (e.g. "s a t sat")
    var bestScore = 15;
    var bestDist = 99;
    for (var i = 0; i < list.length; i++) {
      var phrase = list[i];
      var tokens = phrase.split(" ").filter(Boolean);
      if (tokenMatches(phrase, target) || tokens.some(function (t) { return tokenMatches(t, target); })) {
        return {
          ok: true,
          score: 100,
          heard: phrase,
          reason: "Spot on! You said \"" + targetRaw + "\" clearly."
        };
      }
      var joined = phrase.replace(/\s+/g, "");
      if (joined === target) {
        return {
          ok: true,
          score: 98,
          heard: phrase,
          reason: "Awesome blending! \"" + targetRaw + "\" approved."
        };
      }
      tokens.forEach(function (t) {
        var d = levenshtein(t, target);
        if (d < bestDist) bestDist = d;
        var maxLen = Math.max(t.length, target.length, 1);
        var sim = Math.round(Math.max(12, (1 - d / maxLen) * 84));
        if (sim > bestScore) bestScore = sim;
      });
    }

    return {
      ok: false,
      score: Math.min(78, bestScore),
      heard: bestHeard,
      reason: "We heard \"" + bestHeard + "\". Listen to the model, tap the sounds, and say \"" + targetRaw + "\" clearly!"
    };
  }

  function playToneSequence(notes) {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      var ctx = new Ctx();
      var now = ctx.currentTime;
      notes.forEach(function (n) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = n.type || "sine";
        osc.frequency.setValueAtTime(n.freq, now + n.start);
        gain.gain.setValueAtTime(0.0001, now + n.start);
        gain.gain.exponentialRampToValueAtTime(n.vol || 0.14, now + n.start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + n.start);
        osc.stop(now + n.start + n.dur + 0.02);
      });
      setTimeout(function () {
        if (ctx && ctx.close) ctx.close().catch(function () {});
      }, 900);
    } catch (e) {}
  }

  function playSuccessChime() {
    playToneSequence([
      { freq: 523.25, start: 0.0, dur: 0.16, vol: 0.13 },
      { freq: 659.25, start: 0.10, dur: 0.18, vol: 0.13 },
      { freq: 783.99, start: 0.21, dur: 0.30, vol: 0.14 }
    ]);
  }

  function playTryAgainTone() {
    playToneSequence([
      { freq: 310, start: 0.0, dur: 0.14, vol: 0.09, type: "triangle" },
      { freq: 255, start: 0.13, dur: 0.20, vol: 0.08, type: "triangle" }
    ]);
  }

  function startListening(opts) {
    var lang = opts.lang || "en-US";
    var onLevel = opts.onLevel || function () {};
    var onInterim = opts.onInterim || function () {};
    var onResult = opts.onResult || function () {};
    var onEnd = opts.onEnd || function () {};
    var onError = opts.onError || function () {};

    var stopped = false;
    var rafId = null;
    var audioCtx = null;
    var mediaStream = null;
    var recognition = null;
    var gotFinalResult = false;

    function cleanup() {
      if (stopped) return;
      stopped = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (mediaStream) {
        mediaStream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) {} });
        mediaStream = null;
      }
      if (audioCtx) {
        try { audioCtx.close().catch(function () {}); } catch (e) {}
        audioCtx = null;
      }
      onLevel(0);
    }

    function stop() {
      if (recognition) {
        try { recognition.stop(); } catch (e) {}
      }
      cleanup();
    }

    if (!SpeechRec) {
      onError({ code: "unsupported", message: "Voice recognition isn’t supported in this browser. Use Chrome, Edge, or Safari—or tap Parent Verified." });
      return { stop: function () {} };
    }

    // Start live Web Audio RMS meter (gracefully optional if mic stream isn't exposed separately)
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
        .then(function (stream) {
          if (stopped) {
            stream.getTracks().forEach(function (t) { t.stop(); });
            return;
          }
          mediaStream = stream;
          var Ctx = window.AudioContext || window.webkitAudioContext;
          if (!Ctx) return;
          audioCtx = new Ctx();
          var src = audioCtx.createMediaStreamSource(stream);
          var analyser = audioCtx.createAnalyser();
          analyser.fftSize = 256;
          src.connect(analyser);
          var data = new Uint8Array(analyser.frequencyBinCount);
          function tick() {
            if (stopped) return;
            analyser.getByteTimeDomainData(data);
            var sum = 0;
            for (var i = 0; i < data.length; i++) {
              var v = (data[i] - 128) / 128;
              sum += v * v;
            }
            var rms = Math.sqrt(sum / data.length);
            var level = Math.min(1, rms * 4.5);
            onLevel(level);
            rafId = requestAnimationFrame(tick);
          }
          tick();
        })
        .catch(function () {
          // SpeechRecognition handles permission messaging cleanly on its own
        });
    }

    try {
      recognition = new SpeechRec();
      recognition.lang = lang;
      recognition.interimResults = true;
      recognition.maxAlternatives = 5;
      recognition.continuous = false;

      recognition.onresult = function (event) {
        var finals = [];
        var interim = "";
        for (var i = event.resultIndex; i < event.results.length; i++) {
          var res = event.results[i];
          if (res.isFinal) {
            gotFinalResult = true;
            for (var j = 0; j < res.length; j++) {
              if (res[j].transcript) finals.push(res[j].transcript);
            }
          } else if (res[0] && res[0].transcript) {
            interim += res[0].transcript;
          }
        }
        if (interim) onInterim(interim.trim());
        if (finals.length) {
          cleanup();
          onResult(finals);
        }
      };

      recognition.onerror = function (event) {
        var code = event.error || "unknown";
        cleanup();
        if (code === "aborted") {
          onEnd();
          return;
        }
        var msg = "Could not hear clearly. Please try speaking again.";
        if (code === "not-allowed" || code === "service-not-allowed") {
          msg = "Microphone access was blocked. Allow microphone permission in your browser bar, or tap Parent Verified.";
        } else if (code === "audio-capture") {
          msg = "No microphone was detected on this device. Connect a mic or tap Parent Verified.";
        } else if (code === "network") {
          msg = "Voice check needs an internet connection right now. Try again or tap Parent Verified.";
        } else if (code === "no-speech") {
          msg = "We didn’t hear anything yet. Tap Speak and say the word clearly!";
        }
        if (window.STORYPAWS_MONITOR && code !== "no-speech" && code !== "not-allowed") {
          window.STORYPAWS_MONITOR.trackAudioError("voice-tuner", code);
        }
        onError({ code: code, message: msg });
      };

      recognition.onend = function () {
        cleanup();
        onEnd(gotFinalResult);
      };

      recognition.start();
    } catch (err) {
      cleanup();
      if (window.STORYPAWS_MONITOR) window.STORYPAWS_MONITOR.trackAudioError("voice-tuner", err);
      onError({ code: "start-failed", message: "Could not start the microphone. Try again or tap Parent Verified." });
    }

    return { stop: stop };
  }

  window.STORYPAWS_VOICE = {
    isSupported: isSupported,
    getLocale: getLocale,
    getStrategyCue: getStrategyCue,
    evaluate: evaluate,
    playSuccessChime: playSuccessChime,
    playTryAgainTone: playTryAgainTone,
    startListening: startListening
  };
})();
