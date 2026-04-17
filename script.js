let timerInterval;
let elapsedTime = 0; 
let startTime;
let state = "stopped"; 

const startPauseBtn = document.getElementById('start-btn');
const masterDisplay = document.getElementById('master-display');
const studentList = document.getElementById('student-list');

function formatTime(totalSeconds) {
    if (totalSeconds < 0) return "00:00.00";
    let mins = Math.floor(totalSeconds / 60);
    let secs = Math.floor(totalSeconds % 60);
    let centis = Math.floor((totalSeconds % 1) * 100);
    let m = mins < 10 ? "0" + mins : mins;
    let s = secs < 10 ? "0" + secs : secs;
    let c = centis < 10 ? "0" + centis : centis;
    return `${m}:${s}.${c}`;
}

document.getElementById('setup-btn').onclick = function() {
    if (state !== "stopped") return;
    const count = parseInt(document.getElementById('student-count-input').value) || 0;
    studentList.innerHTML = '';
    for (let i = 1; i <= count; i++) {
        studentList.innerHTML += `
            <div class="student-row">
                <div style="flex: 1;">
                    <span style="display:block; font-size: 0.75rem; color: #888;">學生 ${i}</span>
                    <span id="time-${i}" style="font-family: monospace; font-size: 1.2rem; font-weight: bold;">00:00.00</span>
                </div>
                <button onclick="captureTime(${i})" style="padding: 10px 16px; border-radius: 8px; border: none; background: #007bff; color: white; font-weight: bold;">到達</button>
                <div id="result-${i}" style="margin-left: 10px; color: #d63384; font-weight: bold; font-size: 1rem; min-width: 85px; text-align: right;"></div>
            </div>
        `;
    }
};

startPauseBtn.onclick = function() {
    if (state === "stopped" || state === "paused") {
        state = "running";
        startPauseBtn.innerText = "暫停";
        startPauseBtn.style.backgroundColor = "#ffc107";
        startTime = Date.now() - (elapsedTime * 1000);
        timerInterval = setInterval(updateUI, 10);
    } else {
        state = "paused";
        startPauseBtn.innerText = "繼續";
        startPauseBtn.style.backgroundColor = "#28a745";
        clearInterval(timerInterval);
    }
};

function updateUI() {
    elapsedTime = (Date.now() - startTime) / 1000;
    masterDisplay.innerText = formatTime(elapsedTime);
    const interval = parseFloat(document.getElementById('interval-input').value) || 0;
    const count = document.getElementById('student-count-input').value;

    for (let i = 1; i <= count; i++) {
        const studentTime = elapsedTime - ((i - 1) * interval);
        const tDisplay = document.getElementById(`time-${i}`);
        const rDisplay = document.getElementById(`result-${i}`);
        if (tDisplay && studentTime >= 0 && rDisplay.innerText === "") {
            tDisplay.innerText = formatTime(studentTime);
        }
    }
}

function captureTime(studentId) {
    const finalTime = document.getElementById(`time-${studentId}`).innerText;
    document.getElementById(`result-${studentId}`).innerText = "🏁 " + finalTime;
}

document.getElementById('reset-btn').onclick = function() {
    if (confirm("確定要重設所有數據嗎？")) {
        clearInterval(timerInterval);
        state = "stopped";
        elapsedTime = 0;
        masterDisplay.innerText = "00:00.00";
        startPauseBtn.innerText = "開始";
        startPauseBtn.style.backgroundColor = "#28a745";
        studentList.innerHTML = '';
    }
};