// 상태 관리
const STATE_KEY = 'neteacher_event_state';

// 기본 상태
const defaultState = {
    isLoggedIn: false,
    acquiredFruits: [],
    isSubmitted: false,
    shareCount: 0,
    subject: 'english' // english, math, chinese, japanese
};

// 로컬 스토리지에서 상태 로드
function loadState() {
    const saved = localStorage.getItem(STATE_KEY);
    if (saved) {
        return { ...defaultState, ...JSON.parse(saved) };
    }
    return { ...defaultState };
}

// 상태 저장
function saveState(state) {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

// 현재 상태
let currentState = loadState();

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
});

// 페이지 초기화
function initializePage() {
    // 로그인 상태 시뮬레이션 (실제로는 서버에서 확인)
    // 테스트를 위해 기본적으로 로그인 상태로 설정
    if (!currentState.isLoggedIn) {
        currentState.isLoggedIn = true;
        saveState(currentState);
    }

    // 열매 상태 업데이트
    updateFruitButtons();

    // 응모 버튼 상태 업데이트
    updateSubmitButton();

    // 완료 메시지 표시 여부
    if (currentState.isSubmitted) {
        showCompletionMessage();
    }
}

// 이벤트 참여하기 버튼
function handleParticipate() {
    if (!currentState.isLoggedIn) {
        showLoginAlert();
    } else {
        // 열매 획득 섹션으로 스크롤
        document.getElementById('fruitSection').scrollIntoView({
            behavior: 'smooth'
        });
    }
}

// 로그인 알럿 표시
function showLoginAlert() {
    document.getElementById('loginAlert').classList.remove('hidden');
}

// 로그인 알럿 닫기
function closeLoginAlert() {
    document.getElementById('loginAlert').classList.add('hidden');
    // 실제로는 로그인 페이지로 이동
    console.log('로그인 페이지로 이동');
}

// 열매 팝업 열기
function openFruitPopup(fruitNum) {
    const button = document.querySelector(`.fruit-${fruitNum}-btn`);

    // disabled 상태면 팝업을 열지 않음
    if (button.classList.contains('disabled')) {
        return;
    }

    // 5번 열매는 과목별로 다른 내용 표시
    if (fruitNum === 5) {
        updatePopup5Content();
    }

    document.getElementById(`popup${fruitNum}`).classList.remove('hidden');
}

// 팝업 닫기
function closePopup(popupNum) {
    document.getElementById(`popup${popupNum}`).classList.add('hidden');
}

// 열매 획득하기
function acquireFruit(fruitNum) {
    // 이미 획득한 열매인지 확인
    if (currentState.acquiredFruits.includes(fruitNum)) {
        closePopup(fruitNum);
        return;
    }

    // 열매 획득
    currentState.acquiredFruits.push(fruitNum);
    saveState(currentState);

    // 팝업 닫기
    closePopup(fruitNum);

    // UI 업데이트
    updateFruitButtons();
    updateSubmitButton();
}

// 열매 버튼 상태 업데이트
function updateFruitButtons() {
    for (let i = 1; i <= 5; i++) {
        const button = document.querySelector(`.fruit-${i}-btn`);
        const label = button.querySelector('.fruit-label');

        if (currentState.acquiredFruits.includes(i)) {
            // 획득 완료
            button.classList.remove('active', 'disabled');
            button.classList.add('completed');
            label.textContent = '획득 완료!';
        } else if (i === 1 || currentState.acquiredFruits.includes(i - 1)) {
            // 클릭 가능
            button.classList.remove('disabled', 'completed');
            button.classList.add('active');
            label.textContent = '클릭!';
        } else {
            // 비활성화
            button.classList.remove('active', 'completed');
            button.classList.add('disabled');
            label.textContent = '?';
        }
    }
}

// 응모하기 버튼 상태 업데이트
function updateSubmitButton() {
    const submitBtn = document.getElementById('submitBtn');

    if (currentState.acquiredFruits.length === 5 && !currentState.isSubmitted) {
        submitBtn.classList.remove('disabled');
    } else {
        submitBtn.classList.add('disabled');
    }
}

