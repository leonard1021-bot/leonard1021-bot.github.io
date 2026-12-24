/* SideB TapeLetter Interactive Studio & Listening Room Application */
(function () {
  "use strict";

  var TE = window.TapeEngine;
  var STORAGE_LANG = "sidebtapeletter_lang_v1";
  var STORAGE_REWARD = "sidebtapeletter_reward_v1";
  var STORAGE_PASS = "sidebtapeletter_pass_v1";
  var STORAGE_VAULT = "sidebtapeletter_vault_v1";

  var I18N = {
    ko: {
      brand_title: "SideB 테이프레터",
      brand_pill: "A/B면 음악 편지 · 실물 J-카드 인쇄",
      nav_compose: "테이프 만들기",
      nav_circle: "마니또 릴레이",
      nav_print: "스토리·J-카드 인쇄",
      pass_free: "무료 이용 중",
      pass_starter: "✓ Starter ($5)",
      pass_circle: "✓ Circle Pro ($15)",
      btn_pass_open: "패스 잠금해제",
      hero_eyebrow: "회원가입 0% · 서버 저장 0% · 아날로그 카세트 감성 아지트",
      hero_title: "좋아하는 노래와 속마음을 카세트 A면에 담아 보내면, 상대가 B면에 답장 곡을 채워 돌려주는 감성 테이프 편지",
      hero_subtitle: "회원가입도, 상대방 앱 설치도 필요 없습니다. 링크 하나로 30초 미리듣기와 편지를 나누고, 원하면 실물 카세트 케이스 종이까지 1:1로 인쇄하세요.",
      sample_bar_label: "직접 만들기 전에 1초 만에 바로 들어보기:",
      btn_sample_1: "🌧️ 비 오는 새벽, 장거리 연인에게 보내는 Side A (1초 체험)",
      btn_sample_2: "☕ 지친 친구에게 건네는 30분 위로 테이프 & B면 답장 예시",
      btn_sample_3: "🎁 연말 소모임 '올해의 위로곡' 6인 마니또 릴레이 미리보기",
      privacy_badge: "🔒 회원가입·서버 저장 0% — 내가 고른 노래와 속마음 편지는 외부 서버에 남지 않고 오직 이 링크 안에만 담깁니다",
      btn_seal_side_a: "📼 A면 편지 테이프 링크 만들기",
      btn_seal_roundtrip: "💌 A+B면 완성 답장 테이프 링크 만들기",
      btn_start_sideb_reply: "🔄 B면 채워서 답장 테이프 보내기",
      btn_back_to_studio: "✏️ 나도 새 테이프 편지 쓰기",
      btn_download_story_png: "📸 9:16 인스타·카톡 스토리 카드 저장",
      btn_print_jcard: "🖨️ 실물 카세트 케이스(J-카드) 1:1 인쇄",
      btn_deck_prev: "⏮ 이전 곡",
      btn_deck_next: "⏭ 다음 곡",
      btn_deck_play: "▶ 30초 미리듣기 재생",
      btn_deck_pause: "⏸ 일시정지",
      btn_flip_to_b: "🔄 B면으로 뒤집기",
      btn_flip_to_a: "🔄 A면으로 뒤집기",
      ambience_off: "🌧️ 배경음: 끔",
      ambience_tape: "📼 배경음: 테이프 소리",
      ambience_rain: "🌧️ 배경음: 창밖 빗소리",
      ambience_both: "🎧 배경음: 테이프 + 빗소리",
      builder_a: "Side A 테이프 편지 꾸미기",
      builder_b: "Side B 답장 테이프 채우기",
      badge_side_a: "SIDE A 작성 중",
      badge_side_b: "SIDE B 답장 작성 중",
      side_a_preserved: "✓ A면 편지 보존됨 — 이제 빈 B면에 답장 곡과 메모를 채워 보세요!",
      lbl_tape_title: "카세트 제목",
      lbl_cassette_spec: "테이프 길이 규격",
      lbl_sender_name: "보내는 사람 닉네임",
      lbl_recipient_name: "받는 사람 닉네임",
      lbl_tape_quote: "테이프 한 줄 인사 (커버 & 스토리 카드 문구)",
      lbl_shell_theme: "카세트 셸 & J-카드 빈티지 테마 (12종)",
      search_heading: "1. 노래 & 30초 미리듣기 검색",
      search_helper: "아티스트나 곡 제목을 검색해 30초 미리듣기가 담긴 곡을 카세트에 담으세요.",
      btn_track_search: "🔍 노래 찾기",
      lbl_ref_url: "참고 링크 함께 기억하기 (선택 · 삭제되어도 선곡 정보는 링크 안에 안전하게 남아요)",
      tracks_heading: "2. 담은 곡 & 라이너 노트 편지 쓰기",
      tracks_helper: "빈 페이지가 막막할 땐 각 곡의 질문 카드를 눌러 한두 줄만 적어 보세요.",
      lock_heading: "3. 봉인 옵션 (선택)",
      btn_lock_open: "🔓 바로 열기",
      btn_lock_time: "⏳ 특정 날짜·시간에 열기",
      btn_lock_quiz: "🔑 비밀 질문으로 잠그기",
      lbl_unlock_datetime: "열릴 날짜와 시간",
      lbl_quiz_question: "우리만 아는 비밀 질문",
      lbl_quiz_answer: "비밀번호 정답",
      share_tray_title: "🎉 나만의 카세트 편지 링크가 준비되었어요!",
      btn_copy_tape_link: "🔗 편지 링크 복사하기",
      btn_native_share_tape: "📲 카톡·메신저로 바로 보내기",
      btn_save_to_vault: "💾 내 기기 안심 서랍 저장",
      gauge_title: "실물 테이프 녹음 시간 게이지",
      lbl_track_gaps: "곡 사이 2초 무음 간격 포함",
      gauge_safe: "실물 테이프 녹음 시 앞부분 무음 여유 시간 (7초) 포함 · 여유롭게 녹음 가능 · 남은 시간 {rem}",
      gauge_tight: "테이프 한 면에 딱 맞게 찼어요 · 남은 시간 {rem}",
      gauge_over: "{over} 초과! B면으로 넘기거나 C-90으로 넓혀보세요",
      circle_heading: "🎁 우리 모임 1:1 비밀 음악 마니또 매칭기",
      circle_subtitle: "서버 저장 없이 내 브라우저 안에서 나를 제외한 1:1 비밀 음악 마니또 매칭 링크를 즉시 만들어 줍니다.",
      lbl_circle_theme: "모임 테이프 주제",
      lbl_circle_members: "참여자 이름 (쉼표 또는 줄바꿈 구분)",
      btn_run_circle: "🎲 비밀 음악 마니또 링크 뽑기",
      btn_prefill_circle: "👥 6인 모임 예시 채우기",
      export_heading: "📸 9:16 스토리 카드 저장 & 🖨️ 실물 카세트 J-카드 1:1 인쇄",
      export_desc: "내가 고른 곡과 속마음 문장을 9:16 인스타·카톡 스토리 카드 이미지로 저장하거나, 실제 카세트 케이스에 딱 맞는 101.6mm × 103.5mm J-카드를 인쇄할 수 있습니다.",
      reward_title: "🎁 무료로 실물 J-카드 인쇄 & 24인 마니또 열기",
      reward_desc: "9:16 스토리 카드를 친구에게 공유하거나 짧은 스폰서 안내를 확인하면 실물 J-카드 인쇄 PDF와 최대 24인 마니또 매칭이 즉시 무료로 열립니다.",
      btn_unlock_share: "📸 9:16 스토리 카드 공유하고 즉시 무료 열기",
      btn_unlock_offerwall: "🎁 짧은 스폰서 안내 보고 인쇄 PDF·24인 마니또 무료 열기",
      btn_open_pass_gate: "광고 없이 12종 빈티지 테마 & 무제한 J-카드 ($5~)",
      reward_unlocked_text: "✓ 실물 1:1 J-카드 인쇄 PDF 및 최대 24인 마니또 기능이 무료로 열렸습니다!",
      vault_heading: "💾 내 기기 안심 서랍 & 보관함 백업",
      vault_desc: "만든 테이프들을 이 기기 서랍에 모아두고, Pro 패스로 내 기기 보관함 백업 파일을 내려받거나 복원할 수 있습니다.",
      affiliate_heading: "아날로그 편지와 음악을 더 깊게 나누는 추천 큐레이션",
      affiliate_disclosure: "파트너 제휴 안내 · 내 편지와 선곡, 무료 기능에는 어떤 광고·협찬도 반영되지 않습니다.",
      footer_legal: "본 서비스는 지인·연인·모임 간 자발적 링크 공유로 작동하는 비동기 음악 편지 및 카세트 인쇄 도구입니다. 불특정 다수 실시간 랜덤 채팅 기능을 제공하지 않으며, 모든 음악 미리듣기는 공식 iTunes 30초 미리듣기 및 정식 스트리밍(Apple Music·Spotify) 링크로만 연결됩니다(음원 파일 불법 복제·다운로드 미지원).",
      add_track_btn: "+ 추가",
      prompt_cycle_btn: "🎲 질문 카드 바꾸기",
      note_placeholder: "이 곡과 함께 건네고 싶은 마음을 적어보세요...",
      no_tracks_composer: "아직 담긴 곡이 없습니다. 위에서 노래를 검색해 추가해 보세요!",
      deck_waiting: "대기 중 · 30초 미리듣기 준비됨",
      deck_playing: "재생 중 · 30초 미리듣기",
      deck_shimmer: "오프라인 따뜻함 음색 재생 중 (풀트랙 링크로 이어듣기 가능)",
      toast_link_copied: "비밀 편지 링크를 복사했습니다!",
      toast_need_track: "먼저 최소 1곡 이상 담아주세요.",
      toast_theme_locked: "해당 빈티지 테마는 Starter($5) 패스에서 저장·인쇄에 적용됩니다. (미리보기 가능)",
      toast_reward_done: "축하합니다! 실물 1:1 J-카드 인쇄와 최대 24인 마니또 매칭이 열렸습니다.",
      toast_vault_saved: "내 기기 안심 서랍에 테이프를 보관했습니다.",
      toast_pro_needed: "이 기능은 Circle Archive Pro ($15) 패스 전용입니다.",
      toast_circle_min: "최소 2명 이상의 이름을 입력해 주세요.",
      toast_circle_limit: "현재 등급에서는 최대 {max}명까지 매칭할 수 있습니다.",
      pass_empty_err: "패스 번호를 먼저 입력해 주세요.",
      pass_fail_err: "유효하지 않거나 확인할 수 없는 패스 번호입니다. 다시 확인해 주세요.",
      pass_ok_starter: "Starter Keepsake 패스($5)가 잠금 해제되었습니다! 12종 테마와 무제한 J-카드 인쇄가 열렸습니다.",
      pass_ok_circle: "Circle Archive Pro($15)가 잠금 해제되었습니다! 30인 마니또·보관함 백업·녹음 큐시트를 이용하세요.",
      pass_cleared: "이 기기에서 패스가 해제되었습니다.",
      offerwall_wait_tpl: "{sec}초 후 무료 열기 버튼이 활성화됩니다...",
      offerwall_ready: "준비 완료! 지금 무료로 열어보세요.",
      listening_banner_a: "💌 {sender}님이 {recipient}님에게 보낸 Side A 음악 편지입니다.",
      listening_banner_ab: "🎉 {sender}님과 {recipient}님의 A+B면 왕복 카세트 편지가 완성되었어요!",
      unlock_gate_time: "이 편지는 {date} 이후에 열리도록 타임캡슐로 봉인되어 있습니다.",
      unlock_gate_quiz: "보낸 분이 설정한 비밀 질문에 답하면 테이프 편지가 열립니다.",
      quiz_wrong: "비밀번호 정답이 일치하지 않습니다. 다시 시도해 주세요.",
      unlock_gate_title: "🔒 봉인된 카세트 편지가 도착했어요",
      time_lock_badge: "⏳ 타임캡슐 개봉까지 남은 시간",
      btn_unlock_tape: "🔓 편지 봉인 풀기",
      listening_queue_heading: "수록곡 & 라이너 노트 순서",
      btn_upgrade_c90: "C-90으로 바꾸기",
      btn_move_overflow_sideb: "넘치는 곡 B면으로 보내기",
      btn_export_vault: "📦 내 기기 보관함 백업 파일 저장 (Pro)",
      lbl_import_vault: "📥 보관함 백업 불러오기 (Pro)",
      btn_print_boxset: "🖨️ 보관함 멀티 박스셋 일괄 인쇄 (Pro)",
      offerwall_title: "🎁 무료 열람권 — 파트너 스포트라이트",
      btn_close_offerwall: "닫기",
      offerwall_desc: "잠시만 기다려 주시면 실물 1:1 노렐코 J-카드 인쇄 PDF와 최대 24인 비밀 음악 마니또 매칭 기능이 즉시 무료로 열립니다.",
      btn_offerwall_complete: "지금 무료로 열기",
      pass_modal_title: "내 기기에서 패스 번호로 바로 잠금 해제",
      btn_close_pass_modal: "닫기",
      pass_modal_sub: "회원가입·앱 설치 없이 1회 구매로 바로 소장하세요. 결제 후 이메일로 받은 패스 번호를 아래에 붙여넣으면 즉시 적용됩니다.",
      tbl_feat: "혜택",
      tbl_free: "무료 ($0)",
      tbl_starter: "Starter ($5)",
      tbl_pro: "Circle Pro ($15)",
      tbl_r1: "A/B면 릴레이 편지 + 30초 미리듣기 + 6인 마니또",
      tbl_r2: "광고 제거 + 빈티지 12종 테마 + 무제한 1:1 J-카드 PDF",
      tbl_preview: "미리보기",
      tbl_r3: "최대 30인 마니또 + 보관함 백업/복원 + 박스셋 & 녹음 큐시트",
      lbl_pass_code: "이미 패스 번호가 있다면 아래에 입력해 주세요:",
      btn_activate_pass: "패스 번호로 잠금 해제",
      btn_deactivate_pass: "패스 해제",
      btn_buy_starter: "Starter Keepsake 패스 ($5)",
      btn_buy_circle: "Circle Archive Pro ($15)",
      ph_tape_title: "예: 비 오는 밤 너에게 건네는 4곡",
      ph_sender_name: "예: 서연",
      ph_recipient_name: "예: 민재",
      ph_tape_quote: "예: 말로 다 못한 마음을 노래 네 곡에 나눠 담았어.",
      ph_track_search: "예: 아이유 밤편지, Billy Joel Vienna",
      ph_ref_url: "https://open.spotify.com/... 또는 감상 메모 링크 (선택)",
      ph_quiz_question: "예: 우리가 처음 같이 본 영화는?",
      ph_quiz_answer: "비밀번호로 잠긴 1회용 편지 링크 생성",
      ph_unlock_answer: "비밀 질문의 답을 입력하세요",
      ph_circle_members: "민지, 준호, 서연, 현우, 다은, 지훈",
      toast_need_sideb: "먼저 B면에 답장 곡을 최소 1곡 이상 담아주세요.",
      toast_need_quiz: "비밀 질문과 비밀번호 정답을 모두 입력해 주세요.",
      toast_need_time: "타임캡슐이 열릴 날짜와 시간을 선택해 주세요.",
      toast_boxset_empty: "보관함에 저장된 테이프가 없어 현재 테이프로 인쇄합니다."
    },
    en: {
      brand_title: "SideB TapeLetter",
      brand_pill: "A/B Side Music Letter · Printable J-Card",
      nav_compose: "Make Tape",
      nav_circle: "Secret Circle",
      nav_print: "Story & J-Card",
      pass_free: "Free Plan",
      pass_starter: "✓ Starter ($5)",
      pass_circle: "✓ Circle Pro ($15)",
      btn_pass_open: "Unlock Pass",
      hero_eyebrow: "Zero Sign-Up · Zero Server Storage · Analog Cassette Shelter",
      hero_title: "Send Your Story in a Side A Mixtape Letter—Your Friend Fills Side B to Reply",
      hero_subtitle: "Zero login and zero app install. Share 30-second song previews and liner notes via one private link—plus print a true 1:1 Norelco cassette J-card.",
      sample_bar_label: "Hear & flip a real tape letter in 1 second:",
      btn_sample_1: "🌧️ Rainy Dawn Long-Distance Lover Side A (1s Try)",
      btn_sample_2: "☕ Burnout Bestie 30-Min Comfort Tape + Side B Reply",
      btn_sample_3: "🎁 Year-End Circle 6-Person Music Secret Santa Preview",
      privacy_badge: "🔒 Zero Sign-Up · Zero Server Storage — Your chosen songs and heartfelt letter never touch any server; they live strictly inside your private link.",
      btn_seal_side_a: "📼 Seal Side A Tape Link",
      btn_seal_roundtrip: "💌 Seal Completed A+B Reply Tape Link",
      btn_start_sideb_reply: "🔄 Fill Side B & Send Reply Tape",
      btn_back_to_studio: "✏️ Compose a New Tape Letter",
      btn_download_story_png: "📸 Save 9:16 Story Card PNG",
      btn_print_jcard: "🖨️ Print 1:1 Cassette J-Card PDF",
      btn_deck_prev: "⏮ Prev",
      btn_deck_next: "⏭ Next",
      btn_deck_play: "▶ Play 30s Preview",
      btn_deck_pause: "⏸ Pause",
      btn_flip_to_b: "🔄 Flip to Side B",
      btn_flip_to_a: "🔄 Flip to Side A",
      ambience_off: "🌧️ Ambience: Off",
      ambience_tape: "📼 Ambience: Tape Whir",
      ambience_rain: "🌧️ Ambience: Rainy Window",
      ambience_both: "🎧 Ambience: Tape + Rain",
      builder_a: "Compose Side A Mixtape Letter",
      builder_b: "Fill Side B Reply Tracks",
      badge_side_a: "EDITING SIDE A",
      badge_side_b: "EDITING SIDE B REPLY",
      side_a_preserved: "✓ Side A Letter Preserved — Now add your reply songs & notes to Side B!",
      lbl_tape_title: "Mixtape Title",
      lbl_cassette_spec: "Cassette Length Spec",
      lbl_sender_name: "From (Your Name)",
      lbl_recipient_name: "To (Recipient Name)",
      lbl_tape_quote: "Cover One-Liner (for J-Card & Story Card)",
      lbl_shell_theme: "Vintage Cassette Shell & J-Card Themes (12)",
      search_heading: "1. Search Songs & 30s Previews",
      search_helper: "Search by song or artist to pack verified 30-second previews into your cassette.",
      btn_track_search: "🔍 Search Songs",
      lbl_ref_url: "Optional Reference Link (Song notes & previews stay preserved inside your link)",
      tracks_heading: "2. Tracklist & Liner Note Letter",
      tracks_helper: "Stuck on a blank page? Tap the prompt switcher on any track for inspiration.",
      lock_heading: "3. Sealing Options (Optional)",
      btn_lock_open: "🔓 Open Immediately",
      btn_lock_time: "⏳ Time-Capsule Date",
      btn_lock_quiz: "🔑 Secret Question Lock",
      lbl_unlock_datetime: "Unlock Date & Time",
      lbl_quiz_question: "Secret Question Only You Two Know",
      lbl_quiz_answer: "Passcode Answer",
      share_tray_title: "🎉 Your Private Cassette Letter Link is Ready!",
      btn_copy_tape_link: "🔗 Copy Tape Link",
      btn_native_share_tape: "📲 Share via Messenger",
      btn_save_to_vault: "💾 Save Privately on Your Device",
      gauge_title: "Physical Tape Running Time Gauge",
      lbl_track_gaps: "Include 2s silent gap between tracks",
      gauge_safe: "Includes Blank Intro Leader Buffer (7s before music starts) · Plenty of room · {rem} left",
      gauge_tight: "Snug cassette fit · {rem} remaining on this side",
      gauge_over: "{over} over! Move a song to Side B or switch to C-90",
      circle_heading: "🎁 1-on-1 Secret Music Match for Circles",
      circle_subtitle: "Creates private 1-on-1 secret music match links (never pairs with self) 100% locally in your browser.",
      lbl_circle_theme: "Circle Mixtape Theme",
      lbl_circle_members: "Participants (comma or newline separated)",
      btn_run_circle: "🎲 Generate Secret Music Matches",
      btn_prefill_circle: "👥 Load 6-Person Example",
      export_heading: "📸 9:16 Story Card PNG & 🖨️ 1:1 Norelco J-Card Print",
      export_desc: "Save a crisp 9:16 Story Card Image or print a true 101.6mm × 103.5mm Norelco cassette J-card.",
      reward_title: "🎁 Unlock 1:1 J-Card Print & 24-Person Circle Free",
      reward_desc: "Share your 9:16 Story Card or view a brief sponsor note to unlock printable A4 J-cards and up to 24-person Secret Circle matching free.",
      btn_unlock_share: "📸 Share 9:16 Story Card to Unlock Free",
      btn_unlock_offerwall: "🎁 View Short Sponsor Note to Unlock Free",
      btn_open_pass_gate: "Ad-Free + 12 Vintage Themes ($5+)",
      reward_unlocked_text: "✓ 1:1 Printable J-Card & up to 24-person Secret Music Match are now unlocked!",
      vault_heading: "💾 Saved Privately on Your Device & Vault Backup",
      vault_desc: "Keep favorite tapes on this device and export/restore your My Device Tape Vault Backup File with Pro.",
      affiliate_heading: "Curated Full-Track & Analog Keepsake Partners",
      affiliate_disclosure: "Partner Links · Our tape letters and free features never accept paid placements or sponsorships.",
      footer_legal: "SideB TapeLetter is an asynchronous music-letter and cassette J-card print studio shared strictly via user-initiated links. It provides zero unauthenticated random chat with strangers, and all previews use official iTunes 30-second streams plus official Apple Music / Spotify links (no MP3 ripping or downloads).",
      add_track_btn: "+ Add",
      prompt_cycle_btn: "🎲 Switch Prompt",
      note_placeholder: "Write 2-3 honest lines about why this song reminded you of them...",
      no_tracks_composer: "No tracks on this side yet. Search above to drop your first song!",
      deck_waiting: "Ready · 30s Preview Loaded",
      deck_playing: "Playing · 30s Official Preview",
      deck_shimmer: "Warm Offline Tone Playing (Full track available via partner link)",
      toast_link_copied: "Private tape link copied to clipboard!",
      toast_need_track: "Please add at least 1 song first.",
      toast_theme_locked: "Vintage theme saves & prints with Starter Pass ($5). Previewing live now!",
      toast_reward_done: "Unlocked! 1:1 J-Card PDF printing and 24-person Secret Match are ready.",
      toast_vault_saved: "Saved privately on your device.",
      toast_pro_needed: "Available exclusively in Circle Archive Pro ($15).",
      toast_circle_min: "Please enter at least 2 participant names.",
      toast_circle_limit: "Current plan allows up to {max} participants.",
      pass_empty_err: "Please paste your pass code first.",
      pass_fail_err: "Could not verify that pass code. Please check for typos.",
      pass_ok_starter: "Starter Keepsake Pass ($5) unlocked! All 12 themes and unlimited J-Card printing are ready.",
      pass_ok_circle: "Circle Archive Pro ($15) unlocked! 30-person matching, vault backup, and recording cue sheets are ready.",
      pass_cleared: "Pass removed from this device.",
      offerwall_wait_tpl: "Free unlock ready in {sec}s...",
      offerwall_ready: "Ready! Tap below to unlock free.",
      listening_banner_a: "💌 Side A Mixtape Letter from {sender} to {recipient}.",
      listening_banner_ab: "🎉 Completed A+B Round-Trip Cassette between {sender} and {recipient}!",
      unlock_gate_time: "This tape is time-locked until {date}.",
      unlock_gate_quiz: "Answer the sender's secret question to unseal this cassette letter.",
      quiz_wrong: "That answer didn't match. Please try again.",
      unlock_gate_title: "🔒 Sealed Cassette Letter Arrived",
      time_lock_badge: "⏳ Time-Capsule Countdown",
      btn_unlock_tape: "🔓 Unseal Tape Letter",
      listening_queue_heading: "Tracklist & Liner Note Order",
      btn_upgrade_c90: "Switch to C-90",
      btn_move_overflow_sideb: "Move Overflow Song to Side B",
      btn_export_vault: "📦 Save Device Vault Backup (Pro)",
      lbl_import_vault: "📥 Restore Vault Backup (Pro)",
      btn_print_boxset: "🖨️ Print Multi-Tape Boxset (Pro)",
      offerwall_title: "🎁 Free Unlock — Partner Spotlight",
      btn_close_offerwall: "Close",
      offerwall_desc: "Wait a brief moment to unlock 1:1 printable Norelco J-cards and up to 24-person Secret Music Match free.",
      btn_offerwall_complete: "Unlock Free Now",
      pass_modal_title: "Unlock Instantly on Your Device with Pass Code",
      btn_close_pass_modal: "Close",
      pass_modal_sub: "One-time purchase with zero sign-up or installation. Paste the pass code from your email below to unlock right away.",
      tbl_feat: "Benefit",
      tbl_free: "Free ($0)",
      tbl_starter: "Starter ($5)",
      tbl_pro: "Circle Pro ($15)",
      tbl_r1: "A/B Side Relay + 30s Previews + 6-Person Circle",
      tbl_r2: "Ad-Free + 12 Vintage Themes + Unlimited 1:1 J-Card PDF",
      tbl_preview: "Preview",
      tbl_r3: "Up to 30-Person Circle + Vault Backup + Boxset & Cue Sheet",
      lbl_pass_code: "Already have a pass code? Paste it below:",
      btn_activate_pass: "Unlock with Pass Code",
      btn_deactivate_pass: "Remove Pass",
      btn_buy_starter: "Starter Keepsake Pass ($5)",
      btn_buy_circle: "Circle Archive Pro ($15)",
      ph_tape_title: "e.g., Four Songs for a Rainy Night",
      ph_sender_name: "e.g., Seoyeon",
      ph_recipient_name: "e.g., Minjae",
      ph_tape_quote: "e.g., Packed everything I couldn't say into four songs.",
      ph_track_search: "e.g., Billy Joel Vienna, Corinne Bailey Rae",
      ph_ref_url: "https://open.spotify.com/... or memory note link (optional)",
      ph_quiz_question: "e.g., What was the first movie we watched together?",
      ph_quiz_answer: "Creates a locked private tape link",
      ph_unlock_answer: "Enter the secret answer",
      ph_circle_members: "Emma, Liam, Noah, Olivia, Maya, Lucas",
      toast_need_sideb: "Please add at least 1 reply song on Side B first.",
      toast_need_quiz: "Please enter both a secret question and passcode answer.",
      toast_need_time: "Please select a future unlock date and time.",
      toast_boxset_empty: "No saved tapes in drawer yet; printing your current tape."
    }
  };

  var state = {
    lang: "ko",
    config: {},
    samplesData: null,
    prompts: [],
    tape: TE.normalizeTape({
      title: "비 오는 새벽, 장거리 연인에게 보내는 Side A",
      sender: "서연",
      recipient: "민재",
      quote: "시차 16시간 너머로, 오늘 밤 네 창문 앞에도 같은 비가 내렸으면.",
      cassetteSpec: "C-46",
      shellTheme: "retro_cream",
      ambience: "off",
      includeTrackGaps: false,
      sideA: [],
      sideB: []
    }),
    activeSide: "A",
    composerSide: "A",
    currentTrackIndex: 0,
    isPlaying: false,
    ambienceMode: "off",
    lockMode: "open",
    searchResults: [],
    rewardUnlocked: false,
    passInfo: null,
    vaultTapes: [],
    listeningMode: false,
    sideALockedForReply: false,
    pendingLockedToken: "",
    pendingTimeLockedTape: null,
    timeLockTimer: null,
    audioCtx: null,
    ambienceNodes: null,
    shimmerTimer: null
  };

  function $(id) {
    return document.getElementById(id);
  }

  function t(key) {
    var dict = I18N[state.lang] || I18N.ko;
    return dict[key] || I18N.ko[key] || key;
  }

  function trackEvent(eventType, meta) {
    try {
      if (window.AutoMintTelemetry && typeof window.AutoMintTelemetry.track === "function") {
        window.AutoMintTelemetry.track(eventType, meta || {});
      }
    } catch (_e) {}
  }

  function safeReadStorage(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_e) {
      return fallback;
    }
  }

  function safeWriteStorage(key, val) {
    try {
      window.localStorage.setItem(key, JSON.stringify(val));
    } catch (_e) {}
  }

  function safeExternalUrl(url, fallback) {
    var u = String(url || "").trim();
    if (u.indexOf("https://") === 0 || u.indexOf("http://") === 0) return u;
    return fallback || "https://polar.sh/";
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = $("toast-banner");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.hidden = true;
    }, 3200);
  }

  function copyTextSafe(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        fallbackCopy(text);
      });
    }
    fallbackCopy(text);
    return Promise.resolve();
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (_e) {}
    document.body.removeChild(ta);
  }

  function resolveInitialLanguage(embeddedLang) {
    var params = new URLSearchParams(window.location.search || "");
    var qLang = params.get("lang");
    if (qLang === "ko" || qLang === "en") return qLang;
    var path = (window.location.pathname || "").toLowerCase();
    if (path.indexOf("/en/") !== -1) return "en";
    if (path.indexOf("/ko/") !== -1) return "ko";
    if (embeddedLang === "ko" || embeddedLang === "en") return embeddedLang;
    try {
      var saved = window.localStorage.getItem(STORAGE_LANG);
      if (saved === "ko" || saved === "en") return saved;
    } catch (_e) {}
    var nav = (navigator.language || "").toLowerCase();
    return nav.indexOf("ko") === 0 ? "ko" : "en";
  }

  function hasStarterOrPro() {
    return Boolean(state.passInfo && (state.passInfo.tier === "starter" || state.passInfo.tier === "circle"));
  }

  function hasPro() {
    return Boolean(state.passInfo && state.passInfo.tier === "circle");
  }

  function isPrintUnlocked() {
    return Boolean(state.rewardUnlocked || hasStarterOrPro());
  }

  function getCircleMaxMembers() {
    if (hasPro()) return 30;
    if (isPrintUnlocked()) return 24;
    return 6;
  }

  /* WebAudio Procedural Ambience (Tape Whir & Rainy Window) + Warm Shimmer Fallback */
  function ensureAudioCtx() {
    if (state.audioCtx) {
      if (state.audioCtx.state === "suspended") {
        state.audioCtx.resume().catch(function () {});
      }
      return state.audioCtx;
    }
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    state.audioCtx = new Ctx();
    return state.audioCtx;
  }

  function stopAmbienceAudio() {
    if (state.ambienceNodes) {
      try {
        state.ambienceNodes.source.stop();
        state.ambienceNodes.master.disconnect();
      } catch (_e) {}
      state.ambienceNodes = null;
    }
  }

  function startAmbienceAudio(mode) {
    stopAmbienceAudio();
    if (mode === "off") return;
    var ctx = ensureAudioCtx();
    if (!ctx) return;

    var bufLen = ctx.sampleRate * 2;
    var buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    var ch = buf.getChannelData(0);
    var lastOut = 0;
    for (var i = 0; i < bufLen; i += 1) {
      var white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.03 * white) / 1.03;
      ch[i] = mode === "tape" ? white * 0.25 : lastOut * 2.2;
    }

    var src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    var filter = ctx.createBiquadFilter();
    filter.type = mode === "tape" ? "bandpass" : "lowpass";
    filter.frequency.value = mode === "tape" ? 1850 : (mode === "rain" ? 720 : 1200);
    filter.Q.value = mode === "tape" ? 0.8 : 0.6;

    var master = ctx.createGain();
    master.gain.value = 0.055; // Gentle ~ -22dB background texture

    src.connect(filter);
    filter.connect(master);
    master.connect(ctx.destination);
    src.start();

    state.ambienceNodes = { source: src, master: master };
  }

  function playWarmOfflineShimmer() {
    var ctx = ensureAudioCtx();
    if (!ctx) return;
    var freqs = [261.63, 329.63, 392.0, 493.88]; // Cmaj7 warm chord
    var now = ctx.currentTime;
    freqs.forEach(function (f, idx) {
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = f;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.035, now + 0.25 + idx * 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + idx * 0.05);
      osc.stop(now + 4.0);
    });
  }

  function cycleAmbience() {
    var order = ["off", "tape", "rain", "both"];
    var idx = (order.indexOf(state.ambienceMode) + 1) % order.length;
    state.ambienceMode = order[idx];
    state.tape.ambience = state.ambienceMode;
    if (state.ambienceMode === "off") {
      stopAmbienceAudio();
    } else {
      startAmbienceAudio(state.ambienceMode);
    }
    renderDeck();
  }

  /* Deck Playback */
  function getActiveSideTracks() {
    return state.activeSide === "B" ? state.tape.sideB : state.tape.sideA;
  }

  function pausePlayback() {
    state.isPlaying = false;
    var audio = $("preview-audio");
    if (audio) {
      try { audio.pause(); } catch (_e) {}
    }
    if (state.shimmerTimer) {
      clearTimeout(state.shimmerTimer);
      state.shimmerTimer = null;
    }
    renderDeck();
  }

  function startPlayback() {
    var tracks = getActiveSideTracks();
    if (!tracks.length) {
      showToast(t("toast_need_track"));
      return;
    }
    if (state.currentTrackIndex >= tracks.length) state.currentTrackIndex = 0;
    var tr = tracks[state.currentTrackIndex];
    var audio = $("preview-audio");
    state.isPlaying = true;
    if (state.ambienceMode !== "off") {
      startAmbienceAudio(state.ambienceMode);
    }

    if (audio && tr.previewUrl) {
      if (audio.src !== tr.previewUrl) {
        audio.src = tr.previewUrl;
      }
      audio.play().catch(function () {
        playWarmOfflineShimmer();
      });
    } else {
      playWarmOfflineShimmer();
      if (state.shimmerTimer) clearTimeout(state.shimmerTimer);
      state.shimmerTimer = setTimeout(function () {
        if (state.isPlaying) pausePlayback();
      }, 4000);
    }
    renderDeck();
    renderFocusedLinerNote();
    renderListeningRoom();
  }

  function togglePlay() {
    if (state.isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  }

  function stepTrack(delta) {
    var tracks = getActiveSideTracks();
    if (!tracks.length) return;
    state.currentTrackIndex = (state.currentTrackIndex + delta + tracks.length) % tracks.length;
    if (state.isPlaying) {
      startPlayback();
    } else {
      renderDeck();
      renderFocusedLinerNote();
      renderListeningRoom();
    }
  }

  function flipDeckSide(targetSide) {
    var nextSide = targetSide || (state.activeSide === "A" ? "B" : "A");
    pausePlayback();
    var shell = $("cassette-shell");
    if (shell) {
      shell.classList.add("is-flipping");
      setTimeout(function () {
        shell.classList.remove("is-flipping");
      }, 450);
    }
    state.activeSide = nextSide;
    state.currentTrackIndex = 0;
    renderDeck();
    renderFocusedLinerNote();
    renderTimeGauge();
  }

  /* Rendering */
  function renderLanguage() {
    document.documentElement.lang = state.lang;
    var map = {
      "brand-title": "brand_title",
      "brand-pill": "brand_pill",
      "nav-compose": "nav_compose",
      "nav-circle": "nav_circle",
      "nav-print": "nav_print",
      "btn-open-pass-modal": "btn_pass_open",
      "hero-eyebrow": "hero_eyebrow",
      "hero-title": "hero_title",
      "hero-subtitle": "hero_subtitle",
      "sample-bar-label": "sample_bar_label",
      "btn-sample-1": "btn_sample_1",
      "btn-sample-2": "btn_sample_2",
      "btn-sample-3": "btn_sample_3",
      "privacy-badge": "privacy_badge",
      "btn-seal-side-a": "btn_seal_side_a",
      "btn-seal-roundtrip-tape": "btn_seal_roundtrip",
      "btn-start-sideb-reply": "btn_start_sideb_reply",
      "btn-back-to-studio": "btn_back_to_studio",
      "btn-download-story-png": "btn_download_story_png",
      "btn-print-jcard": "btn_print_jcard",
      "btn-deck-prev": "btn_deck_prev",
      "btn-deck-next": "btn_deck_next",
      "lbl-tape-title": "lbl_tape_title",
      "lbl-cassette-spec": "lbl_cassette_spec",
      "lbl-sender-name": "lbl_sender_name",
      "lbl-recipient-name": "lbl_recipient_name",
      "lbl-tape-quote": "lbl_tape_quote",
      "lbl-shell-theme": "lbl_shell_theme",
      "search-heading": "search_heading",
      "search-helper": "search_helper",
      "btn-track-search": "btn_track_search",
      "lbl-ref-url": "lbl_ref_url",
      "tracks-heading": "tracks_heading",
      "tracks-helper": "tracks_helper",
      "lock-heading": "lock_heading",
      "btn-lock-open": "btn_lock_open",
      "btn-lock-time": "btn_lock_time",
      "btn-lock-quiz": "btn_lock_quiz",
      "lbl-unlock-datetime": "lbl_unlock_datetime",
      "lbl-quiz-question": "lbl_quiz_question",
      "lbl_quiz_answer": "lbl_quiz_answer",
      "share-tray-title": "share_tray_title",
      "btn-copy-tape-link": "btn_copy_tape_link",
      "btn-native-share-tape": "btn_native_share_tape",
      "btn-save-to-vault": "btn_save_to_vault",
      "gauge-title": "gauge_title",
      "lbl-track-gaps": "lbl_track_gaps",
      "circle-heading": "circle_heading",
      "circle-subtitle": "circle_subtitle",
      "lbl-circle-theme": "lbl_circle_theme",
      "lbl-circle-members": "lbl_circle_members",
      "btn-run-circle-match": "btn_run_circle",
      "btn-prefill-circle-6": "btn_prefill_circle",
      "export-heading": "export_heading",
      "export-desc": "export_desc",
      "reward-card-title": "reward_title",
      "reward-card-desc": "reward_desc",
      "btn-unlock-share-story": "btn_unlock_share",
      "btn-unlock-offerwall": "btn_unlock_offerwall",
      "btn-open-pass-from-gate": "btn_open_pass_gate",
      "reward-unlocked-text": "reward_unlocked_text",
      "vault-heading": "vault_heading",
      "vault-desc": "vault_desc",
      "affiliate-heading": "affiliate_heading",
      "affiliate-disclosure": "affiliate_disclosure",
      "footer-legal-notice": "footer_legal",
      "side-a-preserved-text": "side_a_preserved",
      "unlock-gate-title": "unlock_gate_title",
      "time-lock-badge": "time_lock_badge",
      "btn-unlock-tape": "btn_unlock_tape",
      "listening-queue-heading": "listening_queue_heading",
      "btn-upgrade-c90": "btn_upgrade_c90",
      "btn-move-overflow-sideb": "btn_move_overflow_sideb",
      "btn-export-vault": "btn_export_vault",
      "lbl-import-vault": "lbl_import_vault",
      "btn-print-boxset": "btn_print_boxset",
      "offerwall-title": "offerwall_title",
      "btn-close-offerwall": "btn_close_offerwall",
      "offerwall-desc": "offerwall_desc",
      "btn-offerwall-complete": "btn_offerwall_complete",
      "pass-modal-title": "pass_modal_title",
      "btn-close-pass-modal": "btn_close_pass_modal",
      "pass-modal-sub": "pass_modal_sub",
      "tbl-feat": "tbl_feat",
      "tbl-free": "tbl_free",
      "tbl-starter": "tbl_starter",
      "tbl-pro": "tbl_pro",
      "tbl-r1": "tbl_r1",
      "tbl-r2": "tbl_r2",
      "tbl-preview": "tbl_preview",
      "tbl-r3": "tbl_r3",
      "lbl-pass-code": "lbl_pass_code",
      "btn-activate-pass": "btn_activate_pass",
      "btn-deactivate-pass": "btn_deactivate_pass",
      "btn-buy-starter-pass": "btn_buy_starter",
      "btn-buy-circle-pass": "btn_buy_circle"
    };
    Object.keys(map).forEach(function (id) {
      var el = $(id);
      if (el) el.textContent = t(map[id]);
    });
    var phMap = {
      "input-tape-title": "ph_tape_title",
      "input-sender-name": "ph_sender_name",
      "input-recipient-name": "ph_recipient_name",
      "input-tape-quote": "ph_tape_quote",
      "input-track-search": "ph_track_search",
      "input-ref-url": "ph_ref_url",
      "input-quiz-question": "ph_quiz_question",
      "input-quiz-answer": "ph_quiz_answer",
      "input-unlock-answer": "ph_unlock_answer",
      "input-circle-members": "ph_circle_members"
    };
    Object.keys(phMap).forEach(function (id) {
      var el = $(id);
      if (el) el.placeholder = t(phMap[id]);
    });
    var specLabels = state.lang === "ko"
      ? { "C-46": "C-46 (23분/면)", "C-60": "C-60 (30분/면)", "C-90": "C-90 (45분/면)" }
      : { "C-46": "C-46 (23m/side)", "C-60": "C-60 (30m/side)", "C-90": "C-90 (45m/side)" };
    document.querySelectorAll("#spec-chip-row [data-spec]").forEach(function (btn) {
      var sp = btn.getAttribute("data-spec");
      if (specLabels[sp]) btn.textContent = specLabels[sp];
    });
    if ($("lbl-quiz-answer")) $("lbl-quiz-answer").textContent = t("lbl_quiz_answer");
    if ($("lang-toggle")) {
      $("lang-toggle").textContent = state.lang === "ko" ? "KR | EN" : "EN | KR";
    }
    if (state.pendingTimeLockedTape && $("unlock-gate-desc")) {
      $("unlock-gate-desc").textContent = t("unlock_gate_time").replace("{date}", new Date(state.pendingTimeLockedTape.unlockAt).toLocaleString());
    } else if (state.pendingLockedToken && $("unlock-gate-desc")) {
      $("unlock-gate-desc").textContent = t("unlock_gate_quiz");
    }
    renderPassStatus();
    renderComposerHeader();
    renderShellSwatches();
    renderComposerTracklist();
    renderDeck();
    renderFocusedLinerNote();
    renderTimeGauge();
    renderListeningRoom();
    renderVaultList();
    renderStoryPreview();
    renderAffiliates();
    renderPrintSheet();
  }

  function renderPassStatus() {
    var pill = $("pass-status-pill");
    if (!pill) return;
    if (hasPro()) {
      pill.textContent = t("pass_circle");
      pill.classList.add("is-paid");
    } else if (hasStarterOrPro()) {
      pill.textContent = t("pass_starter");
      pill.classList.add("is-paid");
    } else {
      pill.textContent = t("pass_free");
      pill.classList.remove("is-paid");
    }
    var circleBadge = $("circle-limit-badge");
    if (circleBadge) {
      circleBadge.textContent = state.lang === "ko"
        ? "현재 최대 " + getCircleMaxMembers() + "인 매칭 가능"
        : "Up to " + getCircleMaxMembers() + " people enabled";
    }
    var rewardCard = $("reward-unlock-card");
    var rewardPill = $("reward-unlocked-pill");
    if (rewardCard) rewardCard.hidden = isPrintUnlocked();
    if (rewardPill) rewardPill.hidden = !isPrintUnlocked();
  }

  function renderComposerHeader() {
    var isB = state.composerSide === "B";
    if ($("builder-heading")) $("builder-heading").textContent = isB ? t("builder_b") : t("builder_a");
    if ($("composer-side-badge")) {
      $("composer-side-badge").textContent = isB ? t("badge_side_b") : t("badge_side_a");
      $("composer-side-badge").classList.toggle("is-side-b", isB);
    }
    if ($("side-a-preserved-pill")) {
      $("side-a-preserved-pill").hidden = !state.sideALockedForReply;
    }
    if ($("btn-seal-roundtrip-tape")) {
      $("btn-seal-roundtrip-tape").hidden = !state.sideALockedForReply;
    }
  }

  function renderShellSwatches() {
    var box = $("shell-theme-swatches");
    if (!box) return;
    var paid = hasStarterOrPro();
    box.innerHTML = "";
    TE.SHELL_THEMES.forEach(function (theme) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch-btn" + (state.tape.shellTheme === theme.id ? " is-active" : "");
      var label = state.lang === "ko" ? theme.name_ko : theme.name_en;
      var lockMark = !theme.free && !paid ? " 🔒" : "";
      btn.innerHTML = '<span class="swatch-dot" style="background:' + theme.shellBg + ';"></span><span>' + label + lockMark + "</span>";
      btn.addEventListener("click", function () {
        state.tape.shellTheme = theme.id;
        if (!theme.free && !paid) {
          showToast(t("toast_theme_locked"));
        }
        renderShellSwatches();
        renderDeck();
        renderStoryPreview();
        renderPrintSheet();
      });
      box.appendChild(btn);
    });
  }

  function renderDeck() {
    var theme = TE.getShellTheme(state.tape.shellTheme);
    var shell = $("cassette-shell");
    if (shell) {
      shell.style.backgroundColor = theme.shellBg;
      shell.classList.toggle("is-playing", state.isPlaying);
    }
    if ($("deck-label-stripe")) {
      $("deck-label-stripe").style.background = "linear-gradient(90deg, " + theme.stripeA + " 0%, " + theme.stripeA + " 50%, " + theme.stripeB + " 50%, " + theme.stripeB + " 100%)";
    }
    if ($("deck-side-badge")) {
      $("deck-side-badge").textContent = state.activeSide === "B" ? "SIDE B" : "SIDE A";
      $("deck-side-badge").classList.toggle("is-side-b", state.activeSide === "B");
    }
    if ($("deck-spec-badge")) $("deck-spec-badge").textContent = state.tape.cassetteSpec;
    if ($("deck-tape-title")) {
      $("deck-tape-title").textContent = state.tape.title || (state.lang === "ko" ? "제목 없는 카세트 편지" : "Untitled Mixtape Letter");
    }
    if ($("deck-tape-route")) {
      var sName = state.tape.sender || (state.lang === "ko" ? "나" : "Me");
      var rName = state.tape.recipient || (state.lang === "ko" ? "너" : "You");
      $("deck-tape-route").textContent = "FROM " + sName + " → TO " + rName;
    }

    var tracks = getActiveSideTracks();
    var progressRatio = tracks.length ? Math.min(1, (state.currentTrackIndex + (state.isPlaying ? 0.5 : 0)) / Math.max(1, tracks.length)) : 0;
    var leftScale = 1.0 - 0.35 * progressRatio;
    var rightScale = 0.65 + 0.35 * progressRatio;
    if ($("reel-spool-left")) $("reel-spool-left").style.transform = "scale(" + leftScale.toFixed(2) + ")";
    if ($("reel-spool-right")) $("reel-spool-right").style.transform = "scale(" + rightScale.toFixed(2) + ")";

    if ($("btn-deck-play")) {
      $("btn-deck-play").textContent = state.isPlaying ? t("btn_deck_pause") : t("btn_deck_play");
    }
    if ($("btn-flip-side")) {
      $("btn-flip-side").textContent = state.activeSide === "A" ? t("btn_flip_to_b") : t("btn_flip_to_a");
    }
    if ($("btn-ambient-toggle")) {
      var ambKey = "ambience_" + state.ambienceMode;
      $("btn-ambient-toggle").textContent = t(ambKey);
    }
    var tr = tracks[state.currentTrackIndex];
    if ($("deck-status-text")) {
      if (!state.isPlaying) {
        $("deck-status-text").textContent = t("deck_waiting");
      } else if (tr && tr.previewUrl) {
        $("deck-status-text").textContent = t("deck_playing");
      } else {
        $("deck-status-text").textContent = t("deck_shimmer");
      }
    }
  }

  function renderFocusedLinerNote() {
    var tracks = getActiveSideTracks();
    var artEl = $("active-track-art");
    var kickerEl = $("active-track-kicker");
    var titleEl = $("active-track-title");
    var artistEl = $("active-track-artist");
    var noteEl = $("active-track-note");
    var linksEl = $("active-track-links");

    if (!tracks.length) {
      if (artEl) artEl.textContent = "🎵";
      if (kickerEl) kickerEl.textContent = "SIDE " + state.activeSide + " · 00 / 00";
      if (titleEl) titleEl.textContent = state.lang === "ko" ? "아직 곡이 담기지 않았어요" : "No tracks on this side yet";
      if (artistEl) artistEl.textContent = "SideB TapeLetter";
      if (noteEl) noteEl.textContent = state.lang === "ko" ? "노래를 추가하거나 1초 샘플 버튼을 눌러 카세트를 돌려보세요." : "Add a song or tap a 1-second sample above to spin the reels.";
      if (linksEl) linksEl.innerHTML = "";
      return;
    }

    if (state.currentTrackIndex >= tracks.length) state.currentTrackIndex = 0;
    var tr = tracks[state.currentTrackIndex];
    if (artEl) {
      if (tr.artworkUrl) {
        artEl.innerHTML = '<img src="' + tr.artworkUrl + '" alt="" style="width:64px;height:64px;border-radius:10px;object-fit:cover;">';
      } else {
        artEl.textContent = state.activeSide === "B" ? "💌" : "🎶";
      }
    }
    var idxStr = (state.currentTrackIndex + 1 < 10 ? "0" : "") + (state.currentTrackIndex + 1);
    var totStr = (tracks.length < 10 ? "0" : "") + tracks.length;
    if (kickerEl) kickerEl.textContent = "SIDE " + state.activeSide + " · Track " + idxStr + " of " + totStr + " · " + TE.formatDuration(tr.durationSec);
    if (titleEl) titleEl.textContent = tr.title;
    if (artistEl) artistEl.textContent = tr.artist + (tr.album ? " · " + tr.album : "");
    if (noteEl) {
      noteEl.textContent = tr.note || (state.lang === "ko" ? "(라이너 노트를 작성하면 이 편지지에 표시됩니다)" : "(Write a liner note for this track to show it here)");
    }
    if (linksEl) {
      var partners = getAffiliateMap();
      var appleUrl = tr.externalUrl && tr.externalUrl.indexOf("https://") === 0 ? tr.externalUrl : (partners.apple_music ? partners.apple_music.url : "https://music.apple.com/");
      var spotUrl = partners.spotify ? partners.spotify.url : "https://open.spotify.com/";
      linksEl.innerHTML =
        '<a class="chip-link" href="' + appleUrl + '" target="_blank" rel="sponsored noopener noreferrer" data-partner="apple_music">' + (state.lang === "ko" ? "🍎 Apple Music 풀트랙" : "🍎 Full Track on Apple Music") + "</a>" +
        '<a class="chip-link" href="' + spotUrl + '" target="_blank" rel="sponsored noopener noreferrer" data-partner="spotify">' + (state.lang === "ko" ? "💚 Spotify 이어듣기" : "💚 Listen on Spotify") + "</a>";
      bindAffiliateHooks(linksEl);
    }
  }

  function renderTimeGauge() {
    var activeTracks = state.composerSide === "B" ? state.tape.sideB : state.tape.sideA;
    var timing = TE.computeSideTiming(activeTracks, state.tape.cassetteSpec, state.tape.includeTrackGaps);
    var timingA = TE.computeSideTiming(state.tape.sideA, state.tape.cassetteSpec, state.tape.includeTrackGaps);
    var timingB = TE.computeSideTiming(state.tape.sideB, state.tape.cassetteSpec, state.tape.includeTrackGaps);

    if ($("gauge-main-ratio")) {
      $("gauge-main-ratio").textContent = "Side " + state.composerSide + ": " + timing.formattedUsed + " / " + timing.formattedCapacity;
    }
    var seg = $("gauge-music-seg");
    if (seg) {
      var musicPct = Math.max(0, Math.min(96, timing.usagePct - 2));
      seg.style.width = musicPct + "%";
      seg.classList.remove("is-tight", "is-over");
      if (timing.status === "tight") seg.classList.add("is-tight");
      if (timing.status === "over") seg.classList.add("is-over");
    }
    if ($("gauge-status-text")) {
      if (timing.status === "over") {
        $("gauge-status-text").textContent = t("gauge_over").replace("{over}", timing.formattedOverflow);
      } else if (timing.status === "tight") {
        $("gauge-status-text").textContent = t("gauge_tight").replace("{rem}", timing.formattedRemaining);
      } else {
        $("gauge-status-text").textContent = t("gauge_safe").replace("{rem}", timing.formattedRemaining);
      }
    }
    if ($("gauge-overflow-actions")) {
      $("gauge-overflow-actions").hidden = timing.status !== "over";
    }
    if ($("badge-side-a-time")) $("badge-side-a-time").textContent = "Side A: " + timingA.formattedUsed + " / " + timingA.formattedCapacity;
    if ($("badge-side-b-time")) $("badge-side-b-time").textContent = "Side B: " + timingB.formattedUsed + " / " + timingB.formattedCapacity;
  }

  function renderComposerTracklist() {
    var container = $("composer-tracklist");
    if (!container) return;
    var tracks = state.composerSide === "B" ? state.tape.sideB : state.tape.sideA;
    container.innerHTML = "";

    if (!tracks.length) {
      var empty = document.createElement("p");
      empty.className = "helper-text";
      empty.textContent = t("no_tracks_composer");
      container.appendChild(empty);
      return;
    }

    tracks.forEach(function (tr, idx) {
      var card = document.createElement("div");
      card.className = "composer-track-item";

      var top = document.createElement("div");
      top.className = "composer-track-top";
      var info = document.createElement("div");
      info.innerHTML = "<strong>" + (idx + 1) + ". " + escapeHtml(tr.title) + "</strong> <span class='helper-text tabular-nums'>(" + escapeHtml(tr.artist) + " · " + TE.formatDuration(tr.durationSec) + ")</span>";

      var actions = document.createElement("div");
      actions.style.display = "flex";
      actions.style.gap = "6px";

      var playBtn = document.createElement("button");
      playBtn.type = "button";
      playBtn.className = "btn btn-secondary";
      playBtn.style.minHeight = "44px";
      playBtn.textContent = "▶";
      playBtn.addEventListener("click", function () {
        state.activeSide = state.composerSide;
        state.currentTrackIndex = idx;
        startPlayback();
      });

      var moveBtn = document.createElement("button");
      moveBtn.type = "button";
      moveBtn.className = "btn btn-secondary";
      moveBtn.style.minHeight = "44px";
      moveBtn.textContent = state.composerSide === "A" ? "→ B" : "→ A";
      moveBtn.addEventListener("click", function () {
        var fromArr = state.composerSide === "A" ? state.tape.sideA : state.tape.sideB;
        var toArr = state.composerSide === "A" ? state.tape.sideB : state.tape.sideA;
        var moved = fromArr.splice(idx, 1)[0];
        if (moved) toArr.push(moved);
        renderComposerTracklist();
        renderTimeGauge();
        renderDeck();
        renderStoryPreview();
        renderPrintSheet();
      });

      var delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-secondary";
      delBtn.style.minHeight = "44px";
      delBtn.textContent = "✕";
      delBtn.addEventListener("click", function () {
        tracks.splice(idx, 1);
        renderComposerTracklist();
        renderTimeGauge();
        renderDeck();
        renderFocusedLinerNote();
        renderStoryPreview();
        renderPrintSheet();
      });

      actions.appendChild(playBtn);
      if (!state.sideALockedForReply) actions.appendChild(moveBtn);
      actions.appendChild(delBtn);
      top.appendChild(info);
      top.appendChild(actions);

      // Prompt chip switcher
      var promptRow = document.createElement("div");
      promptRow.className = "prompt-chip-row";
      var promptIdx = idx % Math.max(1, state.prompts.length);
      var promptText = getPromptText(promptIdx);
      var promptLabel = document.createElement("span");
      promptLabel.className = "prompt-hint";
      promptLabel.textContent = "💡 " + promptText;

      var cycleBtn = document.createElement("button");
      cycleBtn.type = "button";
      cycleBtn.className = "btn btn-secondary";
      cycleBtn.style.minHeight = "44px";
      cycleBtn.style.fontSize = "0.82rem";
      cycleBtn.textContent = t("prompt_cycle_btn");
      cycleBtn.addEventListener("click", function () {
        promptIdx = (promptIdx + 1) % Math.max(1, state.prompts.length);
        promptLabel.textContent = "💡 " + getPromptText(promptIdx);
      });
      promptRow.appendChild(promptLabel);
      promptRow.appendChild(cycleBtn);

      var ta = document.createElement("textarea");
      ta.className = "field-textarea";
      ta.placeholder = t("note_placeholder");
      ta.value = tr.note || "";
      ta.addEventListener("input", function () {
        tr.note = ta.value;
        renderFocusedLinerNote();
        renderStoryPreview();
        renderPrintSheet();
      });

      card.appendChild(top);
      card.appendChild(promptRow);
      card.appendChild(ta);
      container.appendChild(card);
    });
  }

  function getPromptText(idx) {
    if (!state.prompts.length) {
      return state.lang === "ko" ? "이 노래가 흐르던 날, 네 생각이 났던 이유" : "Why this song made me think of you";
    }
    var p = state.prompts[idx % state.prompts.length];
    return state.lang === "ko" ? p.ko : p.en;
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Song Search (iTunes Search with offline fallback) */
  function searchSongs(query) {
    var q = String(query || "").trim();
    var listEl = $("search-results-list");
    if (!listEl) return;
    if (!q) {
      renderSearchResults(getFallbackCatalog());
      return;
    }
    listEl.innerHTML = '<p class="helper-text">' + (state.lang === "ko" ? "노래를 찾는 중..." : "Searching songs...") + "</p>";
    var url = "https://itunes.apple.com/search?term=" + encodeURIComponent(q) + "&entity=song&limit=12";
    fetch(url)
      .then(function (r) {
        if (!r.ok) throw new Error("net");
        return r.json();
      })
      .then(function (data) {
        var rows = (data && Array.isArray(data.results) ? data.results : [])
          .map(TE.normalizeItunesTrack)
          .filter(Boolean);
        if (!rows.length) rows = filterFallbackCatalog(q);
        renderSearchResults(rows);
      })
      .catch(function () {
        renderSearchResults(filterFallbackCatalog(q));
      });
  }

  function getFallbackCatalog() {
    var cat = state.samplesData && Array.isArray(state.samplesData.fallback_catalog)
      ? state.samplesData.fallback_catalog
      : [];
    return cat.map(TE.normalizeItunesTrack).filter(Boolean);
  }

  function filterFallbackCatalog(q) {
    var low = q.toLowerCase();
    var cat = getFallbackCatalog();
    var matched = cat.filter(function (item) {
      return item.title.toLowerCase().indexOf(low) !== -1 || item.artist.toLowerCase().indexOf(low) !== -1;
    });
    return matched.length ? matched : cat.slice(0, 6);
  }

  function renderSearchResults(rows) {
    var listEl = $("search-results-list");
    if (!listEl) return;
    listEl.innerHTML = "";
    rows.slice(0, 8).forEach(function (item) {
      var row = document.createElement("div");
      row.className = "track-row-card";
      var info = document.createElement("div");
      info.className = "track-row-info";
      info.innerHTML =
        '<div class="track-row-title">' + escapeHtml(item.title) + "</div>" +
        '<div class="track-row-sub tabular-nums">' + escapeHtml(item.artist) + " · " + TE.formatDuration(item.durationSec) + (item.previewUrl ? " · 30s ♪" : "") + "</div>";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-amber btn-icon-add";
      btn.textContent = t("add_track_btn");
      btn.addEventListener("click", function () {
        var refUrl = $("input-ref-url") ? $("input-ref-url").value.trim() : "";
        var copy = Object.assign({}, item, { referenceUrl: refUrl });
        var targetArr = state.composerSide === "B" ? state.tape.sideB : state.tape.sideA;
        targetArr.push(copy);
        if ($("input-ref-url")) $("input-ref-url").value = "";
        state.activeSide = state.composerSide;
        state.currentTrackIndex = targetArr.length - 1;
        renderComposerTracklist();
        renderTimeGauge();
        renderDeck();
        renderFocusedLinerNote();
        renderStoryPreview();
        renderPrintSheet();
      });

      row.appendChild(info);
      row.appendChild(btn);
      listEl.appendChild(row);
    });
  }

  /* Listening Room & Unlock Gate */
  function renderListeningRoom() {
    var room = $("listening-room");
    if (!room) return;
    room.hidden = !state.listeningMode;
    if (!state.listeningMode) return;

    var hasB = state.tape.sideB.length > 0;
    var sName = state.tape.sender || (state.lang === "ko" ? "친구" : "Your Friend");
    var rName = state.tape.recipient || (state.lang === "ko" ? "나" : "You");
    if ($("listening-banner")) {
      $("listening-banner").textContent = (hasB ? t("listening_banner_ab") : t("listening_banner_a"))
        .replace("{sender}", sName)
        .replace("{recipient}", rName);
    }
    if ($("btn-start-sideb-reply")) {
      $("btn-start-sideb-reply").hidden = hasB;
    }

    var qEl = $("listening-queue");
    if (qEl) {
      qEl.innerHTML = "";
      function appendSection(sideLabel, arr, sideCode) {
        if (!arr.length) return;
        var h = document.createElement("div");
        h.style.fontWeight = "800";
        h.style.fontSize = "0.86rem";
        h.style.color = sideCode === "B" ? "var(--accent-rose)" : "var(--accent-amber-deep)";
        h.textContent = sideLabel;
        qEl.appendChild(h);

        arr.forEach(function (tr, i) {
          var row = document.createElement("div");
          row.className = "track-row-card" + (state.activeSide === sideCode && state.currentTrackIndex === i ? " is-current" : "");
          row.innerHTML =
            '<div class="track-row-info"><div class="track-row-title">' + (i + 1) + ". " + escapeHtml(tr.title) + "</div>" +
            '<div class="track-row-sub tabular-nums">' + escapeHtml(tr.artist) + " · " + TE.formatDuration(tr.durationSec) + "</div></div>";
          var playBtn = document.createElement("button");
          playBtn.type = "button";
          playBtn.className = "btn btn-secondary";
          playBtn.style.minHeight = "44px";
          playBtn.textContent = "▶";
          playBtn.addEventListener("click", function () {
            state.activeSide = sideCode;
            state.currentTrackIndex = i;
            startPlayback();
          });
          row.appendChild(playBtn);
          qEl.appendChild(row);
        });
      }
      appendSection("SIDE A", state.tape.sideA, "A");
      appendSection("SIDE B", state.tape.sideB, "B");
    }

    var partnerStrip = $("listening-partner-strip");
    if (partnerStrip) {
      var partners = getAffiliateMap();
      var links = [];
      if (partners.apple_music) {
        links.push('<a class="chip-link" href="' + partners.apple_music.url + '" target="_blank" rel="sponsored noopener noreferrer" data-partner="apple_music">' + escapeHtml(state.lang === "ko" ? partners.apple_music.cta_ko : partners.apple_music.cta) + "</a>");
      }
      if (partners.spotify) {
        links.push('<a class="chip-link" href="' + partners.spotify.url + '" target="_blank" rel="sponsored noopener noreferrer" data-partner="spotify">' + escapeHtml(state.lang === "ko" ? partners.spotify.cta_ko : partners.spotify.cta) + "</a>");
      }
      if (partners.bookshop) {
        links.push('<a class="chip-link" href="' + partners.bookshop.url + '" target="_blank" rel="sponsored noopener noreferrer" data-partner="bookshop">' + escapeHtml(state.lang === "ko" ? partners.bookshop.cta_ko : partners.bookshop.cta) + "</a>");
      }
      partnerStrip.innerHTML = links.join("");
      bindAffiliateHooks(partnerStrip);
    }
  }

  function syncInputsFromTape() {
    if ($("input-tape-title")) $("input-tape-title").value = state.tape.title || "";
    if ($("input-sender-name")) $("input-sender-name").value = state.tape.sender || "";
    if ($("input-recipient-name")) $("input-recipient-name").value = state.tape.recipient || "";
    if ($("input-tape-quote")) $("input-tape-quote").value = state.tape.quote || "";
    if ($("toggle-track-gaps")) $("toggle-track-gaps").checked = Boolean(state.tape.includeTrackGaps);
    document.querySelectorAll("#spec-chip-row [data-spec]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-spec") === state.tape.cassetteSpec);
    });
  }

  function syncTapeFromInputs() {
    if ($("input-tape-title")) state.tape.title = $("input-tape-title").value.trim();
    if ($("input-sender-name")) state.tape.sender = $("input-sender-name").value.trim();
    if ($("input-recipient-name")) state.tape.recipient = $("input-recipient-name").value.trim();
    if ($("input-tape-quote")) state.tape.quote = $("input-tape-quote").value.trim();
    if ($("toggle-track-gaps")) state.tape.includeTrackGaps = Boolean($("toggle-track-gaps").checked);
    state.tape.lang = state.lang;
    if (state.lockMode === "time" && $("input-unlock-datetime")) {
      state.tape.unlockAt = $("input-unlock-datetime").value ? new Date($("input-unlock-datetime").value).toISOString() : "";
    } else {
      state.tape.unlockAt = "";
    }
  }

  function sealCurrentTape(isRoundTrip) {
    syncTapeFromInputs();
    if (!state.tape.sideA.length) {
      showToast(t("toast_need_track"));
      return;
    }
    if (isRoundTrip && !state.tape.sideB.length) {
      showToast(t("toast_need_sideb"));
      return;
    }
    if (state.lockMode === "time" && !state.tape.unlockAt) {
      showToast(t("toast_need_time"));
      if ($("input-unlock-datetime")) $("input-unlock-datetime").focus();
      return;
    }
    var q = state.lockMode === "quiz" && $("input-quiz-question") ? $("input-quiz-question").value.trim() : "";
    var a = state.lockMode === "quiz" && $("input-quiz-answer") ? $("input-quiz-answer").value.trim() : "";
    if (state.lockMode === "quiz" && (!q || !a)) {
      showToast(t("toast_need_quiz"));
      if (!q && $("input-quiz-question")) $("input-quiz-question").focus();
      else if ($("input-quiz-answer")) $("input-quiz-answer").focus();
      return;
    }
    TE.sealTapeToken(state.tape, q, a).then(function (token) {
      var base = window.location.href.split("#")[0].split("?")[0];
      var fullUrl = base + "?lang=" + state.lang + "#tape=" + token;
      if ($("output-tape-url")) $("output-tape-url").value = fullUrl;
      if ($("share-link-tray")) $("share-link-tray").hidden = false;
      renderPrintSheet(fullUrl);
      trackEvent("tool_run", { action: isRoundTrip ? "seal_side_b" : "seal_side_a" });
    });
  }

  /* 3 Instant Samples */
  function loadSample(sampleIdx) {
    if (!state.samplesData) return;
    if (sampleIdx === 3) {
      var circle = state.samplesData.sample_circle || {};
      if ($("input-circle-theme")) $("input-circle-theme").value = state.lang === "ko" ? (circle.theme_ko || "") : (circle.theme_en || "");
      if ($("input-circle-members")) $("input-circle-members").value = (circle.members || []).join(", ");
      runCircleMatch();
      var sec = $("secret-circle-section");
      if (sec) sec.scrollIntoView({ behavior: "smooth" });
      trackEvent("tool_run", { action: "sample_3" });
      return;
    }

    var rawSample = (state.samplesData.samples || [])[sampleIdx - 1];
    if (!rawSample) return;
    function mapSide(arr) {
      return (arr || []).map(function (tr) {
        return {
          trackId: tr.trackId,
          title: tr.title,
          artist: tr.artist,
          album: tr.album || "",
          durationSec: tr.durationSec || 210,
          artworkUrl: tr.artworkUrl || "",
          previewUrl: tr.previewUrl || "",
          externalUrl: tr.externalUrl || "https://music.apple.com/",
          note: state.lang === "ko" ? (tr.note_ko || tr.note || "") : (tr.note_en || tr.note || "")
        };
      });
    }

    state.listeningMode = false;
    state.sideALockedForReply = false;
    state.pendingLockedToken = "";
    state.pendingTimeLockedTape = null;
    if (state.timeLockTimer) {
      clearInterval(state.timeLockTimer);
      state.timeLockTimer = null;
    }
    if ($("tape-unlock-gate")) $("tape-unlock-gate").hidden = true;
    state.composerSide = "A";
    state.tape = TE.normalizeTape({
      id: rawSample.id,
      title: state.lang === "ko" ? rawSample.title_ko : rawSample.title_en,
      sender: state.lang === "ko" ? rawSample.sender_ko : rawSample.sender_en,
      recipient: state.lang === "ko" ? rawSample.recipient_ko : rawSample.recipient_en,
      quote: state.lang === "ko" ? rawSample.quote_ko : rawSample.quote_en,
      cassetteSpec: rawSample.cassetteSpec,
      shellTheme: rawSample.shellTheme,
      ambience: rawSample.ambience || "tape",
      includeTrackGaps: Boolean(rawSample.includeTrackGaps),
      sideA: mapSide(rawSample.sideA),
      sideB: mapSide(rawSample.sideB)
    });
    state.ambienceMode = state.tape.ambience || "tape";
    state.activeSide = sampleIdx === 2 && state.tape.sideB.length ? "B" : "A";
    state.currentTrackIndex = 0;

    syncInputsFromTape();
    renderComposerHeader();
    renderShellSwatches();
    renderComposerTracklist();
    renderTimeGauge();
    renderListeningRoom();
    renderStoryPreview();
    renderPrintSheet();
    if (sampleIdx === 2) {
      flipDeckSide("B");
    }
    startPlayback();
    trackEvent("tool_run", { action: "sample_" + sampleIdx });
  }

  /* Circle Match */
  function runCircleMatch() {
    var raw = $("input-circle-members") ? $("input-circle-members").value : "";
    var theme = $("input-circle-theme") ? $("input-circle-theme").value.trim() : "";
    var names = raw.split(/[\n,]+/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (names.length < 2) {
      showToast(t("toast_circle_min"));
      return;
    }
    var maxAllowed = getCircleMaxMembers();
    if (names.length > maxAllowed) {
      showToast(t("toast_circle_limit").replace("{max}", String(maxAllowed)));
      return;
    }
    var baseUrl = window.location.href.split("#")[0].split("?")[0];
    var res = TE.createSecretCircleMatches(names, theme, Date.now().toString(36), baseUrl);
    var out = $("circle-links-list");
    if (!out || !res.ok) return;
    out.innerHTML = "";
    res.pairs.forEach(function (p) {
      var row = document.createElement("div");
      row.className = "circle-link-row";
      var label = document.createElement("div");
      label.innerHTML = "<strong>" + escapeHtml(p.giver) + "</strong> → <span class='helper-text'>" + (state.lang === "ko" ? "비밀 수신자에게 1:1 마니또 테이프 보내기" : "Send 1:1 Secret Mixtape Link") + "</span>";
      var copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn btn-amber";
      copyBtn.textContent = state.lang === "ko" ? "🔗 " + p.giver + "님 전용 링크 복사" : "🔗 Copy Link for " + p.giver;
      copyBtn.addEventListener("click", function () {
        copyTextSafe(p.inviteUrl).then(function () {
          showToast(t("toast_link_copied"));
        });
      });
      row.appendChild(label);
      row.appendChild(copyBtn);
      out.appendChild(row);
    });
    trackEvent("tool_run", { action: "circle_match", count: names.length });
  }

  /* Story PNG & J-Card Print */
  function renderStoryPreview() {
    var canvas = $("story-card-canvas");
    if (!canvas) return;
    var themeToUse = hasStarterOrPro() ? state.tape.shellTheme : "retro_cream";
    TE.renderStoryCardCanvas(canvas, state.tape, {
      lang: state.lang,
      themeId: themeToUse,
      watermark: !hasStarterOrPro()
    });
  }

  function exportStoryPng(isRewardUnlock) {
    renderStoryPreview();
    var canvas = $("story-card-canvas");
    if (!canvas) return;
    canvas.toBlob(function (blob) {
      if (!blob) return;
      var fname = "sideb-tapeletter-story.png";
      var file = typeof File === "function" ? new File([blob], fname, { type: "image/png" }) : null;
      if (isRewardUnlock && file && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({
          files: [file],
          title: state.tape.title || "SideB TapeLetter",
          text: window.location.href
        }).then(function () {
          grantRewardUnlock("share_story");
        }).catch(function () {
          triggerDownloadBlob(blob, fname);
          if (isRewardUnlock) grantRewardUnlock("share_story");
        });
      } else {
        triggerDownloadBlob(blob, fname);
        if (isRewardUnlock) {
          copyTextSafe(window.location.href).then(function () {
            grantRewardUnlock("share_story");
          });
        }
      }
      trackEvent("share_click", { type: "story_png" });
    }, "image/png");
  }

  function triggerDownloadBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function renderPrintSheet(overrideUrl) {
    var theme = TE.getShellTheme(hasStarterOrPro() ? state.tape.shellTheme : "retro_cream");
    if ($("print-spec-badge")) $("print-spec-badge").textContent = state.tape.cassetteSpec;
    if ($("print-spine-text")) {
      $("print-spine-text").textContent = (state.tape.title || "SideB TapeLetter") + " · " + state.tape.cassetteSpec;
    }
    if ($("print-front-stripe")) {
      $("print-front-stripe").style.background = "linear-gradient(90deg, " + theme.stripeA + " 50%, " + theme.stripeB + " 50%)";
    }
    if ($("print-front-title")) $("print-front-title").textContent = state.tape.title || "SideB TapeLetter";
    if ($("print-front-route")) {
      $("print-front-route").textContent = "FROM " + (state.tape.sender || "Me") + " → TO " + (state.tape.recipient || "You");
    }

    var timingA = TE.computeSideTiming(state.tape.sideA, state.tape.cassetteSpec, state.tape.includeTrackGaps);
    var timingB = TE.computeSideTiming(state.tape.sideB, state.tape.cassetteSpec, state.tape.includeTrackGaps);
    if ($("print-front-timing")) {
      $("print-front-timing").textContent = "A " + timingA.formattedUsed + (state.tape.sideB.length ? " · B " + timingB.formattedUsed : "");
    }

    var tracksEl = $("print-front-tracks");
    if (tracksEl) {
      var rows = [];
      state.tape.sideA.slice(0, 6).forEach(function (tr, i) {
        rows.push("<li>A" + (i + 1) + ". " + escapeHtml(tr.title) + " (" + TE.formatDuration(tr.durationSec) + ")</li>");
      });
      state.tape.sideB.slice(0, 4).forEach(function (tr, i) {
        rows.push("<li>B" + (i + 1) + ". " + escapeHtml(tr.title) + " (" + TE.formatDuration(tr.durationSec) + ")</li>");
      });
      tracksEl.innerHTML = rows.join("");
    }

    if ($("print-qr-box")) {
      var qrTarget = overrideUrl || ($("output-tape-url") && $("output-tape-url").value) || window.location.href.split("#")[0];
      if (qrTarget.length > 220) {
        qrTarget = (state.config && state.config.base_url) || "https://leonard1021-bot.github.io/sidebtapeletter/";
      }
      $("print-qr-box").innerHTML = TE.renderQrSvg(qrTarget, "18mm");
    }

    if ($("print-insert-body")) {
      var insHtml = [];
      function pushNotes(sideTitle, arr) {
        if (!arr.length) return;
        insHtml.push("<p style='margin:2mm 0 1mm 0;font-weight:700;'>" + sideTitle + "</p>");
        arr.forEach(function (tr, idx) {
          insHtml.push("<div style='margin-bottom:1.5mm;'><strong>" + (idx + 1) + ". " + escapeHtml(tr.title) + " — " + escapeHtml(tr.artist) + "</strong> (" + TE.formatDuration(tr.durationSec) + ")" + (tr.note ? "<br><span>" + escapeHtml(tr.note) + "</span>" : "") + "</div>");
        });
      }
      pushNotes("SIDE A", state.tape.sideA);
      pushNotes("SIDE B", state.tape.sideB);
      $("print-insert-body").innerHTML = insHtml.join("");
    }

    var cueEl = $("print-cue-sheet");
    if (cueEl) {
      cueEl.hidden = !hasPro();
      if (hasPro() && $("print-cue-body")) {
        var cueRows = TE.buildCueSheetRows(state.tape, state.tape.includeTrackGaps);
        var tbl = '<table class="cue-table"><thead><tr><th>Side</th><th>#</th><th>Track</th><th>Start</th><th>End</th><th>Len</th></tr></thead><tbody>';
        cueRows.forEach(function (r) {
          tbl += "<tr><td>" + r.side + "</td><td>" + r.index + "</td><td>" + escapeHtml(r.title) + "</td><td>" + r.startFormatted + "</td><td>" + r.endFormatted + "</td><td>" + r.durationFormatted + "</td></tr>";
        });
        tbl += "</tbody></table>";
        $("print-cue-body").innerHTML = tbl;
      }
    }
  }

  function buildSingleJCardMarkup(tape, qrTargetUrl) {
    var norm = TE.normalizeTape(tape);
    var theme = TE.getShellTheme(hasStarterOrPro() ? norm.shellTheme : "retro_cream");
    var timingA = TE.computeSideTiming(norm.sideA, norm.cassetteSpec, norm.includeTrackGaps);
    var timingB = TE.computeSideTiming(norm.sideB, norm.cassetteSpec, norm.includeTrackGaps);
    var rows = [];
    norm.sideA.slice(0, 6).forEach(function (tr, i) {
      rows.push("<li>A" + (i + 1) + ". " + escapeHtml(tr.title) + " (" + TE.formatDuration(tr.durationSec) + ")</li>");
    });
    norm.sideB.slice(0, 4).forEach(function (tr, i) {
      rows.push("<li>B" + (i + 1) + ". " + escapeHtml(tr.title) + " (" + TE.formatDuration(tr.durationSec) + ")</li>");
    });
    var timingSummary = "A " + timingA.formattedUsed + (norm.sideB.length ? " · B " + timingB.formattedUsed : "");
    return (
      '<div class="jcard-blueprint-outer">' +
      '<span class="jcard-crop-tick jcard-crop-tl"></span><span class="jcard-crop-tick jcard-crop-tr"></span>' +
      '<span class="jcard-crop-tick jcard-crop-bl"></span><span class="jcard-crop-tick jcard-crop-br"></span>' +
      '<div class="jcard-panel-flap"><div><strong class="tabular-nums">' + escapeHtml(norm.cassetteSpec) + '</strong><div style="font-size:6pt;color:#475569;">7s Intro Buffer</div></div>' +
      '<div class="jcard-qr-box">' + TE.renderQrSvg(qrTargetUrl, "18mm") + '</div>' +
      '<div style="font-size:5.8pt;line-height:1.3;">Scan to hear Side A/B &amp; liner notes</div></div>' +
      '<div class="jcard-panel-spine"><div class="jcard-spine-inner tabular-nums">' + escapeHtml(norm.title || "SideB TapeLetter") + " · " + escapeHtml(norm.cassetteSpec) + "</div></div>" +
      '<div class="jcard-panel-front"><div><div class="jcard-front-stripe" style="background:linear-gradient(90deg,' + theme.stripeA + " 50%," + theme.stripeB + ' 50%);"></div>' +
      '<h2 class="jcard-front-title">' + escapeHtml(norm.title || "SideB TapeLetter") + "</h2>" +
      '<p class="jcard-front-route">FROM ' + escapeHtml(norm.sender || "Me") + " → TO " + escapeHtml(norm.recipient || "You") + "</p>" +
      '<ul class="jcard-track-list tabular-nums">' + rows.join("") + "</ul></div>" +
      '<div style="font-size:6pt;color:#64748B;border-top:0.2mm solid #E2E8F0;padding-top:1.5mm;display:flex;justify-content:space-between;"><span>SideB TapeLetter</span><span class="tabular-nums">' + timingSummary + "</span></div></div></div>"
    );
  }

  function renderBoxsetSheets() {
    var box = $("print-boxset-extra");
    if (!box) return;
    if (!hasPro() || !state.vaultTapes.length) {
      box.innerHTML = "";
      return;
    }
    var baseQr = (state.config && state.config.base_url) || "https://leonard1021-bot.github.io/sidebtapeletter/";
    var extras = state.vaultTapes.filter(function (vt) { return vt.id !== state.tape.id; }).slice(0, 12);
    box.innerHTML = extras.map(function (vt) {
      return '<div class="jcard-boxset-page">' + buildSingleJCardMarkup(vt, baseQr) + "</div>";
    }).join("");
  }

  function printJCard(includeBoxset) {
    if (!isPrintUnlocked()) {
      openOfferwallModal();
      return;
    }
    syncTapeFromInputs();
    renderPrintSheet();
    if (includeBoxset === true && hasPro()) {
      renderBoxsetSheets();
    } else if ($("print-boxset-extra")) {
      $("print-boxset-extra").innerHTML = "";
    }
    trackEvent("share_click", { type: "jcard_print" });
    window.print();
  }

  /* Rewarded Unlock & Offerwall */
  function grantRewardUnlock(source) {
    state.rewardUnlocked = true;
    safeWriteStorage(STORAGE_REWARD, { unlocked: true, source: source, at: new Date().toISOString() });
    renderPassStatus();
    showToast(t("toast_reward_done"));
    trackEvent("reward_unlock", { source: source });
  }

  var offerTimer = null;
  function openOfferwallModal() {
    if (window.googlefc && typeof window.googlefc.showOfferwall === "function") {
      try {
        window.googlefc.showOfferwall();
        grantRewardUnlock("offerwall");
        return;
      } catch (_e) {}
    }
    var modal = $("offerwall-modal");
    var btn = $("btn-offerwall-complete");
    var cd = $("offerwall-countdown");
    if (!modal || !btn || !cd) return;
    modal.hidden = false;
    btn.disabled = true;
    var sec = 5;
    cd.textContent = t("offerwall_wait_tpl").replace("{sec}", String(sec));
    if (offerTimer) clearInterval(offerTimer);
    offerTimer = setInterval(function () {
      sec -= 1;
      if (sec <= 0) {
        clearInterval(offerTimer);
        cd.textContent = t("offerwall_ready");
        btn.disabled = false;
      } else {
        cd.textContent = t("offerwall_wait_tpl").replace("{sec}", String(sec));
      }
    }, 1000);
  }

  /* Polar Customer Portal Pass Validation */
  function validatePassCode() {
    var input = $("input-pass-code");
    var feedback = $("pass-feedback");
    if (!input || !feedback) return;
    var code = String(input.value || "").trim().toUpperCase();
    if (!code) {
      feedback.className = "pass-feedback is-err";
      feedback.textContent = t("pass_empty_err");
      feedback.hidden = false;
      return;
    }

    var cfg = state.config || {};
    var validateUrl = cfg.polar_validate_url || "https://api.polar.sh/v1/customer-portal/license-keys/validate";
    var activateUrl = cfg.polar_activate_url || "https://api.polar.sh/v1/customer-portal/license-keys/activate";
    var orgId = cfg.polar_organization_id || "cca3d94f-9858-49af-83e5-184756a7e4cf";

    function postPolar(url, bodyObj) {
      return fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyObj)
      }).then(function (resp) {
        if (!resp.ok) throw new Error("status_" + resp.status);
        return resp.json();
      });
    }

    postPolar(validateUrl, { key: code, organization_id: orgId })
      .catch(function () {
        return postPolar(activateUrl, { key: code, organization_id: orgId, label: "SideB Browser" });
      })
      .then(function (data) {
        if (!data || data.status === "revoked" || data.status === "disabled") {
          throw new Error("inactive");
        }
        var prodId = String(data.benefit_id || data.product_id || "");
        var metaTier = data.meta && data.meta.tier ? String(data.meta.tier).toLowerCase() : "";
        var circleBenefits = Array.isArray(cfg.polar_circle_benefit_ids) ? cfg.polar_circle_benefit_ids : [];
        var tier = "starter";
        if (
          metaTier === "circle" ||
          metaTier === "pro" ||
          (cfg.polar_circle_product_id && prodId === cfg.polar_circle_product_id) ||
          (prodId && circleBenefits.indexOf(prodId) !== -1) ||
          code.indexOf("SBTPRO") === 0
        ) {
          tier = "circle";
        }
        state.passInfo = {
          tier: tier,
          keyLast4: code.slice(-4),
          validatedAt: new Date().toISOString()
        };
        safeWriteStorage(STORAGE_PASS, state.passInfo);
        feedback.className = "pass-feedback is-ok";
        feedback.textContent = tier === "circle" ? t("pass_ok_circle") : t("pass_ok_starter");
        feedback.hidden = false;
        renderPassStatus();
        renderShellSwatches();
        renderStoryPreview();
        renderPrintSheet();
      })
      .catch(function () {
        feedback.className = "pass-feedback is-err";
        feedback.textContent = t("pass_fail_err");
        feedback.hidden = false;
      });
  }

  /* Vault (Device Drawer & Pro Export/Import) */
  function renderVaultList() {
    var box = $("vault-list");
    if (!box) return;
    box.innerHTML = "";
    state.vaultTapes.slice(0, 8).forEach(function (vt, idx) {
      var row = document.createElement("div");
      row.className = "circle-link-row";
      row.innerHTML = "<span><strong>" + escapeHtml(vt.title || "Untitled") + "</strong> <span class='helper-text tabular-nums'>(" + vt.cassetteSpec + " · " + vt.sideA.length + "A/" + vt.sideB.length + "B)</span></span>";
      var loadBtn = document.createElement("button");
      loadBtn.type = "button";
      loadBtn.className = "btn btn-secondary";
      loadBtn.style.minHeight = "44px";
      loadBtn.textContent = state.lang === "ko" ? "불러오기" : "Open";
      loadBtn.addEventListener("click", function () {
        state.tape = TE.normalizeTape(vt);
        state.activeSide = "A";
        state.composerSide = "A";
        syncInputsFromTape();
        renderComposerHeader();
        renderShellSwatches();
        renderComposerTracklist();
        renderTimeGauge();
        renderDeck();
        renderFocusedLinerNote();
        renderStoryPreview();
        renderPrintSheet();
      });
      var rmBtn = document.createElement("button");
      rmBtn.type = "button";
      rmBtn.className = "btn btn-secondary";
      rmBtn.style.minHeight = "44px";
      rmBtn.textContent = "✕";
      rmBtn.addEventListener("click", function () {
        state.vaultTapes.splice(idx, 1);
        safeWriteStorage(STORAGE_VAULT, state.vaultTapes);
        renderVaultList();
      });
      var wrap = document.createElement("div");
      wrap.style.display = "flex";
      wrap.style.gap = "6px";
      wrap.appendChild(loadBtn);
      wrap.appendChild(rmBtn);
      row.appendChild(wrap);
      box.appendChild(row);
    });
  }

  /* Affiliates */
  function getAffiliateMap() {
    var map = {};
    var arr = state.config && Array.isArray(state.config.affiliates) ? state.config.affiliates : [];
    arr.forEach(function (a) { map[a.id] = a; });
    return map;
  }

  function bindAffiliateHooks(scopeEl) {
    (scopeEl || document).querySelectorAll("a[data-partner]").forEach(function (a) {
      if (a.dataset.boundAff === "1") return;
      a.dataset.boundAff = "1";
      a.addEventListener("click", function () {
        trackEvent("affiliate_click", { partner: a.getAttribute("data-partner") });
      });
    });
  }

  function renderAffiliates() {
    var grid = $("affiliate-grid");
    var partners = state.config && Array.isArray(state.config.affiliates) ? state.config.affiliates : [];
    if (grid) {
      grid.innerHTML = "";
      partners.forEach(function (p) {
        var card = document.createElement("article");
        card.className = "affiliate-card";
        var title = state.lang === "ko" ? p.label_ko : p.label;
        var desc = state.lang === "ko" ? p.description_ko : p.description;
        var cta = state.lang === "ko" ? p.cta_ko : p.cta;
        card.innerHTML =
          '<div><h3 style="margin:0 0 6px 0;">' + escapeHtml(title) + '</h3><p class="helper-text">' + escapeHtml(desc) + "</p></div>" +
          '<a class="btn btn-secondary" href="' + safeExternalUrl(p.url, "https://bookshop.org/") + '" target="_blank" rel="sponsored noopener noreferrer" data-partner="' + escapeHtml(p.id) + '">' + escapeHtml(cta) + "</a>";
        grid.appendChild(card);
      });
      bindAffiliateHooks(grid);
    }

    var map = getAffiliateMap();
    if ($("composer-partner-strip") && map.papier) {
      $("composer-partner-strip").innerHTML =
        '<a class="chip-link" href="' + safeExternalUrl(map.papier.url) + '" target="_blank" rel="sponsored noopener noreferrer" data-partner="papier">✉️ ' + escapeHtml(state.lang === "ko" ? map.papier.cta_ko : map.papier.cta) + "</a>";
      bindAffiliateHooks($("composer-partner-strip"));
    }
    if ($("jcard-partner-strip") && map.etsy) {
      $("jcard-partner-strip").innerHTML =
        '<a class="chip-link" href="' + safeExternalUrl(map.etsy.url) + '" target="_blank" rel="sponsored noopener noreferrer" data-partner="etsy">📼 ' + escapeHtml(state.lang === "ko" ? map.etsy.cta_ko : map.etsy.cta) + "</a>";
      bindAffiliateHooks($("jcard-partner-strip"));
    }
  }

  /* Hash Router (#tape= or #compose=) */
  function openLoadedTape(tape) {
    var normalized = TE.normalizeTape(tape);
    var timeCheck = TE.getTimeLockStatus(normalized);
    var gate = $("tape-unlock-gate");
    if (timeCheck.locked && gate) {
      state.pendingTimeLockedTape = normalized;
      state.listeningMode = false;
      state.sideALockedForReply = false;
      gate.hidden = false;
      if ($("listening-room")) $("listening-room").hidden = true;
      if ($("time-lock-countdown-wrap")) $("time-lock-countdown-wrap").hidden = false;
      if ($("quiz-lock-wrap")) $("quiz-lock-wrap").hidden = true;
      if ($("unlock-gate-desc")) $("unlock-gate-desc").textContent = t("unlock_gate_time").replace("{date}", new Date(normalized.unlockAt).toLocaleString());
      if (state.timeLockTimer) clearInterval(state.timeLockTimer);
      state.timeLockTimer = setInterval(function () {
        var next = TE.getTimeLockStatus(state.pendingTimeLockedTape);
        if ($("time-lock-countdown")) $("time-lock-countdown").textContent = next.formatted;
        if (!next.locked && state.pendingTimeLockedTape) {
          clearInterval(state.timeLockTimer);
          state.timeLockTimer = null;
          var unlockedTape = state.pendingTimeLockedTape;
          state.pendingTimeLockedTape = null;
          gate.hidden = true;
          openLoadedTape(unlockedTape);
        }
      }, 1000);
      if ($("time-lock-countdown")) $("time-lock-countdown").textContent = timeCheck.formatted;
      return;
    }

    state.pendingTimeLockedTape = null;
    state.pendingLockedToken = "";
    state.tape = normalized;
    state.listeningMode = true;
    state.sideALockedForReply = false;
    state.activeSide = "A";
    state.currentTrackIndex = 0;

    if (gate) gate.hidden = true;
    renderAllAfterHashLoad();
  }

  function renderAllAfterHashLoad() {
    syncInputsFromTape();
    renderComposerHeader();
    renderShellSwatches();
    renderComposerTracklist();
    renderTimeGauge();
    renderDeck();
    renderFocusedLinerNote();
    renderListeningRoom();
    renderStoryPreview();
    renderPrintSheet();
  }

  function checkInitialHash() {
    var hash = window.location.hash || "";
    if (hash.indexOf("#tape=") === 0) {
      var token = hash.slice(6);
      var info = TE.inspectTapeToken(token);
      if (info.status === "open" && info.tape) {
        state.lang = resolveInitialLanguage(info.tape.lang);
        openLoadedTape(info.tape);
      } else if (info.status === "locked") {
        state.pendingLockedToken = token;
        if ($("tape-unlock-gate")) $("tape-unlock-gate").hidden = false;
        if ($("quiz-lock-wrap")) $("quiz-lock-wrap").hidden = false;
        if ($("time-lock-countdown-wrap")) $("time-lock-countdown-wrap").hidden = true;
        if ($("unlock-gate-desc")) $("unlock-gate-desc").textContent = t("unlock_gate_quiz");
        if ($("quiz-lock-question")) $("quiz-lock-question").textContent = "Q. " + info.question;
      }
      return;
    }
    if (hash.indexOf("#compose=") === 0) {
      var invite = TE.decodeTapeToken(hash.slice(9));
      if (invite) {
        state.tape = invite;
        state.listeningMode = false;
        syncInputsFromTape();
        renderAllAfterHashLoad();
      }
    }
  }

  /* Event Bindings */
  function bindEvents() {
    if ($("lang-toggle")) {
      $("lang-toggle").addEventListener("click", function () {
        state.lang = state.lang === "ko" ? "en" : "ko";
        try { window.localStorage.setItem(STORAGE_LANG, state.lang); } catch (_e) {}
        renderLanguage();
      });
    }

    if ($("btn-sample-1")) $("btn-sample-1").addEventListener("click", function () { loadSample(1); });
    if ($("btn-sample-2")) $("btn-sample-2").addEventListener("click", function () { loadSample(2); });
    if ($("btn-sample-3")) $("btn-sample-3").addEventListener("click", function () { loadSample(3); });

    if ($("btn-deck-play")) $("btn-deck-play").addEventListener("click", togglePlay);
    if ($("btn-deck-prev")) $("btn-deck-prev").addEventListener("click", function () { stepTrack(-1); });
    if ($("btn-deck-next")) $("btn-deck-next").addEventListener("click", function () { stepTrack(1); });
    if ($("btn-flip-side")) $("btn-flip-side").addEventListener("click", function () { flipDeckSide(); });
    if ($("btn-ambient-toggle")) $("btn-ambient-toggle").addEventListener("click", cycleAmbience);

    var audioEl = $("preview-audio");
    if (audioEl) {
      audioEl.addEventListener("timeupdate", function () {
        var dur = audioEl.duration || 30;
        var cur = audioEl.currentTime || 0;
        if ($("deck-time-elapsed")) {
          $("deck-time-elapsed").textContent = TE.formatDuration(cur) + " / " + TE.formatDuration(dur);
        }
        if ($("deck-progress-fill")) {
          $("deck-progress-fill").style.width = Math.min(100, (cur / dur) * 100) + "%";
        }
      });
      audioEl.addEventListener("ended", function () {
        stepTrack(1);
        startPlayback();
      });
    }

    document.querySelectorAll("#spec-chip-row [data-spec]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.tape.cassetteSpec = btn.getAttribute("data-spec");
        syncInputsFromTape();
        renderDeck();
        renderTimeGauge();
        renderStoryPreview();
        renderPrintSheet();
      });
    });

    if ($("toggle-track-gaps")) {
      $("toggle-track-gaps").addEventListener("change", function () {
        state.tape.includeTrackGaps = Boolean($("toggle-track-gaps").checked);
        renderTimeGauge();
        renderPrintSheet();
      });
    }

    if ($("btn-upgrade-c90")) {
      $("btn-upgrade-c90").addEventListener("click", function () {
        state.tape.cassetteSpec = "C-90";
        syncInputsFromTape();
        renderDeck();
        renderTimeGauge();
      });
    }

    if ($("btn-move-overflow-sideb")) {
      $("btn-move-overflow-sideb").addEventListener("click", function () {
        if (state.composerSide === "A" && state.tape.sideA.length >= 1) {
          var moved = state.tape.sideA.pop();
          state.tape.sideB.push(moved);
          if (state.currentTrackIndex >= state.tape.sideA.length) {
            state.currentTrackIndex = Math.max(0, state.tape.sideA.length - 1);
          }
          renderComposerTracklist();
          renderTimeGauge();
          renderDeck();
          renderFocusedLinerNote();
          renderStoryPreview();
          renderPrintSheet();
        }
      });
    }

    ["input-tape-title", "input-sender-name", "input-recipient-name", "input-tape-quote"].forEach(function (id) {
      if ($(id)) {
        $(id).addEventListener("input", function () {
          syncTapeFromInputs();
          renderDeck();
          renderStoryPreview();
          renderPrintSheet();
        });
      }
    });

    if ($("track-search-form")) {
      $("track-search-form").addEventListener("submit", function (e) {
        e.preventDefault();
        searchSongs($("input-track-search") ? $("input-track-search").value : "");
      });
    }

    document.querySelectorAll("[data-lock]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.lockMode = btn.getAttribute("data-lock");
        document.querySelectorAll("[data-lock]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        if ($("lock-time-fields")) $("lock-time-fields").hidden = state.lockMode !== "time";
        if ($("lock-quiz-fields")) $("lock-quiz-fields").hidden = state.lockMode !== "quiz";
      });
    });

    if ($("btn-seal-side-a")) $("btn-seal-side-a").addEventListener("click", function () { sealCurrentTape(false); });
    if ($("btn-seal-roundtrip-tape")) $("btn-seal-roundtrip-tape").addEventListener("click", function () { sealCurrentTape(true); });

    if ($("btn-copy-tape-link")) {
      $("btn-copy-tape-link").addEventListener("click", function () {
        var val = $("output-tape-url") ? $("output-tape-url").value : window.location.href;
        copyTextSafe(val).then(function () {
          showToast(t("toast_link_copied"));
          trackEvent("share_click", { type: "tape_link" });
        });
      });
    }

    if ($("btn-native-share-tape")) {
      $("btn-native-share-tape").addEventListener("click", function () {
        var val = $("output-tape-url") ? $("output-tape-url").value : window.location.href;
        if (navigator.share) {
          navigator.share({ title: state.tape.title || "SideB TapeLetter", url: val }).catch(function () {});
        } else {
          copyTextSafe(val).then(function () { showToast(t("toast_link_copied")); });
        }
        trackEvent("share_click", { type: "tape_link" });
      });
    }

    if ($("btn-save-to-vault")) {
      $("btn-save-to-vault").addEventListener("click", function () {
        syncTapeFromInputs();
        state.vaultTapes.unshift(TE.normalizeTape(state.tape));
        state.vaultTapes = state.vaultTapes.slice(0, 20);
        safeWriteStorage(STORAGE_VAULT, state.vaultTapes);
        renderVaultList();
        showToast(t("toast_vault_saved"));
      });
    }

    if ($("btn-start-sideb-reply")) {
      $("btn-start-sideb-reply").addEventListener("click", function () {
        state.sideALockedForReply = true;
        state.composerSide = "B";
        flipDeckSide("B");
        renderComposerHeader();
        renderComposerTracklist();
        renderTimeGauge();
        if ($("studio-builder")) $("studio-builder").scrollIntoView({ behavior: "smooth" });
      });
    }

    if ($("btn-back-to-studio")) {
      $("btn-back-to-studio").addEventListener("click", function () {
        state.listeningMode = false;
        state.sideALockedForReply = false;
        state.pendingLockedToken = "";
        state.pendingTimeLockedTape = null;
        if ($("tape-unlock-gate")) $("tape-unlock-gate").hidden = true;
        state.composerSide = "A";
        renderListeningRoom();
        renderComposerHeader();
        if ($("studio-builder")) $("studio-builder").scrollIntoView({ behavior: "smooth" });
      });
    }

    if ($("btn-unlock-tape")) {
      $("btn-unlock-tape").addEventListener("click", function () {
        var attempt = $("input-unlock-answer") ? $("input-unlock-answer").value : "";
        TE.unlockTapeToken(state.pendingLockedToken, attempt).then(function (unlocked) {
          if (!unlocked) {
            if ($("quiz-lock-error")) {
              $("quiz-lock-error").textContent = t("quiz_wrong");
              $("quiz-lock-error").hidden = false;
            }
            return;
          }
          if ($("quiz-lock-error")) $("quiz-lock-error").hidden = true;
          openLoadedTape(unlocked);
        });
      });
    }

    if ($("btn-run-circle-match")) $("btn-run-circle-match").addEventListener("click", runCircleMatch);
    if ($("btn-prefill-circle-6")) $("btn-prefill-circle-6").addEventListener("click", function () { loadSample(3); });

    if ($("btn-download-story-png")) $("btn-download-story-png").addEventListener("click", function () { exportStoryPng(false); });
    if ($("btn-print-jcard")) $("btn-print-jcard").addEventListener("click", function () { printJCard(false); });

    if ($("btn-unlock-share-story")) $("btn-unlock-share-story").addEventListener("click", function () { exportStoryPng(true); });
    if ($("btn-unlock-offerwall")) $("btn-unlock-offerwall").addEventListener("click", openOfferwallModal);
    if ($("btn-close-offerwall")) $("btn-close-offerwall").addEventListener("click", function () { $("offerwall-modal").hidden = true; });
    if ($("btn-offerwall-complete")) {
      $("btn-offerwall-complete").addEventListener("click", function () {
        $("offerwall-modal").hidden = true;
        grantRewardUnlock("offerwall");
      });
    }

    if ($("btn-open-pass-modal")) $("btn-open-pass-modal").addEventListener("click", function () { $("pass-modal").hidden = false; });
    if ($("btn-open-pass-from-gate")) $("btn-open-pass-from-gate").addEventListener("click", function () { $("pass-modal").hidden = false; });
    if ($("btn-close-pass-modal")) $("btn-close-pass-modal").addEventListener("click", function () { $("pass-modal").hidden = true; });
    if ($("btn-activate-pass")) $("btn-activate-pass").addEventListener("click", validatePassCode);
    if ($("btn-deactivate-pass")) {
      $("btn-deactivate-pass").addEventListener("click", function () {
        state.passInfo = null;
        try { window.localStorage.removeItem(STORAGE_PASS); } catch (_e) {}
        if ($("pass-feedback")) {
          $("pass-feedback").className = "pass-feedback is-ok";
          $("pass-feedback").textContent = t("pass_cleared");
          $("pass-feedback").hidden = false;
        }
        renderPassStatus();
        renderShellSwatches();
      });
    }
    if ($("btn-buy-starter-pass")) {
      $("btn-buy-starter-pass").addEventListener("click", function () { trackEvent("checkout_click", { tier: "starter_5" }); });
    }
    if ($("btn-buy-circle-pass")) {
      $("btn-buy-circle-pass").addEventListener("click", function () { trackEvent("checkout_click", { tier: "circle_15" }); });
    }

    if ($("btn-export-vault")) {
      $("btn-export-vault").addEventListener("click", function () {
        if (!hasPro()) {
          showToast(t("toast_pro_needed"));
          $("pass-modal").hidden = false;
          return;
        }
        var payload = TE.createVaultBackup(state.vaultTapes.length ? state.vaultTapes : [state.tape]);
        triggerDownloadBlob(new Blob([payload], { type: "application/json" }), "sideb-tape-vault.tapenote.json");
      });
    }

    if ($("input-import-vault")) {
      $("input-import-vault").addEventListener("change", function (e) {
        if (!hasPro()) {
          showToast(t("toast_pro_needed"));
          $("pass-modal").hidden = false;
          return;
        }
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        file.text().then(function (txt) {
          var parsed = TE.parseVaultBackup(txt);
          if (parsed && parsed.length) {
            state.vaultTapes = parsed;
            safeWriteStorage(STORAGE_VAULT, state.vaultTapes);
            renderVaultList();
            showToast(t("toast_vault_saved"));
          }
        });
      });
    }

    if ($("btn-print-boxset")) {
      $("btn-print-boxset").addEventListener("click", function () {
        if (!hasPro()) {
          showToast(t("toast_pro_needed"));
          $("pass-modal").hidden = false;
          return;
        }
        if (!state.vaultTapes.length) {
          showToast(t("toast_boxset_empty"));
        }
        printJCard(true);
      });
    }
  }

  function applyConfig(cfg) {
    state.config = cfg || {};
    if ($("btn-buy-starter-pass")) $("btn-buy-starter-pass").href = safeExternalUrl(state.config.polar_starter_checkout_url, "https://polar.sh/");
    if ($("btn-buy-circle-pass")) $("btn-buy-circle-pass").href = safeExternalUrl(state.config.polar_circle_checkout_url, "https://polar.sh/");
    renderAffiliates();
  }

  function init() {
    state.lang = resolveInitialLanguage();
    var rew = safeReadStorage(STORAGE_REWARD, null);
    state.rewardUnlocked = Boolean(rew && rew.unlocked);
    state.passInfo = safeReadStorage(STORAGE_PASS, null);
    state.vaultTapes = safeReadStorage(STORAGE_VAULT, []);

    bindEvents();
    checkInitialHash();

    Promise.all([
      fetch("data/config.json").then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }),
      fetch("data/sample_tapes.json").then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }),
      fetch("data/liner_prompts.json").then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
    ]).then(function (res) {
      applyConfig(res[0]);
      if (res[1]) {
        state.samplesData = res[1];
        renderSearchResults(getFallbackCatalog().slice(0, 5));
        var params = new URLSearchParams(window.location.search || "");
        var preset = params.get("preset");
        if (!window.location.hash && (preset === "sample_1" || preset === "sample_2" || preset === "sample_3")) {
          var pIdx = Number(preset.split("_")[1]);
          if (pIdx >= 1 && pIdx <= 3) loadSample(pIdx);
        }
      }
      if (res[2] && Array.isArray(res[2].prompts)) {
        state.prompts = res[2].prompts;
      }
      renderLanguage();
      renderVaultList();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
