(function () {
  "use strict";

  var POLAR_5_URL = "https://buy.polar.sh/polar_cl_c4fDBEx31AtY1bqlcyMFTB9kZ1IpvyFJLo3Ey1vcl0Q";
  var POLAR_15_URL = "https://buy.polar.sh/polar_cl_1Xmkoq5nEodSJWkUm3Rt003pAUHZtCeECRZX71uq7yA";
  var POLAR_ORG_ID = "cca3d94f-9858-49af-83e5-184756a7e4cf";
  var POLAR_CM5_BENEFIT_ID = "a2c77a18-cd57-43dc-8536-4b0f6719271b";
  var POLAR_CMPRO_BENEFIT_ID = "289a47af-6315-4ac6-87d8-4a40d6f03afb";
  var STORAGE_KEY = "childmyungri_state_v1";
  var CLOUD_AUTH_KEY = "childmyungri_cloud_auth_v1";
  var ATTRIBUTION_KEY = "childmyungri_src_v1";
  var TELEMETRY_API = "https://automint-telemetry.automintlabs.workers.dev";
  var REWARD_ELIGIBLE_Q = [3, 4];
  var MAX_CHILDREN_PRO = 3;
  var Q_VALUE_LABELS = {
    2: "90세 대운 중 가장 고단한 시기와 사전 대비책",
    3: "2020년대 경쟁 환경에서 아이가 자주 겪는 감정 습관",
    4: "감정 본능대로만 자랄 때 빠지기 쉬운 주의 시나리오",
    5: "약점을 다듬어 대체 불가능한 강점으로 키우는 성장 경로",
    6: "인생이 가장 편안하고 귀인이 붙는 황금 대운 시기",
    7: "2026~2030년 5년 내 찾아오는 굵직한 환경 변화",
    8: "현재·다음 대운과 10년 흐름의 공격·방어 타이밍",
    9: "큰 실수와 관계 충돌을 막는 평생 브레이크 습관",
    10: "5대 고전 종합 평가와 부모가 채워줄 1가지 여백",
    13: "세운의 합·충 변화수를 건강하게 넘기는 실전 대처",
    14: "성적·떼쓰기 뒤에서 부모가 꼭 피해야 할 말 한마디",
    15: "아침·방과 후·잠들기 전 가정에서 쓰는 개운 루틴 3가지",
  };
  var PRESET_SCENARIOS = {
    sibling_conflict: {
      title: "형제 비교 갈등 — 자기주도 기질 아이 × 원칙 기준이 빠른 부모",
      clashSummary: "표현 에너지가 강한 아이와 규칙 기준이 빠른 부모는 서로 속도·기준이 부딪히는 조합입니다. 형제 비교 한마디가 아이의 자존감을 닫게 만듭니다.",
      cheatLine: "“형이 빨라서가 아니라 네 속도가 있는 거야. 오늘 네가 끝까지 해낸 1가지만 먼저 보자.”",
      sampleKey: "fire_girl",
      situation: "형제/친구 갈등",
    },
    media_off: {
      title: "미디어 끄기 폭발 — 감각 몰입형 아이 × 즉각 제지형 부모",
      clashSummary: "한 번 몰입하면 전환 속도가 느린 아이에게 예고 없이 화면을 끄면, 기질 과부하가 폭발로 나타납니다. 뺏기 전에 1분 전환 다리가 필요합니다.",
      cheatLine: "“바로 끄라고 안 할게. 방금 본 것 중 제일 재밌었던 장면 1개만 말해주고 끄자.”",
      sampleKey: "water_kid",
      situation: "스마트폰/무기력",
    },
    home_explosion: {
      title: "순둥이 집안 폭발 — 밖에서 참는 완벽주의 아이 × 기대가 큰 부모",
      clashSummary: "밖에서는 모범생으로 긴장 에너지를 다 쓰고, 가장 안전한 집에서 넘치는 에너지를 한꺼번에 쏟아내는 기질입니다.",
      cheatLine: "“오늘 밖에서 애쓰느라 힘들었지. 화는 내도 괜찮으니 물 한 모금 마시고 2분 뒤에 말로 듣자.”",
      sampleKey: "metal_boy",
      situation: "떼쓰기/감정 폭발",
    },
    night_guilt: {
      title: "밤 자책·부부 온도차 — 서로 기준이 다른 엄마·아빠 × 예민 감수성 아이",
      clashSummary: "낮에는 훈육 온도차로 부딪히고 밤에는 부모가 자책하는 패턴입니다. 아이의 마음 온도를 맞춰주는 균형 열쇠는 짧은 취침 전 회복 문장입니다.",
      cheatLine: "“아까 엄마·아빠가 목소리를 크게 내서 미안해. 그래도 오늘 네가 먼저 양치한 건 정말 멋졌어.”",
      sampleKey: "fire_girl",
      situation: "떼쓰기/감정 폭발",
    },
    early_puberty: {
      title: "초등 저연령 사춘기 — 자아 영역이 깨어난 아이 × 통제형 부모",
      clashSummary: "초등 3~5학년 아이가 방문을 닫고 말대꾸를 시작할 때 거실 공개 훈육은 방어벽만 키웁니다. 1:1 홈그라운드 질문 1개가 자존심을 열어줍니다.",
      cheatLine: "“거실에서 따지려던 건 아니야. 간식 여기 두고 갈게, 네가 아까 화난 이유 1줄만 나중에 들려줘.”",
      sampleKey: "metal_boy",
      situation: "진로/자존감 대화",
    },
    healthy_frustration: {
      title: "공감 과잉·건강한 좌절 — 주도성 강한 아이 × 협상에 지친 부모",
      clashSummary: "감정 공감과 행동 허용이 섞이면 아이 중심축이 흔들립니다. 마음은 따뜻하게 안아주되 '안 되는 규칙'은 10초 침묵으로 지키는 건강한 좌절이 약입니다.",
      cheatLine: "“속상한 건 엄마도 다 알아. 그래도 밤 9시 규칙은 못 바꿔. 1분 숨 고르고 다시 이야기하자.”",
      sampleKey: "fire_girl",
      situation: "떼쓰기/감정 폭발",
    },
    school_transition: {
      title: "초등 입학·새학기 긴장 — 낯선 규칙에 지친 아이 × 조급한 부모",
      clashSummary: "학교에서 눈치 보며 에너지를 다 쓴 아이는 가장 안전한 집 현관에서 긴장을 쏟아냅니다. 하교 후 15분 충전과 5분 시동 버튼이 핵심입니다.",
      cheatLine: "“오늘 학교에서 애쓰느라 수고했어. 간식 먹고 15분 쉰 뒤에 숙제는 딱 1번 줄만 같이 읽고 시작하자.”",
      sampleKey: "water_kid",
      situation: "숙제/학습 거부",
    },
    coregulation_60s: {
      title: "60초 부모-아이 숨 고르기 — 함께 과열된 부모 × 아이 진정 루틴",
      clashSummary: "부모와 아이 마음이 동시에 100도일 때 긴 설교는 모두 배경 소음이 됩니다. 부모가 먼저 60초 숨을 내린 뒤 5단어 짧은 문장으로 선을 세우세요.",
      cheatLine: "“엄마도 잠깐 60초 숨 쉬고 올게. 물 한 모금 마시고 딱 한 가지만 약속하자.”",
      sampleKey: "fire_girl",
      situation: "떼쓰기/감정 폭발",
    },
    winter_media_war: {
      title: "겨울방학 스마트폰 전쟁 — 몰입형 아이 × 뺏고 싶은 부모",
      clashSummary: "방학 중 갈 곳 잃은 몰입 에너지가 화면에 고정된 상태에서 예고 없이 뺏으면 급브레이크 충격으로 폭발합니다. 개수 합의와 아이 손으로 끄기 전환이 핵심입니다.",
      cheatLine: "“지금 바로 뺏지 않을게. 이 편 끝나면 네 손으로 충전기에 꽂고, 제일 재밌던 장면 1개만 들려줘.”",
      sampleKey: "water_kid",
      situation: "스마트폰/무기력",
    },
    winter_study_plan: {
      title: "방학 계획표·숙제 미루기 — 느긋·완벽주의 아이 × 조급한 부모",
      clashSummary: "빽빽한 겨울방학 계획표는 완벽주의 쇠·느긋한 흙 기질 아이에게 실패 예감으로 다가와 시작 전부터 시동을 끕니다. 오늘 딱 2개 선택 체크박스가 답입니다.",
      cheatLine: "“계획표 다 안 채워도 돼. 오늘은 딱 2개만 골라서 1번 줄부터 같이 읽고 10분 타이머 켜보자.”",
      sampleKey: "metal_boy",
      situation: "숙제/학습 거부",
    },
    public_meltdown: {
      title: "외출·마트 바닥 떼쓰기 — 과부하 아이 × 시선 압박 부모",
      clashSummary: "공공장소 떼쓰기 앞에서는 아이 행동보다 주변 시선 압박 때문에 부모 마음 온도가 먼저 끓어오릅니다. 10초 안에 문 앞 벤치로 자리를 옮기는 경계선 수습이 필요합니다.",
      cheatLine: "“안 되는 건 안 돼. 여기서 길게 말하지 말고 잠깐 문 앞 벤치로 나가서 1분만 숨 고르자.”",
      sampleKey: "fire_girl",
      situation: "떼쓰기/감정 폭발",
    },
    mom_guilt_reset: {
      title: "버럭 욱한 밤 죄책감 리셋 — 기질 온도차 × 지친 부모 회복",
      clashSummary: "엄마 성격이 나빠서가 아니라 서로 다른 기질 속도가 부딪히고 피로가 겹쳐 터진 것입니다. 밤의 자책 대신 아침 60초 관계 복구 대사가 자존감을 지킵니다.",
      cheatLine: "“어제는 엄마도 숨이 차서 목소리가 컸어, 미안해. 오늘 우리 약속 1개만 정하고 새로 시작하자.”",
      sampleKey: "water_kid",
      situation: "떼쓰기/감정 폭발",
    },
  };
  var SEASON_DEFAULT_MD = {
    spring: { month: 4, day: 15, label: "봄 (2~4월생)" },
    summer: { month: 7, day: 15, label: "여름 (5~7월생)" },
    autumn: { month: 10, day: 15, label: "가을 (8~10월생)" },
    winter: { month: 12, day: 15, label: "겨울 (11~1월생)" },
  };
  var GUIDE_TOPIC_KO = {
    study: "공부·숙제",
    emotion: "감정·떼쓰기",
    "parent-clash": "부모 기질 충돌",
    focus: "집중력·미디어",
    "career-2026": "2026~2027 흐름",
    "peer-sibling": "형제·또래 관계",
    "season-johu": "계절 정서 온도",
    "sleep-routine": "수면·잠투정",
    "naming-balance": "이름·방 오행 균형",
    "school-adapt": "입학·새학기 적응",
    "aptitude-career": "타고난 공부법·진로 적성",
  };
  var QUICK_DIARY_CHIPS = {
    media: {
      situation: "스마트폰/무기력",
      draft: "유튜브와 게임을 끄자고 했더니 아이가 소리를 지르며 버텨서 결국 저도 목소리가 커졌습니다.",
    },
    homework: {
      situation: "숙제/학습 거부",
      draft: "숙제를 계속 미루다가 밤늦게 울면서 못 하겠다고 해서 서로 지치고 말았습니다.",
    },
    sibling: {
      situation: "형제/친구 갈등",
      draft: "형제끼리 사소한 문제로 크게 다투는데 누구 편을 들어야 할지 몰라 결국 같이 혼냈습니다.",
    },
    bedtime: {
      situation: "떼쓰기/감정 폭발",
      draft: "잠자리 들기 전 아이가 이유 없이 떼를 써서 강하게 훈육하고 나니 밤에 자책감이 몰려옵니다.",
    },
  };
  var TIER_RANK = { FREE: 0, CM5: 1, CMPRO: 2 };
  var FOLLOWUP_RANK = { worked: 3, resisted: 3, pending: 1, "": 0 };
  var sponsorTimerId = null;
  var toastTimerId = null;
  var recentlyRewardedQ = null;
  var currentDiaryMood = "여유 있음";
  var diaryScope = "child";
  var diaryHistoryFilter = "all";
  var memoryLaneEntry = null;
  var cloudFormExpanded = false;
  var toolRunTrackedForSession = false;
  var lastAutoUnlockedByUrl = false;
  var currentPresetSlug = "";
  var activeGuideContext = null;
  var isUnlockPanelVisible = false;
  var deferredInstallPrompt = null;
  var cloudAuth = loadCloudAuth();

  function $(id) { return document.getElementById(id); }

  function showToast(message, tone) {
    var toast = $("cm-toast");
    if (!toast) return;
    var msg = String(message || "").trim();
    if (!msg) return;
    toast.textContent = msg;
    toast.classList.remove("hidden", "is-info", "is-success", "is-warn");
    toast.classList.add("is-" + (tone || "info"));
    if (typeof clearTimeout === "function" && toastTimerId) {
      clearTimeout(toastTimerId);
      toastTimerId = null;
    }
    if (typeof setTimeout === "function") {
      toastTimerId = setTimeout(function () {
        toast.classList.add("hidden");
      }, 3200);
    }
  }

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
    syncCheckoutLinks();
  }

  function renderCloudStatus() {
    var badge = $("cloud-sync-badge");
    var logoutBtn = $("btn-cloud-logout");
    var collapsedBar = $("cloud-collapsed-bar");
    var collapsedTxt = $("cloud-collapsed-text");
    var formWrap = $("cloud-form-wrap");
    var quickLoginBtn = $("btn-quick-cloud-login");
    var isLoggedIn = Boolean(cloudAuth && cloudAuth.email);
    if (isLoggedIn) {
      if (badge) badge.textContent = "클라우드 동기화 중 (" + cloudAuth.email + ")";
      if ($("cloud-email") && !$("cloud-email").value) $("cloud-email").value = cloudAuth.email;
      if ($("cloud-pin") && !$("cloud-pin").value) $("cloud-pin").value = cloudAuth.pin;
      if (logoutBtn) logoutBtn.classList.remove("hidden");
      if (collapsedBar) collapsedBar.classList.remove("hidden");
      if (collapsedTxt) collapsedTxt.textContent = "클라우드 동기화 중 (" + cloudAuth.email + ")";
      if (formWrap) formWrap.classList.toggle("hidden", !cloudFormExpanded);
      if (quickLoginBtn) quickLoginBtn.classList.add("hidden");
    } else {
      if (badge) badge.textContent = "미연동 (현재 기기만 저장)";
      if (logoutBtn) logoutBtn.classList.add("hidden");
      if (collapsedBar) collapsedBar.classList.add("hidden");
      if (formWrap) formWrap.classList.remove("hidden");
      if (quickLoginBtn) quickLoginBtn.classList.remove("hidden");
    }
  }

  function normalizeChildProfile(c, fallbackId) {
    var src = c || {};
    return {
      id: String(src.id || fallbackId || "child_1"),
      name: String(src.name || "우리 아이").trim() || "우리 아이",
      year: Number(src.year || 2019),
      month: Number(src.month || 6),
      day: Number(src.day || 14),
      hour: src.hour != null ? Number(src.hour) : 11,
      minute: src.minute != null ? Number(src.minute) : 20,
      gender: src.gender === "M" ? "M" : "F",
      hourUnknown: Boolean(src.hourUnknown),
      useTrueSolar: src.useTrueSolar !== false,
    };
  }

  function getActiveChild() {
    if (state.children && state.children.length > 0) {
      for (var i = 0; i < state.children.length; i += 1) {
        if (state.children[i].id === state.activeChildId) return state.children[i];
      }
      return state.children[0];
    }
    return normalizeChildProfile(readChildInput(), "child_1");
  }

  function loadChildIntoForm(child) {
    if (!child) return;
    $("c-name").value = child.name || "우리 아이";
    $("c-year").value = child.year || 2019;
    $("c-month").value = child.month || 6;
    $("c-day").value = child.day || 14;
    syncDateFromYmd("c");
    $("c-hour").value = child.hour != null ? child.hour : 11;
    $("c-min").value = child.minute != null ? child.minute : 20;
    syncGenderUi(child.gender === "M" ? "M" : "F");
    $("c-hour-unknown").checked = Boolean(child.hourUnknown);
    $("c-truesolar").checked = child.useTrueSolar !== false;
  }

  function loadParentIntoForm(parent) {
    if (!parent) return;
    $("p-enable").checked = true;
    if ($("parent-section-body")) $("parent-section-body").classList.remove("hidden");
    $("p-year").value = parent.year || 1989;
    $("p-month").value = parent.month || 11;
    $("p-day").value = parent.day || 8;
    syncDateFromYmd("p");
    $("p-hour").value = parent.hour != null ? parent.hour : 7;
    $("p-gender").value = parent.gender === "M" ? "M" : "F";
    $("p-hour-unknown").checked = Boolean(parent.hourUnknown);
  }

  function upsertActiveChildFromForm() {
    var input = readChildInput();
    if (!state.children || state.children.length === 0) {
      var first = normalizeChildProfile(input, "child_1");
      state.children = [first];
      state.activeChildId = first.id;
      return;
    }
    var idx = -1;
    for (var i = 0; i < state.children.length; i += 1) {
      if (state.children[i].id === state.activeChildId) {
        idx = i;
        break;
      }
    }
    if (idx === -1) idx = 0;
    state.children[idx] = normalizeChildProfile(input, state.children[idx].id);
    state.activeChildId = state.children[idx].id;
  }

  function makeDiaryKey(entry) {
    if (!entry) return "";
    return String(entry.date || "") + "|" + String(entry.situation || "") + "|" + String(entry.text || "").slice(0, 40);
  }

  function mergeChildrenLists(localList, remoteList) {
    var merged = [];
    var seenKeys = {};
    var all = (localList || []).concat(remoteList || []);
    for (var i = 0; i < all.length; i += 1) {
      var item = normalizeChildProfile(all[i], "child_" + (merged.length + 1));
      var sig = item.name + "|" + item.year + "|" + item.month + "|" + item.day;
      if (seenKeys[sig]) continue;
      seenKeys[sig] = true;
      item.id = all[i].id || ("child_" + (merged.length + 1));
      merged.push(item);
      if (merged.length >= MAX_CHILDREN_PRO) break;
    }
    return merged;
  }

  function mergeVaultState(localState, remoteVault) {
    var local = localState || {};
    var remote = remoteVault || {};
    var localTier = local.tier || "FREE";
    var remoteTier = remote.tier || "FREE";
    var bestTier = (TIER_RANK[remoteTier] || 0) > (TIER_RANK[localTier] || 0) ? remoteTier : localTier;

    var diaryMap = {};
    var orderList = [];
    function mergeDiaryEntryPair(existing, incoming) {
      var merged = Object.assign({}, existing, incoming);
      var exStatus = existing.followUpStatus || "";
      var inStatus = incoming.followUpStatus || "";
      var exRank = FOLLOWUP_RANK[exStatus] || 0;
      var inRank = FOLLOWUP_RANK[inStatus] || 0;
      if (exRank > inRank) {
        merged.followUpStatus = exStatus;
        merged.followUpTip = existing.followUpTip || incoming.followUpTip || "";
      } else if (inRank > exRank) {
        merged.followUpStatus = inStatus;
        merged.followUpTip = incoming.followUpTip || existing.followUpTip || "";
      } else {
        merged.followUpStatus = inStatus || exStatus;
        merged.followUpTip = incoming.followUpTip || existing.followUpTip || "";
      }
      var exUnlocked = existing.coachingLocked === false && Boolean(existing.feedback);
      var inUnlocked = incoming.coachingLocked === false && Boolean(incoming.feedback);
      if (exUnlocked || inUnlocked) {
        merged.coachingLocked = false;
        merged.feedback = inUnlocked ? incoming.feedback : existing.feedback;
      }
      merged.mood = incoming.mood || existing.mood || "여유 있음";
      merged.childId = incoming.childId || existing.childId || "";
      merged.childName = incoming.childName || existing.childName || "";
      return merged;
    }

    function ingestDiary(arr) {
      if (!Array.isArray(arr)) return;
      for (var i = 0; i < arr.length; i += 1) {
        var e = arr[i];
        if (!e || !e.text) continue;
        var k = makeDiaryKey(e);
        if (!diaryMap[k]) {
          diaryMap[k] = Object.assign({}, e);
          orderList.push(k);
        } else {
          diaryMap[k] = mergeDiaryEntryPair(diaryMap[k], e);
        }
      }
    }
    ingestDiary(remote.diary);
    ingestDiary(local.diary);

    var mergedDiary = orderList.map(function (k, idx) {
      var item = diaryMap[k];
      item._idx = idx;
      return item;
    });
    mergedDiary.sort(function (a, b) {
      var da = String(a.date || "");
      var db = String(b.date || "");
      if (da !== db) return da < db ? -1 : 1;
      var ca = Number(a.createdAt || 0);
      var cb = Number(b.createdAt || 0);
      if (ca !== cb) return ca - cb;
      return a._idx - b._idx;
    });
    mergedDiary.forEach(function (item) { delete item._idx; });

    var today = getKstToday();
    var localCountToday = local.dailyRewardDate === today ? Number(local.dailyRewardCount || 0) : 0;
    var remoteCountToday = remote.dailyRewardDate === today ? Number(remote.dailyRewardCount || 0) : 0;
    var maxCountToday = Math.max(localCountToday, remoteCountToday);

    var mergedCredits = Math.max(Number(local.rewardCredits || 0), Number(remote.rewardCredits || 0));
    var localChildren = Array.isArray(local.children) && local.children.length > 0
      ? local.children
      : local.child ? [local.child] : [];
    var remoteChildren = Array.isArray(remote.children) && remote.children.length > 0
      ? remote.children
      : remote.child ? [remote.child] : [];
    var mergedChildren = mergeChildrenLists(localChildren, remoteChildren);

    var activeId = local.activeChildId || remote.activeChildId || (mergedChildren[0] ? mergedChildren[0].id : "");
    var hasActive = mergedChildren.some(function (c) { return c.id === activeId; });
    if (!hasActive && mergedChildren.length > 0) activeId = mergedChildren[0].id;

    return {
      tier: bestTier,
      rewardCredits: mergedCredits,
      unlockedQ: Object.assign({}, local.unlockedQ || {}, remote.unlockedQ || {}),
      diary: mergedDiary,
      licenseKey: (TIER_RANK[remoteTier] || 0) > (TIER_RANK[localTier] || 0)
        ? (remote.licenseKey || local.licenseKey || "")
        : (local.licenseKey || remote.licenseKey || ""),
      dailyRewardDate: maxCountToday > 0 ? today : (remote.dailyRewardDate || local.dailyRewardDate || ""),
      dailyRewardCount: maxCountToday,
      diaryBonusGranted: Boolean(local.diaryBonusGranted || remote.diaryBonusGranted || mergedCredits > 0),
      pendingDiaryDraft: local.pendingDiaryDraft || null,
      pendingCheckoutTier: local.pendingCheckoutTier || "",
      children: mergedChildren,
      activeChildId: activeId,
      parentProfile: local.parentProfile || remote.parent || null,
    };
  }

  function buildVaultPayload() {
    var activeChild = getActiveChild();
    return {
      child: activeChild,
      children: state.children && state.children.length > 0 ? state.children : [activeChild],
      activeChildId: state.activeChildId || activeChild.id,
      parent: readParentInput(),
      tier: state.tier,
      rewardCredits: state.rewardCredits,
      unlockedQ: state.unlockedQ,
      diary: state.diary,
      licenseKey: state.licenseKey,
      dailyRewardDate: state.dailyRewardDate,
      dailyRewardCount: state.dailyRewardCount,
      diaryBonusGranted: state.diaryBonusGranted,
    };
  }

  function syncVaultToCloud(explicitEmail, explicitPin, silent) {
    var email = (explicitEmail || (cloudAuth && cloudAuth.email) || "").trim().toLowerCase();
    var pin = (explicitPin || (cloudAuth && cloudAuth.pin) || "").trim();
    if (!email || !/^\d{4,8}$/.test(pin)) {
      if (!silent && $("cloud-status-msg")) {
        $("cloud-status-msg").textContent = "이메일과 숫자 4~8자리 PIN을 정확히 입력해 주세요.";
      }
      return Promise.resolve(false);
    }
    if (typeof fetch !== "function") return Promise.resolve(false);
    if (!silent && $("cloud-status-msg")) $("cloud-status-msg").textContent = "클라우드에 안전하게 저장 중...";
    return fetch(TELEMETRY_API + "/v1/childmyungri/vault-save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, pin: pin, vault: buildVaultPayload() }),
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        if (!res.ok || !res.d.ok) {
          if (!silent && $("cloud-status-msg")) {
            $("cloud-status-msg").textContent = (res.d && res.d.message) || "저장에 실패했습니다.";
          }
          return false;
        }
        saveCloudAuth({ email: email, pin: pin });
        if (!silent && $("cloud-status-msg")) {
          $("cloud-status-msg").textContent = (res.d.created ? "클라우드 계정 등록 및 저장 완료 (" : "클라우드 동기화 완료 (") + res.d.updated_at + ")";
        }
        return true;
      })
      .catch(function () {
        if (!silent && $("cloud-status-msg")) {
          $("cloud-status-msg").textContent = "네트워크 연결이 지연되고 있습니다. 잠시 후 다시 시도해 주세요.";
        }
        return false;
      });
  }

  function applyMergedVaultResult(v) {
    var prevLen = state.diary.length;
    state = mergeVaultState(state, v);
    saveState();
    if (state.children.length > 0) {
      loadChildIntoForm(getActiveChild());
    }
    if (v && v.parent) {
      loadParentIntoForm(v.parent);
    }
    if (state.tier === "CMPRO") {
      unlockLockedDiaryEntries();
    }
    runAnalysis(true);
    renderCheckoutReturnBanner();
    syncCheckoutLinks();
    return state.diary.length - prevLen;
  }

  function loadVaultFromCloud(email, pin) {
    email = (email || "").trim().toLowerCase();
    pin = (pin || "").trim();
    if (!email || !/^\d{4,8}$/.test(pin)) {
      if ($("cloud-status-msg")) $("cloud-status-msg").textContent = "이메일과 숫자 4~8자리 PIN을 입력해 주세요.";
      return Promise.resolve(false);
    }
    if (typeof fetch !== "function") return Promise.resolve(false);
    if ($("cloud-status-msg")) $("cloud-status-msg").textContent = "클라우드 기록을 불러오는 중...";
    return fetch(TELEMETRY_API + "/v1/childmyungri/vault-load", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, pin: pin }),
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        if (!res.ok || !res.d.ok) {
          if ($("cloud-status-msg")) $("cloud-status-msg").textContent = (res.d && res.d.message) || "기록을 불러오지 못했습니다.";
          return false;
        }
        saveCloudAuth({ email: email, pin: pin });
        applyMergedVaultResult(res.d.vault || {});
        if ($("cloud-status-msg")) {
          $("cloud-status-msg").textContent = "로그인 완료! 최근 저장된 일기 " + state.diary.length + "건이 복원되었습니다.";
        }
        showToast("클라우드 일기 " + state.diary.length + "건을 불러왔습니다.", "success");
        return true;
      })
      .catch(function () {
        if ($("cloud-status-msg")) $("cloud-status-msg").textContent = "네트워크 연결이 지연되고 있습니다.";
        return false;
      });
  }

  function hasLocalAheadDiff(remoteVault, mergedState) {
    var remote = remoteVault || {};
    var merged = mergedState || {};
    if ((TIER_RANK[merged.tier || "FREE"] || 0) > (TIER_RANK[remote.tier || "FREE"] || 0)) return true;
    var remoteChildren = Array.isArray(remote.children) ? remote.children : (remote.child ? [remote.child] : []);
    if ((merged.children || []).length > remoteChildren.length) return true;
    var remoteMap = {};
    (Array.isArray(remote.diary) ? remote.diary : []).forEach(function (d) {
      if (d && d.text) remoteMap[makeDiaryKey(d)] = d;
    });
    var mergedList = Array.isArray(merged.diary) ? merged.diary : [];
    for (var i = 0; i < mergedList.length; i += 1) {
      var m = mergedList[i];
      if (!m || !m.text) continue;
      var k = makeDiaryKey(m);
      var r = remoteMap[k];
      if (!r) return true;
      var mRank = FOLLOWUP_RANK[m.followUpStatus || ""] || 0;
      var rRank = FOLLOWUP_RANK[r.followUpStatus || ""] || 0;
      if (mRank > rRank) return true;
      if (m.coachingLocked === false && r.coachingLocked === true) return true;
    }
    return false;
  }

  function syncVaultOnStartup() {
    if (!cloudAuth || !cloudAuth.email || !cloudAuth.pin) return Promise.resolve(false);
    if (typeof fetch !== "function") return Promise.resolve(false);
    return fetch(TELEMETRY_API + "/v1/childmyungri/vault-load", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: cloudAuth.email, pin: cloudAuth.pin }),
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        if (!res.ok || !res.d.ok || !res.d.vault) return false;
        var remoteVault = res.d.vault;
        var added = applyMergedVaultResult(remoteVault);
        if (hasLocalAheadDiff(remoteVault, state)) {
          syncVaultToCloud(cloudAuth.email, cloudAuth.pin, true);
        }
        if ($("cloud-status-msg")) {
          $("cloud-status-msg").textContent = "자동 동기화 완료 · 저장된 일기 " + state.diary.length + "건";
        }
        if (added > 0) {
          showToast("다른 기기에서 작성한 일기 " + added + "건을 자동으로 이어왔습니다.", "success");
        }
        return true;
      })
      .catch(function () { return false; });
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

  function getKstToday() {
    try {
      return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(new Date());
    } catch (_) {
      return new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
    }
  }

  function getKstDateOffset(daysDelta) {
    var kstNow = new Date(Date.now() + 9 * 3600000 + daysDelta * 86400000);
    return kstNow.toISOString().slice(0, 10);
  }

  function getKstWeekDays() {
    var kstNow = new Date(Date.now() + 9 * 3600000);
    var dayIdx = kstNow.getUTCDay(); // 0=Sun..6=Sat
    var mondayOffset = dayIdx === 0 ? -6 : 1 - dayIdx;
    var labels = ["월", "화", "수", "목", "금", "토", "일"];
    var out = [];
    for (var i = 0; i < 7; i += 1) {
      out.push({
        label: labels[i],
        date: getKstDateOffset(mondayOffset + i),
      });
    }
    return out;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        var rewardCredits = Number(parsed.rewardCredits || 0);
        var diaryBonusGranted =
          typeof parsed.diaryBonusGranted === "boolean" ? parsed.diaryBonusGranted : rewardCredits > 0;
        var children = Array.isArray(parsed.children)
          ? parsed.children.slice(0, MAX_CHILDREN_PRO).map(function (c, i) { return normalizeChildProfile(c, "child_" + (i + 1)); })
          : parsed.child ? [normalizeChildProfile(parsed.child, "child_1")] : [];
        return {
          tier: parsed.tier || "FREE",
          rewardCredits: rewardCredits,
          unlockedQ: parsed.unlockedQ || {},
          diary: Array.isArray(parsed.diary) ? parsed.diary : [],
          licenseKey: parsed.licenseKey || "",
          dailyRewardDate: typeof parsed.dailyRewardDate === "string" ? parsed.dailyRewardDate : "",
          dailyRewardCount: Number(parsed.dailyRewardCount || 0),
          diaryBonusGranted: diaryBonusGranted,
          pendingDiaryDraft:
            parsed.pendingDiaryDraft && typeof parsed.pendingDiaryDraft === "object"
              ? parsed.pendingDiaryDraft
              : null,
          pendingCheckoutTier: typeof parsed.pendingCheckoutTier === "string" ? parsed.pendingCheckoutTier : "",
          children: children,
          activeChildId: typeof parsed.activeChildId === "string" ? parsed.activeChildId : (children[0] ? children[0].id : ""),
          parentProfile: parsed.parentProfile && typeof parsed.parentProfile === "object" ? parsed.parentProfile : null,
        };
      }
    } catch (_) {}
    return {
      tier: "FREE",
      rewardCredits: 0,
      unlockedQ: {},
      diary: [],
      licenseKey: "",
      dailyRewardDate: "",
      dailyRewardCount: 0,
      diaryBonusGranted: false,
      pendingDiaryDraft: null,
      pendingCheckoutTier: "",
      children: [],
      activeChildId: "",
      parentProfile: null,
    };
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function getValidCheckoutEmail() {
    var prefillEl = $("checkout-email-prefill");
    var inputEl = $("cloud-email");
    var raw = (
      (prefillEl && prefillEl.value ? prefillEl.value : "") ||
      (inputEl && inputEl.value ? inputEl.value : "") ||
      (cloudAuth && cloudAuth.email) ||
      ""
    ).trim();
    if (!raw || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) return "";
    return raw;
  }

  function syncEmailInputs(val, sourceId) {
    var clean = String(val || "").trim();
    if (sourceId !== "checkout-email-prefill" && $("checkout-email-prefill") && $("checkout-email-prefill").value !== clean) {
      $("checkout-email-prefill").value = clean;
    }
    if (sourceId !== "cloud-email" && $("cloud-email") && $("cloud-email").value !== clean) {
      $("cloud-email").value = clean;
    }
    syncCheckoutLinks();
  }

  function buildPolarCheckoutUrl(tier) {
    var base = tier === "CMPRO" ? POLAR_15_URL : POLAR_5_URL;
    var email = getValidCheckoutEmail();
    if (!email) return base;
    return base + (base.indexOf("?") === -1 ? "?" : "&") + "customer_email=" + encodeURIComponent(email);
  }

  function syncCheckoutLinks() {
    if ($("polar-5-link")) $("polar-5-link").href = buildPolarCheckoutUrl("CM5");
    if ($("polar-15-link")) $("polar-15-link").href = buildPolarCheckoutUrl("CMPRO");
    if ($("btn-upsell-pro")) $("btn-upsell-pro").href = buildPolarCheckoutUrl("CMPRO");
    if ($("btn-upsell-bible-downsell")) $("btn-upsell-bible-downsell").href = buildPolarCheckoutUrl("CM5");
    if ($("modal-polar-5")) $("modal-polar-5").href = buildPolarCheckoutUrl("CM5");
    if ($("modal-polar-15")) $("modal-polar-15").href = buildPolarCheckoutUrl("CMPRO");
    if ($("btn-monthly-pro-upgrade")) $("btn-monthly-pro-upgrade").href = buildPolarCheckoutUrl("CMPRO");
    if ($("btn-batch-unlock-pro")) $("btn-batch-unlock-pro").href = buildPolarCheckoutUrl("CMPRO");
    document.querySelectorAll("[data-checkout-tier]").forEach(function (el) {
      var t = el.getAttribute("data-checkout-tier");
      if (t && el.tagName === "A") {
        el.href = buildPolarCheckoutUrl(t);
      }
    });
  }

  function detectInAppBrowser(uaOverride) {
    var ua = typeof uaOverride === "string"
      ? uaOverride
      : (typeof navigator !== "undefined" && navigator.userAgent) || "";
    if (!ua) return false;
    return /KAKAOTALK|Instagram|FBAN|FBAV|Line|YouTube|NAVER|;\s*wv\)|\bwv\b/i.test(ua);
  }

  function buildStateRestoreUrl() {
    var base = (window.location && window.location.href ? window.location.href : "https://leonard1021-bot.github.io/childmyungri/").split("?")[0];
    var curParams = new URLSearchParams((window.location && window.location.search) || "");
    var out = new URLSearchParams();
    ["src", "utm_source", "preset", "season", "guide_topic", "tab"].forEach(function (k) {
      var v = curParams.get(k);
      if (v) out.set(k, v);
    });
    if (currentPresetSlug && !out.get("preset")) out.set("preset", currentPresetSlug);
    var cIn = readChildInput();
    if (cIn.name) out.set("c_name", cIn.name);
    if (cIn.year) out.set("year", String(cIn.year));
    if (cIn.month) out.set("month", String(cIn.month));
    if (cIn.day) out.set("day", String(cIn.day));
    if (!isNaN(cIn.hour)) out.set("hour", String(cIn.hour));
    if (!isNaN(cIn.minute)) out.set("min", String(cIn.minute));
    if (cIn.gender) out.set("gender", cIn.gender);
    var draft = $("d-text") && $("d-text").value ? $("d-text").value.trim() : "";
    if (draft) out.set("d_draft", draft.slice(0, 180));
    var qs = out.toString();
    return qs ? base + "?" + qs : base;
  }

  function renderInAppGuides() {
    var isInApp = detectInAppBrowser();
    if ($("inapp-checkout-guide")) {
      $("inapp-checkout-guide").classList.toggle("hidden", !isInApp || state.tier === "CMPRO");
    }
    if ($("modal-inapp-guide")) {
      $("modal-inapp-guide").classList.toggle("hidden", !isInApp);
    }
  }

  function openExternalBrowserFromInApp() {
    var restoreUrl = buildStateRestoreUrl();
    var ua = (typeof navigator !== "undefined" && navigator.userAgent) || "";
    var isAndroid = /Android/i.test(ua);
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(restoreUrl).catch(function () {});
    }
    if (isAndroid) {
      var noProto = restoreUrl.replace(/^https?:\/\//i, "");
      try {
        window.location.href = "intent://" + noProto + "#Intent;scheme=https;package=com.android.chrome;end";
      } catch (_) {}
      showToast("입력 정보를 유지한 채 크롬으로 전환합니다. 안 열리면 주소를 붙여넣어 주세요.", "info");
    } else {
      showToast("입력 정보가 담긴 주소가 복사되었습니다. 우측 하단 나침반(사파리 열기) 또는 크롬에서 열어주세요.", "success");
    }
  }

  function copyCheckoutUrlOnly(tier) {
    var url = buildPolarCheckoutUrl(tier || (state.tier === "CM5" ? "CMPRO" : "CM5"));
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(url).then(function () {
        showToast("결제 주소를 복사했습니다. 사파리·크롬 주소창에 붙여넣어 결제해 주세요.", "success");
      }).catch(function () {
        showToast("결제 주소를 직접 복사해 사파리·크롬에서 열어주세요.", "warn");
      });
    } else {
      showToast("사파리·크롬에서 결제 버튼을 눌러 진행해 주세요.", "info");
    }
  }

  function canUseDailyQuestionReward(qId) {
    var idNum = Number(qId);
    if (REWARD_ELIGIBLE_Q.indexOf(idNum) === -1) return false;
    var today = getKstToday();
    var countToday = state.dailyRewardDate === today ? Number(state.dailyRewardCount || 0) : 0;
    return countToday < 1;
  }

  function splitQuestionTeaser(body) {
    var normalized = String(body || "").replace(/\s+/g, " ").trim();
    if (normalized.length <= 75) {
      var half = Math.max(20, Math.floor(normalized.length * 0.5));
      return {
        lead: normalized.slice(0, half).trim() + "...",
        blurredTail: "이어지는 핵심 처방과 맞춤형 가정 루틴은 전체 열람 시 확인하실 수 있습니다.",
      };
    }
    var cutIdx = normalized.lastIndexOf(" ", 75);
    if (cutIdx < 55) {
      cutIdx = Math.min(68, normalized.length);
    }
    var lead = normalized.slice(0, cutIdx).trim() + "...";
    var rest = normalized.slice(cutIdx).trim();
    // Never expose the full paid body in the DOM; keep at most 45% (capped at 80 chars) of the remainder
    var maxLeakSafeLen = Math.min(80, Math.max(18, Math.floor(rest.length * 0.45)));
    var safeExcerpt = rest.slice(0, maxLeakSafeLen).trim();
    var blurredTail =
      safeExcerpt + "... 이어지는 핵심 처방과 맞춤형 가정 루틴은 전체 열람 시 확인하실 수 있습니다.";
    return { lead: lead, blurredTail: blurredTail };
  }

  function track(evt) {
    if (evt === "tool_run") toolRunTrackedForSession = true;
    if (window.AutoMintTelemetry && typeof window.AutoMintTelemetry.track === "function") {
      window.AutoMintTelemetry.track(evt);
    }
  }

  function markToolRunFromEntry() {
    if (!toolRunTrackedForSession) {
      track("tool_run");
    }
  }

  function renderShortsWelcomeBar(srcParam, presetParam, utmSource) {
    var bar = $("yt-shorts-welcome-bar");
    if (!bar) return;
    var isYt = Boolean((srcParam && srcParam.indexOf("yt_") === 0) || utmSource === "yt_shorts");
    var hasPreset = Boolean(presetParam && PRESET_SCENARIOS[presetParam]);
    var showBar = isYt || hasPreset;
    bar.classList.toggle("hidden", !showBar);
    if (!showBar) return;

    var titleEl = $("yt-shorts-welcome-title");
    var descEl = $("yt-shorts-welcome-desc");
    var chipsEl = $("yt-shorts-welcome-chips");
    if (hasPreset) {
      var p = PRESET_SCENARIOS[presetParam];
      if (titleEl) titleEl.textContent = "쇼츠에서 본 '" + p.title.split(" — ")[0] + "' 상황 대사가 바로 열렸습니다";
      if (descEl) descEl.textContent = "로그인 없이 1초 체험 후, 우리 아이 생일을 넣으면 나머지 맞춤 대사 3줄까지 무료로 확인하실 수 있습니다.";
      if (chipsEl) chipsEl.innerHTML = "";
    } else {
      if (titleEl) titleEl.textContent = "유튜브 쇼츠에서 보고 오신 상황 대사를 1초 만에 바로 확인하세요";
      if (descEl) descEl.textContent = "방학·죄책감 고민 중 지금 가장 급한 상황을 고르거나, 대표 기질 예시를 누르면 3초 만에 결과가 열립니다.";
      if (chipsEl) {
        var hotPresets = [
          { slug: "winter_media_war", label: "겨울방학 스마트폰 전쟁" },
          { slug: "winter_study_plan", label: "방학 계획표·숙제 미루기" },
          { slug: "public_meltdown", label: "외출·마트 바닥 떼쓰기" },
          { slug: "mom_guilt_reset", label: "버럭 욱한 밤 자책 리셋" },
        ];
        chipsEl.innerHTML = hotPresets
          .map(function (item) {
            return '<button type="button" class="btn btn-sm welcome-chip-btn" data-welcome-preset="' + item.slug + '">' + escapeHtml(item.label) + "</button>";
          })
          .join("");
      }
    }
  }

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

  function applyPresetScenario(slug, shouldTrack) {
    var preset = PRESET_SCENARIOS[slug];
    if (!preset) return;
    currentPresetSlug = slug;
    document.querySelectorAll(".preset-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-preset") === slug);
    });
    if ($("preset-trust-badge")) {
      $("preset-trust-badge").textContent = "로그인 없이 3초 무료 확인 중 · 서버 전송 0%";
      $("preset-trust-badge").classList.remove("hidden");
    }
    if ($("preset-preview-title")) $("preset-preview-title").textContent = preset.title;
    if ($("preset-preview-clash")) $("preset-preview-clash").textContent = preset.clashSummary;
    if ($("preset-preview-script")) $("preset-preview-script").textContent = preset.cheatLine;
    if ($("preset-preview-box")) $("preset-preview-box").classList.remove("hidden");
    if (shouldTrack) markToolRunFromEntry();
  }

  function shareCurrentPreset() {
    var preset = PRESET_SCENARIOS[currentPresetSlug];
    if (!preset) return;
    var base = (window.location && window.location.href ? window.location.href : "https://leonard1021-bot.github.io/childmyungri/").split("?")[0];
    var shareUrl = base + "?preset=" + encodeURIComponent(currentPresetSlug) + "&tab=match";
    var text = "[아이기질 명리연구소] " + preset.title + "\n실전 대사: " + preset.cheatLine + "\n3초 무료 확인: " + shareUrl;
    track("share_click");
    if (navigator.share) {
      navigator.share({ title: preset.title, text: text, url: shareUrl }).catch(function () {});
    } else if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () {
        showToast("배우자에게 보낼 상황 대사와 링크를 복사했습니다.", "success");
      }).catch(function () {});
    }
  }

  function renderChildSwitcher() {
    var tabsEl = $("child-tabs-list");
    var addBtn = $("btn-add-child");
    var removeBtn = $("btn-remove-child");
    if (!tabsEl) return;
    var list = state.children && state.children.length > 0
      ? state.children
      : [normalizeChildProfile(readChildInput(), "child_1")];
    var activeId = state.activeChildId || list[0].id;
    tabsEl.innerHTML = list
      .map(function (c, idx) {
        var isActive = c.id === activeId || (idx === 0 && !state.activeChildId);
        return (
          '<button type="button" class="child-tab-btn' + (isActive ? " active" : "") + '" data-child-id="' + escapeHtml(c.id) + '">' +
          '<span class="child-tab-name">' + escapeHtml(c.name || ("아이 " + (idx + 1))) + "</span>" +
          "</button>"
        );
      })
      .join("");
    if (addBtn) {
      var isPro = state.tier === "CMPRO";
      addBtn.classList.toggle("hidden", isPro && list.length >= MAX_CHILDREN_PRO);
      addBtn.textContent = isPro
        ? "+ 아이 프로필 추가 (" + list.length + "/" + MAX_CHILDREN_PRO + ")"
        : "+ 둘째/셋째 아이 추가 (패밀리 Pro)";
    }
    if (removeBtn) {
      removeBtn.classList.toggle("hidden", !(state.tier === "CMPRO" && list.length > 1));
    }
  }

  function switchChildProfile(childId) {
    if (!state.children || state.children.length === 0) return;
    var target = null;
    for (var i = 0; i < state.children.length; i += 1) {
      if (state.children[i].id === childId) {
        target = state.children[i];
        break;
      }
    }
    if (!target) return;
    upsertActiveChildFromForm();
    state.activeChildId = target.id;
    loadChildIntoForm(target);
    saveState();
    runAnalysis(true);
    showToast(target.name + " 프로필로 전환했습니다.", "info");
  }

  function addChildProfile() {
    if (state.tier !== "CMPRO") {
      showToast("둘째·셋째 아이 전환은 패밀리 Pro에서 무제한 지원됩니다.", "warn");
      openDiaryUpsellModal("multi_child");
      return;
    }
    upsertActiveChildFromForm();
    if (state.children.length >= MAX_CHILDREN_PRO) {
      showToast("패밀리 Pro는 최대 3명의 자녀 프로필을 지원합니다.", "info");
      return;
    }
    var labels = ["첫째 아이", "둘째 아이", "셋째 아이"];
    var nextIdx = state.children.length;
    var newId = "child_" + Date.now();
    var newChild = normalizeChildProfile({
      id: newId,
      name: labels[nextIdx] || ("아이 " + (nextIdx + 1)),
      year: 2021,
      month: 5,
      day: 15,
      hour: 10,
      minute: 0,
      gender: "F",
      hourUnknown: false,
      useTrueSolar: true,
    }, newId);
    state.children.push(newChild);
    state.activeChildId = newId;
    loadChildIntoForm(newChild);
    saveState();
    runAnalysis(true);
    if ($("c-name")) $("c-name").focus();
    if (cloudAuth && cloudAuth.email) syncVaultToCloud(cloudAuth.email, cloudAuth.pin, true);
    showToast("새 아이 프로필을 추가했습니다. 이름과 생일을 입력해 주세요.", "success");
  }

  function removeCurrentChildProfile() {
    if (state.tier !== "CMPRO" || !state.children || state.children.length <= 1) return;
    var remaining = state.children.filter(function (c) { return c.id !== state.activeChildId; });
    if (remaining.length === 0) return;
    state.children = remaining;
    state.activeChildId = remaining[0].id;
    loadChildIntoForm(remaining[0]);
    saveState();
    runAnalysis(true);
    if (cloudAuth && cloudAuth.email) syncVaultToCloud(cloudAuth.email, cloudAuth.pin, true);
    showToast("선택한 아이 프로필을 정리했습니다.", "info");
  }

  function runAnalysis(isSample) {
    var cIn = readChildInput();
    var pIn = readParentInput();
    if (!isSample) {
      upsertActiveChildFromForm();
      state.parentProfile = pIn;
      saveState();
      if (cloudAuth && cloudAuth.email) syncVaultToCloud(cloudAuth.email, cloudAuth.pin, true);
    }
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
      " · 타고난 그릇: " + currentChart.gyeokguk +
      " · 마음 균형 열쇠: " + currentChart.yongsin.yongsin;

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

    var onePageEl = $("classics-onepage-summary");
    if (onePageEl && typeof window.ClassicsCoach.buildClassicsOnePageSummary === "function") {
      var op = window.ClassicsCoach.buildClassicsOnePageSummary(currentChart);
      onePageEl.classList.remove("hidden");
      onePageEl.innerHTML =
        '<div class="onepage-summary-head">' +
        '<strong>' + escapeHtml(op.title) + "</strong>" +
        '<button type="button" class="btn btn-sm no-print" id="btn-copy-onepage-summary">1장 요약 복사</button>' +
        "</div>" +
        '<div class="onepage-summary-grid">' +
        '<div class="onepage-summary-cell"><strong>일간·그릇:</strong> ' + escapeHtml(op.dmLine) + "</div>" +
        (op.tenGodLine ? '<div class="onepage-summary-cell"><strong>십신 공부·진로 DNA:</strong> ' + escapeHtml(op.tenGodLine) + "</div>" : "") +
        (op.unseongLine ? '<div class="onepage-summary-cell"><strong>생활 에너지 리듬:</strong> ' + escapeHtml(op.unseongLine) + "</div>" : "") +
        '<div class="onepage-summary-cell"><strong>계절 정서 온도:</strong> ' + escapeHtml(op.climateLine) + "</div>" +
        '<div class="onepage-summary-cell"><strong>2026~2027 흐름:</strong> ' + escapeHtml(op.seunLine) + "</div>" +
        '<div class="onepage-summary-cell"><strong>Q1 한마디:</strong> ' + escapeHtml(op.q1Line) + "</div>" +
        "</div>";
      var cpBtn = $("btn-copy-onepage-summary");
      if (cpBtn) {
        cpBtn.addEventListener("click", function () {
          if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            navigator.clipboard.writeText(op.copyText).then(function () {
              showToast("5대 고전 1장 요약 처방 카드를 복사했습니다.", "success");
            }).catch(function () {});
          }
        });
      }
    }
    renderGuideTopicSpotlight();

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

    renderChildSwitcher();
    renderQuestions();
    renderDiary();
    renderUnlockStatus();
    renderResultsStatusBar();
    renderUnlockPanelState();
    renderRevisitContinuityBar();
    renderInAppGuides();
    updateStickyOfferBar();
    syncCheckoutLinks();
  }

  function renderGuideTopicSpotlight() {
    var box = $("guide-topic-spotlight");
    if (!box) return;
    var topic = activeGuideContext && activeGuideContext.guideTopic ? activeGuideContext.guideTopic : "";
    if (!topic || !currentChart) {
      box.classList.add("hidden");
      return;
    }
    var topicLabel = GUIDE_TOPIC_KO[topic] || "기질 맞춤 양육";
    var tenGod = typeof window.ClassicsCoach.analyzeTenGodProfile === "function"
      ? window.ClassicsCoach.analyzeTenGodProfile(currentChart)
      : null;
    var unseong = typeof window.ClassicsCoach.analyzeUnseongRhythm === "function"
      ? window.ClassicsCoach.analyzeUnseongRhythm(currentChart)
      : null;
    var childName = ($("c-name") && $("c-name").value ? $("c-name").value : "우리 아이").trim();
    box.innerHTML =
      '<div class="spotlight-badge-row">' +
      '<span class="spotlight-badge">방금 보신 가이드: ' + escapeHtml(topicLabel) + "</span>" +
      (tenGod ? '<span class="spotlight-badge">십신 DNA: ' + escapeHtml(tenGod.dominant) + " 주도형</span>" : "") +
      (unseong ? '<span class="spotlight-badge">' + escapeHtml(unseong.patternLabel) + "</span>" : "") +
      "</div>" +
      '<p style="margin:0 0 6px;font-size:0.9rem;font-weight:700;">' + escapeHtml(childName) + " 원국 맞춤 3초 처방" + (tenGod ? " — " + escapeHtml(tenGod.studyStyle) : "") + "</p>" +
      '<p style="margin:0;font-size:0.83rem;color:var(--muted);">' +
      escapeHtml(tenGod ? tenGod.parentStudyTip : "") +
      (unseong ? " · " + escapeHtml(unseong.dailyRhythmTip) : "") +
      "</p>";
    box.classList.remove("hidden");
  }

  function isQUnlocked(q) {
    if (q.free) return true;
    if (state.tier === "CM5" || state.tier === "CMPRO") return true;
    return Boolean(state.unlockedQ[String(q.id)]);
  }

  function getScopedDiaryEntries() {
    var activeChild = getActiveChild();
    var firstChildId = (state.children && state.children[0] && state.children[0].id) || activeChild.id;
    var out = [];
    for (var i = 0; i < state.diary.length; i += 1) {
      var d = state.diary[i];
      if (!d) continue;
      var entryChildId = d.childId || firstChildId;
      if (diaryScope === "all" || entryChildId === activeChild.id) {
        out.push({ entry: d, origIdx: i });
      }
    }
    return out;
  }

  function getCoachedDiaryCount() {
    var cnt = 0;
    for (var i = 0; i < state.diary.length; i += 1) {
      if (state.diary[i] && !state.diary[i].coachingLocked) cnt += 1;
    }
    return cnt;
  }

  function renderRevisitContinuityBar() {
    var bar = $("revisit-continuity-bar");
    var txt = $("revisit-continuity-text");
    if (!bar || !txt) return;
    var scoped = getScopedDiaryEntries();
    var hasDiaryOrCloud = Boolean((cloudAuth && cloudAuth.email) || scoped.length > 0);
    var hasGuideCtx = Boolean(activeGuideContext && activeGuideContext.year);
    var hasContinuity = hasDiaryOrCloud || hasGuideCtx;
    bar.classList.toggle("hidden", !hasContinuity);
    if (!hasContinuity) return;

    var childName = ($("c-name") && $("c-name").value ? $("c-name").value : "우리 아이").trim();
    if (hasGuideCtx && scoped.length === 0) {
      var sLabel = (SEASON_DEFAULT_MD[activeGuideContext.season] && SEASON_DEFAULT_MD[activeGuideContext.season].label) || "봄 (2~4월생)";
      var tLabel = GUIDE_TOPIC_KO[activeGuideContext.guideTopic] || "기질 양육";
      txt.textContent = "방금 보신 " + activeGuideContext.year + "년생 · " + sLabel + " · " + tLabel + " 가이드를 바탕으로 기본 셋업이 완료되었습니다. 정확한 생일·태어난 시를 넣으면 정밀 4기둥으로 바로 바뀝니다.";
      return;
    }

    var weekDays = getKstWeekDays().map(function (d) { return d.date; });
    var recordedDates = {};
    scoped.forEach(function (item) {
      var d = item.entry;
      if (d && d.date && weekDays.indexOf(d.date) !== -1) recordedDates[d.date] = true;
    });
    var weekHit = Object.keys(recordedDates).length;
    if (scoped.length > 0) {
      var latest = scoped[scoped.length - 1].entry;
      if (!latest.coachingLocked && (!latest.followUpStatus || latest.followUpStatus === "pending")) {
        txt.textContent = "어제 밤 대본, " + childName + "에게 통했나요? (이번 주 " + weekHit + "일 기록 중) → 1초 체크하고 오늘 일기 쓰기";
        return;
      }
      var snippetSource = (latest.feedback && latest.feedback.actionScript) || latest.text || "";
      var snippet = String(snippetSource).replace(/\s+/g, " ").trim().slice(0, 38);
      txt.textContent = "다시 오셨네요 — " + childName + " 이번 주 " + weekHit + "일 기록 중 · 최근 코칭 한 줄: '" + snippet + (snippetSource.length > 38 ? "..." : "") + "'";
    } else {
      txt.textContent = "다시 오셨네요 — " + childName + " 기록이 안전하게 동기화되어 있습니다.";
    }
  }

  function renderResultsStatusBar() {
    var statusEl = $("results-status-text");
    var jumpBtn = $("btn-jump-unlock");
    if (!statusEl || !currentChart) return;
    var qs = window.ClassicsCoach.buildFifteenQuestions(currentChart);
    var openCount = qs.filter(isQUnlocked).length;
    var freeLeft = Math.max(0, 2 + state.rewardCredits - getCoachedDiaryCount());
    var childName = ($("c-name") && $("c-name").value ? $("c-name").value : "우리 아이").trim();

    if (state.tier === "CMPRO") {
      statusEl.textContent = "패밀리 Pro 활성 (15문항 · 일기 무제한)";
      if (jumpBtn) jumpBtn.classList.add("hidden");
    } else if (state.tier === "CM5") {
      statusEl.textContent = "15문항 바이블 활성 · 남은 일기 코칭: " + freeLeft + "회";
      if (jumpBtn) {
        jumpBtn.classList.remove("hidden");
        jumpBtn.textContent = "$15 일기 무제한 Pro 업그레이드";
      }
    } else {
      statusEl.textContent = "현재 열람 가능: " + openCount + " / 15문항 · 남은 무료 코칭: " + freeLeft + "회";
      if (jumpBtn) {
        jumpBtn.classList.remove("hidden");
        jumpBtn.textContent = childName + " 잠금 해제 ($5~)";
      }
    }
  }

  function renderUnlockPanelState() {
    var titleEl = $("unlock-personalized-title");
    var childName = ($("c-name") && $("c-name").value ? $("c-name").value : "우리 아이").trim();
    var lockedCount = 12;
    if (currentChart) {
      var qs = window.ClassicsCoach.buildFifteenQuestions(currentChart);
      lockedCount = qs.filter(function (q) { return !isQUnlocked(q); }).length;
    }

    var cm5Card = $("price-card-cm5");
    var cm5Btn = $("polar-5-link");
    var cm5Badge = $("cm5-owned-badge");
    var cmproCard = $("price-card-cmpro");
    var cmproAnchor = $("cmpro-value-anchor");
    var grid = $("pricing-grid");
    var trustStrip = $("unlock-trust-strip");
    var helpBox = $("checkout-help-box");
    var proSummary = $("pro-owned-summary");
    var licDetails = $("license-details");
    var topicLabel = activeGuideContext && activeGuideContext.guideTopic
      ? (GUIDE_TOPIC_KO[activeGuideContext.guideTopic] || "")
      : "";
    var showValueAnchor = state.tier !== "CMPRO" && (state.tier === "CM5" || (state.children && state.children.length >= 2));

    if (cmproAnchor) {
      cmproAnchor.classList.toggle("hidden", !showValueAnchor);
      if (showValueAnchor) {
        cmproAnchor.textContent = state.tier === "CM5"
          ? "15문항은 이미 보유 중 · 월 구독 없이 매일 일기 무제한 + 최대 3자녀 전환 (1년 기준 하루 약 57원)"
          : "15문항 + 매일 일기 무제한 + 최대 3자녀 전환 (1년 기준 하루 약 57원)";
      }
    }

    if (state.tier === "CMPRO") {
      if (titleEl) titleEl.textContent = "패밀리 Pro 이용 중 · 모든 바이블 및 다자녀 일기 개방";
      if (proSummary) proSummary.classList.remove("hidden");
      if (grid) grid.classList.add("hidden");
      if (trustStrip) trustStrip.classList.add("hidden");
      if (helpBox) helpBox.classList.add("hidden");
      if (licDetails) licDetails.open = false;
    } else if (state.tier === "CM5") {
      if (titleEl) titleEl.textContent = "바이블 보유자 전용 · 일기 무제한 Pro 업그레이드";
      if (proSummary) proSummary.classList.add("hidden");
      if (grid) grid.classList.remove("hidden");
      if (trustStrip) trustStrip.classList.remove("hidden");
      if (helpBox) helpBox.classList.remove("hidden");
      if (cm5Card) cm5Card.classList.add("is-owned");
      if (cm5Btn) cm5Btn.classList.add("hidden");
      if (cm5Badge) cm5Badge.classList.remove("hidden");
      if (cmproCard) cmproCard.classList.add("featured");
      if (licDetails) licDetails.open = true;
    } else {
      if (titleEl) {
        titleEl.textContent = topicLabel
          ? "방금 보신 '" + topicLabel + "' 고민을 끝내는 " + childName + " 15문항 바이블 & 일기장"
          : childName + " · 잠긴 " + lockedCount + "개 처방 + 90세 대운 즉시 열기";
      }
      if (proSummary) proSummary.classList.add("hidden");
      if (grid) grid.classList.remove("hidden");
      if (trustStrip) trustStrip.classList.remove("hidden");
      if (helpBox) helpBox.classList.remove("hidden");
      if (cm5Card) cm5Card.classList.remove("is-owned");
      if (cm5Btn) cm5Btn.classList.remove("hidden");
      if (cm5Badge) cm5Badge.classList.add("hidden");
      if (cmproCard) cmproCard.classList.add("featured");
      if (licDetails) licDetails.open = true;
    }
  }

  function buildQuestionHook(q, chart) {
    if (!chart || !chart.dayMaster || !chart.yongsin) return "";
    var childName = ($("c-name") && $("c-name").value ? $("c-name").value : "우리 아이").trim();
    var dm = chart.dayMaster;
    var y = chart.yongsin;
    var sortedEls = Object.keys(chart.elementPct || {}).sort(function (a, b) {
      return chart.elementPct[b] - chart.elementPct[a];
    });
    var strongEl = sortedEls[0] || dm.el;
    var weakEl = sortedEls[sortedEls.length - 1] || y.yongsinEl;
    var age = chart.input && chart.input.year ? Math.max(0, 2027 - Number(chart.input.year)) : 7;

    var hooks = {
      2: childName + "(" + dm.ko + " 기질 · " + age + "세)의 90세 흐름 중 '" + y.gisin + "' 기운이 강해져 주의가 필요한 대운 시기를 짚어드립니다.",
      3: "2020년대 경쟁 환경에서 '" + strongEl + "' 기운이 강한 " + childName + "이 스트레스를 받을 때 먼저 나오는 행동 패턴을 확인합니다.",
      4: childName + "의 '" + chart.gyeokguk + "' 본능이 조율 장치 없이 그대로 자랄 때 빠지기 쉬운 주의 흐름을 점검합니다.",
      5: childName + "의 " + dm.ko + "(" + dm.el + ") 기질이 10년 단위로 크게 방향을 틀며 '" + y.yongsin + "' 강점으로 빛나는 성장 경로를 확인합니다.",
      6: "원국이 갈망하는 '" + y.yongsin + "' 기운이 대운과 만나 " + childName + "의 숨통이 트이고 귀인이 붙는 황금 시기를 확인합니다.",
      7: "향후 5년(2026~2030) 환경 변화 속에서 " + childName + "(" + dm.ko + ")의 표현력과 승부욕이 어디로 뻗어갈지 미리 봅니다.",
      8: childName + "의 초년 대운과 다음 대운에서 밀어줄 타이밍(攻)과 지켜낼 타이밍(守)의 분기점을 짚어드립니다.",
      9: "'" + strongEl + "' 기세가 과열될 때 브레이크가 풀리는 위험 시기와 " + childName + " 맞춤 10초 멈춤 습관을 확인합니다.",
      10: "5대 고전 종합 결과, " + childName + "의 약한 '" + weakEl + "' 기운을 가정에서 채워주는 핵심 여백 1가지를 정리했습니다.",
      13: childName + " 원국의 합·충 기운이 세운과 만날 때 생기는 변화수를 건강한 성장 기회로 바꾸는 실전 타파법을 확인합니다.",
      14: "'" + weakEl + "'·'" + strongEl + "' 기운 성향의 " + childName + "에게 자존감을 꺾는 말과 오늘 밤 대체 대본을 확인합니다.",
      15: childName + "의 '" + y.yongsin + "' 균형 열쇠를 아침·방과 후·잠들기 전 가정 루틴 3가지로 바로 적용하는 방법을 봅니다.",
    };
    return hooks[Number(q.id)] || (childName + "의 " + dm.ko + "(" + dm.el + ") 원국과 '" + y.yongsin + "' 맞춤 해석을 확인합니다.");
  }

  function renderQuestions() {
    var qs = window.ClassicsCoach.buildFifteenQuestions(currentChart);
    var cm5Url = buildPolarCheckoutUrl("CM5");
    var cmproUrl = buildPolarCheckoutUrl("CMPRO");
    var topicRecMap = {
      "aptitude-career": [5, 6, 8],
      "school-adapt": [7, 13, 15],
      study: [5, 8, 15],
      emotion: [3, 4, 14],
      "parent-clash": [4, 10, 14],
      focus: [3, 8, 15],
      "career-2026": [6, 7, 11],
      "peer-sibling": [4, 9, 14],
      "season-johu": [10, 12, 15],
      "sleep-routine": [12, 15],
      "naming-balance": [10, 12, 15],
    };
    var activeTopic = activeGuideContext && activeGuideContext.guideTopic ? activeGuideContext.guideTopic : "";
    var recIds = topicRecMap[activeTopic] || [];

    $("questions-list").innerHTML = qs
      .map(function (q) {
        var open = isQUnlocked(q);
        var valueLabel = Q_VALUE_LABELS[q.id] || "";
        var labelHtml = valueLabel ? '<div class="q-value-label">' + escapeHtml(valueLabel) + "</div>" : "";
        var recBadge = recIds.indexOf(Number(q.id)) !== -1 ? '<span class="q-topic-rec-badge">추천 핵심 문항</span>' : "";
        var midBridgeHtml = "";
        if (Number(q.id) === 6 && state.tier === "FREE") {
          midBridgeHtml =
            '<div id="questions-mid-bridge" class="questions-mid-bridge no-print">' +
            '<p class="questions-mid-bridge-title">$5 바이블 vs $15 패밀리 Pro 한눈에 비교</p>' +
            '<p class="questions-mid-bridge-copy">$5 바이블은 15문항 전체+A4 PDF 소장, $15 패밀리 Pro는 15문항+매일 육아일기 코칭 무제한+다자녀 3명 전환까지 월 구독 없이 1회 결제로 포함됩니다.</p>' +
            '<div class="q-lock-actions">' +
            '<a class="btn btn-primary btn-sm" href="' + cm5Url + '" target="_blank" rel="noopener" data-checkout-tier="CM5" data-checkout-source="questions_mid_bridge">$5 바이블 열기</a>' +
            '<a class="btn btn-sm" href="' + cmproUrl + '" target="_blank" rel="noopener" data-checkout-tier="CMPRO" data-checkout-source="questions_mid_bridge">$15 패밀리 Pro 열기</a>' +
            "</div></div>";
        }
        if (open) {
          var postRewardHtml = "";
          if (recentlyRewardedQ && Number(q.id) === Number(recentlyRewardedQ) && state.tier === "FREE") {
            postRewardHtml =
              '<div class="q-post-reward-strip no-print">' +
              '<p class="q-post-reward-copy">오늘의 무료 체험 1문항이 열렸습니다. 남은 심층 처방과 90세 대운 PDF까지 한 번에 확인해 보세요.</p>' +
              '<div class="q-post-reward-actions">' +
              '<button type="button" class="btn btn-sm btn-bible-preview-trigger">A4 바이블 목차 먼저 보기</button>' +
              '<a class="btn btn-primary btn-sm" href="' + cm5Url + '" target="_blank" rel="noopener" data-checkout-tier="CM5" data-checkout-source="post_reward">$5 바이블 전체 열기</a>' +
              '<a class="btn btn-sm" href="' + cmproUrl + '" target="_blank" rel="noopener" data-checkout-tier="CMPRO" data-checkout-source="post_reward">$15 Pro 보기</a>' +
              "</div></div>";
          }
          return (
            '<div class="q-item">' +
            '<div class="q-head"><span>' + escapeHtml(q.title) + recBadge + '</span><span class="brand-pill">열람 가능</span></div>' +
            labelHtml +
            '<div class="q-body">' + escapeHtml(q.body) + "</div>" +
            postRewardHtml +
            "</div>" +
            midBridgeHtml
          );
        }
        var isRewardEligible = REWARD_ELIGIBLE_Q.indexOf(q.id) !== -1;
        var canTrialToday = canUseDailyQuestionReward(q.id);
        var badgeText = isRewardEligible
          ? canTrialToday
            ? "오늘 무료 체험 가능"
            : "오늘 체험 완료 · 패스 전용"
          : "패스 전용";
        var teaser = splitQuestionTeaser(q.body);
        var hookText = buildQuestionHook(q, currentChart);
        var lockCopy = isRewardEligible
          ? canTrialToday
            ? "지인 공유 또는 3초 팁 확인으로 오늘 1문항을 무료 체험하거나 $5 패스로 15문항 전체를 열 수 있습니다."
            : "오늘의 무료 1문항 체험을 이미 사용했습니다. $5 바이블 패스로 15문항 전체를 즉시 열어보세요."
          : "핵심 심층 처방 문항입니다. $5 바이블 패스(1회 결제)로 Q1~Q15 전체와 PDF 인쇄를 즉시 열 수 있습니다.";
        var trialBtnHtml = canTrialToday
          ? '<button type="button" class="btn btn-jade btn-sm" onclick="window.__openRewardModal(' +
            q.id +
            ')">오늘의 무료 1문항 체험</button>'
          : "";
        var proAnchorHtml = q.id >= 14
          ? '<a class="btn btn-sm" href="' + cmproUrl + '" target="_blank" rel="noopener" data-checkout-tier="CMPRO" data-checkout-source="question_lock_anchor">$15 일기 무제한 Pro</a>'
          : "";

        return (
          '<div class="q-item">' +
          '<div class="q-head"><span>' + escapeHtml(q.title) + recBadge + '</span><span class="brand-pill">' + badgeText + "</span></div>" +
          labelHtml +
          '<div class="q-teaser-wrap">' +
          (hookText ? '<p class="q-hook-line">' + escapeHtml(hookText) + "</p>" : "") +
          '<p class="q-teaser-lead">' + escapeHtml(teaser.lead) + "</p>" +
          '<p class="q-teaser-blur" aria-hidden="true">' + escapeHtml(teaser.blurredTail) + "</p>" +
          "</div>" +
          '<div class="lock-box">' +
          '<div class="q-teaser-lock-bar">' +
          '<p class="q-lock-copy">' + escapeHtml(lockCopy) + "</p>" +
          '<div class="q-lock-actions">' +
          trialBtnHtml +
          '<a class="btn btn-primary btn-sm" href="' +
          cm5Url +
          '" target="_blank" rel="noopener" data-checkout-tier="CM5" data-checkout-source="question_lock">$5 바이블 전체 열기</a>' +
          proAnchorHtml +
          "</div></div></div></div>" +
          midBridgeHtml
        );
      })
      .join("");
  }

  function getDiaryStats() {
    var sitCounts = {};
    var moodCounts = {};
    var topSit = "";
    var topSitCount = 0;
    var topMood = "";
    var topMoodCount = 0;
    var workedCount = 0;
    var scoped = getScopedDiaryEntries();
    scoped.forEach(function (item) {
      var d = item.entry;
      if (!d) return;
      var s = d.situation || "일반 대화";
      sitCounts[s] = (sitCounts[s] || 0) + 1;
      if (sitCounts[s] > topSitCount) {
        topSitCount = sitCounts[s];
        topSit = s;
      }
      if (d.mood) {
        moodCounts[d.mood] = (moodCounts[d.mood] || 0) + 1;
        if (moodCounts[d.mood] > topMoodCount) {
          topMoodCount = moodCounts[d.mood];
          topMood = d.mood;
        }
      }
      if (d.followUpStatus === "worked") workedCount += 1;
    });
    return { total: scoped.length, topSit: topSit, topSitCount: topSitCount, topMood: topMood, workedCount: workedCount };
  }

  function renderDiaryScopeBar() {
    var activeChild = getActiveChild();
    var childBtn = $("btn-scope-child");
    var allBtn = $("btn-scope-all");
    if (childBtn) {
      childBtn.textContent = "현재 아이(" + (activeChild.name || "아이") + ") 기록만 보기";
      childBtn.classList.toggle("active", diaryScope === "child");
    }
    if (allBtn) {
      allBtn.classList.toggle("active", diaryScope === "all");
    }
  }

  function renderDiaryCloudNudge() {
    var nudge = $("diary-cloud-nudge");
    if (!nudge) return;
    var showNudge = !(cloudAuth && cloudAuth.email) && state.diary.length >= 1;
    nudge.classList.toggle("hidden", !showNudge);
  }

  function renderDiaryDailyPrompt() {
    var txt = $("diary-daily-prompt-text");
    if (!txt || !currentChart || typeof window.ClassicsCoach.getDailyDiaryPrompt !== "function") return;
    var p = window.ClassicsCoach.getDailyDiaryPrompt(currentChart, getKstToday());
    txt.textContent = p.question;
    txt.dataset.starterText = p.starterText || "";
    txt.dataset.suggestedSit = p.suggestedSituation || "";
  }

  function renderMonthlyDiarySummary() {
    var box = $("diary-monthly-summary");
    var titleEl = $("monthly-summary-title");
    var bodyEl = $("monthly-summary-body");
    var proPreview = $("monthly-pro-preview");
    if (!box || !bodyEl) return;
    var scoped = getScopedDiaryEntries();
    if (scoped.length < 2) {
      box.classList.add("hidden");
      if (proPreview) proPreview.classList.add("hidden");
      return;
    }
    var activeChild = getActiveChild();
    var stats = getDiaryStats();
    var thisMonth = getKstToday().slice(0, 7);
    var monthCount = scoped.filter(function (item) {
      return item.entry && String(item.entry.date || "").indexOf(thisMonth) === 0;
    }).length;
    var rate = Math.round((stats.workedCount / scoped.length) * 100);
    if (titleEl) {
      titleEl.textContent = (diaryScope === "all" ? "우리 집 전체" : activeChild.name) + " · 이번 달 기질·감정 리듬 요약";
    }
    bodyEl.textContent =
      "누적 기록 " + scoped.length + "건(이번 달 " + monthCount + "건) · 가장 잦은 상황: " +
      (stats.topSit || "일반 대화") + "(" + stats.topSitCount + "회) · 대본 통함 비율: " +
      rate + "% (" + stats.workedCount + "/" + scoped.length + "건).";
    if (proPreview) {
      proPreview.classList.toggle("hidden", state.tier === "CMPRO");
    }
    box.classList.remove("hidden");
  }

  function renderMemoryLane() {
    var box = $("diary-memory-lane");
    var metaEl = $("memory-lane-meta");
    var scriptEl = $("memory-lane-script");
    if (!box || !metaEl || !scriptEl) return;
    var scoped = getScopedDiaryEntries();
    if (scoped.length < 2) {
      memoryLaneEntry = null;
      box.classList.add("hidden");
      return;
    }
    var candidates = scoped.slice(0, -1).map(function (item) { return item.entry; });
    var picked = null;
    for (var i = 0; i < candidates.length; i += 1) {
      if (candidates[i].followUpStatus === "worked" && candidates[i].feedback && candidates[i].feedback.actionScript) {
        picked = candidates[i];
        break;
      }
    }
    if (!picked) {
      for (var j = 0; j < candidates.length; j += 1) {
        if (candidates[j].feedback && candidates[j].feedback.actionScript) {
          picked = candidates[j];
          break;
        }
      }
    }
    if (!picked) picked = candidates[0];
    if (!picked) {
      memoryLaneEntry = null;
      box.classList.add("hidden");
      return;
    }
    memoryLaneEntry = picked;
    var scriptLine = (picked.feedback && picked.feedback.actionScript) || picked.text || "";
    metaEl.textContent = "예전 기록 다시 보기 · " + (picked.date || "") + (picked.situation ? " (" + picked.situation + ")" : "") + " — 그때 우리 아이에게 통했던 한마디";
    scriptEl.textContent = scriptLine;
    box.classList.remove("hidden");
  }

  function renderDiaryRhythm() {
    var grid = $("rhythm-week-grid");
    var meta = $("rhythm-meta-text");
    var insight = $("diary-pattern-insight");
    if (!grid || !meta) return;

    var week = getKstWeekDays();
    var today = getKstToday();
    var scoped = getScopedDiaryEntries();
    var recordedDates = {};
    scoped.forEach(function (item) {
      var d = item.entry;
      if (d && d.date) recordedDates[d.date] = true;
    });

    var weekHits = 0;
    grid.innerHTML = week
      .map(function (day) {
        var done = Boolean(recordedDates[day.date]);
        if (done) weekHits += 1;
        var isToday = day.date === today;
        return (
          '<div class="rhythm-day-cell' + (done ? " is-done" : "") + (isToday ? " is-today" : "") + '">' +
          "<span>" + day.label + "</span>" +
          "<span>" + (done ? "기록" : "-") + "</span>" +
          "</div>"
        );
      })
      .join("");

    var stats = getDiaryStats();
    var winRate = scoped.length > 0 ? Math.round((stats.workedCount / scoped.length) * 100) : 0;
    meta.textContent = "이번 주 3일 목표 중 " + weekHits + "일 달성 · 누적 마음 기록 " + scoped.length + "통 · 통함률 " + winRate + "%";

    if (insight) {
      if (scoped.length >= 2) {
        var first = scoped[0].entry;
        var last = scoped[scoped.length - 1].entry;
        insight.classList.remove("hidden");
        insight.textContent =
          "패턴 요약 (" + scoped.length + "건 누적): 가장 자주 기록된 갈등은 '" + stats.topSit + "'(" + stats.topSitCount + "회)" +
          (stats.topMood ? ", 주된 마음 온도는 '" + stats.topMood + "'" : "") +
          "입니다. 첫 기록(" + first.date + ")부터 최근(" + last.date + ")까지 아이와의 대화 패턴이 차분히 쌓이고 있습니다.";
      } else {
        insight.classList.add("hidden");
      }
    }
  }

  function updatePwaInstallBtn() {
    var btn = $("btn-pwa-install");
    if (!btn) return;
    btn.classList.toggle("hidden", !(deferredInstallPrompt && state.diary.length >= 1));
  }

  function buildMoodAdjustedParentCheck(baseCheck, mood) {
    if (mood === "지침") {
      return "부모 마음 온도(지침) 케어: 오늘은 완벽한 훈육보다 부모가 먼저 숨 고르기 1분이 우선입니다. · " + baseCheck;
    }
    if (mood === "욱함·자책") {
      return "부모 마음 온도(욱함·자책) 케어: 지금의 자책은 아이를 잘 키우고 싶다는 신호입니다. 내일 딱 한 문장만 톤을 낮춰보세요. · " + baseCheck;
    }
    return baseCheck;
  }

  function setDiaryFollowUp(origIdx, status) {
    var entry = state.diary[origIdx];
    if (!entry) return;
    if (!currentChart) runAnalysis(true);
    entry.followUpStatus = status;
    if (typeof window.ClassicsCoach.buildDiaryFollowUpTip === "function") {
      entry.followUpTip = window.ClassicsCoach.buildDiaryFollowUpTip(currentChart, entry, status);
    }
    saveState();
    renderDiary();
    renderMonthlyDiarySummary();
    renderRevisitContinuityBar();
    if (cloudAuth && cloudAuth.email) syncVaultToCloud(cloudAuth.email, cloudAuth.pin, true);
    showToast("어제 대본 체크인 결과를 반영했습니다.", "success");
  }

  function unlockLockedDiaryEntries() {
    if (state.tier !== "CMPRO" || !Array.isArray(state.diary) || state.diary.length === 0) return 0;
    if (!currentChart) currentChart = window.ManseEngine.calculateChart(readChildInput());
    var unlockedCount = 0;
    for (var i = 0; i < state.diary.length; i += 1) {
      var d = state.diary[i];
      if (!d || !d.coachingLocked) continue;
      var fb = window.ClassicsCoach.coachDiaryEntry(currentChart, currentParentChart, {
        situation: d.situation,
        text: d.text,
        mood: d.mood || "여유 있음",
      });
      fb.parentCheck = buildMoodAdjustedParentCheck(fb.parentCheck, d.mood || "여유 있음");
      d.feedback = fb;
      d.coachingLocked = false;
      unlockedCount += 1;
    }
    if (unlockedCount > 0) saveState();
    return unlockedCount;
  }

  function renderDiary() {
    var freeLeft = Math.max(0, 2 + state.rewardCredits - getCoachedDiaryCount());
    var unlimited = state.tier === "CMPRO";
    $("diary-quota").textContent = unlimited
      ? "패밀리 무제한 프로 이용 중 (무제한 기록 가능)"
      : "남은 무료 객관적 명리 코칭 횟수: " + freeLeft + "회";

    renderDiaryScopeBar();
    renderDiaryDailyPrompt();
    renderDiaryCloudNudge();

    var scopedAll = getScopedDiaryEntries().slice().reverse();
    var lockedTotal = scopedAll.filter(function (item) { return Boolean(item.entry && item.entry.coachingLocked); }).length;
    var batchBar = $("diary-batch-unlock-bar");
    var batchTxt = $("diary-batch-unlock-text");
    if (batchBar) {
      var showBatch = lockedTotal >= 1 && state.tier !== "CMPRO";
      batchBar.classList.toggle("hidden", !showBatch);
      if (showBatch && batchTxt) {
        batchTxt.textContent = "잠긴 일기 메모 " + lockedTotal + "건 한 번에 코칭 해금하기 ($15 패밀리 Pro)";
      }
    }

    var scoped = scopedAll.filter(function (item) {
      if (diaryHistoryFilter === "worked") return item.entry && item.entry.followUpStatus === "worked";
      if (diaryHistoryFilter === "locked") return Boolean(item.entry && item.entry.coachingLocked);
      return true;
    });
    var activeChild = getActiveChild();
    var cmproUrl = buildPolarCheckoutUrl("CMPRO");

    $("diary-history").innerHTML = scoped
      .map(function (item, revIdx) {
        var d = item.entry;
        var origIdx = item.origIdx;
        var childTag = d.childName ? " · " + escapeHtml(d.childName) : "";
        var moodTag = d.mood ? " · 부모 상태: " + escapeHtml(d.mood) : "";
        if (d.coachingLocked) {
          var teaser = typeof window.ClassicsCoach.buildDiaryTeaser === "function"
            ? window.ClassicsCoach.buildDiaryTeaser(currentChart, d)
            : { hookLine: (d.childName || activeChild.name) + " 명리 코칭과 오늘 밤 대본이 준비되어 있습니다.", blurPreview: "패밀리 Pro 해금 시 아이 맞춤 진단과 대화 대본이 즉시 열립니다." };
          return (
            '<div class="diary-entry">' +
            '<div style="font-size:0.78rem;color:var(--muted);">' + escapeHtml(d.date) + " · " + escapeHtml(d.situation) + childTag + moodTag + " · 1줄 메모 저장됨</div>" +
            '<p style="margin:6px 0;"><strong>상황 메모:</strong> ' + escapeHtml(d.text) + "</p>" +
            '<div class="diary-locked-card no-print">' +
            '<div style="flex:1 1 220px;">' +
            '<p class="diary-locked-copy">' + escapeHtml(teaser.hookLine) + "</p>" +
            '<p class="d-teaser-blur" aria-hidden="true">' + escapeHtml(teaser.blurPreview) + "</p>" +
            "</div>" +
            '<a class="btn btn-primary btn-sm" href="' + cmproUrl + '" target="_blank" rel="noopener" data-checkout-tier="CMPRO" data-checkout-source="diary_locked_card">$15 Pro로 일괄 해금하기</a>' +
            "</div></div>"
          );
        }
        var partnerBtnIdAttr = revIdx === 0 ? ' id="btn-diary-copy-partner"' : "";
        var fStatus = d.followUpStatus || "";
        var isPendingCheckin = !fStatus || fStatus === "pending";
        var partnerBtnCls = fStatus === "worked" ? "btn btn-primary btn-sm btn-diary-copy-partner no-print" : "btn btn-sm btn-diary-copy-partner no-print";
        var partnerBtnLabel = fStatus === "worked"
          ? "이 성공 대본을 배우자에게 공유해 오늘 같은 톤 맞추기"
          : "남편/아내에게 오늘 밤 대화 대본 복사하기";
        var followUpTipHtml = d.followUpTip
          ? '<div class="followup-tip-box">' + escapeHtml(d.followUpTip) + "</div>"
          : "";
        return (
          '<div class="diary-entry">' +
          '<div style="font-size:0.78rem;color:var(--muted);">' + escapeHtml(d.date) + " · " + escapeHtml(d.situation) + childTag + moodTag + "</div>" +
          '<p style="margin:6px 0;"><strong>상황:</strong> ' + escapeHtml(d.text) + "</p>" +
          '<p style="margin:6px 0;color:var(--accent);"><strong>객관적 명리 원인:</strong> ' + escapeHtml(d.feedback && d.feedback.diagnosis) + "</p>" +
          '<p style="margin:6px 0;"><strong>오늘 밤 대화 대본:</strong> ' + escapeHtml(d.feedback && d.feedback.actionScript) + "</p>" +
          '<p style="margin:6px 0;font-size:0.84rem;color:var(--text);">' + escapeHtml(d.feedback && d.feedback.parentCheck) + "</p>" +
          '<div class="followup-wrap' + (isPendingCheckin ? " is-pending" : "") + ' no-print">' +
          '<span class="followup-label">어제 밤 대화 대본, 아이에게 통했나요?</span>' +
          '<div class="followup-btn-row">' +
          '<button type="button" class="btn btn-sm followup-btn' + (fStatus === "worked" ? " active" : "") + '" data-followup-idx="' + origIdx + '" data-followup-status="worked">잘 통했어요</button>' +
          '<button type="button" class="btn btn-sm followup-btn' + (fStatus === "resisted" ? " active" : "") + '" data-followup-idx="' + origIdx + '" data-followup-status="resisted">조금 반발했어요</button>' +
          '<button type="button" class="btn btn-sm followup-btn' + (fStatus === "pending" ? " active" : "") + '" data-followup-idx="' + origIdx + '" data-followup-status="pending">아직 못 써봤어요</button>' +
          "</div>" +
          followUpTipHtml +
          "</div>" +
          '<div style="margin-top:8px;"><button type="button"' + partnerBtnIdAttr + ' class="' + partnerBtnCls + '" data-diary-idx="' + origIdx + '">' + partnerBtnLabel + "</button></div>" +
          "</div>"
        );
      })
      .join("");

    renderDiaryRhythm();
    renderMemoryLane();
    renderMonthlyDiarySummary();
    updatePwaInstallBtn();
    renderRevisitContinuityBar();
  }

  function renderUnlockStatus() {
    $("tier-badge").textContent =
      state.tier === "CMPRO" ? "패밀리 Pro 활성" : state.tier === "CM5" ? "15문항 바이블 활성" : "무료 체험판";
  }

  function restorePendingDiaryDraft() {
    if (!state.pendingDiaryDraft || !state.pendingDiaryDraft.text) return;
    var sitEl = $("d-situation");
    var txtEl = $("d-text");
    if (sitEl && state.pendingDiaryDraft.situation) {
      sitEl.value = state.pendingDiaryDraft.situation;
    }
    if (txtEl && !txtEl.value.trim()) {
      txtEl.value = state.pendingDiaryDraft.text;
    }
  }

  function openDiaryUpsellModal(context) {
    var modal = $("diary-upsell-modal");
    if (!modal) return;
    var titleEl = $("diary-upsell-title");
    var dynamicEl = $("diary-upsell-dynamic-copy");
    var shareBtn = $("btn-upsell-share");
    var usedMsg = $("diary-upsell-bonus-used");
    var downsellBtn = $("btn-upsell-bible-downsell");
    var memoOnlyBtn = $("btn-upsell-memo-only");

    var childName = ($("c-name") && $("c-name").value ? $("c-name").value : "우리 아이").trim();
    var stats = getDiaryStats();
    if (titleEl) {
      titleEl.textContent = state.tier === "CM5"
        ? "15문항 바이블은 이미 열려 있습니다"
        : "무료 육아일기 코칭 횟수를 모두 사용했습니다";
    }
    if (dynamicEl) {
      if (state.tier === "CM5") {
        dynamicEl.textContent = "매일 일기 무제한과 둘째·셋째 전환 추가하기 — " + childName + " 기록을 월 구독 없이 $15 패밀리 Pro로 무제한 이어보세요.";
      } else if (context === "multi_child") {
        dynamicEl.textContent = "첫째 · 둘째 · 셋째 아이별 사주와 일기장을 한 계정에서 전환하려면 패밀리 Pro($15)가 필요합니다.";
      } else if (stats.total > 0) {
        dynamicEl.textContent = "지금까지 " + childName + "의 [" + stats.topSit + "] 기록 " + stats.total + "건이 저장되어 있습니다 — 맥락 끊기지 않고 무제한 이어쓰기";
      } else {
        dynamicEl.textContent = childName + "의 첫 육아일기 코칭 맥락이 끊기지 않도록 바로 이어보세요.";
      }
    }

    if (shareBtn && usedMsg) {
      var usedBonus = Boolean(state.diaryBonusGranted);
      shareBtn.classList.toggle("hidden", usedBonus || context === "multi_child");
      usedMsg.classList.toggle("hidden", !usedBonus || context === "multi_child");
    }
    if (downsellBtn) {
      downsellBtn.classList.toggle("hidden", state.tier !== "FREE" || context === "multi_child");
    }
    if (memoOnlyBtn) {
      memoOnlyBtn.classList.toggle("hidden", context === "multi_child");
    }
    renderInAppGuides();
    syncCheckoutLinks();
    modal.classList.remove("hidden");
  }

  function closeDiaryUpsellModal() {
    var modal = $("diary-upsell-modal");
    if (modal) modal.classList.add("hidden");
  }

  function submitDiary(memoOnly) {
    if (!currentChart) runAnalysis(true);
    var unlimited = state.tier === "CMPRO";
    var used = getCoachedDiaryCount();
    var sit = $("d-situation").value;
    var txt = ($("d-text").value || "").trim();
    if (!txt) {
      if (!unlimited && used >= 2 + state.rewardCredits && memoOnly !== true) {
        state.pendingDiaryDraft = { situation: sit, text: txt };
        saveState();
        openDiaryUpsellModal("diary_quota");
        return;
      }
      showToast("오늘 아이와 있었던 상황이나 대화를 한 줄이라도 적어주세요.", "warn");
      return;
    }
    if (!unlimited && used >= 2 + state.rewardCredits && memoOnly !== true) {
      state.pendingDiaryDraft = { situation: sit, text: txt };
      saveState();
      openDiaryUpsellModal("diary_quota");
      return;
    }
    var activeChild = getActiveChild();
    if (memoOnly === true) {
      state.diary.push({
        date: getKstToday(),
        createdAt: Date.now(),
        situation: sit,
        mood: currentDiaryMood,
        childId: activeChild.id,
        childName: activeChild.name,
        text: txt,
        coachingLocked: true,
        feedback: null,
      });
      state.pendingDiaryDraft = null;
      saveState();
      $("d-text").value = "";
      closeDiaryUpsellModal();
      track("tool_run");
      renderDiary();
      renderResultsStatusBar();
      showToast("코칭 없이 오늘 1줄 메모를 저장했습니다. 주간 리듬이 유지됩니다.", "success");
      if (cloudAuth && cloudAuth.email) {
        syncVaultToCloud(cloudAuth.email, cloudAuth.pin, true);
      }
      return;
    }
    var fb = window.ClassicsCoach.coachDiaryEntry(currentChart, currentParentChart, {
      situation: sit,
      text: txt,
      mood: currentDiaryMood,
    });
    fb.parentCheck = buildMoodAdjustedParentCheck(fb.parentCheck, currentDiaryMood);
    state.diary.push({
      date: getKstToday(),
      createdAt: Date.now(),
      situation: sit,
      mood: currentDiaryMood,
      childId: activeChild.id,
      childName: activeChild.name,
      text: txt,
      coachingLocked: false,
      feedback: fb,
    });
    state.pendingDiaryDraft = null;
    saveState();
    $("d-text").value = "";
    track("tool_run");
    renderDiary();
    renderResultsStatusBar();
    showToast("오늘의 명리 일기 코칭이 저장되었습니다.", "success");
    if (cloudAuth && cloudAuth.email) {
      syncVaultToCloud(cloudAuth.email, cloudAuth.pin, true);
    }
  }

  function runDiarySamplePreview() {
    if (!currentChart) runAnalysis(true);
    var box = $("diary-sample-preview");
    if (!box) return;
    var sampleSit = "스마트폰/무기력";
    var sampleMood = "지침";
    var sampleText = "유튜브 끄자고 했더니 아이가 울면서 소리를 질러서 저도 결국 같이 화를 내고 말았어요.";
    var fb = window.ClassicsCoach.coachDiaryEntry(currentChart, currentParentChart, {
      situation: sampleSit,
      text: sampleText,
      mood: sampleMood,
    });
    var parentCheck = buildMoodAdjustedParentCheck(fb.parentCheck, sampleMood);
    var followUpSample = typeof window.ClassicsCoach.buildDiaryFollowUpTip === "function"
      ? window.ClassicsCoach.buildDiaryFollowUpTip(currentChart, { situation: sampleSit }, "worked")
      : "";
    box.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">' +
      '<strong style="color:var(--accent);">1초 예시 체험 (무료 횟수 미차감)</strong>' +
      '<button type="button" class="btn btn-sm" id="btn-close-diary-sample">닫기</button>' +
      "</div>" +
      '<p style="margin:4px 0;"><strong>상황:</strong> ' + escapeHtml(sampleText) + " (" + sampleSit + " · " + sampleMood + ")</p>" +
      '<p style="margin:4px 0;color:var(--accent);"><strong>객관적 명리 원인:</strong> ' + escapeHtml(fb.diagnosis) + "</p>" +
      '<p style="margin:4px 0;"><strong>오늘 밤 대화 대본:</strong> ' + escapeHtml(fb.actionScript) + "</p>" +
      '<p style="margin:4px 0 6px;font-size:0.8rem;color:var(--muted);">' + escapeHtml(parentCheck) + "</p>" +
      '<div class="followup-wrap">' +
      '<button type="button" class="btn btn-sm" id="btn-sample-followup">어제 대본 체크인 미리보기</button>' +
      '<p id="sample-followup-out" class="followup-tip-box hidden" style="margin-bottom:0;">' + escapeHtml(followUpSample) + "</p>" +
      "</div>";
    box.classList.remove("hidden");
    var closeBtn = $("btn-close-diary-sample");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () { box.classList.add("hidden"); });
    }
    var sfBtn = $("btn-sample-followup");
    if (sfBtn) {
      sfBtn.addEventListener("click", function () {
        if ($("sample-followup-out")) $("sample-followup-out").classList.remove("hidden");
      });
    }
    track("tool_run");
  }

  function downloadRoutineIcs() {
    var todayCompact = getKstToday().replace(/-/g, "");
    var icsLines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ChildMyungri//NightRoutine//KO",
      "BEGIN:VEVENT",
      "UID:childmyungri-2130@automintlabs",
      "DTSTAMP:" + todayCompact + "T120000Z",
      "DTSTART;TZID=Asia/Seoul:" + todayCompact + "T213000",
      "DURATION:PT10M",
      "RRULE:FREQ=DAILY",
      "SUMMARY:아이기질 명리연구소 · 오늘 밤 10초 육아일기",
      "DESCRIPTION:오늘 아이의 행동 1줄과 내 기분 온도를 남기고 내일 대화 대본을 받아보세요.",
      "BEGIN:VALARM",
      "TRIGGER:-PT15M",
      "ACTION:DISPLAY",
      "DESCRIPTION:15분 뒤 밤 9시 30분 10초 육아일기 시간입니다.",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
    ];
    var blob = new Blob([icsLines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "childmyungri_night_routine.ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    track("tool_run");
    showToast("매일 밤 9시 30분 캘린더 알림 파일(.ics)을 저장했습니다.", "success");
  }

  function clearSponsorPreview() {
    if (sponsorTimerId) {
      clearInterval(sponsorTimerId);
      sponsorTimerId = null;
    }
    var preview = $("reward-sponsor-preview");
    var confirmBtn = $("btn-reward-sponsor-confirm");
    if (preview) preview.classList.add("hidden");
    if (confirmBtn) {
      confirmBtn.disabled = true;
      confirmBtn.textContent = "팁 내용을 확인해 주세요 (3초 남음)";
    }
  }

  function startSponsorPreview() {
    clearSponsorPreview();
    var y = currentChart && currentChart.yongsin ? currentChart.yongsin : { yongsinEl: "목", yongsin: "목(木)" };
    var tipMap = {
      목: "식물 가꾸기·15분 산책·선택권 주기로 아이의 성장 에너지를 열어주세요.",
      화: "작은 무대·발표·밝은 칭찬 리액션으로 아이의 표현력을 긍정적으로 발산시켜 주세요.",
      토: "매일 같은 취침·식사 루틴과 손으로 만드는 활동으로 정서적 안정감을 채워주세요.",
      금: "명확한 1가지 약속과 깔끔한 정리 습관으로 아이의 기준과 성취감을 잡아주세요.",
      수: "조용한 대화 시간·수영·사색 놀이로 과열된 감정을 차분히 식혀주세요.",
    };
    var titleEl = $("reward-sponsor-title");
    var bodyEl = $("reward-sponsor-body");
    var preview = $("reward-sponsor-preview");
    var confirmBtn = $("btn-reward-sponsor-confirm");
    if (titleEl) titleEl.textContent = "오늘의 기질 맞춤 팁 — " + y.yongsinEl + " 기운 균형 잡기";
    if (bodyEl) bodyEl.textContent = tipMap[y.yongsinEl] || tipMap["목"];
    if (preview) preview.classList.remove("hidden");
    if (!confirmBtn) return;

    var remaining = 3;
    confirmBtn.disabled = true;
    confirmBtn.textContent = "팁 내용을 확인해 주세요 (" + remaining + "초 남음)";
    sponsorTimerId = setInterval(function () {
      remaining -= 1;
      if (remaining > 0) {
        confirmBtn.textContent = "팁 내용을 확인해 주세요 (" + remaining + "초 남음)";
      } else {
        clearInterval(sponsorTimerId);
        sponsorTimerId = null;
        confirmBtn.disabled = false;
        confirmBtn.textContent = "확인 완료 · 무료 열람권 받기";
      }
    }, 1000);
  }

  function closeRewardModal() {
    clearSponsorPreview();
    var modal = $("reward-modal");
    if (modal) modal.classList.add("hidden");
  }

  window.__openRewardModal = function (target) {
    if (target === "diary") {
      if (state.diaryBonusGranted) {
        showToast("무료 보너스 체험(+1회)을 이미 사용하셨습니다.", "warn");
        return false;
      }
    } else {
      var qId = Number(target);
      if (!canUseDailyQuestionReward(qId)) {
        if (REWARD_ELIGIBLE_Q.indexOf(qId) === -1) {
          showToast("이 문항은 바이블 패스 또는 패밀리 Pro 전용 문항입니다.", "warn");
        } else {
          showToast("오늘의 무료 1문항 체험 횟수를 이미 사용했습니다. 내일 다시 이용하거나 전체 패스를 확인해 보세요.", "warn");
        }
        return false;
      }
    }
    clearSponsorPreview();
    $("reward-modal").dataset.target = String(target);
    $("reward-modal").classList.remove("hidden");
    return true;
  };

  function grantReward(reason, explicitTarget) {
    var target = String(explicitTarget || $("reward-modal").dataset.target || "");
    if (target === "diary") {
      if (state.diaryBonusGranted) {
        showToast("무료 보너스 체험(+1회)을 이미 사용하셨습니다.", "warn");
        closeRewardModal();
        return false;
      }
      state.rewardCredits = Number(state.rewardCredits || 0) + 1;
      state.diaryBonusGranted = true;
    } else if (target) {
      var qId = Number(target);
      if (!canUseDailyQuestionReward(qId)) {
        showToast("오늘의 무료 1문항 체험 제한에 도달했거나 유료 전용 문항입니다.", "warn");
        closeRewardModal();
        return false;
      }
      state.unlockedQ[String(qId)] = true;
      state.dailyRewardDate = getKstToday();
      state.dailyRewardCount = 1;
      recentlyRewardedQ = qId;
    } else {
      return false;
    }
    saveState();
    if (reason === "share") {
      track("share_click");
    }
    track("reward_unlock");
    closeRewardModal();
    closeDiaryUpsellModal();
    renderQuestions();
    renderDiary();
    renderResultsStatusBar();
    renderUnlockPanelState();
    restorePendingDiaryDraft();
    syncCheckoutLinks();
    if (cloudAuth && cloudAuth.email) {
      syncVaultToCloud(cloudAuth.email, cloudAuth.pin, true);
    }
    return true;
  }

  function performVerifiedShare(targetOverride) {
    var shareUrl = window.location.href.split("?")[0];
    var text =
      "5대 명리 고전으로 아이 기질과 부모 궁합, 육아일기 객관 피드백까지 보는 무료 연구소: " + shareUrl;
    if (navigator.share) {
      navigator
        .share({ title: "아이기질 명리연구소", text: text, url: shareUrl })
        .then(function () {
          if (grantReward("share", targetOverride)) {
            showToast("공유가 확인되어 무료 체험 열람권이 적용되었습니다.", "success");
          }
        })
        .catch(function () {});
      return;
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          if (grantReward("share", targetOverride)) {
            showToast("공유 링크가 복사되었습니다! 무료 체험 열람권이 적용되었습니다.", "success");
          }
        })
        .catch(function () {
          showToast("공유 확인에 실패했습니다. 아래 기질 팁 3초 확인을 이용해 주세요.", "warn");
        });
      return;
    }
    showToast("이 브라우저에서는 자동 공유 확인이 지원되지 않습니다. 기질 팁 3초 확인을 이용해 주세요.", "warn");
    if (targetOverride === "diary") {
      closeDiaryUpsellModal();
      window.__openRewardModal("diary");
    }
  }

  function copyPartnerDiaryScript(idx) {
    var entry = state.diary[idx];
    if (!entry || !entry.feedback) return;
    var childLabel = entry.childName || "아이";
    var shareText =
      "[아이기질 명리연구소 · 오늘 밤 대화 대본]\n" +
      "- 아이/상황: " + childLabel + " · " + entry.situation + "\n" +
      "- 오늘 밤 한마디: " + entry.feedback.actionScript + "\n" +
      "- 핵심 원인: " + entry.feedback.diagnosis;
    track("share_click");
    if (navigator.share) {
      navigator.share({ title: "오늘 밤 육아 대화 대본", text: shareText }).catch(function () {});
      showToast("배우자에게 공유 창을 열었습니다.", "success");
      return;
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard
        .writeText(shareText)
        .then(function () {
          showToast("배우자에게 보낼 오늘 밤 대화 대본이 복사되었습니다.", "success");
        })
        .catch(function () {
          showToast("복사 권한이 제한되어 있습니다. 텍스트를 직접 선택해 복사해 주세요.", "warn");
        });
      return;
    }
    showToast("이 브라우저에서는 자동 복사가 지원되지 않습니다.", "warn");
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
    showToast("육아일기 백업(.json)을 저장했습니다.", "success");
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
        state = mergeVaultState(state, { diary: items });
        saveState();
        renderDiary();
        renderResultsStatusBar();
        showToast("육아일기 백업(" + items.length + "건)을 성공적으로 불러왔습니다.", "success");
      } catch (_) {
        showToast("올바른 아이기질 명리연구소 백업(.json) 파일이 아닙니다.", "warn");
      }
      e.target.value = "";
    };
    reader.readAsText(file, "utf-8");
  }

  function isWaitingCheckoutReturn() {
    if (!state.pendingCheckoutTier) return false;
    if (state.pendingCheckoutTier === "CMPRO") return state.tier !== "CMPRO";
    if (state.pendingCheckoutTier === "CM5") return state.tier === "FREE";
    return false;
  }

  function renderCheckoutReturnBanner() {
    var banner = $("checkout-return-banner");
    if (!banner) return;
    var printBtn = $("btn-return-print-pdf");
    var textEl = $("checkout-return-text");
    if (lastAutoUnlockedByUrl && state.tier !== "FREE") {
      banner.classList.remove("hidden");
      if (textEl) {
        textEl.textContent = "결제 확인이 완료되어 15문항이 바로 열렸습니다 — 지금 A4 PDF 인쇄하기";
      }
      if (printBtn) printBtn.classList.remove("hidden");
      return;
    }
    if (printBtn) printBtn.classList.add("hidden");
    var waiting = isWaitingCheckoutReturn();
    banner.classList.toggle("hidden", !waiting);
    if (!waiting) return;
    if (textEl) {
      textEl.textContent = state.pendingCheckoutTier === "CMPRO"
        ? "$15 패밀리 Pro 결제를 마치셨나요? 영수증이나 이메일의 CMPRO-... 구매 확인 코드를 아래에 붙여넣으면 1초 만에 열립니다."
        : "$5 바이블 패스 결제를 마치셨나요? 영수증이나 이메일의 CM5-... 구매 확인 코드를 아래에 붙여넣으면 1초 만에 열립니다.";
    }
  }

  function checkCheckoutReturn() {
    if (!isWaitingCheckoutReturn()) {
      renderCheckoutReturnBanner();
      return;
    }
    renderCheckoutReturnBanner();
    var panel = $("unlock-panel");
    var input = $("license-input");
    if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
    if (input) input.focus();
  }

  function openBiblePreviewModal(chartArg) {
    var chart = chartArg || currentChart;
    if (!chart) {
      runAnalysis(true);
      chart = currentChart;
    }
    var modal = $("bible-preview-modal");
    var sheet = $("bible-preview-sheet");
    if (!modal || !sheet || !chart) return;

    var childName = ($("c-name") && $("c-name").value ? $("c-name").value : "우리 아이").trim();
    var birthStr = chart.input ? (chart.input.year + "." + pad2(chart.input.month) + "." + pad2(chart.input.day)) : "";
    var daeunStart = chart.daeun && chart.daeun[0] ? chart.daeun[0].startAge : (chart.daeunStartAge || 3);
    var qs = window.ClassicsCoach.buildFifteenQuestions(chart);
    var tocRows = qs
      .map(function (q) {
        var open = isQUnlocked(q);
        var summary = Q_VALUE_LABELS[q.id] || "5대 고전 타고난 기질·양육 핵심 처방";
        return (
          "<tr>" +
          "<td>Q" + q.id + "</td>" +
          "<td><strong>" + escapeHtml(q.title.replace(/^Q\d+\.\s*/, "")) + "</strong><br /><span style=\"color:var(--muted);\">" + escapeHtml(summary) + "</span></td>" +
          "<td>" + (open ? "무료 공개" : "바이블 전체 공개") + "</td>" +
          "</tr>"
        );
      })
      .join("");
    var daeunStrip = (chart.daeun || [])
      .slice(0, 9)
      .map(function (d) {
        return '<span class="a4-daeun-chip">' + d.startAge + "~" + d.endAge + "세: " + escapeHtml(d.ko) + "</span>";
      })
      .join("");

    sheet.innerHTML =
      '<div class="a4-cover-block">' +
      '<div style="font-size:0.75rem;color:var(--accent);font-weight:700;">아이기질 명리연구소 · A4 평생 소장 바이블 미리보기</div>' +
      '<h4 style="margin:4px 0;">' + escapeHtml(childName) + " · 5대 고전 15문항 바이블</h4>" +
      '<div style="font-size:0.8rem;color:var(--muted);">양력 ' + escapeHtml(birthStr) + " · 일간 " + escapeHtml(chart.dayMaster.ko + "(" + chart.dayMaster.hanja + ")") + " · 균형 열쇠 " + escapeHtml(chart.yongsin.yongsin) + " · " + daeunStart + "세 대운 시작</div>" +
      "</div>" +
      '<table class="a4-toc-table"><thead><tr><th>문항</th><th>제목 · 핵심 요약</th><th>열람 상태</th></tr></thead><tbody>' +
      tocRows +
      "</tbody></table>" +
      '<div style="font-size:0.78rem;font-weight:700;margin-bottom:6px;">90세 대운 10년 흐름 타임라인</div>' +
      '<div class="a4-daeun-strip">' + daeunStrip + "</div>";

    var m5 = $("modal-polar-5");
    var m15 = $("modal-polar-15");
    if (m5) {
      m5.href = buildPolarCheckoutUrl("CM5");
      m5.classList.toggle("hidden", state.tier !== "FREE");
    }
    if (m15) {
      m15.href = buildPolarCheckoutUrl("CMPRO");
      m15.classList.toggle("hidden", state.tier === "CMPRO");
    }
    modal.classList.remove("hidden");
  }

  function closeBiblePreviewModal() {
    var modal = $("bible-preview-modal");
    if (modal) modal.classList.add("hidden");
  }

  function shareCoParentCheckout() {
    var restoreUrl = buildStateRestoreUrl();
    var uParts = restoreUrl.split("?");
    var uParams = new URLSearchParams(uParts[1] || "");
    var email = getValidCheckoutEmail();
    if (email) uParams.set("email_prefill", email);
    var finalQs = uParams.toString();
    var targetUrl = uParts[0] + (finalQs ? "?" + finalQs : "") + "#unlock-panel";
    var childName = ($("c-name") && $("c-name").value ? $("c-name").value : "우리 아이").trim();
    var dmText = currentChart && currentChart.dayMaster
      ? currentChart.dayMaster.ko + "(" + currentChart.dayMaster.hanja + ") 기질"
      : "맞춤 기질";
    var msg =
      "[아이기질 명리연구소] " + childName + " (" + dmText + ") 결과 및 1회 결제 안내\n" +
      "- 월 구독 없이 1회 결제: $5(15문항 바이블) / $15(패밀리 일기 무제한 Pro)\n" +
      "- 바로 보기 & 결제: " + targetUrl;
    track("share_click");
    if (navigator.share) {
      navigator.share({ title: childName + " 아이기질 결과 · 결제 공유", text: msg, url: targetUrl }).catch(function () {});
      showToast("배우자에게 보낼 공유 창을 열었습니다.", "success");
      return targetUrl;
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(msg).then(function () {
        showToast("남편·아내에게 보낼 아이 결과 + 결제 링크를 복사했습니다.", "success");
      }).catch(function () {});
    }
    return targetUrl;
  }

  function consumeCheckoutReturnParams() {
    var searchStr = (window.location && window.location.search) || "";
    var hashStr = (window.location && window.location.hash) || "";
    var params = new URLSearchParams(searchStr);
    var hashMatch = hashStr.match(/license=([^&]+)/i);
    var rawKey = (
      params.get("license_key") ||
      params.get("key") ||
      params.get("cm_key") ||
      (hashMatch ? decodeURIComponent(hashMatch[1]) : "")
    ).trim();
    var checkoutId = (params.get("checkout_id") || "").trim();

    if (rawKey || checkoutId) {
      ["license_key", "key", "cm_key", "checkout_id"].forEach(function (k) { params.delete(k); });
      var cleanQs = params.toString();
      var baseHref = (window.location && window.location.href ? window.location.href : "").split("?")[0].split("#")[0];
      var cleanHash = hashMatch ? "" : (hashStr || "");
      var cleanUrl = baseHref + (cleanQs ? "?" + cleanQs : "") + cleanHash;
      if (window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, "", cleanUrl);
      }
    }

    if (rawKey) {
      if ($("license-input")) $("license-input").value = rawKey;
      if ($("unlock-panel") && $("unlock-panel").scrollIntoView) {
        $("unlock-panel").scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return applyLicenseKey(true);
    }
    if (checkoutId) {
      state.pendingCheckoutTier = state.pendingCheckoutTier || "CM5";
      saveState();
      renderCheckoutReturnBanner();
      if ($("unlock-panel") && $("unlock-panel").scrollIntoView) {
        $("unlock-panel").scrollIntoView({ behavior: "smooth", block: "start" });
      }
      if ($("btn-paste-license") && $("btn-paste-license").focus) $("btn-paste-license").focus();
      showToast("결제 확인 후 복귀하셨습니다. 이메일 확인 코드를 붙여넣어 주세요.", "info");
    }
    return null;
  }

  function applyLicenseKey(isAutoReturn) {
    var key = ($("license-input").value || "").trim();
    if (!key || key.length < 6) {
      showToast("결제 후 받은 구매 확인 코드(CM5-... 또는 CMPRO-...)를 입력해 주세요.", "warn");
      return Promise.resolve(false);
    }
    if (typeof fetch !== "function") return Promise.resolve(false);
    var btn = $("btn-license-apply");
    btn.disabled = true;
    btn.textContent = "확인 중...";

    return fetch("https://api.polar.sh/v1/customer-portal/license-keys/validate", {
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
        var unlockedMessage = "";
        if (benefitId === POLAR_CMPRO_BENEFIT_ID || upperKey.indexOf("CMPRO") === 0) {
          state.tier = "CMPRO";
          unlockedMessage = "확인 완료! 패밀리 무제한 Pro가 즉시 열렸습니다.";
        } else if (benefitId === POLAR_CM5_BENEFIT_ID || upperKey.indexOf("CM5") === 0 || lk.status === "granted") {
          if (state.tier !== "CMPRO") state.tier = "CM5";
          unlockedMessage =
            state.tier === "CMPRO"
              ? "패밀리 무제한 Pro가 이미 활성화되어 있습니다."
              : "확인 완료! 15문항 바이블 & PDF 패스가 즉시 열렸습니다.";
        }
        if (isAutoReturn === true) {
          lastAutoUnlockedByUrl = true;
          unlockedMessage = "결제 확인이 완료되어 15문항이 바로 열렸습니다 — 지금 A4 PDF 인쇄하기";
        }
        state.licenseKey = key;
        state.pendingCheckoutTier = "";
        if (state.tier === "CMPRO") {
          unlockLockedDiaryEntries();
        }
        saveState();
        renderCheckoutReturnBanner();
        closeDiaryUpsellModal();
        closeBiblePreviewModal();
        renderChildSwitcher();
        renderQuestions();
        renderDiary();
        renderUnlockStatus();
        renderResultsStatusBar();
        renderUnlockPanelState();
        renderInAppGuides();
        updateStickyOfferBar();
        restorePendingDiaryDraft();
        if (cloudAuth && cloudAuth.email) {
          syncVaultToCloud(cloudAuth.email, cloudAuth.pin, true);
        }
        showToast(unlockedMessage, "success");
        return true;
      })
      .catch(function () {
        showToast("유효하지 않거나 만료된 구매 확인 코드입니다. 결제 영수증에 적힌 코드를 정확히 입력해 주세요.", "warn");
        return false;
      })
      .finally(function () {
        btn.disabled = false;
        btn.textContent = "구매 확인 코드 적용하기";
      });
  }

  function pasteAndApplyLicenseKey() {
    var input = $("license-input");
    if (!navigator.clipboard || typeof navigator.clipboard.readText !== "function") {
      if (input) input.focus();
      showToast("아래 입력칸을 길게 눌러 복사한 CM5-/CMPRO- 코드를 붙여넣어 주세요.", "warn");
      return Promise.resolve(false);
    }
    return navigator.clipboard.readText()
      .then(function (clipText) {
        var m = String(clipText || "").match(/\b(CM5|CMPRO)-[A-Z0-9-]+\b/i);
        if (!m) {
          if (input) input.focus();
          showToast("클립보드에서 CM5- 또는 CMPRO- 코드를 찾지 못했습니다. 영수증 코드를 먼저 복사해 주세요.", "warn");
          return false;
        }
        if (input) input.value = m[0].toUpperCase();
        applyLicenseKey();
        return true;
      })
      .catch(function () {
        if (input) input.focus();
        showToast("클립보드 접근이 제한되어 아래 입력칸에 직접 붙여넣어 주세요.", "warn");
        return false;
      });
  }

  function updateStickyOfferBar() {
    var bar = $("sticky-offer-bar");
    var txtEl = $("sticky-offer-text");
    var linkEl = $("sticky-offer-link");
    var resultsEl = $("results-area");
    if (!bar || !txtEl || !linkEl) return;
    var resultsShown = Boolean(resultsEl && !resultsEl.classList.contains("hidden"));
    var shouldShow = resultsShown && state.tier !== "CMPRO" && !isUnlockPanelVisible;
    bar.classList.toggle("hidden", !shouldShow);
    if (!shouldShow) return;

    var lockedCount = 12;
    if (currentChart && window.ClassicsCoach) {
      lockedCount = window.ClassicsCoach.buildFifteenQuestions(currentChart).filter(function (q) { return !isQUnlocked(q); }).length;
    }
    if (state.tier === "CM5") {
      txtEl.textContent = "매일 육아일기 무제한 + 다자녀 3명 전환";
      linkEl.textContent = "패밀리 Pro ($15)";
      linkEl.setAttribute("data-checkout-tier", "CMPRO");
      linkEl.href = buildPolarCheckoutUrl("CMPRO");
    } else {
      txtEl.textContent = "잠긴 " + lockedCount + "개 처방 + PDF 지금 열기";
      linkEl.textContent = "지금 열기 ($5~)";
      linkEl.setAttribute("data-checkout-tier", "CM5");
      linkEl.href = buildPolarCheckoutUrl("CM5");
    }
  }

  function initStickyOfferBar() {
    var panel = $("unlock-panel");
    if (!panel || typeof IntersectionObserver !== "function") {
      updateStickyOfferBar();
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      if (entries && entries[0]) {
        isUnlockPanelVisible = Boolean(entries[0].isIntersecting);
        updateStickyOfferBar();
      }
    }, { threshold: 0.05 });
    obs.observe(panel);
  }

  function switchTab(tabId) {
    var panels = ["tab-classics", "tab-match", "tab-questions", "tab-diary"];
    panels.forEach(function (id) {
      if ($(id)) $(id).classList.toggle("hidden", id !== tabId);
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
    } else if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () {
        showToast("공유 링크가 복사되었습니다!", "success");
      }).catch(function () {});
    }
  }

  window.__buildPolarCheckoutUrl = buildPolarCheckoutUrl;
  window.__mergeVaultState = mergeVaultState;
  window.__showToast = showToast;
  window.__detectInAppBrowser = detectInAppBrowser;
  window.__buildQuestionHook = buildQuestionHook;
  window.__getScopedDiaryEntries = getScopedDiaryEntries;
  window.__pasteAndApplyLicenseKey = pasteAndApplyLicenseKey;
  window.__buildStateRestoreUrl = buildStateRestoreUrl;
  window.__syncEmailInputs = syncEmailInputs;
  window.__setDiaryFollowUp = setDiaryFollowUp;
  window.__openBiblePreviewModal = openBiblePreviewModal;
  window.__consumeCheckoutReturnParams = consumeCheckoutReturnParams;
  window.__shareCoParentCheckout = shareCoParentCheckout;
  window.__hasLocalAheadDiff = hasLocalAheadDiff;
  window.__renderShortsWelcomeBar = renderShortsWelcomeBar;
  window.__renderMemoryLane = renderMemoryLane;
  window.__syncVaultOnStartup = syncVaultOnStartup;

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

    document.querySelectorAll(".preset-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyPresetScenario(btn.getAttribute("data-preset"), true);
      });
    });
    if ($("btn-preset-to-form")) {
      $("btn-preset-to-form").addEventListener("click", function () {
        markToolRunFromEntry();
        var target = $("c-birthdate") || $("analyze-form");
        if (target && target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", block: "center" });
        if ($("c-birthdate") && $("c-birthdate").focus) $("c-birthdate").focus();
        showToast("아이의 생년월일을 고르고 정밀 분석 실행을 눌러주세요.", "info");
      });
    }
    if ($("btn-preset-share")) {
      $("btn-preset-share").addEventListener("click", shareCurrentPreset);
    }
    if ($("btn-welcome-sample-run")) {
      $("btn-welcome-sample-run").addEventListener("click", function () {
        applySample("fire_girl");
        markToolRunFromEntry();
        var ra = $("results-area");
        if (ra && ra.scrollIntoView) ra.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    if ($("btn-welcome-to-form")) {
      $("btn-welcome-to-form").addEventListener("click", function () {
        markToolRunFromEntry();
        var target = $("c-birthdate") || $("analyze-form");
        if (target && target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", block: "center" });
        if ($("c-birthdate") && $("c-birthdate").focus) $("c-birthdate").focus();
      });
    }
    if ($("yt-shorts-welcome-chips")) {
      $("yt-shorts-welcome-chips").addEventListener("click", function (e) {
        var btn = e.target && e.target.closest ? e.target.closest("[data-welcome-preset]") : null;
        if (!btn) return;
        var slug = btn.getAttribute("data-welcome-preset");
        if (!slug) return;
        applyPresetScenario(slug, true);
        var box = $("preset-preview-box");
        if (box && box.scrollIntoView) box.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }

    if ($("child-tabs-list")) {
      $("child-tabs-list").addEventListener("click", function (e) {
        var btn = e.target && e.target.closest ? e.target.closest("[data-child-id]") : null;
        if (!btn) return;
        switchChildProfile(btn.getAttribute("data-child-id"));
      });
    }
    if ($("btn-add-child")) $("btn-add-child").addEventListener("click", addChildProfile);
    if ($("btn-remove-child")) $("btn-remove-child").addEventListener("click", removeCurrentChildProfile);

    $("btn-sample-1").addEventListener("click", function () { applySample("fire_girl"); });
    $("btn-sample-2").addEventListener("click", function () { applySample("metal_boy"); });
    $("btn-sample-3").addEventListener("click", function () { applySample("water_kid"); });
    $("btn-analyze").addEventListener("click", function () { runAnalysis(false); });
    $("btn-diary-submit").addEventListener("click", submitDiary);
    $("btn-diary-export").addEventListener("click", exportDiary);
    $("diary-import-file").addEventListener("change", importDiary);
    if ($("btn-diary-sample")) $("btn-diary-sample").addEventListener("click", runDiarySamplePreview);
    if ($("btn-diary-ics")) $("btn-diary-ics").addEventListener("click", downloadRoutineIcs);
    if ($("btn-pwa-install")) {
      $("btn-pwa-install").addEventListener("click", function () {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        deferredInstallPrompt = null;
        updatePwaInstallBtn();
      });
    }
    if ($("diary-history")) {
      $("diary-history").addEventListener("click", function (e) {
        var followBtn = e.target && e.target.closest ? e.target.closest("[data-followup-status]") : null;
        if (followBtn) {
          var fIdx = Number(followBtn.getAttribute("data-followup-idx"));
          var fStatus = followBtn.getAttribute("data-followup-status") || "pending";
          if (!isNaN(fIdx)) setDiaryFollowUp(fIdx, fStatus);
          return;
        }
        var btn = e.target && e.target.closest ? e.target.closest(".btn-diary-copy-partner") : null;
        if (!btn) return;
        var idx = Number(btn.getAttribute("data-diary-idx"));
        if (!isNaN(idx)) copyPartnerDiaryScript(idx);
      });
    }
    if ($("diary-scope-bar")) {
      $("diary-scope-bar").addEventListener("click", function (e) {
        var btn = e.target && e.target.closest ? e.target.closest("[data-diary-scope]") : null;
        if (!btn) return;
        diaryScope = btn.getAttribute("data-diary-scope") === "all" ? "all" : "child";
        renderDiary();
      });
    }
    if ($("btn-use-daily-prompt")) {
      $("btn-use-daily-prompt").addEventListener("click", function () {
        var txtEl = $("diary-daily-prompt-text");
        if (!txtEl) return;
        var sit = txtEl.dataset && txtEl.dataset.suggestedSit;
        var starter = txtEl.dataset && txtEl.dataset.starterText;
        if (sit && $("d-situation")) $("d-situation").value = sit;
        if ($("d-text")) {
          if (starter && !$("d-text").value.trim()) $("d-text").value = starter;
          $("d-text").focus();
        }
      });
    }
    if ($("btn-nudge-cloud-focus")) {
      $("btn-nudge-cloud-focus").addEventListener("click", function () {
        var card = $("cloud-vault-card");
        if (card && card.scrollIntoView) card.scrollIntoView({ behavior: "smooth", block: "center" });
        if ($("cloud-email") && $("cloud-email").focus) $("cloud-email").focus();
      });
    }
    if ($("btn-toggle-pin")) {
      $("btn-toggle-pin").addEventListener("click", function () {
        var pinEl = $("cloud-pin");
        var btn = $("btn-toggle-pin");
        if (!pinEl || !btn) return;
        var isHidden = pinEl.type === "password";
        pinEl.type = isHidden ? "text" : "password";
        btn.textContent = isHidden ? "숨기기" : "번호 보기";
        btn.setAttribute("aria-pressed", isHidden ? "true" : "false");
      });
    }
    if ($("btn-monthly-print")) {
      $("btn-monthly-print").addEventListener("click", function () { window.print(); });
    }

    document.querySelectorAll("#diary-quick-chips .quick-chip-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-quick-chip");
        var cfg = QUICK_DIARY_CHIPS[key];
        if (!cfg) return;
        document.querySelectorAll("#diary-quick-chips .quick-chip-btn").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        if ($("d-situation")) $("d-situation").value = cfg.situation;
        if ($("d-text")) {
          $("d-text").value = cfg.draft;
          $("d-text").focus();
        }
      });
    });

    document.querySelectorAll("#d-mood .seg-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentDiaryMood = btn.getAttribute("data-mood") || "여유 있음";
        document.querySelectorAll("#d-mood .seg-btn").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
      });
    });

    if ($("diary-history-filters")) {
      $("diary-history-filters").addEventListener("click", function (e) {
        var btn = e.target && e.target.closest ? e.target.closest("[data-diary-filter]") : null;
        if (!btn) return;
        diaryHistoryFilter = btn.getAttribute("data-diary-filter") || "all";
        document.querySelectorAll(".diary-filter-btn").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderDiary();
      });
    }
    if ($("btn-memory-reuse")) {
      $("btn-memory-reuse").addEventListener("click", function () {
        if (!memoryLaneEntry) return;
        if ($("d-situation") && memoryLaneEntry.situation) $("d-situation").value = memoryLaneEntry.situation;
        var reuseTxt = memoryLaneEntry.text || (memoryLaneEntry.feedback && memoryLaneEntry.feedback.actionScript) || "";
        if ($("d-text")) {
          $("d-text").value = reuseTxt;
          $("d-text").focus();
        }
        showToast("예전 기록을 오늘 일기 입력창에 불러왔습니다.", "info");
      });
    }
    if ($("btn-memory-share-partner")) {
      $("btn-memory-share-partner").addEventListener("click", function () {
        if (!memoryLaneEntry) return;
        var scriptText = (memoryLaneEntry.feedback && memoryLaneEntry.feedback.actionScript) || memoryLaneEntry.text || "";
        if (!scriptText) return;
        track("share_click");
        var shareMsg = "[아이기질 명리연구소 · 통했던 대본 다시 공유]\n- 상황: " + (memoryLaneEntry.situation || "") + "\n- 통했던 한마디: " + scriptText;
        if (navigator.share) {
          navigator.share({ title: "우리 아이에게 통했던 대화 대본", text: shareMsg }).catch(function () {});
        } else if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard.writeText(shareMsg).then(function () {
            showToast("성공 대본을 배우자에게 보낼 수 있게 복사했습니다.", "success");
          }).catch(function () {});
        }
      });
    }
    if ($("btn-quick-cloud-login")) {
      $("btn-quick-cloud-login").addEventListener("click", function () {
        cloudFormExpanded = true;
        renderCloudStatus();
        switchTab("tab-diary");
        var card = $("cloud-vault-card");
        if (card && card.scrollIntoView) card.scrollIntoView({ behavior: "smooth", block: "center" });
        if ($("cloud-email") && $("cloud-email").focus) $("cloud-email").focus();
      });
    }
    if ($("btn-cloud-sync-now")) {
      $("btn-cloud-sync-now").addEventListener("click", function () {
        if (cloudAuth && cloudAuth.email && cloudAuth.pin) {
          syncVaultToCloud(cloudAuth.email, cloudAuth.pin, false);
        }
      });
    }
    if ($("btn-cloud-expand")) {
      $("btn-cloud-expand").addEventListener("click", function () {
        cloudFormExpanded = !cloudFormExpanded;
        renderCloudStatus();
        if (cloudFormExpanded && $("cloud-email") && $("cloud-email").focus) $("cloud-email").focus();
      });
    }
    if ($("btn-bible-preview")) {
      $("btn-bible-preview").addEventListener("click", function () { openBiblePreviewModal(currentChart); });
    }
    if ($("btn-bible-preview-close")) {
      $("btn-bible-preview-close").addEventListener("click", closeBiblePreviewModal);
    }
    if ($("bible-preview-modal")) {
      $("bible-preview-modal").addEventListener("click", function (e) {
        if (e.target === $("bible-preview-modal")) closeBiblePreviewModal();
      });
    }
    if ($("btn-coparent-pay-share")) {
      $("btn-coparent-pay-share").addEventListener("click", shareCoParentCheckout);
    }
    if ($("btn-modal-coparent-share")) {
      $("btn-modal-coparent-share").addEventListener("click", shareCoParentCheckout);
    }
    if ($("btn-return-print-pdf")) {
      $("btn-return-print-pdf").addEventListener("click", function () { window.print(); });
    }
    $("btn-license-apply").addEventListener("click", function () { applyLicenseKey(false); });
    if ($("btn-paste-license")) {
      $("btn-paste-license").addEventListener("click", pasteAndApplyLicenseKey);
    }
    if ($("btn-upsell-memo-only")) {
      $("btn-upsell-memo-only").addEventListener("click", function () { submitDiary(true); });
    }
    if ($("btn-open-external-browser")) {
      $("btn-open-external-browser").addEventListener("click", openExternalBrowserFromInApp);
    }
    if ($("btn-copy-checkout-url")) {
      $("btn-copy-checkout-url").addEventListener("click", function () { copyCheckoutUrlOnly(); });
    }
    if ($("btn-modal-open-external")) {
      $("btn-modal-open-external").addEventListener("click", openExternalBrowserFromInApp);
    }
    if ($("btn-modal-copy-checkout")) {
      $("btn-modal-copy-checkout").addEventListener("click", function () { copyCheckoutUrlOnly("CMPRO"); });
    }
    $("btn-share-top").addEventListener("click", shareTool);
    $("btn-reward-share").addEventListener("click", function () { performVerifiedShare(); });
    $("btn-reward-sponsor").addEventListener("click", startSponsorPreview);
    $("btn-reward-sponsor-confirm").addEventListener("click", function () {
      if (!$("btn-reward-sponsor-confirm").disabled) grantReward("sponsor");
    });
    $("btn-reward-close").addEventListener("click", closeRewardModal);
    $("btn-print").addEventListener("click", function () { window.print(); });
    if ($("cloud-email")) {
      $("cloud-email").addEventListener("input", function () { syncEmailInputs($("cloud-email").value, "cloud-email"); });
      $("cloud-email").addEventListener("change", function () { syncEmailInputs($("cloud-email").value, "cloud-email"); });
    }
    if ($("checkout-email-prefill")) {
      $("checkout-email-prefill").addEventListener("input", function () { syncEmailInputs($("checkout-email-prefill").value, "checkout-email-prefill"); });
      $("checkout-email-prefill").addEventListener("change", function () { syncEmailInputs($("checkout-email-prefill").value, "checkout-email-prefill"); });
    }

    if ($("btn-jump-unlock")) {
      $("btn-jump-unlock").addEventListener("click", function () {
        var panel = $("unlock-panel");
        if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    if ($("btn-revisit-diary")) {
      $("btn-revisit-diary").addEventListener("click", function () {
        switchTab("tab-diary");
        var pendingEl = typeof document.querySelector === "function" ? document.querySelector(".followup-wrap.is-pending") : null;
        if (pendingEl) {
          if (pendingEl.scrollIntoView) pendingEl.scrollIntoView({ behavior: "smooth", block: "center" });
          if (pendingEl.classList) pendingEl.classList.add("is-highlighted");
          return;
        }
        var dt = $("d-text");
        if (dt) {
          dt.scrollIntoView({ behavior: "smooth", block: "center" });
          dt.focus();
        }
      });
    }
    if ($("btn-classics-match")) {
      $("btn-classics-match").addEventListener("click", function () {
        switchTab("tab-match");
        var ra = $("results-area");
        if (ra) ra.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    if ($("btn-classics-questions")) {
      $("btn-classics-questions").addEventListener("click", function () {
        switchTab("tab-questions");
        var ra = $("results-area");
        if (ra) ra.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    if ($("btn-bridge-questions")) {
      $("btn-bridge-questions").addEventListener("click", function () {
        switchTab("tab-questions");
        var ra = $("results-area");
        if (ra) ra.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    if ($("btn-bridge-diary")) {
      $("btn-bridge-diary").addEventListener("click", function () {
        switchTab("tab-diary");
        var dt = $("d-text");
        if (dt) {
          dt.scrollIntoView({ behavior: "smooth", block: "center" });
          dt.focus();
        }
      });
    }
    if ($("btn-upsell-share")) {
      $("btn-upsell-share").addEventListener("click", function () {
        if (state.diaryBonusGranted) {
          showToast("무료 보너스 체험(+1회)을 이미 사용하셨습니다.", "warn");
          return;
        }
        performVerifiedShare("diary");
      });
    }
    if ($("btn-upsell-have-code")) {
      $("btn-upsell-have-code").addEventListener("click", function () {
        closeDiaryUpsellModal();
        var panel = $("unlock-panel");
        var input = $("license-input");
        if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
        if (input) input.focus();
      });
    }
    if ($("btn-upsell-close")) {
      $("btn-upsell-close").addEventListener("click", closeDiaryUpsellModal);
    }
    document.body.addEventListener("click", function (e) {
      var previewTrigger = e.target && e.target.closest ? e.target.closest(".btn-bible-preview-trigger") : null;
      if (previewTrigger && previewTrigger.id !== "btn-bible-preview") {
        openBiblePreviewModal(currentChart);
        return;
      }
      var el = e.target && e.target.closest ? e.target.closest("[data-checkout-tier]") : null;
      if (!el) return;
      e.stopPropagation();
      var tier = el.getAttribute("data-checkout-tier") || "CM5";
      if (el.tagName === "A") {
        el.href = buildPolarCheckoutUrl(tier);
      }
      track("checkout_click");
      state.pendingCheckoutTier = tier;
      saveState();
      renderCheckoutReturnBanner();
    });
    window.addEventListener("focus", checkCheckoutReturn);
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible") checkCheckoutReturn();
    });
    window.addEventListener("beforeinstallprompt", function (e) {
      if (e && e.preventDefault) e.preventDefault();
      deferredInstallPrompt = e;
      updatePwaInstallBtn();
    });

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
        if ($("cloud-status-msg")) {
          $("cloud-status-msg").textContent = "클라우드 연동을 해제했습니다. (이 기기 기록은 유지됩니다)";
        }
        showToast("클라우드 연동을 해제했습니다.", "info");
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

    var hasCloudAuth = Boolean(cloudAuth && cloudAuth.email && cloudAuth.pin);
    var hasLocalUserState = Boolean(
      (state.children && state.children.length > 0) ||
      state.diary.length > 0 ||
      state.tier !== "FREE"
    );

    if (hasCloudAuth || hasLocalUserState) {
      if (state.tier === "CMPRO") {
        unlockLockedDiaryEntries();
      }
      if (state.children && state.children.length > 0) {
        loadChildIntoForm(getActiveChild());
      }
      if (state.parentProfile) {
        loadParentIntoForm(state.parentProfile);
      }
      runAnalysis(true);
      if (hasCloudAuth) {
        syncVaultOnStartup();
      }
    } else {
      applySample("fire_girl");
    }

    restorePendingDiaryDraft();
    renderCheckoutReturnBanner();
    renderInAppGuides();
    initStickyOfferBar();
    syncCheckoutLinks();

    try {
      var params = new URLSearchParams(window.location.search);
      var srcParam = (params.get("src") || params.get("utm_source") || "").trim();
      var utmSource = (params.get("utm_source") || "").trim();
      if (srcParam) {
        try {
          if (window.sessionStorage) window.sessionStorage.setItem(ATTRIBUTION_KEY, srcParam);
        } catch (_) {}
        try {
          if (window.localStorage) window.localStorage.setItem(ATTRIBUTION_KEY, srcParam);
        } catch (_) {}
      }

      var emailPrefillParam = (params.get("email_prefill") || "").trim();
      if (emailPrefillParam) {
        syncEmailInputs(emailPrefillParam, "");
      }

      var qYear = Number(params.get("year") || 0);
      var seasonParam = (params.get("season") || "").trim().toLowerCase();
      var guideTopicParam = (params.get("guide_topic") || "").trim();
      var qMonth = Number(params.get("month") || 0);
      var qDay = Number(params.get("day") || 0);
      var qHour = params.get("hour");
      var qMin = params.get("min");
      var qName = (params.get("c_name") || "").trim();
      var qGender = (params.get("gender") || "").trim();
      var qDraft = (params.get("d_draft") || "").trim();

      var needsReanalysis = false;
      if (qName && $("c-name")) { $("c-name").value = qName; needsReanalysis = true; }
      if (qGender === "M" || qGender === "F") { syncGenderUi(qGender); needsReanalysis = true; }
      if (qYear >= 2005 && qYear <= 2027) {
        $("c-year").value = qYear;
        needsReanalysis = true;
      }
      if (SEASON_DEFAULT_MD[seasonParam] && !(qMonth >= 1 && qMonth <= 12)) {
        $("c-month").value = SEASON_DEFAULT_MD[seasonParam].month;
        $("c-day").value = SEASON_DEFAULT_MD[seasonParam].day;
        needsReanalysis = true;
      }
      if (qMonth >= 1 && qMonth <= 12) { $("c-month").value = qMonth; needsReanalysis = true; }
      if (qDay >= 1 && qDay <= 31) { $("c-day").value = qDay; needsReanalysis = true; }
      if (qHour !== null && qHour !== "" && !isNaN(Number(qHour))) { $("c-hour").value = Number(qHour); needsReanalysis = true; }
      if (qMin !== null && qMin !== "" && !isNaN(Number(qMin))) { $("c-min").value = Number(qMin); needsReanalysis = true; }
      if (qDraft && $("d-text") && !$("d-text").value.trim()) { $("d-text").value = qDraft; }

      if (qYear >= 2005 && qYear <= 2027 || seasonParam || guideTopicParam) {
        activeGuideContext = {
          year: qYear >= 2005 && qYear <= 2027 ? qYear : Number($("c-year").value || 2019),
          season: SEASON_DEFAULT_MD[seasonParam] ? seasonParam : "spring",
          guideTopic: guideTopicParam || "",
        };
      }

      var presetParam = (params.get("preset") || "").trim();
      if (presetParam && PRESET_SCENARIOS[presetParam]) {
        applyPresetScenario(presetParam, false);
      }
      renderShortsWelcomeBar(srcParam, presetParam, utmSource);

      if (needsReanalysis) {
        syncDateFromYmd("c");
        runAnalysis(true);
      } else if (activeGuideContext) {
        renderRevisitContinuityBar();
        renderGuideTopicSpotlight();
        renderUnlockPanelState();
        renderQuestions();
      }
      var tabParam = params.get("tab");
      if (tabParam === "match" || utmSource === "yt_shorts") {
        switchTab("tab-match");
      } else if (tabParam === "questions") {
        switchTab("tab-questions");
      } else if (tabParam === "diary") {
        switchTab("tab-diary");
      } else if (tabParam === "unlock" || (window.location && window.location.hash === "#unlock-panel")) {
        var panelEl = $("unlock-panel");
        var licInput = $("license-input");
        if (panelEl) panelEl.scrollIntoView({ behavior: "smooth", block: "start" });
        if (licInput) licInput.focus();
      }
      consumeCheckoutReturnParams();
    } catch (_) {}

    (function mountDualAdSlot() {
      var cfg = window.AUTOMINT_AD_CONFIG || {};
      var slot = $("automint-ad-slot");
      if (!slot) return;
      if (cfg.kakaoUnitId) {
        slot.classList.remove("hidden");
        slot.innerHTML =
          '<div style="font-size:0.75rem;color:var(--muted);margin-bottom:6px;">AD · 추천 육아 정보</div>' +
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
