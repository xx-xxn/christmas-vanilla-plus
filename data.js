/* 사이트 내용은 이 파일만 고치면 됩니다. 사용법은 UPDATING.md 참고.
   status: "done" = 확인 완료 / "review" = 파일 검수 완료, 인게임 확인 전 / "planned" = 예정 */
window.SITE = {
  title: "연말 크리스마스 서버",
  version: "Minecraft Java 26.3",
  updated: "2026-12-04", /* 내용을 고칠 때마다 이 날짜(년-월-일)도 바꿔 주세요 */
  statusLabel: { done: "확인 완료", review: "검수 완료 · 인게임 확인 전", planned: "예정" },
  progress: [
    { status: "done", items: ["문", "상자·보관함", "갑옷·장비", "무기·도구", "작업대", "대장장이 작업대", "화로", "용광로", "훈연기", "모루·숫돌", "통 v0.2", "책장 v0.5", "일반·영혼 랜턴 v0.2", "구리 랜턴 v0.1"] },
    { status: "review", items: ["조명 v0.7", "발광석 v0.17"] },
    { status: "planned", items: ["나뭇잎", "유리", "양털·카펫", "케이크·양초"] }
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
  /* ---------- 명령어 · 모드: 모두 아직 구현하지 않은 추후 작업입니다 ---------- */
  commands: {
    desc: "서버에서 쓸 편의 명령어입니다. 아직 구현하지 않았고, 정해진 내용만 적었습니다.",
    cards: [
      { title: "/tpa · 수락 · 거절", text: "일반 유저가 사용하는 이동 요청 명령어와, 요청을 받아들이거나 거절하는 명령어입니다.", open: "세부 동작은 정하지 않았습니다." },
      { title: "/cc", text: "황금당근을 지급하는 명령어입니다.", open: "지급량과 사용 제한은 정하지 않았습니다." }
    ]
  },
  mods: {
    desc: "Fabric 모드로 만들 기능입니다. 아직 구현하지 않았고, 정해진 내용만 적었습니다.",
    cards: [
      { title: "조각된 책장 동작", text: "책을 넣으면 칸마다 소품 3종 중 하나를 같은 확률(약 33.33%)로 다시 뽑고, 책을 빼면 빈 칸이 됩니다. 데이터는 유지됩니다. 이벤트가 있을 때만 처리하고, 매 틱 전체 검사와 추가 디스플레이 엔티티는 쓰지 않는 구조로 설계합니다.", open: "실제 성능은 구현한 뒤 측정할 예정입니다." },
      { title: "신규 동물 모드", text: "모델, 픽셀 텍스처, AI, 스폰까지 직접 만드는 동물 모드입니다.", open: "동물 종류는 정하지 않았습니다." },
      { title: "서버 최적화", text: "바닥에 쌓인 드롭 아이템을 정리하기 전에 경고를 보내고, 지켜야 할 아이템은 보호하는 정책을 만듭니다. 적용 전후 성능도 측정합니다.", open: "정리 주기와 보호 설정은 정하지 않았습니다." }
    ]
  }
};
