// =========================================================================
// StoryPaws v8 Production Monitoring (Supabase Telemetry + Sentry SDK)
// Always reports JS errors, audio failures, and slow LCP (>2500ms) into
// Supabase public.telemetry_errors (throttled max 10/session) AND activates
// Sentry SDK automatically when window.STORYPAWS_CONFIG.sentry.dsn is set.
// =========================================================================
(function () {
  var sentCount = 0;
  var MAX_SENT = 10;

  window.__STORYPAWS_METRICS__ = {
    lcpMs: null,
    lcpElement: null,
    errors: [],
    audioErrors: [],
    sentryActive: false,
    telemetrySent: 0,
    release: (window.STORYPAWS_CONFIG && window.STORYPAWS_CONFIG.release) || "storypaws@8.0.0"
  };

  function getRegion() {
    try {
      return window.STORYPAWS_GATEKEEPER ? window.STORYPAWS_GATEKEEPER.getRegion() : "GLOBAL";
    } catch (e) {
      return "GLOBAL";
    }
  }

  function sendToSupabase(kind, payload) {
    if (sentCount >= MAX_SENT) return;
    var cfg = window.STORYPAWS_CONFIG && window.STORYPAWS_CONFIG.supabase;
    if (!cfg || !cfg.url || !cfg.anonKey || typeof fetch !== "function") return;
    sentCount += 1;
    window.__STORYPAWS_METRICS__.telemetrySent = sentCount;
    try {
      fetch(cfg.url + "/rest/v1/telemetry_errors", {
        method: "POST",
        headers: {
          apikey: cfg.anonKey,
          Authorization: "Bearer " + cfg.anonKey,
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify({
          kind: kind,
          message: String(payload.message || "").slice(0, 480),
          context: String(payload.context || "runtime").slice(0, 120),
          page: String(window.location.pathname || "/").slice(0, 200),
          region: getRegion(),
          lcp_ms: typeof payload.lcpMs === "number" ? payload.lcpMs : null,
          release: window.__STORYPAWS_METRICS__.release
        }),
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }

  function reportError(err, context) {
    var payload = {
      message: err && err.message ? err.message : String(err),
      context: context || "runtime",
      region: getRegion(),
      page: window.location.pathname,
      ts: new Date().toISOString()
    };
    window.__STORYPAWS_METRICS__.errors.push(payload);
    sendToSupabase("js_error", payload);
    if (window.Sentry && typeof window.Sentry.captureException === "function") {
      window.Sentry.captureException(err instanceof Error ? err : new Error(payload.message), {
        tags: { region: payload.region, context: payload.context, page: payload.page }
      });
    }
  }

  function trackAudioError(context, err) {
    var entry = {
      context: context || "speechSynthesis",
      message: err && err.message ? err.message : String(err || "Speech unavailable"),
      region: getRegion(),
      ts: new Date().toISOString()
    };
    window.__STORYPAWS_METRICS__.audioErrors.push(entry);
    sendToSupabase("audio_error", entry);
    if (window.Sentry && typeof window.Sentry.captureMessage === "function") {
      window.Sentry.captureMessage("Audio playback issue: " + entry.context, {
        level: "warning",
        tags: { region: entry.region, feature: "audio_playback" },
        extra: entry
      });
    }
  }

  function initSentry() {
    var cfg = window.STORYPAWS_CONFIG && window.STORYPAWS_CONFIG.sentry;
    if (!cfg || !cfg.dsn) return;
    var script = document.createElement("script");
    script.src = "https://browser.sentry-cdn.com/8.38.0/bundle.tracing.min.js";
    script.crossOrigin = "anonymous";
    script.async = true;
    script.onload = function () {
      if (!window.Sentry || !window.Sentry.init) return;
      var integrations = [];
      if (typeof window.Sentry.browserTracingIntegration === "function") {
        integrations.push(window.Sentry.browserTracingIntegration());
      }
      window.Sentry.init({
        dsn: cfg.dsn,
        environment: cfg.environment || "production",
        release: cfg.release || "storypaws@8.0.0",
        integrations: integrations,
        tracesSampleRate: typeof cfg.tracesSampleRate === "number" ? cfg.tracesSampleRate : 0.25,
        initialScope: {
          tags: { region: getRegion(), page: window.location.pathname }
        }
      });
      window.__STORYPAWS_METRICS__.sentryActive = true;
    };
    script.onerror = function () {};
    document.head.appendChild(script);
  }

  function observeLCP() {
    if (!("PerformanceObserver" in window)) return;
    var reportedSlowLcp = false;
    try {
      var po = new PerformanceObserver(function (list) {
        var entries = list.getEntries();
        var last = entries[entries.length - 1];
        if (!last) return;
        var ms = Math.round(last.startTime);
        window.__STORYPAWS_METRICS__.lcpMs = ms;
        window.__STORYPAWS_METRICS__.lcpElement = last.element ? last.element.tagName : "UNKNOWN";
        if (ms > 2500 && !reportedSlowLcp) {
          reportedSlowLcp = true;
          sendToSupabase("lcp_slow", {
            message: "Slow LCP " + ms + "ms on " + window.__STORYPAWS_METRICS__.lcpElement,
            context: "lcp",
            lcpMs: ms
          });
          if (window.Sentry && typeof window.Sentry.captureMessage === "function") {
            window.Sentry.captureMessage("Slow LCP (>2500ms) detected", {
              level: "info",
              tags: { region: getRegion(), page: window.location.pathname, metric: "lcp" },
              extra: { lcpMs: ms, element: window.__STORYPAWS_METRICS__.lcpElement }
            });
          }
        }
      });
      po.observe({ type: "largest-contentful-paint", buffered: true });
    } catch (e) {}
  }

  window.addEventListener("error", function (event) {
    reportError(event.error || event.message, "window.error");
  });
  window.addEventListener("unhandledrejection", function (event) {
    reportError(event.reason, "unhandledrejection");
  });

  window.STORYPAWS_MONITOR = {
    reportError: reportError,
    trackAudioError: trackAudioError,
    setRegionTag: function (code) {
      if (window.Sentry && typeof window.Sentry.setTag === "function") {
        window.Sentry.setTag("region", code);
      }
    },
    getMetrics: function () { return window.__STORYPAWS_METRICS__; }
  };

  initSentry();
  observeLCP();
})();