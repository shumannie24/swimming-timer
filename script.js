// --- 1. 初始化變數 ---
let timerInterval;
let elapsedTime = 0; // 總累計秒數
let startTime;
let state = "stopped"; // 狀態: "stopped", "running", "paused"

const startPauseBtn = document.getElementById('start-btn');
const masterDisplay = document.getElementById('master-display');
const studentList = document.getElementById('student-list');

// --- 2. 時間轉換器 (分:秒.毫秒) ---
function formatTime(totalSeconds) {
    if (totalSeconds < 0) return "00:00.00";
    let mins = Math.floor(totalSeconds / 60);
    let secs = Math.floor(totalSeconds % 60);
    let centis = Math.floor((totalSeconds % 1) * 100);
    
    // 補 0 邏輯
    let m = mins < 10 ? "0" + mins : mins;
    let s = secs < 10 ? "0" + secs : secs;
    let c = centis < 10 ? "0" + centis : centis;
    
    return `${m}:${s}.${c}`;
}

// --- 3. 按鈕 1：生成名單 ---
document.getElementById('setup-btn').onclick = function() {
    if (state !== "stopped") return;
    const count = document.getElementById('student-count-input').value;
    studentList.innerHTML = '';
    
    for (let i = 1; i <= count; i++) {
        studentList.innerHTML += `
            <div class="student-row">
                <div style="flex: 1;">
                    <span style="display:block; font-size: 0.8rem; color: #888;">學生 ${i}</span>
                    <span id="time-${i}" style="font-family: monospace; font-size: 1.1rem; font-weight: bold;">00:00.00</span>
                </div>
                <button onclick="captureTime(${i})" style="padding: 8px 12px; border-radius: 8px; border: none; background: #007bff; color: white;">到達</button>
                <div id="result-${i}" style="margin-left: 10px; color: #d63384; font-weight: bold; font-size: 0.9rem; min-width: 80px; text-align: right;"></div>
            </div>
        `;
    }
};

// --- 4. 按鈕 2：開始/暫停/繼續 (核心邏輯) ---
startPauseBtn.onclick = function() {
    if (state === "stopped" || state === "paused") {
        // 切換為運行狀態
        state = "running";
        startPauseBtn.innerText = "暫停";
        startPauseBtn.style.backgroundColor = "#ffc107"; // 黃色
        
        // 重新設定開始時間點 (扣掉已過時間)
        startTime = Date.now() - (elapsedTime * 1000);
        timerInterval = setInterval(updateAllDisplay, 10);
    } else {
        // 切換為暫停狀態
        state = "paused";
        startPauseBtn.innerText = "繼續";
        startPauseBtn.style.backgroundColor = "#28a745"; // 綠色
        clearInterval(timerInterval);
    }
};

// --- 5. 每 0.01 秒運行的更新函數 ---
function updateAllDisplay() {
    elapsedTime = (Date.now() - startTime) / 1000;
    masterDisplay.innerText = formatTime(elapsedTime);

    const interval = parseFloat(document.getElementById('interval-input').value);
    const count = document.getElementById('student-count-input').value;

    for (let i = 1; i <= count; i++) {
        const studentTime = elapsedTime - ((i - 1) * interval);
        const tDisplay = document.getElementById(`time-${i}`);
        const rDisplay = document.getElementById(`result-${i}`);
        
        // 只有在還沒錄下成績且時間已過出發點時才更新
        if (studentTime >= 0 && rDisplay.innerText === "") {
            tDisplay.innerText = formatTime(studentTime);
        }
    }
}

// --- 6. 捕捉單人成績 ---
function captureTime(studentId) {
    const finalTime = document.getElementById(`time-${studentId}`).innerText;
    document.getElementById(`result-${studentId}`).innerText = "🏁 " + finalTime;
}

// --- 7. 重設按鈕 ---
document.getElementById('reset-btn').onclick = function() {
    clearInterval(timerInterval);
    state = "stopped";
    elapsedTime = 0;
    
    // 恢復 UI 到初始狀態
    masterDisplay.innerText = "00:00.00";
    startPauseBtn.innerText = "開始";
    startPauseBtn.style.backgroundColor = "#28a745";
    
    // 清除名單內的所有計時與成績
    const count = document.getElementById('student-count-input').value;
    for (let i = 1; i <= count; i++) {
        const t = document.getElementById(`time-${i}`);
        const r = document.getElementById(`result-${i}`);
        if (t) t.innerText = "00:00.00";
        if (r) r.innerText = "";
    }
};