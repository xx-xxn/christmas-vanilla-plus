# 시즌 서버 다운로드 관리 · 2026-12-07

이 문서는 공개 홈페이지의 **시즌 서버 v0.3.0 / 지속 강설 v1.2 / 마을 월드 v0.1.0** 세 묶음을 관리하는 작업 지침입니다.

**중요:** 이 GitHub 저장소에는 현재 세 ZIP 원본이 없습니다. 외부 배포 안내 HTML 주소 3개는 전달받았으나, 이번 업데이트 환경에서 원본 파일에 접근하거나 ZIP 무결성을 재검증하지 못했습니다. 따라서 홈페이지는 세 항목의 **소개 및 기존 배포 안내 페이지**만 표시하고, 직접 ZIP 다운로드는 검증 후에만 활성화합니다.

## 제공받은 배포 안내

| 항목 | 역할 | 전달받은 버전 | 기존 배포 안내 |
|---|---|---|---|
| 시즌 서버 | 기본 설치: ChristmasCore + 시즌 리소스팩 | `v0.3.0` | https://glowstone-v010-download.scholarlyotter2.chatgpt.site/christmas-vanillaplus-v0.3.0.html |
| 지속 강설 | 별도 기능: 오버월드 지속 강설, 최대 4겹 적설, 강·바다 결빙 | `v1.2` | https://glowstone-v010-download.scholarlyotter2.chatgpt.site/xmas-snow-v1.2.html |
| 마을 월드 | 선택 설치: 트리 + 상점가를 만든 초기 월드 | `v0.1.0` | https://glowstone-v010-download.scholarlyotter2.chatgpt.site/christmas-village-v0.1.0.html |

배포 기준 환경(전달받은 값): **Minecraft Java 26.3 / Paper / Java 25**. 실제 버전 호환성은 ZIP 내용 및 구동 환경에서 추가 검수합니다.

## ZIP 업로드 후 링크 활성화

1. 실제 ZIP **3개**를 확보합니다. 원본 파일명을 임의로 추측하지 마세요. 파일 이름 및 버전은 패키지 내부 자료와 대조합니다.
2. 각 ZIP에 대해 파일 크기, SHA-256, `zipfile.testzip()` 또는 `unzip -t` 결과와 내용 목록을 기록합니다. 배포 안내에 표시된 버전과 구성(ChristmasCore, 시즌 리소스팩, 강설 설정, 월드 등)을 확인합니다.
3. 서버 ZIP에 비밀번호, 인증 키, UUID, 개인 정보 또는 불필요한 운영자 데이터가 포함되어 있는지 확인합니다. **마을 월드**는 실제 공개해도 되는 월드/플레이어 데이터만 남겼는지 검토합니다.
4. 같은 버전의 동일한 ZIP이 이미 GitHub에 있다면 SHA-256이 일치하는 기존 파일을 재사용합니다. 다르면 교체 전에 차이를 검토합니다.
5. ZIP이 GitHub Pages 파일로 제공 가능한 크기라면 `downloads/` 폴더에 업로드합니다. 큰 파일은 GitHub Releases 등 다운로드 시 응답 헤더가 적절히 지정되는 파일 배포 방식을 택합니다.
6. `data.js`의 `SITE.downloads`에서 해당 항목의 `zip_url`, `filename`을 실제 확인한 경로로 설정하고, **무결성 확인 완료 후에만** `verified: true`로 변경합니다.
7. 기존 사이트 디자인 및 URL은 유지합니다. 직접 다운로드는 새 탭으로 열지 않고 `<a href="...zip" download="...">` 같은 일반 링크를 사용합니다. 같은 출처가 아닌 다운로드에서는 브라우저의 `download` 속성이 무시될 수 있으므로 실제 응답을 확인합니다.
8. 로컬에서 문법/파일 경로를 검증하고 GitHub Pages 배포 뒤 PC 및 모바일에서 각 버튼을 클릭해 해당 ZIP이 저장되는지 확인합니다. 내려받은 파일의 SHA-256이 원본과 일치해야 합니다.

## 현재 GitHub 상태

- `data.js`: 세 항목과 기존 배포 안내 URL 관리, `verified: false`
- `index.html`: 3개 다운로드 카드 표시. 직접 ZIP 버튼은 원본을 검증하기 전까지 비활성화
- 기존 리소스팩 갤러리, 시즌 기획, 페이지 URL은 보존

> ZIP을 아직 확보하지 않은 상태에서 다운로드 가능하다고 광고하거나 가짜 ZIP을 만들어 올리지 마세요.
