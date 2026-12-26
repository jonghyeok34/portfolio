# Jonghyeok Park — portfolio

웹 개발·AI 업무 자동화·영상 자동화 외주를 위한 한국어·영어 포트폴리오입니다.

## 사이트

- 한국어: https://jonghyeok34.github.io/portfolio/
- English: https://jonghyeok34.github.io/portfolio/en.html
- [이력서](https://jonghyeok34.github.io/portfolio/resume.html) · [PDF 다운로드](https://jonghyeok34.github.io/portfolio/resume.pdf)

## 미리보기

이 폴더에서 `python3 -m http.server 5173`을 실행한 뒤 http://localhost:5173 에 접속합니다. 빌드나 패키지 설치가 필요 없습니다.

## 구성

- `index.html`: 소개·핵심 성과 → AIR → 검색·데이터 경력 → 제공 서비스 4종 → 영상 사례 2개 → Pre-AI Work → 문의 순서의 한국어 페이지
- `en.html`: 영문 페이지. 두 페이지 상단의 KO/EN 링크로 언어 전환
- `style.css`: 반응형 디자인과 모션 접근성 설정
- `assets/`: 실제 공개 제품 예시 화면과 채널 썸네일

GitHub Pages 게시 시 이 폴더의 내용을 게시 루트로 사용합니다. 상대 경로를 사용하므로 저장소 하위 경로에서도 동작합니다. `main` 브랜치 루트를 GitHub Pages 게시 소스로 사용합니다.

문의 이메일: `jonghyeok34.work@gmail.com` — 한국어·영문 페이지의 문의 버튼에 연결됩니다.

## 콘텐츠 확인 사항

사용자가 아래 작업물을 본인의 작업물로 확인했습니다. 확인되지 않은 경력·기술 스택·성과 수치는 기재하지 않았습니다. 서비스 항목은 외주 제공 범위의 시안 문구이며 실제 계약 범위는 협의가 필요합니다.

- AIR: https://docs.iragentair.com/ — 2026-12-05 브라우저에서 기능 설명과 공개 합성 예시 화면 확인.
- Jjalrang’s Insight: https://www.youtube.com/@jjalrang-insight-en — 2026-12-05 브라우저에서 채널명·소개·대표 영상 확인.
- 작은 디테일의 이유: https://www.youtube.com/@small-details-kr — 2026-12-05 브라우저에서 채널명·소개·대표 영상 확인.
- LinkedIn: https://www.linkedin.com/in/jonghyeok-park-ba8b58177/ — 2026-12-05 사용자가 열어 둔 Chrome의 프로필 소개·경력에서 확인. 일 100만 건 이상 검색 쿼리, 일 1,000만 건 이상 Kafka 메시지 처리 인덱서, 1,000만 개 이상 상품 배치, 검색 모듈 속도 10% 이상 개선과 관련 기술을 반영했습니다. 수치는 본인 프로필 기재 성과이며 별도 운영 로그 검증 수치가 아닙니다.

## 이미지 원본

- `air-chat.png`: https://docs.iragentair.com/product-screens/english-ir-abc-d83015c94/02-b-chat-wide-source-desktop.png — 가상 기업·합성 질의응답 제품 예시.
- `jjalrang-ai.jpg`: https://i.ytimg.com/vi/fQiCNRfpZu4/hq720.jpg — If AI Does Everything, What Will We Do?
- `small-details.jpg`: https://i.ytimg.com/vi/FbLsEKPbac4/hq720.jpg — 전기차 타이어 안에 스펀지가 붙어 있는 이유.

폰트는 Google Fonts의 DM Sans와 Noto Sans KR을 사용하며, 연결이 불가능할 때 시스템 산세리프로 표시됩니다.

## 시안 검증

- 연결된 브라우저에서 1440px 데스크톱, 390px 모바일 화면을 확인했습니다.
- 320px·390px·1440px에서 가로 넘침이 없음을 확인했습니다.
- 대표 개발 사례와 영상 사례를 별도 섹션으로 분리해 필터 없이 모두 표시합니다.
- 이미지 3개와 폰트 로딩, 로컬 리소스, 섹션 앵커을 확인했습니다.
- 검색·데이터 경력은 열린 Chrome의 LinkedIn 프로필 본문과 대조했습니다. 현재 재직 상태를 단정하지 않고 이전 경력으로 표시합니다.
