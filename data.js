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
      category: "NPC · 경제 · 제작 중",
      title: "겨울시장",
      version: "WinterNPC 1.1.0",
      featured: true,
      summary: "한글 명령으로 만든 NPC에 카드형 상점을 연결해 겨울 농작물과 어종을 사고팝니다. 거래 금액은 WinterEconomy의 원 단위 잔액으로 처리합니다. 상점은 아직 제작 단계입니다.",
      highlights: ["한글 NPC 명령 · 계정 스킨 · 3블록 시선 추적", "겨울시장: 판매 40종(농작물 등급 23 · 수산물 17) · 구매 8종", "구매/판매 탭 · 수량 조절 · 총액과 잔액 확인", "잔액 부족·인벤토리 공간 부족 시 거래 취소"],
      note: "제작 중입니다. 격리 Paper 서버에서 대체 아이템 API로 구매·판매와 잔액 부족 시 복원을 확인했습니다. 실제 ItemsAdder와 마인크래프트 클라이언트에서의 카드 배치·클릭 위치·여러 플레이어 동시 거래, 가격 확정은 남아 있습니다. NPC 이동 기능은 아직 없습니다."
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
      summary: "시즌 리소스팩의 크리스마스 블록·엔티티·GUI 외형을 Paper 1.21.11에서 사용하는 클라이언트 기준으로 옮겼습니다.",
      highlights: ["엔티티 텍스처 경로 10개 수정", "커스텀 모델 참조 검사"],
      note: "파일과 참조를 점검했습니다. 순정 클라이언트의 실제 렌더링은 검수 전입니다."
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
    note: "시즌 v0.3.0 이미지는 포함된 실제 텍스처·모델로 만든 미리보기이며, 인게임 촬영이나 전종 게임 검수를 뜻하지 않습니다.",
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
        { src: "season-crops-v030.png", caption: "겨울 농작물 6종 · 완성 아이템 및 성장 모델 미리보기", alt: "서리딸기·눈꽃 양배추·겨울무·설탕열매·겨울대파·별빛 완두", size: "l", status: "review" },
        { src: "season-fish-v030.png", caption: "겨울 어종 6종 · 완성 아이템", alt: "눈송이 송어·얼음 빙어·오로라 연어·크리스마스 잉어·서리 가자미·북극 은어", size: "l", status: "review" },
        { src: "season-cosmetics-v030.png", caption: "치장 16종 · 머리·날개·가방·공중 장식 3D 모델 미리보기", alt: "서로 다른 모델을 가진 크리스마스 치장품 16종", size: "l", status: "review" },
        { src: "season-pets-v030.png", caption: "장식용 펫 4종 · 비전투 동행 모델", alt: "꼬마 눈사람·미니 순록·북극여우·선물 정령", size: "l", status: "review" },
        { src: "season-tool-skins-v030.png", caption: "도구 스킨 10종 · 픽셀 아이템", alt: "겨울 테마의 곡괭이·도끼·삽·괭이·낚싯대·검 스킨", size: "l", status: "review" },
        { src: "season-utilities-v030.png", caption: "마을 귀환서 · 인벤토리 세이브권 · 무료 룰렛권", alt: "서버 생활과 이벤트에 사용하는 세 가지 신규 아이템", size: "l", status: "review" }
      ] }
    ]
  },
  /* 'tested' = 로컬 2인 확인, 'review'=제작 파일 확인·일부 검수, 'planned'=향후 계획. */
  commands: {
    desc: "Minecraft 1.21.11 Paper 서버의 현행 작업입니다. 제작 파일 확인과 실제 인게임 검수 범위를 구분합니다.",
    cards: [
      { title: "/돈 · 송금 · 지급 · 차감", status: "review", text: "WinterEconomy 1.0.1의 원 단위 경제 명령입니다. 잔액 확인, 플레이어 송금, 관리자 지급·차감을 제공하고 화면 오른쪽 사이드바에 잔액을 표시합니다.", open: "실제 클라이언트에서의 표시와 장기 운영 중 잔액 보존은 검수 전입니다." },
      { title: "/엔피씨 (관리자) · NPC 상점", status: "review", text: "관리자가 한글 명령으로 NPC를 만들고 이름·위치·시선·스킨·상점을 설정합니다. 플레이어는 NPC를 우클릭해 겨울시장 카드 메뉴에서 거래합니다.", open: "NPC 이동 기능은 아직 없고, 카드 UI의 실제 클라이언트 검수와 여러 플레이어 동시 거래 검수는 남아 있습니다." }
    ]
  },
  mods: {
    desc: "1.21.11 Paper에서 제작 중인 플러그인(WinterNPC · WinterEconomy)입니다. 인게임 검수가 끝난 항목만 완료로 표시합니다.",
    cards: [
      { title: "WinterNPC 1.1.0 · 겨울시장 (제작 중)", status: "review", text: "한글 NPC 생성·수정·삭제, 계정 스킨, 3블록 이내 시선 추적과 카드형 구매·판매 상점을 구현했습니다. 겨울시장에는 예시 가격으로 판매 40종과 구매 8종이 등록돼 있습니다.", open: "실제 ItemsAdder·클라이언트 검수, 가격 확정과 NPC 이동 기능은 남아 있습니다." },
      { title: "WinterEconomy 1.0.1 · 원 단위 경제", status: "review", text: "플레이어 송금, 관리자 지급·차감, 시작 잔액 설정과 다른 플러그인이 쓰는 Bukkit 서비스를 제공합니다. 잔액은 플레이어 UUID 기준으로 저장합니다.", open: "20인 환경과 장기 운영, 거래 악용 방지는 검수 전입니다." }
    ]
  }
};