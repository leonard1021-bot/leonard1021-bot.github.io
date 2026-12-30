(function () {
  "use strict";

  var POLAR_5_URL = "https://buy.polar.sh/polar_cl_c4fDBEx31AtY1bqlcyMFTB9kZ1IpvyFJLo3Ey1vcl0Q";
  var POLAR_15_URL = "https://buy.polar.sh/polar_cl_1Xmkoq5nEodSJWkUm3Rt003pAUHZtCeECRZX71uq7yA";
  var POLAR_ORG_ID = "cca3d94f-9858-49af-83e5-184756a7e4cf";
  var POLAR_CM5_BENEFIT_ID = "a2c77a18-cd57-43dc-8536-4b0f6719271b";
  var POLAR_CMPRO_BENEFIT_ID = "289a47af-6315-4ac6-87d8-4a40d6f03afb";
  var STORAGE_KEY = "childmyungri_state_v1";
  var CLOUD_AUTH_KEY = "childmyungri_cloud_auth_v1";
  var TELEMETRY_API = "https://automint-telemetry.automintlabs.workers.dev";
  var cloudAuth = loadCloudAuth();

  function loadCloudAuth() {
    try {
      var raw = window.localStorage.getItem(CLOUD_AUTH_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && p.email && p.pin) return { email: p.email, pin: p.pin };
      }
    } catch (_) {}
    return null;
  }

  function saveCloudAuth(auth) {
    cloudAuth = auth;
    try {
      if (auth) window.localStorage.setItem(CLOUD_AUTH_KEY, JSON.stringify(auth));
      else window.localStorage.removeItem(CLOUD_AUTH_KEY);
    } catch (_) {}
    renderCloudStatus();
  }

  function renderCloudStatus() {
    var badge = $("cloud-sync-badge");
    var logoutBtn = $("btn-cloud-logout");
    if (!badge) return;
    if (cloudAuth && cloudAuth.email) {
      badge.textContent = "클라우드 동기화 중 (" + cloudAuth.email + ")";
      if ($("cloud-email") && !$("cloud-email").value) $("cloud-email").value = cloudAuth.email;
      if ($("cloud-pin") && !$("cloud-pin").value) $("cloud-pin").value = cloudAuth.pin;
      if (logoutBtn) logoutBtn.classList.remove("hidden");
    } else {
      badge.textContent = "미연동 (현재 기기만 저장)";
      if (logoutBtn) logoutBtn.classList.add("hidden");
    }
  }

  function buildVaultPayload() {
    return {
      child: readChildInput(),
      parent: readParentInput(),
      tier: state.tier,
      rewardCredits: state.rewardCredits,
      unlockedQ: state.unlockedQ,
      diary: state.diary,
      licenseKey: state.licenseKey,
    };
  }

  function syncVaultToCloud(explicitEmail, explicitPin, silent) {
    var email = (explicitEmail || (cloudAuth && cloudAuth.email) || "").trim().toLowerCase();
    var pin = (explicitPin || (cloudAuth && cloudAuth.pin) || "").trim();
    if (!email || !/^\d{4,8}$/.test(pin)) {
      if (!silent) $("cloud-status-msg").textContent = "이메일과 숫자 4~8자리 PIN을 정확히 입력해 주세요.";
      return Promise.resolve(false);
    }
    if (!silent) $("cloud-status-msg").textContent = "클라우드에 안전하게 저장 중...";
    return fetch(TELEMETRY_API + "/v1/childmyungri/vault-save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, pin: pin, vault: buildVaultPayload() }),
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        if (!res.ok || !res.d.ok) {
          if (!silent) $("cloud-status-msg").textContent = (res.d && res.d.message) || "저장에 실패했습니다.";
          return false;
        }
        saveCloudAuth({ email: email, pin: pin });
        if (!silent) {
          $("cloud-status-msg").textContent = (res.d.created ? "클라우드 계정 등록 및 저장 완료 (" : "클라우드 동기화 완료 (") + res.d.updated_at + ")";
        }
        return true;
      })
      .catch(function () {
        if (!silent) $("cloud-status-msg").textContent = "네트워크 연결이 지연되고 있습니다. 잠시 후 다시 시도해 주세요.";
        return false;
      });
  }

  function loadVaultFromCloud(email, pin) {
    email = (email || "").trim().toLowerCase();
    pin = (pin || "").trim();
    if (!email || !/^\d{4,8}$/.test(pin)) {
      $("cloud-status-msg").textContent = "이메일과 숫자 4~8자리 PIN을 입력해 주세요.";
      return;
    }
    $("cloud-status-msg").textContent = "클라우드 기록을 불러오는 중...";
    fetch(TELEMETRY_API + "/v1/childmyungri/vault-load", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, pin: pin }),
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        if (!res.ok || !res.d.ok) {
          $("cloud-status-msg").textContent = (res.d && res.d.message) || "기록을 불러오지 못했습니다.";
          return;
        }
        var v = res.d.vault || {};
        if (v.child) {
          $("c-name").value = v.child.name || "우리 아이";
          $("c-year").value = v.child.year || 2019;
          $("c-month").value = v.child.month || 6;
          $("c-day").value = v.child.day || 14;
          syncDateFromYmd("c");
          $("c-hour").value = v.child.hour != null ? v.child.hour : 11;
          $("c-min").value = v.child.minute != null ? v.child.minute : 20;
          syncGenderUi(v.child.gender === "M" ? "M" : "F");
          $("c-hour-unknown").checked = Boolean(v.child.hourUnknown);
          $("c-truesolar").checked = v.child.useTrueSolar !== false;
        }
        state.tier = v.tier || state.tier || "FREE";
        state.rewardCredits = Math.max(Number(state.rewardCredits || 0), Number(v.rewardCredits || 0));
        state.unlockedQ = Object.assign({}, state.unlockedQ, v.unlockedQ || {});
        if (Array.isArray(v.diary) && v.diary.length > 0) state.diary = v.diary;
        if (v.licenseKey) state.licenseKey = v.licenseKey;
        saveState();
        saveCloudAuth({ email: email, pin: pin });
        runAnalysis(true);
        $("cloud-status-msg").textContent = "로그인 완료! 최근 저장된 일기 " + state.diary.length + "건이 복원되었습니다.";
      })
      .catch(function () {
        $("cloud-status-msg").textContent = "네트워크 연결이 지연되고 있습니다.";
      });
  }

  var SAMPLES = {
    fire_girl: {
      label: "불꽃 표현형 7세 여아 × 원칙주의 엄마",
      child: { name: "서연(7세)", year: 2019, month: 6, day: 14, hour: 11, minute: 20, gender: "F", hourUnknown: false, useTrueSolar: true },
      parent: { year: 1989, month: 11, day: 8, hour: 7, minute: 0, gender: "F", hourUnknown: false, useTrueSolar: true },
    },
    metal_boy: {
      label: "완벽주의 10세 남아 × 추진형 아빠",
      child: { name: "민준(10세)", year: 2016, month: 9, day: 22, hour: 16, minute: 40, gender: "M", hourUnknown: false, useTrueSolar: true },
      parent: { year: 1985, month: 4, day: 19, hour: 14, minute: 10, gender: "M", hourUnknown: false, useTrueSolar: true },
    },
    water_kid: {
      label: "자유영혼 5세 아이 × 걱정많은 엄마",
      child: { name: "하율(5세)", year: 2021, month: 12, day: 3, hour: 21, minute: 15, gender: "M", hourUnknown: false, useTrueSolar: true },
      parent: { year: 1991, month: 3, day: 25, hour: 12, minute: 0, gender: "F", hourUnknown: true, useTrueSolar: true },
    },
  };

  var state = loadState();
  var currentChart = null;
  var currentParentChart = null;

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        return {
          tier: parsed.tier || "FREE",
          rewardCredits: Number(parsed.rewardCredits || 0),
          unlockedQ: parsed.unlockedQ || {},
          diary: Array.isArray(parsed.diary) ? parsed.diary : [],
          licenseKey: parsed.licenseKey || "",
        };
      }
    } catch (_) {}
    return { tier: "FREE", rewardCredits: 0, unlockedQ: {}, diary: [], licenseKey: "" };
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function track(evt) {
    if (window.AutoMintTelemetry && typeof window.AutoMintTelemetry.track === "function") {
      window.AutoMintTelemetry.track(evt);
    }
  }

  function $(id) { return document.getElementById(id); }

  function readChildInput() {
    return {
      name: ($("c-name").value || "우리 아이").trim(),
      year: Number($("c-year").value || 2020),
      month: Number($("c-month").value || 5),
      day: Number($("c-day").value || 15),
      hour: Number($("c-hour").value || 10),
      minute: Number($("c-min").value || 0),
      gender: $("c-gender").value === "F" ? "F" : "M",
      hourUnknown: $("c-hour-unknown").checked,
      useTrueSolar: $("c-truesolar").checked,
    };
  }

  function readParentInput() {
    if (!$("p-enable").checked) return null;
    return {
      year: Number($("p-year").value || 1990),
      month: Number($("p-month").value || 5),
      day: Number($("p-day").value || 10),
      hour: Number($("p-hour").value || 12),
      minute: 0,
      gender: $("p-gender").value === "M" ? "M" : "F",
      hourUnknown: $("p-hour-unknown").checked,
      useTrueSolar: true,
    };
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function syncGenderUi(g) {
    $("c-gender").value = g;
    document.querySelectorAll("#c-gender-seg .seg-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-gender") === g);
    });
  }

  function syncDateFromYmd(prefix) {
    var el = $(prefix + "-birthdate");
    if (!el) return;
    el.value = $(prefix + "-year").value + "-" + pad2($(prefix + "-month").value) + "-" + pad2($(prefix + "-day").value);
  }

  function syncYmdFromDate(prefix) {
    var el = $(prefix + "-birthdate");
    if (!el || !el.value) return;
    var parts = el.value.split("-");
    if (parts.length === 3) {
      $(prefix + "-year").value = Number(parts[0]);
      $(prefix + "-month").value = Number(parts[1]);
      $(prefix + "-day").value = Number(parts[2]);
    }
  }

  function applySample(key) {
    var s = SAMPLES[key];
    if (!s) return;
    $("c-name").value = s.child.name;
    $("c-year").value = s.child.year;
    $("c-month").value = s.child.month;
    $("c-day").value = s.child.day;
    syncDateFromYmd("c");
    $("c-hour").value = s.child.hour;
    $("c-min").value = s.child.minute;
    syncGenderUi(s.child.gender);
    $("c-hour-unknown").checked = s.child.hourUnknown;
    $("c-truesolar").checked = s.child.useTrueSolar;

    $("p-enable").checked = true;
    $("parent-section-body").classList.remove("hidden");
    $("p-year").value = s.parent.year;
    $("p-month").value = s.parent.month;
    $("p-day").value = s.parent.day;
    syncDateFromYmd("p");
    $("p-hour").value = s.parent.hour;
    $("p-gender").value = s.parent.gender;
    $("p-hour-unknown").checked = s.parent.hourUnknown;
    runAnalysis(true);
  }

  function runAnalysis(isSample) {
    var cIn = readChildInput();
    var pIn = readParentInput();
    currentChart = window.ManseEngine.calculateChart(cIn);
    currentParentChart = pIn ? window.ManseEngine.calculateChart(pIn) : null;
    renderAll(cIn.name);
    if (!isSample) track("tool_run");
  }

  function renderPillarBox(role, p) {
    if (!p) {
      return '<div class="pillar-box"><div class="pillar-role">' + role + '</div><div class="pillar-hanja">미상</div><div class="pillar-ko">시간 모름</div><div class="pillar-meta">삼주 기준 해석</div></div>';
    }
    return (
      '<div class="pillar-box">' +
      '<div class="pillar-role">' + role + "</div>" +
      '<div class="pillar-hanja">' + p.hanja + "</div>" +
      '<div class="pillar-ko">' + p.ko + "</div>" +
      '<div class="pillar-meta">' + p.tenGodStem + "<br>" + p.unseong + "</div>" +
      "</div>"
    );
  }

  function renderAll(childName) {
    if (!currentChart) return;
    $("results-area").classList.remove("hidden");
    $("child-summary-title").textContent = childName + " · 5대 고전 입체 명리 분석";
    $("chart-meta-line").textContent =
      "기준 절기: " + currentChart.currentTerm +
      " · 진태양시 보정: " + currentChart.input.adjustedTimeStr +
      " · 격국: " + currentChart.gyeokguk +
      " · 용신: " + currentChart.yongsin.yongsin;

    $("pillars-grid").innerHTML =
      renderPillarBox("시주(말년·내면)", currentChart.pillars.hour) +
      renderPillarBox("일주(아이 본체)", currentChart.pillars.day) +
      renderPillarBox("월주(기질·적성)", currentChart.pillars.month) +
      renderPillarBox("년주(조상·초년)", currentChart.pillars.year);

    $("el-bars").innerHTML = window.ManseEngine.ELEMENTS.map(function (el) {
      return '<div class="el-pill">' + el + "(" + window.ManseEngine.EL_HANJA[el] + ")<br><strong>" + currentChart.elementPct[el] + "%</strong></div>";
    }).join("");

    var classics = window.ClassicsCoach.buildFiveClassics(currentChart);
    $("classics-list").innerHTML = classics
      .map(function (c) {
        return (
          '<div class="classic-item">' +
          '<div class="classic-title">' + c.book + "</div>" +
          '<div class="classic-orig">고전 원론: ' + c.classical + "</div>" +
          '<div class="classic-mod">현대 육아 풀이: ' + c.modern + "</div>" +
          "</div>"
        );
      })
      .join("");

    // Parent Match
    if (currentParentChart) {
      var m = window.ClassicsCoach.analyzeParentChildMatch(currentChart, currentParentChart);
      $("match-result").innerHTML =
        '<p><strong>기질 호흡 점수: ' + m.score + '점</strong></p>' +
        '<p><strong>아이:</strong> ' + m.childSummary + '<br><strong>부모:</strong> ' + m.parentSummary + "</p>" +
        '<p>' + m.relationDesc + "</p>" +
        '<div class="classic-item"><div class="classic-title">가장 부딪히는 순간</div><div class="classic-mod">' + m.conflictTrigger + "</div></div>" +
        '<div class="classic-item"><div class="classic-title">아이를 위해 부모가 바꿀 1가지</div><div class="classic-mod">' + m.parentMustChange + "</div></div>";
    } else {
      $("match-result").innerHTML = "<p>상단 입력란에서 <strong>부모 데이터 함께 보기</strong>를 체크하면 아이와 부딪히는 지점을 바로 진단해 드립니다.</p>";
    }

    renderQuestions();
    renderDiary();
    renderUnlockStatus();
  }

  function isQUnlocked(q) {
    if (q.free) return true;
    if (state.tier === "CM5" || state.tier === "CMPRO") return true;
    return Boolean(state.unlockedQ[String(q.id)]);
  }

  function renderQuestions() {
    var qs = window.ClassicsCoach.buildFifteenQuestions(currentChart);
    $("questions-list").innerHTML = qs
      .map(function (q) {
        var open = isQUnlocked(q);
        if (open) {
          return (
            '<div class="q-item">' +
            '<div class="q-head"><span>' + q.title + '</span><span class="brand-pill">열람 가능</span></div>' +
            '<div class="q-body">' + q.body.replace(/</g, "&lt;") + "</div>" +
            "</div>"
          );
        }
        return (
          '<div class="q-item">' +
          '<div class="q-head"><span>' + q.title + '</span><span class="brand-pill">잠금</span></div>' +
          '<div class="lock-box">' +
          '<p style="margin:0 0 10px;font-size:0.88rem;">무료 보상형 열람권(공유/스폰서 확인) 또는 <strong>$5 바이블 패스</strong>로 15문항 전체를 즉시 열 수 있습니다.</p>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
          '<button type="button" class="btn btn-jade btn-sm" onclick="window.__openRewardModal(' + q.id + ')">무료 열람권으로 이 문항 열기 (0원)</button>' +
          '<a class="btn btn-primary btn-sm" href="' + POLAR_5_URL + '" target="_blank" rel="noopener">15문항 전체+PDF 해제 ($5)</a>' +
          "</div></div></div>"
        );
      })
      .join("");
  }

  function renderDiary() {
    var freeLeft = Math.max(0, 2 + state.rewardCredits - state.diary.length);
    var unlimited = state.tier === "CMPRO";
    $("diary-quota").textContent = unlimited
      ? "패밀리 무제한 프로 이용 중 (무제한 기록 가능)"
      : "남은 무료 객관적 명리 코칭 횟수: " + freeLeft + "회";

    $("diary-history").innerHTML = state.diary
      .slice()
      .reverse()
      .map(function (d) {
        return (
          '<div class="diary-entry">' +
          '<div style="font-size:0.78rem;color:#5c6575;">' + d.date + " · " + d.situation + "</div>" +
          '<p style="margin:6px 0;"><strong>상황:</strong> ' + d.text.replace(/</g, "&lt;") + "</p>" +
          '<p style="margin:6px 0;color:#c85a32;"><strong>객관적 명리 원인:</strong> ' + d.feedback.diagnosis + "</p>" +
          '<p style="margin:6px 0;"><strong>오늘 밤 대화 대본:</strong> ' + d.feedback.actionScript + "</p>" +
          '<p style="margin:6px 0;font-size:0.84rem;color:#1e6b5c;">' + d.feedback.parentCheck + "</p>" +
          "</div>"
        );
      })
      .join("");
  }

  function renderUnlockStatus() {
    $("tier-badge").textContent =
      state.tier === "CMPRO" ? "패밀리 Pro 활성" : state.tier === "CM5" ? "15문항 바이블 활성" : "무료 체험판";
  }

  function submitDiary() {
    if (!currentChart) runAnalysis(true);
    var unlimited = state.tier === "CMPRO";
    var used = state.diary.length;
    if (!unlimited && used >= 2 + state.rewardCredits) {
      window.__openRewardModal("diary");
      return;
    }
    var sit = $("d-situation").value;
    var txt = ($("d-text").value || "").trim();
    if (!txt) {
      alert("오늘 아이와 있었던 상황이나 대화를 한 줄이라도 적어주세요.");
      return;
    }
    var fb = window.ClassicsCoach.coachDiaryEntry(currentChart, currentParentChart, { situation: sit, text: txt });
    state.diary.push({
      date: new Date().toISOString().slice(0, 10),
      situation: sit,
      text: txt,
      feedback: fb,
    });
    saveState();
    $("d-text").value = "";
    track("tool_run");
    renderDiary();
    if (cloudAuth && cloudAuth.email) {
      syncVaultToCloud(cloudAuth.email, cloudAuth.pin, true);
    }
  }

  window.__openRewardModal = function (target) {
    $("reward-modal").dataset.target = String(target);
    $("reward-modal").classList.remove("hidden");
  };

  function grantReward(reason) {
    var target = $("reward-modal").dataset.target || "";
    if (target === "diary") {
      state.rewardCredits += 3;
    } else if (target) {
      state.unlockedQ[target] = true;
      state.rewardCredits += 1;
    }
    saveState();
    track(reason === "share" ? "share_click" : "reward_unlock");
    track("reward_unlock");
    $("reward-modal").classList.add("hidden");
    renderQuestions();
    renderDiary();
  }

  function exportDiary() {
    var payload = {
      app: "childmyungri",
      exported_at: new Date().toISOString(),
      diary: state.diary,
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "childmyungri_diary_backup_" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function importDiary(e) {
    var file = e.target && e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result || "{}"));
        var items = Array.isArray(parsed.diary) ? parsed.diary : Array.isArray(parsed) ? parsed : null;
        if (!items) throw new Error("INVALID_BACKUP");
        state.diary = items;
        saveState();
        renderDiary();
        alert("육아일기 백업(" + items.length + "건)을 성공적으로 불러왔습니다.");
      } catch (_) {
        alert("올바른 아이기질 명리연구소 백업(.json) 파일이 아닙니다.");
      }
      e.target.value = "";
    };
    reader.readAsText(file, "utf-8");
  }

  function applyLicenseKey() {
    var key = ($("license-input").value || "").trim();
    if (!key || key.length < 6) {
      alert("결제 후 받은 Polar 라이선스 키(CM5-... 또는 CMPRO-...)를 입력해 주세요.");
      return;
    }
    var btn = $("btn-license-apply");
    btn.disabled = true;
    btn.textContent = "정품 확인 중...";

    fetch("https://api.polar.sh/v1/customer-portal/license-keys/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: key, organization_id: POLAR_ORG_ID }),
    })
      .then(function (resp) {
        if (!resp.ok) throw new Error("INVALID_KEY_" + resp.status);
        return resp.json();
      })
      .then(function (data) {
        var lk = data && (data.license_key || data);
        if (!lk || lk.status !== "granted") {
          throw new Error("NOT_GRANTED");
        }
        var benefitId = lk.benefit_id || data.benefit_id || "";
        var upperKey = key.toUpperCase();
        if (benefitId === POLAR_CMPRO_BENEFIT_ID || upperKey.indexOf("CMPRO") === 0) {
          state.tier = "CMPRO";
          state.licenseKey = key;
          saveState();
          renderQuestions();
          renderDiary();
          renderUnlockStatus();
          alert("정품 인증 완료! 패밀리 무제한 Pro가 즉시 잠금해제되었습니다.");
        } else if (benefitId === POLAR_CM5_BENEFIT_ID || upperKey.indexOf("CM5") === 0 || lk.status === "granted") {
          state.tier = "CM5";
          state.licenseKey = key;
          saveState();
          renderQuestions();
          renderUnlockStatus();
          alert("정품 인증 완료! 15문항 전수 바이블 & PDF 인쇄 패스가 해제되었습니다.");
        }
      })
      .catch(function () {
        alert("유효하지 않거나 만료된 라이선스 키입니다. 결제 영수증에 적힌 키를 정확히 입력해 주세요.");
      })
      .finally(function () {
        btn.disabled = false;
        btn.textContent = "라이선스 키 적용";
      });
  }

  function switchTab(tabId) {
    var panels = ["tab-classics", "tab-match", "tab-questions", "tab-diary"];
    panels.forEach(function (id) {
      $(id).classList.toggle("hidden", id !== tabId);
    });
    document.querySelectorAll(".nav-tab").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === tabId);
    });
  }

  function shareTool() {
    var shareUrl = window.location.href.split("?")[0];
    var text = "5대 명리 고전으로 아이 기질과 부모 궁합, 육아일기 객관 피드백까지 보는 무료 연구소: " + shareUrl;
    track("share_click");
    if (navigator.share) {
      navigator.share({ title: "아이기질 명리연구소", text: text, url: shareUrl }).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(function () { alert("공유 링크가 복사되었습니다!"); }).catch(function () {});
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    $("c-birthdate").addEventListener("change", function () { syncYmdFromDate("c"); });
    $("p-birthdate").addEventListener("change", function () { syncYmdFromDate("p"); });
    $("p-enable").addEventListener("change", function () {
      $("parent-section-body").classList.toggle("hidden", !$("p-enable").checked);
    });
    document.querySelectorAll("#c-gender-seg .seg-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        syncGenderUi(btn.getAttribute("data-gender") === "M" ? "M" : "F");
      });
    });

    $("btn-sample-1").addEventListener("click", function () { applySample("fire_girl"); });
    $("btn-sample-2").addEventListener("click", function () { applySample("metal_boy"); });
    $("btn-sample-3").addEventListener("click", function () { applySample("water_kid"); });
    $("btn-analyze").addEventListener("click", function () { runAnalysis(false); });
    $("btn-diary-submit").addEventListener("click", submitDiary);
    $("btn-diary-export").addEventListener("click", exportDiary);
    $("diary-import-file").addEventListener("change", importDiary);
    $("btn-license-apply").addEventListener("click", applyLicenseKey);
    $("btn-share-top").addEventListener("click", shareTool);
    $("btn-reward-share").addEventListener("click", function () { shareTool(); grantReward("share"); });
    $("btn-reward-sponsor").addEventListener("click", function () { grantReward("sponsor"); });
    $("btn-reward-close").addEventListener("click", function () { $("reward-modal").classList.add("hidden"); });
    $("btn-print").addEventListener("click", function () { window.print(); });
    $("polar-5-link").href = POLAR_5_URL;
    $("polar-15-link").href = POLAR_15_URL;
    if ($("btn-cloud-load")) {
      $("btn-cloud-load").addEventListener("click", function () {
        loadVaultFromCloud($("cloud-email").value, $("cloud-pin").value);
      });
    }
    if ($("btn-cloud-save")) {
      $("btn-cloud-save").addEventListener("click", function () {
        syncVaultToCloud($("cloud-email").value, $("cloud-pin").value, false);
      });
    }
    if ($("btn-cloud-logout")) {
      $("btn-cloud-logout").addEventListener("click", function () {
        saveCloudAuth(null);
        $("cloud-status-msg").textContent = "클라우드 연동을 해제했습니다. (이 기기 기록은 유지됩니다)";
      });
    }
    renderCloudStatus();

    document.querySelectorAll(".nav-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchTab(btn.getAttribute("data-tab"));
      });
    });

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    }

    applySample("fire_girl");

    try {
      var params = new URLSearchParams(window.location.search);
      var qYear = Number(params.get("year") || 0);
      if (qYear >= 2005 && qYear <= 2026) {
        $("c-year").value = qYear;
        syncDateFromYmd("c");
        runAnalysis(true);
      }
      if (params.get("tab") === "match" || params.get("utm_source") === "yt_shorts") {
        switchTab("tab-match");
      } else if (params.get("tab") === "diary") {
        switchTab("tab-diary");
      }
    } catch (_) {}

    (function mountDualAdSlot() {
      var cfg = window.AUTOMINT_AD_CONFIG || {};
      var slot = $("automint-ad-slot");
      if (!slot) return;
      if (cfg.kakaoUnitId) {
        slot.classList.remove("hidden");
        slot.innerHTML =
          '<div style="font-size:0.75rem;color:#5c6575;margin-bottom:6px;">AD · 추천 육아 정보</div>' +
          '<ins class="kakao_ad_area" style="display:none;" data-ad-unit="' + cfg.kakaoUnitId + '" data-ad-width="320" data-ad-height="100"></ins>';
        var ks = document.createElement("script");
        ks.async = true;
        ks.src = "https://t1.daumcdn.net/kas/static/ba.min.js";
        document.body.appendChild(ks);
      } else if (cfg.adsensePubId && /^ca-pub-\d+$/.test(cfg.adsensePubId)) {
        slot.classList.remove("hidden");
        slot.innerHTML =
          '<ins class="adsbygoogle" style="display:block" data-ad-client="' + cfg.adsensePubId + '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
        var gs = document.createElement("script");
        gs.async = true;
        gs.crossOrigin = "anonymous";
        gs.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + cfg.adsensePubId;
        document.body.appendChild(gs);
      }
    })();
  });
})();
