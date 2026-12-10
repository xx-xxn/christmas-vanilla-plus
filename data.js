/* 사이트 내용은 이 파일만 고치면 됩니다. 사용법은 UPDATING.md 참고.
   status: "done" = 확인 완료 / "review" = 파일 검수 완료, 인게임 확인 전 / "planned" = 예정 */
window.SITE = {
  title: "연말 크리스마스 서버",
  version: "Minecraft Java 1.21.11 · Paper · Java 21",
  updated: "2026-12-11", /* 내용을 고칠 때마다 이 날짜(년-월-일)도 바꿔 주세요 */
  statusLabel: { done: "확인 완료", review: "제작 파일 확인 · 추가 검수 전", planned: "예정" },
  progress: [
    { status: "done", items: ["문", "상자·보관함", "갑옷·장비", "무기·도구", "작업대", "대장장이 작업대", "화로", "용광로", "훈연기", "모루·숫돌", "통 v0.2", "책장 v0.5", "일반·영혼 랜턴 v0.2", "구리 랜턴 v0.1"] },
    { status: "review", items: ["조명 v0.7", "발광석 v0.17", "시즌 리소스팩 v0.3.0 · 신규 아이템 모델 75종", "크리스마스 양털·색유리·양초·케이크·비컨·종"] },
    { status: "planned", items: ["나뭇잎", "카펫"] }
  ],
  /* 제공받은 현재 작업물 소개. 실제 ZIP 배포/검증 기능은 의도적으로 제공하지 않습니다. */
  environment: "Minecraft Java 1.21.11 · Paper · Java 21",
  workPackages: [
    {
      id: "wintershop",
      category: "NPC · 경제",
      title: "겨울시장",
      version: "WinterNPC 1.1.0",
      featured: true,
      summary: "NPC의 카드형 상점에서 겨울 농작물과 어종을 거래하고, WinterEconomy에서 원 단위로 잔액을 처리합니다.",
      highlights: ["구매 · 판매", "등급별 수확물", "수량 및 총액 확인"],
      note: "격리 Paper 서버에서 대체 아이템 API로 거래와 실패 시 복원을 확인했습니다. 실제 ItemsAdder를 적용한 인게임 화면 검수는 남아 있습니다."
    },
    {
      id: "winter-farm-fish",
      category: "농사 · 낚시",
      title: "겨울 농장과 낚시",
      version: "WinterFarming 2.1.6 · WinterFishing 1.3.0",
      featured: false,
      summary: "겨울 작물 다섯 종과 수산물 열일곱 종을 ItemsAdder 외형으로 구현했습니다.",
      highlights: ["작물 성장 0~3단계", "등급별 수확물 아이콘", "겨울 낚싯대와 수산물"],
      note: "최신 작물 및 상점 연동의 전체 인게임 검수는 진행 전입니다."
    },
    {
      id: "winter-pack-port",
      category: "리소스팩",
      title: "시즌 리소스팩 1.21.11 이식",
      version: "Season 0.3.0 · 팩 형식 75.0",
      featured: false,
      summary: "26.3 원본의 크리스마스 블록·엔티티·GUI 외형을 Paper 1.21.11에서 사용하는 클라이언트 기준으로 옮겼습니다.",
      highlights: ["엔티티 텍스처 경로 10개 수정", "커스텀 모델 참조 검사"],
      note: "파일과 참조를 점검했습니다. 순정 클라이언트의 실제 렌더링은 검수 전입니다."
    },
    {
      id: "season",
      category: "시즌 서버 기반",
      title: "시즌 서버 · 이전 26.3 빌드",
      version: "v0.3.0",
      featured: true,
      summary: "ChristmasCore 플러그인과 크리스마스 시즌 리소스팩으로 구성한 서버 기본 작업물입니다.",
      highlights: ["ChristmasCore 플러그인", "Christmas Vanilla+ 시즌 리소스팩", "반야생 경제 서버 구축의 기본 구성"],
      note: "ZIP 내부 검수 문서에서 로컬 2인 접속·NPC 광산 상점 거래·귀환·세이브권·치장 일부·무료 이벤트 동작을 확인했습니다. 전체 20인 환경은 미검증입니다."
    },
    {
      id: "snow",
      category: "겨울 환경 기능",
      title: "지속 강설",
      version: "v1.2",
      featured: false,
      summary: "겨울의 분위기를 유지하는 별도 환경 시스템 작업물입니다.",
      highlights: ["오버월드 전체 지속 강설", "최대 4겹 적설", "강·바다 수면 결빙"],
      note: "게임 내 성능 및 적용 결과는 별도 검수가 필요합니다."
    },
    {
      id: "village",
      category: "월드 건축",
      title: "크리스마스 마을",
      version: "v0.1.0",
      featured: false,
      summary: "트리와 상점가를 중심으로 구성한 크리스마스 마을 초기 월드입니다.",
      highlights: ["크리스마스 트리", "마을 상점가", "월드에딧을 활용한 추가 건축 예정"],
      note: "초기 건축본이며 마을 전체가 완성된 상태는 아닙니다."
    }
  ],
  /* ---------- 리소스팩: tabs의 각 항목이 탭 하나입니다. size: l(가로 전체) / m(절반) ---------- */
  resourcepack: {
    desc: "Christmas Vanilla+ · 바닐라의 모습은 지키고 분위기만 크리스마스로 바꾼 리소스팩입니다.",
    note: "시즌 v0.3.0 첫 번째 이미지는 실제 2인 로컬 테스트에서 촬영한 게임 화면입니다. 다른 이미지는 포함된 실제 텍스처·모델로 만든 미리보기이며, 인게임 촬영이나 전종 게임 검수를 뜻하지 않습니다.",
    tabs: [
      { id: "blocks", label: "블럭", images: [
        { src: "doors.png", caption: "문 18종", alt: "크리스마스 장식이 붙은 문 18종", size: "l", status: "done" },
        { src: "storage-chests.png", caption: "상자 · 덫 상자 · 엔더 상자 · 크리스마스 상자", alt: "선물 상자 모양의 상자 4종", size: "l", status: "done" },
        { src: "storage-copper.png", caption: "구리 상자 4단계", alt: "구리 상자 산화 4단계", size: "m", status: "done" },
        { src: "storage-shulker.png", caption: "셜커 상자 17종", alt: "리본이 묶인 셜커 상자 17종", size: "l", status: "done" },
        { src: "ws-basic.png", caption: "작업대 · 화로", alt: "작업대와 화로", size: "l", status: "done" },
        { src: "ws-smithing.png", caption: "대장장이 작업대", alt: "대장장이 작업대", size: "m", status: "done" },
        { src: "ws-blast.png", caption: "용광로", alt: "꺼진 용광로와 켜진 용광로", size: "m", status: "done" },
        { src: "ws-smoker.png", caption: "훈연기", alt: "꺼진 훈연기와 켜진 훈연기", size: "m", status: "done" },
        { src: "ws-barrel.png", caption: "통 v0.2", alt: "닫힌 통과 열린 통", size: "m", status: "done" },
        { src: "shelves-four.png", caption: "책장 v0.5 · 네 방향 디자인", alt: "네 방향 책장", size: "l", status: "done" },
        { src: "shelves-carved.png", caption: "조각된 책장 (빈 칸 / 채운 예시)", alt: "조각된 책장", size: "m", status: "done" },
        { src: "season-wool-v030.png", caption: "시즌 리소스팩 v0.3.0 · 겨울 양털 16색", alt: "겨울 패턴의 16종 양털 블록 완성 형태 미리보기", size: "l", status: "review" },
        { src: "season-glass-v030.png", caption: "시즌 리소스팩 v0.3.0 · 색유리 16색", alt: "겨울 색유리 16종을 블록 형태로 보여주는 미리보기", size: "l", status: "review" } ]},
      { id: "lights", label: "조명", images: [
        { src: "lanterns-main.png", caption: "랜턴 · 영혼 랜턴 v0.2", alt: "솔잎 장식 랜턴과 서리 장식 영혼 랜턴", size: "l", status: "done" },
        { src: "lanterns-copper.png", caption: "구리 랜턴 v0.1 · 산화 4단계", alt: "구리 랜턴 산화 4단계", size: "m", status: "done" },
        { src: "light-glowstone.png", caption: "발광석 v0.17", alt: "눈결정 무늬 발광석", size: "m", status: "review" },
        { src: "light-sea.png", caption: "바다 랜턴", alt: "눈결정 무늬 바다 랜턴", size: "m", status: "review" },
        { src: "light-redstone.png", caption: "레드스톤 조명 (꺼짐 / 켜짐)", alt: "꺼진 레드스톤 조명과 켜진 레드스톤 조명", size: "m", status: "review" },
        { src: "fix-froglights.png", caption: "개구리불 3종", alt: "빨간색, 초록색, 은색 개구리불", size: "l", status: "review" },
        { src: "fix-torches.png", caption: "횃불 · 영혼 횃불 (바닥 / 벽면 / 아이템)", alt: "횃불과 영혼 횃불", size: "l", status: "review" },
        { src: "fix-jack.png", caption: "잭오랜턴 · 겨울 호박 조명", alt: "전나무 무늬 잭오랜턴", size: "m", status: "review" },
        { src: "fix-endrod.png", caption: "엔드 막대 (수직 / 수평)", alt: "엔드 막대", size: "m", status: "review" } ]},
      { id: "items", label: "아이템", images: [
        { src: "equipment.png", caption: "재질별 갑옷 · 말 갑옷 · 착용 앞면 · 방패", alt: "재질별 갑옷과 장비", size: "l", status: "done" },
        { src: "tools.png", caption: "재질별 도구 42종과 특수 도구", alt: "재질별 도구와 특수 도구", size: "l", status: "done" } ]},
      { id: "entities", label: "엔티티", images: [
        { src: "storage-boats.png", caption: "상자 보트 · 뗏목 · 광산 수레", alt: "상자 보트와 광산 수레", size: "l", status: "done" } ]},
      { id: "season", label: "시즌 v0.3.0", images: [
        { src: "season-ingame-v030.jpg", caption: "시즌 서버 v0.3.0 · 실제 로컬 플레이 화면 (산타 모자·얼음 곡괭이·눈사람 펫)", alt: "실제 게임 화면에서 산타 모자와 얼음 곡괭이, 꼬마 눈사람 펫을 착용한 플레이어", size: "l", status: "done" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFarming/itemsadder/contents/winterfarming/textures/item/aurora_berry.png", caption: "겨울 농작물 · aurora berry", alt: "aurora berry 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFarming/itemsadder/contents/winterfarming/textures/item/cabbage.png", caption: "겨울 농작물 · cabbage", alt: "cabbage 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFarming/itemsadder/contents/winterfarming/textures/item/crystal_root.png", caption: "겨울 농작물 · crystal root", alt: "crystal root 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFarming/itemsadder/contents/winterfarming/textures/item/frost_berry.png", caption: "겨울 농작물 · frost berry", alt: "frost berry 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFarming/itemsadder/contents/winterfarming/textures/item/radish.png", caption: "겨울 농작물 · radish", alt: "radish 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFishing/itemsadder/contents/winterfishing/textures/item/arctic_char.png", caption: "겨울 수산물 · arctic char", alt: "arctic char 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFishing/itemsadder/contents/winterfishing/textures/item/atlantic_halibut.png", caption: "겨울 수산물 · atlantic halibut", alt: "atlantic halibut 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFishing/itemsadder/contents/winterfishing/textures/item/capelin.png", caption: "겨울 수산물 · capelin", alt: "capelin 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFishing/itemsadder/contents/winterfishing/textures/item/clam.png", caption: "겨울 수산물 · clam", alt: "clam 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFishing/itemsadder/contents/winterfishing/textures/item/deep_sea_angler.png", caption: "겨울 수산물 · deep sea angler", alt: "deep sea angler 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFishing/itemsadder/contents/winterfishing/textures/item/glacier_dragonfish.png", caption: "겨울 수산물 · glacier dragonfish", alt: "glacier dragonfish 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFishing/itemsadder/contents/winterfishing/textures/item/greenland_shark.png", caption: "겨울 수산물 · greenland shark", alt: "greenland shark 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFishing/itemsadder/contents/winterfishing/textures/item/halfbeak.png", caption: "겨울 수산물 · halfbeak", alt: "halfbeak 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFishing/itemsadder/contents/winterfishing/textures/item/herring.png", caption: "겨울 수산물 · herring", alt: "herring 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFishing/itemsadder/contents/winterfishing/textures/item/mackerel.png", caption: "겨울 수산물 · mackerel", alt: "mackerel 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFishing/itemsadder/contents/winterfishing/textures/item/mussel.png", caption: "겨울 수산물 · mussel", alt: "mussel 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFishing/itemsadder/contents/winterfishing/textures/item/pollock.png", caption: "겨울 수산물 · pollock", alt: "pollock 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFishing/itemsadder/contents/winterfishing/textures/item/puffer.png", caption: "겨울 수산물 · puffer", alt: "puffer 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFishing/itemsadder/contents/winterfishing/textures/item/red_rockfish.png", caption: "겨울 수산물 · red rockfish", alt: "red rockfish 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFishing/itemsadder/contents/winterfishing/textures/item/sablefish.png", caption: "겨울 수산물 · sablefish", alt: "sablefish 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFishing/itemsadder/contents/winterfishing/textures/item/scallop.png", caption: "겨울 수산물 · scallop", alt: "scallop 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "https://raw.githubusercontent.com/xx-xxn/christmas-server-workspace/main/plugins/WinterFishing/itemsadder/contents/winterfishing/textures/item/wolffish.png", caption: "겨울 수산물 · wolffish", alt: "wolffish 최신 아이템 텍스처", size: "m", status: "review" },
        { src: "season-cosmetics-v030.png", caption: "치장 16종 · 머리·날개·가방·공중 장식 3D 모델 미리보기", alt: "서로 다른 모델을 가진 크리스마스 치장품 16종", size: "l", status: "review" },
        { src: "season-pets-v030.png", caption: "장식용 펫 4종 · 비전투 동행 모델", alt: "꼬마 눈사람·미니 순록·북극여우·선물 정령", size: "l", status: "review" },
        { src: "season-utilities-v030.png", caption: "마을 귀환서 · 인벤토리 세이브권 · 무료 룰렛권", alt: "서버 생활과 이벤트에 사용하는 세 가지 신규 아이템", size: "l", status: "review" }
      ] }
    ]
  },
  /* 시즌 0.3.0 ZIP 내부의 docs/verification.md 기준.
     'tested' = 로컬 2인 확인, 'review'=제작 파일 확인·일부 검수, 'planned'=향후 계획. */
  commands: {
    desc: "ChristmasCore v0.3.0에 포함된 서버 편의 기능입니다. 확인된 로컬 2인 테스트와 추가 검수 범위를 구분합니다.",
    cards: [
      { title: "/tpa · /tpaccept · /tpdeny", status: "tested", text: "플레이어 간 이동 요청·수락·거절. 2인 로컬 클라이언트에서 요청과 수락 후 실제 이동을 확인했습니다.", open: "20인 동시 접속 및 서버 운영 환경 검수는 별도입니다." },
      { title: "/balance · NPC 거래", status: "tested", text: "눈꽃 코인 잔액 표시와 광산 상점 거래. 석탄 2개 판매(6코인)와 철괴 1개 구매(12코인), 잔액 복원 테스트를 확인했습니다.", open: "다른 상점 품목과 장기 경제 밸런스는 검증이 필요합니다." },
      { title: "마을 귀환서", status: "tested", text: "마을 스폰으로 이동하는 소비형 아이템. 귀환 성공 시 2장 중 1장 소모를 확인했습니다.", open: "월드별 정책 및 악용 방지 검수는 계속 진행합니다." },
      { title: "인벤토리 세이브권", status: "tested", text: "사망 시 조건에 따라 자동 소비해 인벤토리를 보호합니다. 로컬 테스트에서 실제 아이템 보존을 확인했습니다.", open: "다른 사망 처리 플러그인과의 충돌은 검수 대상입니다." },
      { title: "/치장 · /펫", status: "review", text: "옷장과 동행 펫 선택 기능. 산타 모자·꼬마 눈사람 착용과 다른 클라이언트에서의 모델 표시, 로그아웃 시 엔티티 정리를 확인했습니다.", open: "나머지 치장·펫 전종의 자세/시야/성능 검수는 진행 전입니다." }
    ]
  },
  mods: {
    desc: "Paper용 ChristmasCore v0.3.0 및 시즌 리소스팩으로 제작된 내용입니다. 일부 기능은 2인 로컬 테스트 완료, 나머지는 개별 게임 검수가 필요합니다.",
    cards: [
      { title: "ChristmasCore v0.3.0 · 서버 기본 구성", status: "tested", text: "Paper 26.3 빌드 273 · Java 25.0.5.1에서 2인 로컬 접속, 순정 클라이언트의 시즌 리소스팩 적용과 서버 기초 검수를 기록했습니다.", open: "20인 부하 테스트와 실제 운영 서버 검증 전입니다." },
      { title: "경제 · NPC 상점 4종", status: "review", text: "광물·농사·낚시·잡화 상점 구조와 눈꽃 코인 거래를 구현했습니다. 광물 상점에서 판매/구매 테스트를 확인했습니다.", open: "상점별 모든 품목 및 밸런스 검증은 별도입니다." },
      { title: "겨울 농작물 6종", status: "review", text: "서리딸기 등 겨울 작물 6종의 수확물·씨앗·성장 단계 모델이 포함됐습니다. 서리딸기는 심기, 4단계 성장, 재시작 후 복원, 수확을 테스트했습니다.", open: "나머지 5종의 개별 재배·성장 플레이는 추가 검수 대상입니다." },
      { title: "겨울 어종 6종", status: "review", text: "겨울 어종 여섯 종의 신규 아이템 텍스처·모델과 바닐라 낚시 성공 시 확률 등장 시스템을 포함했습니다.", open: "어종별 장기 어획률과 NPC 판매 경제는 추가 검증이 필요합니다." },
      { title: "치장품 16종", status: "review", text: "머리·날개·가방·공중 장식 모델 16종이 시즌 팩에 포함됩니다. 산타 모자 착용을 테스트했습니다. 손 소품은 없습니다.", open: "나머지 모델 착용·모든 자세·작업대 조합은 추가 검수 대상입니다." },
      { title: "장식용 펫 4종", status: "review", text: "꼬마 눈사람·미니 순록·북극여우·선물 정령 모델과 플레이어 동행 시스템이 포함됐습니다. 꼬마 눈사람 착용을 2인 로컬 환경에서 확인했습니다.", open: "전 종의 위치 보정과 부하 검수는 추가로 필요합니다." },
      { title: "무료 크리스마스 룰렛 · 공동 트리 이벤트", status: "tested", text: "본인 무료 룰렛권 발급·1회 사용·재사용 방지와 공동 트리 등록·참여·중복 참여 방지를 확인했습니다.", open: "장기 이용과 실제 서버 인원 환경은 검수 예정입니다." },
      { title: "서버 최적화 · 월드 백업", status: "review", text: "테스트 서버 종료 후 백업/압축 해제 및 플레이어 데이터 복원을 검수했습니다. 서버 실행 중 백업 요청은 거부합니다.", open: "20인 동시 접속 부하, 드롭 아이템 정책과 운영 환경 검수는 미완료입니다." }
    ]
  }
};