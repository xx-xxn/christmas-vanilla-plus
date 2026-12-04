/* 사이트 내용은 이 파일만 고치면 됩니다. 사용법은 UPDATING.md 참고.
   status: "done" = 사용자 확인 완료 / "review" = 파일 검수 완료, 인게임 확인 전 / "planned" = 예정 */
window.SITE = {
  version: "Minecraft Java 26.3",
  progress: [
    { status: "done", items: [
      "문", "상자·보관함", "갑옷·장비", "무기·도구",
      "작업대", "대장장이 작업대", "화로", "용광로", "훈연기", "모루·숫돌",
      "통 v0.2", "책장 v0.5", "일반·영혼 랜턴 v0.2", "구리 랜턴 v0.1"
    ]},
    { status: "review", items: ["조명 v0.7", "발광석 v0.17"] },
    { status: "planned", items: ["나뭇잎", "유리", "양털·카펫", "케이크·양초"] }
  ],
  statusLabel: { done: "확인 완료", review: "검수 완료 · 인게임 확인 전", planned: "예정" },
  /* size: l(가로 전체) / m(절반) / s(작게) */
  gallery: [
    { id: "doors", label: "문", status: "done", images: [
      { src: "doors.png", caption: "나무·구리 등 18종 문", alt: "크리스마스 장식이 붙은 문 18종", size: "l" } ]},
    { id: "storage", label: "보관함", status: "done", images: [
      { src: "storage-chests.png", caption: "상자 · 덫 상자 · 엔더 상자 · 크리스마스 상자", alt: "선물 상자 모양의 상자 4종", size: "l" },
      { src: "storage-copper.png", caption: "구리 상자 4단계", alt: "구리 상자 산화 4단계", size: "m" },
      { src: "storage-shulker.png", caption: "셜커 상자 17종", alt: "리본이 묶인 셜커 상자 17종", size: "l" },
      { src: "storage-boats.png", caption: "상자 보트 · 뗏목 · 광산 수레", alt: "상자 보트와 광산 수레", size: "l" } ]},
    { id: "equipment", label: "장비", status: "done", images: [
      { src: "equipment.png", caption: "재질별 갑옷, 말 갑옷, 착용 앞면, 거북 등딱지 투구, 방패", alt: "재질별 갑옷과 장비", size: "l" } ]},
    { id: "tools", label: "도구", status: "done", images: [
      { src: "tools.png", caption: "재질별 도구 42종과 활·쇠뇌·낚싯대 등 특수 도구", alt: "재질별 도구와 특수 도구", size: "l" } ]},
    { id: "workstations", label: "작업 블록", status: "done", images: [
      { src: "ws-basic.png", caption: "작업대 · 화로", alt: "작업대와 화로", size: "l" },
      { src: "ws-smithing.png", caption: "대장장이 작업대", alt: "대장장이 작업대", size: "s" },
      { src: "ws-blast.png", caption: "용광로", alt: "꺼진 용광로와 켜진 용광로", size: "s" },
      { src: "ws-smoker.png", caption: "훈연기", alt: "꺼진 훈연기와 켜진 훈연기", size: "s" },
      { src: "ws-barrel.png", caption: "통 v0.2", alt: "닫힌 통과 열린 통", size: "s" } ]},
    { id: "shelves", label: "책장", status: "done", images: [
      { src: "shelves-four.png", caption: "책장 v0.5 · 네 방향 디자인", alt: "네 방향 책장", size: "l" },
      { src: "shelves-carved.png", caption: "조각된 책장 (빈 칸 / 채운 예시)", alt: "조각된 책장", size: "m" } ]},
    { id: "lanterns", label: "랜턴", status: "done", images: [
      { src: "lanterns-main.png", caption: "랜턴 · 영혼 랜턴 v0.2", alt: "솔잎 장식 랜턴과 서리 장식 영혼 랜턴", size: "l" },
      { src: "lanterns-copper.png", caption: "구리 랜턴 v0.1 · 산화 4단계", alt: "구리 랜턴 산화 4단계", size: "m" } ]},
    { id: "lights", label: "조명", status: "review", images: [
      { src: "light-glowstone.png", caption: "발광석 v0.17", alt: "눈결정 무늬 발광석", size: "s" },
      { src: "light-sea.png", caption: "바다 랜턴", alt: "눈결정 무늬 바다 랜턴", size: "s" },
      { src: "light-redstone.png", caption: "레드스톤 조명 (꺼짐 / 켜짐)", alt: "꺼진 레드스톤 조명과 켜진 레드스톤 조명", size: "m" },
      { src: "fix-froglights.png", caption: "개구리불 3종", alt: "빨간색, 초록색, 은색 개구리불", size: "l" },
      { src: "fix-torches.png", caption: "횃불 · 영혼 횃불 (바닥 / 벽면 / 아이템)", alt: "횃불과 영혼 횃불", size: "l" },
      { src: "fix-jack.png", caption: "잭오랜턴 · 겨울 호박 조명", alt: "전나무 무늬 잭오랜턴", size: "s" },
      { src: "fix-endrod.png", caption: "엔드 막대 (수직 / 수평)", alt: "엔드 막대", size: "m" } ]}
  ],
  /* 아래는 모두 기획 단계이며 아직 구현되지 않았습니다. */
  roadmap: [
    { group: "Fabric 모드 · 명령어", cards: [
      { title: "서버 편의 명령어", text: "일반 유저가 쓰는 /tpa와 수락·거절, 황금 당근을 받는 /cc를 만듭니다.", open: "지급량과 사용 제한은 정하지 않았습니다." },
      { title: "조각된 책장 동작", text: "책을 넣으면 칸마다 소품 3종 중 하나를 같은 확률(약 33.33%)로 다시 뽑고, 책을 빼면 빈 칸이 됩니다. 데이터는 유지됩니다. 이벤트가 있을 때만 처리하고, 매 틱 전체 검사와 추가 디스플레이 엔티티는 쓰지 않는 구조로 설계합니다.", open: "실제 성능은 구현한 뒤 측정할 예정입니다." },
      { title: "신규 동물 모드", text: "모델, 픽셀 텍스처, AI, 스폰까지 직접 만드는 동물 모드입니다.", open: "동물 종류는 정하지 않았습니다." } ]},
    { group: "서버 최적화", cards: [
      { title: "드롭 아이템 정리와 보호", text: "바닥에 쌓인 아이템을 정리하기 전에 경고를 보내고, 지켜야 할 아이템은 보호하는 정책을 만듭니다. 적용 전후 성능도 측정합니다.", open: "정리 주기와 보호 설정은 정하지 않았습니다." } ]}
  ]
};
