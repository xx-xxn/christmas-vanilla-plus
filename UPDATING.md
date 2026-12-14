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
