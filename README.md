# LBRN :엘브레인 랜딩페이지

LBRN :엘브레인 AI 학습 컨설턴트를 위한 고품질 랜딩페이지입니다.

## 🎯 프로젝트 개요

LBRN :엘브레인은 AI 기반 학습 관리 플랫폼으로, 개인 학습자들이 체계적으로 학습을 관리하고 데이터 기반으로 성장할 수 있도록 돕는 서비스입니다.

**슬로건**: "모든 노력은 데이터로 증명되고, 모든 데이터는 성장 전략이 됩니다"

## 🚀 주요 기능

- **스마트 일정 관리**: AI가 분석한 학습 패턴 기반 최적의 일정 제안
- **개인화된 학습 계획**: 목표와 현재 수준을 분석한 단계별 학습 로드맵
- **데이터 기반 리포트**: 학습 시간, 진도율, 이해도 시각화
- **팀 협업 기능**: 스터디 그룹과 함께 학습 목표 공유
- **게이미피케이션**: 배지 획득과 랭킹 시스템으로 동기부여
- **모바일 최적화**: 모든 기기에서 완벽하게 동작하는 반응형 디자인

## 📁 프로젝트 구조

```
lbrn/
├── landing-page/
│   ├── index.html          # 메인 HTML 파일
│   ├── styles.css          # 스타일시트
│   ├── script.js           # JavaScript 인터랙션
│   └── assets/
│       └── screenshots/    # 서비스 스크린샷
│           ├── 00-initial.png
│           └── 01-dashboard.png
├── scripts/
│   └── capture-screenshots.js  # Playwright 스크린샷 캡처 스크립트
├── package.json
└── README.md
```

## 🛠️ 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**:
  - CSS 변수를 활용한 테마 시스템
  - Flexbox & Grid 레이아웃
  - 반응형 디자인 (Mobile-First)
  - 애니메이션 및 트랜지션
- **Vanilla JavaScript**:
  - Intersection Observer API (스크롤 애니메이션)
  - 스무스 스크롤
  - 모바일 메뉴
  - 카운터 애니메이션
  - 성능 모니터링
- **Playwright**: 스크린샷 자동 캡처

## 🎨 디자인 특징

### 색상 시스템
- **Primary**: #2563eb (파란색) - 신뢰와 전문성
- **Secondary**: #fbbf24 (노란색) - 에너지와 활력
- **Success**: #10b981 (초록색) - 성장과 달성

### 섹션 구성
1. **Hero Section**: 강력한 첫인상과 명확한 CTA
2. **Features**: 6개 핵심 기능 소개
3. **Use Cases**: 4가지 사용자 유형별 활용 사례
4. **Testimonials**: 6개 사용자 후기
5. **Pricing**: 3가지 요금제 (Free, Pro, Team)
6. **Final CTA**: 행동 유도 섹션
7. **Footer**: 링크 및 정보

### 반응형 브레이크포인트
- Desktop: 1024px+
- Tablet: 768px - 1023px
- Mobile: 320px - 767px

## 🚀 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. 스크린샷 캡처 (선택사항)
```bash
npm run capture
```

### 3. 랜딩페이지 열기
브라우저에서 `landing-page/index.html` 파일을 직접 열거나, 로컬 서버를 실행합니다:

```bash
# Python 3를 사용하는 경우
cd landing-page
python3 -m http.server 8000

# Node.js http-server를 사용하는 경우
npx http-server landing-page -p 8000
```

그 다음 브라우저에서 `http://localhost:8000`으로 접속합니다.

## 📱 접근성 (Accessibility)

- 시맨틱 HTML 구조
- ARIA 레이블 적용
- 키보드 네비게이션 지원
- 충분한 색상 대비 (WCAG 2.1 AA 준수)
- 반응형 텍스트 크기
- 이미지 대체 텍스트

## ⚡ 성능 최적화

- Lazy Loading 이미지
- CSS 애니메이션 하드웨어 가속
- Intersection Observer API 활용
- 최소한의 JavaScript 번들
- 웹 폰트 최적화
- Core Web Vitals 모니터링

## 🎯 타겟 사용자

- 수험생 (수능, 공무원, 자격증)
- 대학생 (학기 관리, 팀 프로젝트)
- 직장인 (자기계발, 외국어 학습)
- 평생학습자 (취미, 새로운 기술)

## 📊 주요 지표

- **활성 사용자**: 10,000+
- **학습 목표 달성률**: 95%
- **사용자 만족도**: 4.8/5
- **평균 학습 시간 증가**: 30%

## 🔗 링크

- [LBRN :엘브레인 데모 사이트](https://dwork-git-feat-demo-martian-dev.vercel.app/)
- [랜딩페이지 로컬](./landing-page/index.html)

## 📝 라이선스

이 프로젝트는 LBRN :엘브레인의 마케팅 자료로 제작되었습니다.

## 🤝 기여

개선 사항이나 버그 리포트는 이슈로 등록해주세요.

---

**Made with ❤️ for LBRN :엘브레인**
