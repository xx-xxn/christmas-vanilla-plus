# 사이트 수정 방법

GitHub의 `site-config.js`를 열고 연필 아이콘을 눌러 수정한 뒤 저장합니다. GitHub Pages 배포 후 반영됩니다.

```js
serverAddress: "play.example.com",
modpack: {
  name: "크리스마스 서버 접속팩",
  version: "1.0.0",
  downloadUrl: "https://공개다운로드주소/접속팩.mrpack"
}
```

주소와 다운로드 링크를 빈 문자열 `""`로 두면 준비 중으로 표시됩니다.
다운로드 링크는 공개 HTTPS 주소를 사용하세요. Modrinth 프로젝트 페이지도 가능합니다.
개인 PC의 파일 경로는 다른 사람이 접근할 수 없습니다. .mrpack을 GitHub Release 등에 올린 뒤 공개 링크를 넣으세요.
팩을 선택할 때 실제 서버 버전과 맞는지 확인하고 `minecraftVersion`도 함께 갱신하세요.
서버 이름도 같은 파일의 `name`에서 변경합니다.

아이템 이름·설명은 `wiki-data.js`에서 수정합니다. 아이콘은 `assets/items/`에 있습니다.
가이드 본문·조합법은 `app.js`, 디자인은 `style.css`, 문서 골격은 `index.html`입니다.
현재 공개 가이드는 최신 Paper 1.21.11 배포본을 기준으로 작성했습니다.
운영 서버의 가격이나 규칙을 바꾸면 관련 가이드도 갱신하세요.

외부 사이트의 디자인 구성만 참고했으며 해당 사이트의 이미지·브랜드·본문은 사용하지 않았습니다.

## 지도와 상세 가이드

- `map-locations.js`: 중앙 트리와 광물·농사·낚시·블록 상점, 야생 이동 지점의 이름·설명·스키매틱 내 대략 좌표를 수정합니다.
- `maps/winter-spawn.html`: 업로드한 스폰 스키매틱의 실제 3D 지도입니다. 홈의 스폰 지도 메뉴에서 표시됩니다.
- `wiki-data.js`의 `probability`: 어종별 겨울 추첨 확률과 작물 등급 확률 데이터입니다. 플러그인 설정을 변경하면 함께 갱신하세요.
- `guide-extras.js`: 웹용 상점 거래 체험, 청크 구매 체험과 상세 확률 설명입니다. 실제 서버와 결제·소유권 연동은 하지 않습니다.
- 상점 예시 가격은 체험용입니다. 실제 서버 가격으로 오인되지 않게 안내를 유지하세요.

## 유저 명령어 안내

player-commands.js의 PLAYER_COMMAND_GROUPS에서 분류·명령어·예시·설명을 수정합니다. 현재 WinterEconomy 1.0.2, WinterTPA 1.0.1, WinterIdentity 1.0.1, WinterHousingShare 1.0.0, WinterFishing 1.3.0 소스 기준입니다. TPA 답변은 /수락·/거절이며 /tpaccept·/tpdeny는 등록하지 않습니다.
