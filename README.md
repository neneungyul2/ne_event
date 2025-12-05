# 엔이티처 개편 기념 신선한 신학기 이벤트 페이지

PC/모바일 반응형 이벤트 랜딩 페이지

## 프로젝트 구조

```
web/
├── index.html          # 메인 HTML 파일
├── css/
│   └── style.css       # 스타일시트 (반응형)
├── js/
│   └── main.js         # JavaScript 로직
└── assets/
    └── images/         # 이미지 리소스
```

## 주요 기능

### 1. 이벤트 참여 시스템
- 로그인 체크 (비로그인 시 알럿 표시)
- 5개의 열매 순차적 획득 시스템
- 각 열매별 서비스 소개 팝업

### 2. 열매 획득 프로세스
- **1번 열매**: NE코스 소개
- **2번 열매**: 수업용 신문 소개
- **3번 열매**: 플러스 자료 소개
- **4번 열매**: 교과서 자료 소개
- **5번 열매**: AI문제은행/교구몰 소개 (과목별 다름)

### 3. 응모 및 공유
- 5개 열매 모두 획득 시 응모 버튼 활성화
- 응모 완료 후 카카오톡 공유 기능
- 공유 횟수 추적

### 4. 반응형 디자인
- PC (1024px 이상)
- 태블릿 (768px ~ 1023px)
- 모바일 (767px 이하)

## 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: Flexbox, CSS Animations, Media Queries
- **JavaScript (ES6+)**: 바닐라 JS, LocalStorage API

## 설치 및 실행

### 로컬에서 실행

1. 웹 브라우저에서 `index.html` 파일을 직접 열기
   ```
   파일 > 열기 > index.html 선택
   ```

2. 또는 로컬 서버 사용 (권장)
   ```bash
   # Python 3
   python -m http.server 8000

   # Node.js (http-server 설치 필요)
   npx http-server
   ```

3. 브라우저에서 접속
   ```
   http://localhost:8000
   ```

## 상태 관리

로컬 스토리지를 사용하여 다음 정보를 저장:
- 로그인 상태
- 획득한 열매 목록
- 응모 완료 여부
- 카카오톡 공유 횟수
- 선택한 과목 (영어, 수학, 중국어, 일본어)

## 개발자 도구

브라우저 콘솔에서 사용 가능한 함수:

```javascript
// 상태 초기화 (개발/테스트용)
resetEventState();

// 과목 변경
changeSubject('english');   // 영어
changeSubject('math');      // 수학
changeSubject('chinese');   // 중국어
changeSubject('japanese');  // 일본어
```

## 주요 이벤트 핸들러

### HTML에서 호출하는 함수들

- `handleParticipate()` - 이벤트 참여하기 버튼
- `openFruitPopup(fruitNum)` - 열매 팝업 열기
- `closePopup(popupNum)` - 팝업 닫기
- `acquireFruit(fruitNum)` - 열매 획득
- `goToFeature(fruitNum)` - 기능 페이지로 이동
- `submitEvent()` - 응모하기
- `shareKakao()` - 카카오톡 공유
- `scrollToTop()` - 페이지 상단으로 스크롤

## 외부 링크 (과목별)

### 영어
- NE코스: `/english/pages/textbook/textbook.asp?b_seq=10057`
- 수업용신문: `/english/pages/newspaper/info.asp`
- 플러스자료: `/english/pages/plus/list.asp?types=3000`
- 교과서자료: `/english/pages/plus/list.asp?types=1046`
- AI문제은행: `https://www.netutor.co.kr/pages/m_bridge/loginok_notenc.asp`

### 수학
- NE코스: `/math/pages/textbook/textbook.asp?b_seq=10074`
- 수업용신문: `/math/pages/mathtime/index.asp`
- 플러스자료: `/math/pages/plus/list.asp?types=1141`
- 교과서자료: `/math/pages/plus/list.asp?types=1146`
- AI문제은행: 오픈 예정 (알럿 표시)

### 중국어 / 일본어
- 5번 열매는 "교구몰"로 연결

## 애니메이션

### CSS 애니메이션
- 열매 떠다니기 효과 (`@keyframes float`)
- 버튼 호버 효과
- 부드러운 전환 효과 (transition)

### JavaScript 애니메이션
- 스크롤 애니메이션 (smooth scroll)
- 모달 팝업 페이드 인/아웃

## 브라우저 호환성

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- 모바일 브라우저 (iOS Safari, Chrome Mobile)

## 커스터마이징

### 색상 변경
`css/style.css` 파일에서 색상 값 수정:
- 메인 배너 배경: `background: linear-gradient(...)`
- 이벤트 방법 섹션 배경: `#FFC107` (노란색)
- 버튼 색상: `#000` (검은색)
- 열매 색상: `#ff6347` (토마토색)

### 이미지 매핑
`assets/images/` 폴더의 이미지 파일
- `image1.png` - 티처나무
- `image2.png` - 사과(활성)
- `image3.png` - 폴딩카트
- `image4.png` - N페이 쿠폰
- `image5.png` - 스타벅스 커피
- `image6.png` - 클래스 레디백
- `image7.png` - 사과(비활성)
- `image8.png`, `image9.png` - 미사용 (그룹화 이미지)

## 백엔드 연동 (향후 작업)

현재는 프론트엔드만 구현되어 있으며, 실제 서비스에는 다음 기능이 추가로 필요합니다:

1. **로그인 API**
   - 세션/토큰 기반 인증
   - 사용자 정보 조회

2. **응모 API**
   - 응모 데이터 저장
   - 중복 응모 방지
   - 관리자 페이지 연동

3. **공유 API**
   - 카카오톡 SDK 연동
   - 공유 횟수 트래킹

4. **분석**
   - Google Analytics
   - 이벤트 추적 (GTM)

## 라이선스

이 프로젝트는 NE능률 엔이티처 이벤트용으로 제작되었습니다.

## 문의

기술 문의: [개발팀 이메일]
