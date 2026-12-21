// =========================================================================
// StoryPaws v5 — Smart Phonics Audio Engine
// - Fixes browser TTS reading raw letters ("ess", "ay", "tee") instead of
//   pure phoneme sound cues (/s/, /æ/, /t/)
// - Selects the highest-quality natural/enhanced voice on the device
// - Ready for zero-code drop-in studio MP3 packs (Azure/OpenAI/ElevenLabs)
//   by setting STORYPAWS_CONFIG.audio.studioBaseUrl
// =========================================================================
(function () {
  var muted = false;
  var activeAudio = null;
  var cachedVoices = [];

  var PHONEME_SPOKEN_MAP = {
    "s": "sss",
    "a": "ah",
    "t": "tuh",
    "p": "puh",
    "i": "ih",
    "m": "mmm",
    "n": "nnn",
    "d": "duh",
    "o": "aw",
    "g": "guh",
    "b": "buh",
    "c": "kuh",
    "k": "kuh",
    "u": "uh",
    "e": "eh",
    "l": "lll",
    "w": "wuh",
    "r": "rrr",
    "f": "fff",
    "h": "huh",
    "j": "juh",
    "v": "vvv",
    "y": "yuh",
    "z": "zzz",
    "sh": "shhh",
    "ch": "ch",
    "th": "thh",
    "wh": "wh",
    "ph": "fff",
    "ck": "kuh",
    "bl": "bl",
    "cl": "cl",
    "fl": "fl",
    "pl": "pl",
    "br": "br",
    "cr": "cr",
    "dr": "dr",
    "fr": "fr",
    "sk": "sk",
    "sm": "sm",
    "sn": "sn",
    "st": "st",
    "-nd": "nd",
    "-nt": "nt",
    "-st": "st",
    "-ng": "ng",
    "-nk": "nk",
    "-at": "at",
    "-an": "an",
    "-ap": "ap",
    "-ag": "ag",
    "-ad": "ad",
    "-am": "am",
    "-et": "et",
    "-en": "en",
    "-ed": "ed",
    "-in": "in",
    "-ig": "ig",
    "-ip": "ip",
    "-it": "it",
    "-ick": "ick",
    "-ot": "ot",
    "-op": "op",
    "-og": "og",
    "-ock": "ock",
    "-ug": "ug",
    "-un": "un",
    "-ut": "ut",
    "-ub": "ub",
    "-all": "all",
    "-ell": "ell",
    "-s": "s",
    "-es": "ez",
    "-ing": "ing",
    "-er": "er",
    "-est": "est",
    "un-": "un",
    "re-": "re",
    "pre-": "pre",
    "dis-": "dis",
    "mis-": "mis",
    "-ful": "full",
    "-less": "less",
    "-ly": "lee",
    "-ness": "ness",
    "-ment": "ment",
    "a_e": "ay",
    "i_e": "eye",
    "o_e": "oh",
    "u_e": "you",
    "ai": "ay",
    "ay": "ay",
    "ee": "ee",
    "ea": "ee",
    "oa": "oh",
    "ow": "oh",
    "ie": "eye",
    "igh": "eye",
    "ue": "oo",
    "ui": "oo",
    "ew": "oo",
    "oo": "oo",
    "oi": "oy",
    "oy": "oy",
    "ou": "ow",
    "au": "aw",
    "aw": "aw",
    "ar": "are",
    "or": "or",
    "er": "er",
    "ir": "er",
    "ur": "er",
    "-le": "ul",
    "-al": "ul",
    "ce": "sss",
    "ci": "sss",
    "ge": "juh",
    "gi": "juh",
    "kn": "nnn",
    "wr": "rrr",
    "mb": "mmm",
    "VC/VCe": "short vowel versus silent e",
    "CVC": "short vowel words",
    "blends": "consonant blends"
  };

  var PREFERRED_VOICES = [
    "Google US English",
    "Microsoft Aria",
    "Microsoft Jenny",
    "Samantha",
    "Karen",
    "Rishi",
    "Moira",
    "Tessa",
    "Google UK English Female"
  ];

  function refreshVoices() {
    if (!window.speechSynthesis) return [];
    try {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    } catch (e) {
      cachedVoices = [];
    }
    return cachedVoices;
  }

  if (window.speechSynthesis) {
    refreshVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function pickVoice(targetLang) {
    var voices = cachedVoices.length ? cachedVoices : refreshVoices();
    if (!voices.length) return null;
    var prefix = (targetLang || "en").slice(0, 2).toLowerCase();

    if (prefix === "en") {
      for (var i = 0; i < PREFERRED_VOICES.length; i++) {
        var found = voices.filter(function (v) {
          return v.name.indexOf(PREFERRED_VOICES[i]) >= 0;
        })[0];
        if (found) return found;
      }
      var natural = voices.filter(function (v) {
        return v.lang.toLowerCase().indexOf("en") === 0 && /natural|enhanced|neural/i.test(v.name);
      })[0];
      if (natural) return natural;
    }

    var exact = voices.filter(function (v) {
      return v.lang.toLowerCase() === (targetLang || "").toLowerCase();
    })[0];
    if (exact) return exact;

    return voices.filter(function (v) {
      return v.lang.toLowerCase().indexOf(prefix) === 0;
    })[0] || null;
  }

  function stop() {
    if (activeAudio) {
      try { activeAudio.pause(); activeAudio.currentTime = 0; } catch (e) {}
      activeAudio = null;
    }
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  function tryStudioMp3(relPath, onFallback) {
    var cfg = window.STORYPAWS_CONFIG && window.STORYPAWS_CONFIG.audio;
    if (!cfg || !cfg.studioBaseUrl || !cfg.preferStudioMp3) {
      onFallback();
      return;
    }
    stop();
    try {
      var url = cfg.studioBaseUrl.replace(/\/$/, "") + "/" + relPath;
      var audio = new Audio(url);
      activeAudio = audio;
      audio.onerror = function () {
        activeAudio = null;
        onFallback();
      };
      audio.play().catch(function () {
        activeAudio = null;
        onFallback();
      });
    } catch (e) {
      onFallback();
    }
  }

  function speakRaw(text, opts) {
    if (muted) return;
    opts = opts || {};
    var lang = opts.lang || "en-US";
    var rate = opts.rate || 0.88;
    var pitch = opts.pitch || 1.04;
    if (!window.speechSynthesis) {
      if (window.STORYPAWS_MONITOR) window.STORYPAWS_MONITOR.trackAudioError("audio-engine", "SpeechSynthesis unavailable");
      if (opts.onEnd) opts.onEnd();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = rate;
      u.pitch = pitch;
      var voice = pickVoice(lang);
      if (voice) u.voice = voice;
      u.onend = function () { if (opts.onEnd) opts.onEnd(); };
      u.onerror = function (err) {
        if (window.STORYPAWS_MONITOR && err.error !== "interrupted" && err.error !== "canceled") {
          window.STORYPAWS_MONITOR.trackAudioError("audio-engine", err.error || "utterance-error");
        }
        if (opts.onEnd) opts.onEnd();
      };
      window.speechSynthesis.speak(u);
    } catch (err) {
      if (window.STORYPAWS_MONITOR) window.STORYPAWS_MONITOR.trackAudioError("audio-engine", err);
      if (opts.onEnd) opts.onEnd();
    }
  }

  function speakPhoneme(symbol, onEnd) {
    if (muted) return;
    var key = String(symbol || "").trim();
    var slug = key.toLowerCase().replace(/[^a-z0-9]/g, "_");
    var spoken = PHONEME_SPOKEN_MAP[key] || PHONEME_SPOKEN_MAP[key.toLowerCase()] || key;
    tryStudioMp3("phonemes/" + slug + ".mp3", function () {
      speakRaw(spoken, { lang: "en-US", rate: 0.72, pitch: 1.05, onEnd: onEnd });
    });
  }

  function speakWord(word, rate, onEnd) {
    if (muted) return;
    var clean = String(word || "").trim();
    var slug = clean.toLowerCase().replace(/[^a-z0-9]/g, "_");
    tryStudioMp3("words/" + slug + ".mp3", function () {
      speakRaw(clean, { lang: "en-US", rate: rate || 0.85, pitch: 1.04, onEnd: onEnd });
    });
  }

  function speakSentence(sentence, rate, onEnd) {
    if (muted) return;
    speakRaw(String(sentence || ""), { lang: "en-US", rate: rate || 0.88, pitch: 1.02, onEnd: onEnd });
  }

  function speakPrompt(text, langCode, onEnd) {
    if (muted) return;
    var speechLang = (window.STORYPAWS_I18N && window.STORYPAWS_I18N.getSpeechLang(langCode)) || "en-US";
    speakRaw(String(text || ""), { lang: speechLang, rate: 0.94, pitch: 1.05, onEnd: onEnd });
  }

  window.STORYPAWS_AUDIO = {
    PHONEME_SPOKEN_MAP: PHONEME_SPOKEN_MAP,
    speakPhoneme: speakPhoneme,
    speakWord: speakWord,
    speakSentence: speakSentence,
    speakPrompt: speakPrompt,
    stop: stop,
    setMuted: function (val) {
      muted = Boolean(val);
      if (muted) stop();
    },
    isMuted: function () { return muted; }
  };
})();
