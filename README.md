# 박종혁 · AI & Backend

기업 IR 자동화 서비스 AIR의 초기 개발과 제품 운영 총괄, 버즈니의 검색 시스템 개발 경험을 소개합니다.

[한국어 포트폴리오](https://jonghyeok34.github.io/portfolio/) · [English](https://jonghyeok34.github.io/portfolio/en.html) · [이력서](https://jonghyeok34.github.io/portfolio/resume.html) · [PDF](https://jonghyeok34.github.io/portfolio/resume.pdf)

## AIR 개발 사례

- IR 담당자가 대화창에서 FAQ 초안을 저장하고 공시 번역을 시작할 수 있도록 에이전트의 실행 권한과 확인 절차를 설계했습니다.
- 기업 10곳의 자료를 활용해 사실 확인 120문항과 답변 보류 20문항으로 IR 채팅을 평가했습니다.
- 운영 중 발생한 오탐 3건의 원인을 분석하고, 사실 검증과 미답변 선별을 분리한 뒤 다시 평가했습니다.

[설계 설명과 합성 데이터 예제](https://github.com/jonghyeok34/ai-agent-air-showcase) · [AIR 서비스](https://iragentair.com/about) · [FAQ 초안 저장 화면](https://docs.iragentair.com/guides/dashboard-ai-navigator)

## 로컬 미리보기

저장소 루트에서 `python3 -m http.server 5173`을 실행하고 [미리보기](http://localhost:5173)를 엽니다. GitHub Pages는 `main` 브랜치의 루트에서 배포합니다.

- `index.html`과 `en.html`은 공통 스타일 `style.css`를 사용합니다. 한국어 페이지에는 `style-ko.css`를 추가로 적용합니다.
- `resume.html`을 수정하면 인쇄용 스타일로 A4 PDF를 다시 생성해 `resume.pdf`와 함께 갱신합니다.
- `assets/`에 포함된 AIR 화면은 [제품 가이드](https://docs.iragentair.com/)의 가상 기업 예시입니다. 영상 썸네일은 [Jjalrang’s Insight](https://www.youtube.com/@jjalrang-insight-en)와 [작은 디테일의 이유](https://www.youtube.com/@small-details-kr)에서 가져왔습니다.