// 응모하기
function submitEvent() {
    if (currentState.isSubmitted) {
        return;
    }

    if (currentState.acquiredFruits.length < 5) {
        alert('모든 열매를 획득해주세요!');
        return;
    }

    // 응모 처리
    currentState.isSubmitted = true;
    saveState(currentState);

    // 완료 알럿 표시
    document.getElementById('submitAlert').classList.remove('hidden');

    // 응모 버튼 비활성화
    updateSubmitButton();
}

// 응모 완료 알럿 닫기
function closeSubmitAlert() {
    document.getElementById('submitAlert').classList.add('hidden');

    // 완료 메시지 표시
    showCompletionMessage();
}

// 완료 메시지 표시
function showCompletionMessage() {
    document.getElementById('completionMessage').classList.remove('hidden');
}

// 기능 바로 보러가기
function goToFeature(fruitNum) {
    const urls = {
        english: {
            1: 'https://www.neteacher.co.kr/english/pages/textbook/textbook.asp?b_seq=10057',
            2: 'https://www.neteacher.co.kr/english/pages/newspaper/info.asp',
            3: 'https://www.neteacher.co.kr/english/pages/plus/list.asp?types=3000',
            4: 'https://www.neteacher.co.kr/english/pages/plus/list.asp?types=1046',
            5: 'https://www.netutor.co.kr/pages/m_bridge/loginok_notenc.asp'
        },
        math: {
            1: 'https://www.neteacher.co.kr/math/pages/textbook/textbook.asp?b_seq=10074',
            2: 'https://www.neteacher.co.kr/math/pages/mathtime/index.asp',
            3: 'https://www.neteacher.co.kr/math/pages/plus/list.asp?types=1141',
            4: 'https://www.neteacher.co.kr/math/pages/plus/list.asp?types=1146',
            5: 'alert' // 수학은 알럿 표시
        },
        chinese: {
            1: 'https://www.neteacher.co.kr/chinese/pages/textbook/textbook.asp?b_seq=10069',
            2: 'https://www.neteacher.co.kr/chinese/pages/newspaper/info.asp',
            3: 'https://www.neteacher.co.kr/chinese/pages/plus/list.asp?types=3001',
            4: 'https://www.neteacher.co.kr/chinese/pages/plus/list.asp?types=1047',
            5: 'https://www.neteacher.co.kr/chinese/pages/mall/list.asp?category_type=2'
        },
        japanese: {
            1: 'https://www.neteacher.co.kr/japanese/pages/textbook/textbook.asp?b_seq=10072',
            2: 'https://www.neteacher.co.kr/japanese/pages/newspaper/info.asp',
            3: 'https://www.neteacher.co.kr/japanese/pages/plus/list.asp?types=3002',
            4: 'https://www.neteacher.co.kr/japanese/pages/plus/list.asp?types=1048',
            5: 'https://www.neteacher.co.kr/japanese/pages/mall/list.asp?category_type=3'
        }
    };

    const url = urls[currentState.subject][fruitNum];

    if (url === 'alert') {
        alert('수학 AI 문제은행은 올해 상반기 중 오픈 예정입니다! 조금만 기다려주세요!');
    } else {
        window.open(url, '_blank');
    }
}

