/* 사이트 내용은 이 파일만 고치면 됩니다. 사용법은 UPDATING.md 참고.
   status: "done" = 확인 완료 / "review" = 파일 검수 완료, 인게임 확인 전 / "planned" = 예정 */
window.SITE = {
  title: "연말 크리스마스 서버",
  version: "Minecraft Java 26.3",
  updated: "2026-12-07", /* 내용을 고칠 때마다 이 날짜(년-월-일)도 바꿔 주세요 */
  statusLabel: { done: "확인 완료", review: "검수 완료 · 인게임 확인 전", planned: "예정" },
  progress: [
    { status: "done", items: ["문", "상자·보관함", "갑옷·장비", "무기·도구", "작업대", "대장장이 작업대", "화로", "용광로", "훈연기", "모루·숫돌", "통 v0.2", "책장 v0.5", "일반·영혼 랜턴 v0.2", "구리 랜턴 v0.1"] },
    { status: "review", items: ["조명 v0.7", "발광석 v0.17"] },
    { status: "planned", items: ["나뭇잎", "유리", "양털·카펫", "케이크·양초"] }
  ],
  /* 다운로드: 실제 ZIP 원본을 업로드·검증하기 전까지 직접 다운로드 링크를 생성하지 않습니다.
     검증된 ZIP이 downloads/ 에 올라오면 verified:true, zip_url, filename을 설정해 주세요. */
  environment: "Minecraft Java 26.3 · Paper · Java 25",
  downloads: [
    {
      id: "season",
      kind: "기본 설치",
      title: "시즌 서버 v0.3.0",
      desc: "ChristmasCore 플러그인과 시즌 리소스팩이 포함된 기본 설치 묶음입니다.",
      featured: true,
      verified: false,
      zip_url: null,
      filename: null,
      sourcePage: "https://glowstone-v010-download.scholarlyotter2.chatgpt.site/christmas-vanillaplus-v0.3.0.html"
    },
    {
      id: "snow",
      kind: "별도 추가 기능",
      title: "지속 강설 v1.2",
      desc: "오버월드 지속 강설, 최대 4겹 적설, 강·바다 수면 결빙을 적용하는 별도 설치 묶음입니다.",
      featured: false,
      verified: false,
      zip_url: null,
      filename: null,
      sourcePage: "https://glowstone-v010-download.scholarlyotter2.chatgpt.site/xmas-snow-v1.2.html"
    },
    {
      id: "village",
      kind: "선택 다운로드",
      title: "마을 월드 v0.1.0",
      desc: "현재 만들어 둔 크리스마스 트리와 상점가가 포함된 마을 월드입니다. 추후 월드에딧으로 직접 건축할 예정입니다.",
      featured: false,
      verified: false,
      zip_url: null,
      filename: null,
      sourcePage: "https://glowstone-v010-download.scholarlyotter2.chatgpt.site/christmas-village-v0.1.0.html"
    }
  ],
  /* ---------- 리소스팩: tabs의 각 항목이 탭 하나입니다. size: l(가로 전체) / m(절반) ---------- */
  resourcepack: {
    desc: "Christmas Vanilla+ · 바닐라의 모습은 지키고 분위기만 크리스마스로 바꾼 리소스팩입니다.",
    note: "실제로 제작한 텍스처 PNG로 만든 미리보기이며, 게임 화면을 캡처한 것은 아닙니다.",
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
        { src: "shelves-carved.png", caption: "조각된 책장 (빈 칸 / 채운 예시)", alt: "조각된 책장", size: "m", status: "done" } ]},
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
      { id: "mobs", label: "몹", images: [], empty: "아직 만들지 않았습니다. 몬스터와 NPC는 추후 작업입니다." }
    ]
  },
  /* ---------- 서버 운영 기획: 실제 로컬 구현물과 구분해 표시 ---------- */
  commands: {
    desc: "최대 20명 이하의 시즌 서버에서 사용할 편의 기능 구상입니다. Paper 플러그인 또는 Skript 기반으로 검토하며 모두 구현 확인 전입니다.",
    cards: [
      { title: "/tpa · 수락 · 거절", text: "플레이어 간 이동 요청 및 응답. 기존 서버 명령어 구상이며 Paper 환경에서 구현 방식을 검토합니다.", open: "세부 권한·재사용 대기시간·상태는 미정입니다." },
      { title: "/cc", text: "황금당근 지급 편의 명령어 구상.", open: "지급량과 제한은 미정입니다." },
      { title: "마을 귀환서", text: "사용하면 공용 크리스마스 마을 스폰으로 돌아가는 소비형 아이템. 개인 귀환서와 개인 귀환 지점 등록서는 제작 범위에서 제외합니다.", open: "이동 지연·사용 제한·가격은 미정입니다." },
      { title: "인벤토리 세이브권", text: "사망 시 1회 소지품을 보호하는 소비형 아이템.", open: "소모 시점·보호 범위 및 다른 플러그인과의 충돌을 검증해야 합니다." }
    ]
  },
  mods: {
    desc: "당초 Fabric 모드로 기획했던 기능과 새로운 시즌 콘텐츠입니다. 현재 서버 방향은 클라이언트 모드 설치 없는 Paper·플러그인·Skript 우선이며, 아래 항목은 실제 구현이 확인되지 않았습니다.",
    cards: [
      { title: "경제 · NPC 상점", text: "광석 채굴, 농사, 낚시로 획득한 아이템을 NPC에게 판매하고 서버 재화로 물품을 구매하는 반야생 경제.", open: "가격·구매 제한·경제 밸런스와 플러그인 선정은 검토 중입니다." },
      { title: "겨울 농작물 6종", text: "기존 농사에 더해 서로 다른 외형·성장 단계·수확물을 갖는 겨울 작물 여섯 종을 기획했습니다.", open: "모든 작물은 신규 텍스처 제작 및 실제 성장·수확 동작 구현 전입니다." },
      { title: "겨울 어종 6종", text: "기존 낚시에 신규 겨울 어종 여섯 종을 추가하고 NPC 판매 콘텐츠로 연결합니다.", open: "낚시 확률·판매가·특수 효과는 미정입니다." },
      { title: "치장품 16종", text: "머리 4종, 날개 4종, 가방 4종, 풍선·공중 장식 4종. 손 소품은 제외하며, 제공된 cosmetic.zip의 Skript 시스템 재사용을 검토합니다.", open: "각 치장은 독립적인 3D 모델과 텍스처가 필요하며 기존 시스템의 Paper 호환성 검증이 선행돼야 합니다." },
      { title: "도구 스킨 10종 · 장식용 펫 4종", text: "도구 성능을 바꾸지 않는 개별 스킨과, 전투 및 수집에 관여하지 않는 동행 펫을 기획했습니다.", open: "착용·표시·동행 방식은 최적화와 함께 검증할 계획입니다." },
      { title: "크리스마스 선물 룰렛", text: "이벤트 참여로 얻는 무료 추첨권을 활용하는 시즌 수집 콘텐츠. 현금이나 서버 재화 베팅을 전제로 하지 않습니다.", open: "보상 목록·확률·중복 보상 규칙은 미정입니다." },
      { title: "조각된 책장 장식 · 신규 동물", text: "과거 Fabric 모드로 검토한 기능입니다. 조각된 책장 소품 연출 및 신규 동물은 Paper 환경에서 가능성부터 재검토합니다.", open: "현재 시즌의 확정 개발 범위로 표시하지 않습니다." },
      { title: "서버 최적화", text: "20명 이하의 소규모 서버를 대상으로 드롭 아이템 정리, 성능 측정, 엔티티 수 관리 및 백업 체계를 마련합니다.", open: "실제 성능 개선 수치는 측정 전이며 정리 주기와 보호 정책은 미정입니다." }
    ]
  }
};
