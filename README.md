# 바람상점

## 소개

바람상점은 교육용 쇼핑몰입니다. 상품 목록을 보고 검색할 수 있으며 장바구니에 담은 상품의 수량과 합계를 확인할 수 있습니다.

실제 결제는 제공하지 않으며, 개인정보도 저장하지 않습니다.

## 파일 역할

| 파일 | 역할 |
| --- | --- |
| [.env.example](.env.example) | 환경 변수의 예시 항목을 보여주는 파일 |
| [.github/copilot-instructions.md](.github/copilot-instructions.md) | GitHub Copilot에 제공되는 저장소 안내 문서 |
| [.github/workflows/ci.yml](.github/workflows/ci.yml) | 테스트와 GitHub Pages 배포를 자동 실행하는 workflow |
| [.gitignore](.gitignore) | Git이 관리하지 않을 파일과 폴더를 지정하는 파일 |
| [app.js](app.js) | 화면 표시와 상품 검색, 장바구니 입력 이벤트를 연결하는 스크립트 |
| [cart.js](cart.js) | 장바구니 담기, 삭제, 수량 검사와 합계를 계산하는 스크립트 |
| [docs/비밀값_점검표.md](docs/비밀값_점검표.md) | 비밀값 점검 결과를 기록한 문서 |
| [docs/장애보고서_v2.md](docs/장애보고서_v2.md) | v2 장애 사례와 조치 내용을 기록한 문서 |
| [images/mug_photo.png](images/mug_photo.png) | 머그컵 상품 이미지 |
| [images/note_photo.png](images/note_photo.png) | 노트 상품 이미지 |
| [images/pouch_photo.png](images/pouch_photo.png) | 파우치 상품 이미지 |
| [index.html](index.html) | 쇼핑몰 화면 구조를 담은 HTML 파일 |
| [package.json](package.json) | 프로젝트 이름과 실행 및 테스트 명령을 담은 설정 파일 |
| [products.json](products.json) | 쇼핑몰에 표시할 상품 목록 데이터 |
| [README.md](README.md) | 프로젝트 소개와 실행 방법을 설명하는 문서 |
| [search.js](search.js) | 상품 이름으로 검색한 결과를 만드는 스크립트 |
| [storage.js](storage.js) | 브라우저 저장소에 장바구니를 저장하고 복원하는 스크립트 |
| [style.css](style.css) | 쇼핑몰 화면의 모양과 배치를 지정하는 스타일 파일 |
| [tests/cart.test.mjs](tests/cart.test.mjs) | 장바구니 기능을 검사하는 테스트 |
| [tests/search.test.mjs](tests/search.test.mjs) | 상품 검색 기능을 검사하는 테스트 |
| [tests/storage.test.mjs](tests/storage.test.mjs) | 장바구니 저장과 복원 기능을 검사하는 테스트 |

## 준비

- Windows
- VS Code
- Node.js 22 이상
- Git

## 실행

VS Code Copilot에게 다음과 같이 요청합니다.

```text
이 쇼핑몰을 내 컴퓨터에서 볼 수 있게 띄워 줘
```

또는 터미널에서 다음 명령을 실행합니다.

```powershell
npm start
```

터미널에 표시된 로컬 서버 주소를 웹 브라우저로 엽니다.

`index.html`을 더블클릭해서 열지 않습니다.

## 테스트

PowerShell에서 다음 명령을 실행합니다.

```powershell
npm test
```

PowerShell에서 명령 실행이 막히면 다음 명령을 사용합니다.

```powershell
npm.cmd test
```

현재 테스트는 총 20개입니다.

## 배포

- 배포 방식: GitHub Pages
- 배포 주소: https://todayisgoodday0.github.io/BARAM_33/
- 앱 위치: `.`
- 출력 위치: `.`
- `skip_app_build`: workflow에 설정된 값 없음

앱 위치와 출력 위치는 [.github/workflows/ci.yml](.github/workflows/ci.yml)의 `upload-pages-artifact`에 설정된 `path: .`을 따릅니다. 이 workflow에는 `skip_app_build` 설정이 없습니다.

## 장애 사례

- [docs/장애보고서_v2.md](docs/장애보고서_v2.md)

## 한계

- 실제 결제는 제공하지 않습니다.
- 회원 기능은 제공하지 않습니다.
- 실제 주문 접수는 제공하지 않습니다.
- 브라우저에 표시되는 합계는 화면에 보여 주기 위한 값입니다.
- 실제 서비스에서는 서버에서 합계를 다시 계산해야 합니다.