// 5번 팝업 내용 업데이트 (과목별)
function updatePopup5Content() {
    const contents = {
        english: {
            title: 'AI 문제은행',
            description: 'NE능률 교과서를 사용하는 선생님을 위한 원스탑 학습관리!<br>AI 문제은행',
            points: `
                <p><strong>Point.1</strong> AI 변형문제 출제 서비스로 유형별 변형문제 등 손쉽게 제작</p>
                <p><strong>Point.2</strong> 시험지 제작 서비스로 30만 이상의 항목별 DB 활용한 맞춤 시험지 제작</p>
                <p><strong>Point.3</strong> 문법 예문 서비스로 1만 2천 개의 수많은 문법 예문 데이터 활용 가능</p>
            `,
            footer: '엔이티처 선생님이라면 누구나! AI 문제은행 서비스 이용이 가능합니다.<br>지금 바로 선생님을 위한 AI 문제은행 서비스를 확인해 보세요!'
        },
        math: {
            title: 'AI 문제은행',
            description: 'NE능률 교과서를 사용하는 선생님을 위한 원스탑 학습관리!<br>AI 문제은행',
            points: `
                <p><strong>Point.1</strong> 선생님이 직접 출제 범위와 유형/난이도 설정</p>
                <p><strong>Point.2</strong> 클래스별 성취도 수준에 따라 맞춤형 시험지로 제작 가능</p>
                <p><strong>Point.3</strong> 직접 제작한 시험지를 다운로드하여 선생님만의 자료로 활용 가능</p>
            `,
            footer: '엔이티처 선생님이라면 누구나! AI 문제은행 서비스 이용이 가능합니다.<br>지금 바로 선생님을 위한 AI 문제은행 서비스를 확인해 보세요!'
        },
        chinese: {
            title: '수업 교구몰',
            description: '선생님의 수업을 더욱 알차고 행복하게 만드는 엔이티처 수업 교구몰',
            points: `
                <p><strong>Point.1</strong> 연간 수업 계획에 꼭 필요한 필수 교구 구비</p>
                <p><strong>Point.2</strong> 현직 교사와 함께 제작한 현장형 교구 구비</p>
                <p><strong>Point.3</strong> 오직 NE능률에서만 만날 수 있는 100% 자체 제작 교구</p>
            `,
            footer: '지금 바로 선생님을 위한 엔이티처 수업 교구몰을 확인해 보세요!'
        },
        japanese: {
            title: '수업 교구몰',
            description: '선생님의 수업을 더욱 알차고 행복하게 만드는 엔이티처 수업 교구몰',
            points: `
                <p><strong>Point.1</strong> 연간 수업 계획에 꼭 필요한 필수 교구 구비</p>
                <p><strong>Point.2</strong> 현직 교사와 함께 제작한 현장형 교구 구비</p>
                <p><strong>Point.3</strong> 오직 NE능률에서만 만날 수 있는 100% 자체 제작 교구</p>
            `,
            footer: '지금 바로 선생님을 위한 엔이티처 수업 교구몰을 확인해 보세요!'
        }
    };

    const content = contents[currentState.subject];

    document.getElementById('popup5Title').textContent = content.title;
    document.getElementById('popup5Description').innerHTML = content.description;
    document.getElementById('popup5Points').innerHTML = content.points;
    document.getElementById('popup5Footer').innerHTML = content.footer;
}

// 카카오톡 공유하기
function shareKakao() {
    // 공유 횟수 증가
    currentState.shareCount++;
    saveState(currentState);

    // 실제로는 카카오톡 SDK 사용
    // Kakao.Share.sendDefault({ ... })

    // 임시로 알럿 표시
    alert('카카오톡 공유하기 기능은 실제 환경에서 Kakao SDK를 통해 구현됩니다.');

    console.log(`카카오톡 공유 횟수: ${currentState.shareCount}`);
}

// 스크롤 TOP 버튼
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 디버깅을 위한 상태 리셋 함수 (개발 시에만 사용)
function resetState() {
    localStorage.removeItem(STATE_KEY);
    location.reload();
}

// 개발자 도구 콘솔에서 사용 가능
window.resetEventState = resetState;

// 과목 변경 함수 (테스트용)
window.changeSubject = function(subject) {
    if (['english', 'math', 'chinese', 'japanese'].includes(subject)) {
        currentState.subject = subject;
        saveState(currentState);
        console.log(`과목이 ${subject}로 변경되었습니다.`);
    }
};

// ESC 키로 팝업 닫기
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const popups = document.querySelectorAll('.modal:not(.hidden)');
        popups.forEach(popup => {
            popup.classList.add('hidden');
        });
    }
});

// 스크롤 시 TOP 버튼 표시/숨김
let lastScrollTop = 0;
window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const topButton = document.querySelector('.btn-top');

    if (scrollTop > 300) {
        topButton.style.display = 'flex';
    } else {
        topButton.style.display = 'none';
    }

    lastScrollTop = scrollTop;
});
