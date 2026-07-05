# AI 생태계 시뮬레이터

환경 변수에 따른 산림 생태 지표 변화를 살펴보는 React 교육용 웹앱입니다.

## 배포 사이트

GitHub Pages 배포 후 `https://<GitHub-사용자명>.github.io/ai-ecosystem-simulator/`에서 확인할 수 있습니다.

## 실행 방법

```bash
npm install
npm run dev
```

터미널에 표시되는 로컬 주소(보통 `http://localhost:5173`)를 브라우저에서 여세요.

## 주요 수정 위치

- 생태 지표 계산식: `src/utils/calculateEcosystem.js`
- AI 분석 문장과 규칙: `src/utils/mockAIAnalysis.js`
- 슬라이더 이름과 설명: `src/components/SliderPanel.jsx`
- 화면 구성과 기본값: `src/App.jsx`
