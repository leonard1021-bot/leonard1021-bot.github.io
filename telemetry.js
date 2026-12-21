(function () {
  "use strict";
  var API_BASE = "https://automint-telemetry.automintlabs.workers.dev";
  var ALLOWED = {
    page_view: true,
    tool_run: true,
    reward_unlock: true,
    checkout_click: true,
    affiliate_click: true,
    share_click: true,
  };

  function resolvePipelineId() {
    try {
      var cur = document.currentScript;
      if (cur && cur.getAttribute("data-pipeline")) {
        return cur.getAttribute("data-pipeline").trim().toLowerCase();
      }
      var el = document.querySelector("script[data-pipeline]");
      if (el && el.getAttribute("data-pipeline")) {
        return el.getAttribute("data-pipeline").trim().toLowerCase();
      }
      var seg = (window.location.pathname || "/").split("/").filter(Boolean)[0];
      return (seg || "storefront").toLowerCase().replace(/[^a-z0-9_-]/g, "");
    } catch (_) {
      return "storefront";
    }
  }

  var pipelineId = resolvePipelineId() || "storefront";

  function sendEvent(eventType, customPipelineId) {
    try {
      if (!ALLOWED[eventType]) return;
      var pid = (customPipelineId || pipelineId || "storefront").toLowerCase();
      var payload = JSON.stringify({ pipeline_id: pid, event_type: eventType });
      if (typeof fetch === "function") {
        fetch(API_BASE + "/v1/event", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        }).catch(function () {});
      }
    } catch (_) {}
  }

  window.AutoMintTelemetry = {
    pipelineId: pipelineId,
    track: function (eventType) {
      sendEvent(eventType, pipelineId);
    },
  };

  try {
    var pvKey = "am_pv_" + pipelineId;
    if (!window.sessionStorage || !window.sessionStorage.getItem(pvKey)) {
      if (window.sessionStorage) window.sessionStorage.setItem(pvKey, "1");
      sendEvent("page_view", pipelineId);
    }
  } catch (_) {
    sendEvent("page_view", pipelineId);
  }

  document.addEventListener(
    "click",
    function (e) {
      try {
        var target = e.target && e.target.closest ? e.target.closest("a, button, [data-automint-event], [data-automint-run]") : null;
        if (!target) return;
        var customEvt = target.getAttribute("data-automint-event");
        if (customEvt && ALLOWED[customEvt]) {
          sendEvent(customEvt, pipelineId);
          return;
        }
        if (target.hasAttribute("data-automint-run")) {
          sendEvent("tool_run", pipelineId);
          return;
        }
        var href = target.getAttribute("href") || "";
        if (href.indexOf("buy.polar.sh") !== -1) {
          sendEvent("checkout_click", pipelineId);
        }
      } catch (_) {}
    },
    { passive: true }
  );
})();
