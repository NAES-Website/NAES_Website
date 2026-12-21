(function () {
  window.__STORYPAWS_METRICS__ = { lcpMs: null, lcpElement: null, errors: [], audioErrors: [], sentryActive: false, release: (window.STORYPAWS_CONFIG && window.STORYPAWS_CONFIG.release) || "storypaws@4.0.0" };
  function getRegion() { try { return window.STORYPAWS_GATEKEEPER ? window.STORYPAWS_GATEKEEPER.getRegion() : "IN"; } catch (e) { return "IN"; } }
  function reportError(err, context) {
    var payload = { message: err && err.message ? err.message : String(err), context: context || "runtime", region: getRegion(), page: window.location.pathname, ts: new Date().toISOString() };
    window.__STORYPAWS_METRICS__.errors.push(payload);
    if (window.Sentry && typeof window.Sentry.captureException === "function") {
      window.Sentry.captureException(err instanceof Error ? err : new Error(payload.message), { tags: { region: payload.region, context: payload.context, page: payload.page } });
    }
  }
  function trackAudioError(context, err) {
    var entry = { context: context || "speechSynthesis", message: err && err.message ? err.message : String(err || "Speech unavailable"), region: getRegion(), ts: new Date().toISOString() };
    window.__STORYPAWS_METRICS__.audioErrors.push(entry);
    if (window.Sentry && typeof window.Sentry.captureMessage === "function") {
      window.Sentry.captureMessage("Audio playback issue: " + entry.context, { level: "warning", tags: { region: entry.region, feature: "audio_playback" }, extra: entry });
    }
  }
  function initSentry() {
    var cfg = window.STORYPAWS_CONFIG && window.STORYPAWS_CONFIG.sentry;
    if (!cfg || !cfg.dsn) return;
    var script = document.createElement("script");
    script.src = "https://browser.sentry-cdn.com/8.38.0/bundle.tracing.min.js";
    script.crossOrigin = "anonymous"; script.async = true;
    script.onload = function () {
      if (!window.Sentry || !window.Sentry.init) return;
      var integrations = typeof window.Sentry.browserTracingIntegration === "function" ? [window.Sentry.browserTracingIntegration()] : [];
      window.Sentry.init({ dsn: cfg.dsn, environment: cfg.environment || "production", release: cfg.release || "storypaws@4.0.0", integrations: integrations, tracesSampleRate: typeof cfg.tracesSampleRate === "number" ? cfg.tracesSampleRate : 0.25, initialScope: { tags: { region: getRegion(), page: window.location.pathname } } });
      window.__STORYPAWS_METRICS__.sentryActive = true;
    };
    script.onerror = function () {};
    document.head.appendChild(script);
  }
  function observeLCP() {
    if (!("PerformanceObserver" in window)) return;
    try {
      var po = new PerformanceObserver(function (list) {
        var entries = list.getEntries(), last = entries[entries.length - 1];
        if (!last) return;
        window.__STORYPAWS_METRICS__.lcpMs = Math.round(last.startTime);
        window.__STORYPAWS_METRICS__.lcpElement = last.element ? last.element.tagName : "UNKNOWN";
        if (last.startTime > 2500 && window.Sentry && typeof window.Sentry.captureMessage === "function") {
          window.Sentry.captureMessage("Slow LCP (>2500ms) detected", { level: "info", tags: { region: getRegion(), page: window.location.pathname, metric: "lcp" }, extra: { lcpMs: Math.round(last.startTime), element: window.__STORYPAWS_METRICS__.lcpElement } });
        }
      });
      po.observe({ type: "largest-contentful-paint", buffered: true });
    } catch (e) {}
  }
  window.addEventListener("error", function (event) { reportError(event.error || event.message, "window.error"); });
  window.addEventListener("unhandledrejection", function (event) { reportError(event.reason, "unhandledrejection"); });
  window.STORYPAWS_MONITOR = { reportError: reportError, trackAudioError: trackAudioError, setRegionTag: function (code) { if (window.Sentry && typeof window.Sentry.setTag === "function") window.Sentry.setTag("region", code); }, getMetrics: function () { return window.__STORYPAWS_METRICS__; } };
  initSentry(); observeLCP();
})();
