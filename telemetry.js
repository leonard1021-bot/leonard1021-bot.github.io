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
    inquiry_open: true,
    inquiry_submit: true,
    revisit_return: true,
    core_draft_built: true,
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

  function resolveSourceTag(pid) {
    try {
      var key = "am_src_" + pid;
      var params = new URLSearchParams(window.location.search || "");
      var raw = params.get("src") || params.get("utm_content") || params.get("utm_source") || "";
      var clean = raw.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);
      if (clean.length >= 2) {
        if (window.sessionStorage) window.sessionStorage.setItem(key, clean);
        return clean;
      }
      if (window.sessionStorage) {
        var saved = window.sessionStorage.getItem(key);
        if (saved && saved.length >= 2) return saved;
      }
      var ref = (document.referrer || "").toLowerCase();
      if (ref.indexOf("youtube.com") !== -1 || ref.indexOf("youtu.be") !== -1 || ref.indexOf("com.google.android.youtube") !== -1) {
        if (window.sessionStorage) window.sessionStorage.setItem(key, "yt_profile");
        return "yt_profile";
      }
    } catch (_) {}
    return "";
  }

  function sendEvent(eventType, customPipelineId) {
    try {
      if (!ALLOWED[eventType]) return;
      var pid = (customPipelineId || pipelineId || "storefront").toLowerCase();
      var bodyObj = { pipeline_id: pid, event_type: eventType };
      var srcTag = resolveSourceTag(pid);
      if (srcTag) bodyObj.source_tag = srcTag;
      var payload = JSON.stringify(bodyObj);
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
        var target =
          e.target && e.target.closest
            ? e.target.closest("a, button, [data-automint-event], [data-automint-run]")
            : null;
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

  function injectEditorialMotion() {
    try {
      if (document.getElementById("automint-editorial-motion")) return;
      var style = document.createElement("style");
      style.id = "automint-editorial-motion";
      style.textContent =
        ".am-reveal-ready{opacity:0;transform:translateY(22px);transition:opacity .8s cubic-bezier(.16,1,.3,1),transform .8s cubic-bezier(.16,1,.3,1)}" +
        ".am-reveal-ready.am-visible{opacity:1;transform:translateY(0)}" +
        "@media(prefers-reduced-motion:reduce){.am-reveal-ready{opacity:1;transform:none;transition:none}}" +
        "#am-inq-backdrop{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.62);backdrop-filter:blur(6px);display:flex;justify-content:flex-end;opacity:0;pointer-events:none;transition:opacity .3s cubic-bezier(.16,1,.3,1)}" +
        "#am-inq-backdrop.is-open{opacity:1;pointer-events:auto}" +
        "#am-inq-drawer{width:100%;max-width:460px;height:100%;background:#0A0A0A;color:#F5F5F7;border-left:1px solid rgba(255,255,255,.14);padding:28px 24px;overflow-y:auto;transform:translateX(100%);transition:transform .4s cubic-bezier(.16,1,.3,1);font-family:-apple-system,BlinkMacSystemFont,'Pretendard','Apple SD Gothic Neo',sans-serif;border-radius:0}" +
        "#am-inq-backdrop.is-open #am-inq-drawer{transform:translateX(0)}" +
        "#am-inq-drawer *{box-sizing:border-box;border-radius:0}" +
        "#am-inq-drawer input,#am-inq-drawer select,#am-inq-drawer textarea{width:100%;background:#161618;border:1px solid rgba(255,255,255,.16);color:#FFF;padding:11px 13px;font-size:14px;margin-top:6px;margin-bottom:14px}" +
        "#am-inq-drawer label{font-size:12px;color:#A1A1A6;display:block}";
      document.head.appendChild(style);

      if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        var targets = document.querySelectorAll("main > section, .band, .editorial-stage");
        if (targets.length > 0 && !document.querySelector("[data-reveal]")) {
          var obs = new IntersectionObserver(
            function (entries) {
              entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                  entry.target.classList.add("am-visible");
                  obs.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.06 }
          );
          targets.forEach(function (el, idx) {
            if (idx === 0) return;
            el.classList.add("am-reveal-ready");
            obs.observe(el);
          });
        }
      }
    } catch (_) {}
  }

  function ensureUniversalInquiry() {
    var backdrop = document.getElementById("am-inq-backdrop");
    if (backdrop) return backdrop;
    backdrop = document.createElement("div");
    backdrop.id = "am-inq-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    backdrop.innerHTML =
      '<div id="am-inq-drawer" role="dialog" aria-modal="true">' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:1px solid rgba(255,255,255,.14);padding-bottom:16px;margin-bottom:18px;">' +
      '<div><div style="font-size:11px;letter-spacing:.12em;color:#D4A378;font-weight:700;">LIVE INQUIRY DESK</div>' +
      '<h2 style="margin:6px 0 4px;font-size:20px;color:#FFF;">프로젝트 및 협업 문의</h2>' +
      '<p style="margin:0;font-size:13px;color:#A1A1A6;">접수 즉시 총괄 담당자 텔레그램으로 실시간 전달됩니다.</p></div>' +
      '<button type="button" id="am-inq-close" style="background:transparent;border:1px solid rgba(255,255,255,.2);color:#FFF;width:34px;height:34px;cursor:pointer;font-size:16px;">&times;</button>' +
      "</div>" +
      '<form id="am-inq-form" novalidate>' +
      '<input type="text" id="am-inq-hp" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px;opacity:0;" aria-hidden="true">' +
      '<label>성함 또는 회사명 *<input id="am-inq-name" type="text" required placeholder="예: 홍길동 / 스튜디오 라움"></label>' +
      '<label>회신받을 이메일 또는 연락처 *<input id="am-inq-contact" type="text" required placeholder="예: name@company.com 또는 010-0000-0000"></label>' +
      '<label>문의 분야<select id="am-inq-type">' +
      '<option value="프로젝트 및 협업 문의">프로젝트 및 협업 문의</option>' +
      '<option value="서비스 제휴 및 커스텀 구축">서비스 제휴 및 커스텀 구축</option>' +
      '<option value="오류 신고 및 기능 제안">오류 신고 및 기능 제안</option>' +
      "</select></label>" +
      '<label>희망 예산 / 일정 (선택)<input id="am-inq-budget" type="text" placeholder="예: 미정 / 1월 중 진행 희망"></label>' +
      '<label>문의 내용 *<textarea id="am-inq-msg" rows="4" required placeholder="문의하실 내용을 자유롭게 적어 주세요."></textarea></label>' +
      '<button id="am-inq-submit" type="submit" style="width:100%;min-height:46px;background:#9E6B43;border:none;color:#FFF;font-weight:700;font-size:14px;cursor:pointer;">실시간 문의 접수하기</button>' +
      '<p id="am-inq-status" style="margin:12px 0 0;font-size:13px;color:#D4A378;"></p>' +
      "</form></div>";
    document.body.appendChild(backdrop);

    function close() {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
    }

    document.getElementById("am-inq-close").addEventListener("click", close);
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) close();
    });
    document.getElementById("am-inq-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = document.getElementById("am-inq-submit");
      var st = document.getElementById("am-inq-status");
      btn.disabled = true;
      st.textContent = "총괄 담당자 텔레그램으로 전송 중입니다...";
      fetch(API_BASE + "/v1/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pipeline_id: pipelineId,
          name: (document.getElementById("am-inq-name").value || "").trim(),
          contact: (document.getElementById("am-inq-contact").value || "").trim(),
          inquiry_type: (document.getElementById("am-inq-type").value || "").trim(),
          budget_timeline: (document.getElementById("am-inq-budget").value || "").trim(),
          message: (document.getElementById("am-inq-msg").value || "").trim(),
          website_hp: (document.getElementById("am-inq-hp").value || "").trim(),
        }),
      })
        .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
        .then(function (res) {
          btn.disabled = false;
          if (!res.ok || !res.data.ok) {
            st.textContent = res.data.message || "입력 내용을 다시 확인해 주세요.";
            return;
          }
          st.textContent = "접수 완료 (" + res.data.inquiry_code + "). 텔레그램으로 즉시 보고되었습니다.";
          document.getElementById("am-inq-form").reset();
        })
        .catch(function () {
          btn.disabled = false;
          st.textContent = "전송 중 네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.";
        });
    });
    return backdrop;
  }

  window.AutoMintInquiry = {
    open: function () {
      var localDrawer = document.getElementById("inquiry-backdrop");
      if (localDrawer) {
        localDrawer.classList.add("is-open");
        localDrawer.setAttribute("aria-hidden", "false");
        return;
      }
      var bd = ensureUniversalInquiry();
      bd.classList.add("is-open");
      bd.setAttribute("aria-hidden", "false");
    },
  };

  document.addEventListener("click", function (e) {
    var trigger = e.target && e.target.closest ? e.target.closest("[data-open-inquiry]") : null;
    if (trigger && !document.getElementById("inquiry-backdrop")) {
      e.preventDefault();
      window.AutoMintInquiry.open();
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectEditorialMotion);
  } else {
    injectEditorialMotion();
  }
})();
