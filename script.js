// 1. 초기 상태 설정
let selectedDate = 10; // 기본 선택된 날짜 (이미지 속 오늘)
const periodStart = 15;
const periodEnd = 17;

const daysContainer = document.getElementById('calendar-days');
const dDayDisplay = document.querySelector('.d-day');
const statusTextDisplay = document.querySelector('.status-text');

// 2. 화면을 업데이트하는 함수 (D-Day 계산 및 텍스트 변경)
function updateUI(date) {
    selectedDate = date;
    
    // D-Day 계산 (생리 시작일 15일 기준)
    const diff = periodStart - selectedDate;
    
    if (diff > 0) {
        dDayDisplay.innerText = diff;
        statusTextDisplay.innerText = "일 후 생리 기간";
    } else if (diff === 0) {
        dDayDisplay.innerText = "D-Day";
        statusTextDisplay.innerText = "생리 시작일입니다";
    } else if (selectedDate >= periodStart && selectedDate <= periodEnd) {
        dDayDisplay.innerText = "ON";
        statusTextDisplay.innerText = "현재 생리 중입니다";
    } else {
        dDayDisplay.innerText = "?";
        statusTextDisplay.innerText = "다음 주기를 기다려요";
    }

    renderCalendar(); // 달력을 다시 그려서 선택 효과 반영
}

// 3. 달력을 생성하고 그리는 함수
function renderCalendar() {
    daysContainer.innerHTML = ''; // 기존 달력 삭제

    for (let i = 1; i <= 31; i++) {
        const dayElement = document.createElement('div');
        dayElement.style.padding = "8px 0";
        dayElement.style.cursor = "pointer";
        
        // 날짜 클릭 시 UI 업데이트 실행
        dayElement.onclick = () => updateUI(i);

        if (i === selectedDate) {
            // 선택된 날짜 (보라색 원)
            dayElement.innerHTML = `<div class="today">${i}</div>`;
        } else if (i >= periodStart && i <= periodEnd) {
            // 생리 예정 기간 (연분홍 배경)
            dayElement.innerText = i;
            dayElement.classList.add('period');
            if (i === periodStart) dayElement.style.borderRadius = "20px 0 0 20px";
            if (i === periodEnd) dayElement.style.borderRadius = "0 20px 20px 0";
        } else {
            dayElement.innerText = i;
        }

        daysContainer.appendChild(dayElement);
    }
}

// 4. 기타 버튼 이벤트들 (기존과 동일)
const recordBtn = document.querySelector('.record-btn');
recordBtn.onclick = () => {
    recordBtn.innerText = "기록 완료! ✨";
    recordBtn.style.backgroundColor = "#8b8dfa";
    setTimeout(() => {
        recordBtn.innerText = "생리 기록";
        recordBtn.style.backgroundColor = "#d13a6d";
    }, 2000);
};

const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
    item.onclick = () => {
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
    };
});

// 처음 실행 시 달력 그리기
updateUI(10);