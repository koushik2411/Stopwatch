// STATES
let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;

// SELECT ELEMENTS
const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const laps = document.getElementById("laps");

// HELPER FUNCTION (Format Time)
function format(value) {
    return value < 10 ? "0"+value : value;
}

// FORMAT & DISPLAY
function formatAndDisplay(ms) {
    const hours = Math.floor(ms/3600000);
    const minutes = Math.floor((ms%3600000)/60000);
    const seconds = Math.floor((ms%3600000)/1000);
    const milliseconds = ms%1000;

    display.textContent = format(hours)+":"+format(minutes)+":"+format(seconds)+":"+milliseconds.toString().padStart(3,"0");
}

// UPDATE TIMER
function updateTime() {
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;
    formatAndDisplay(elapsedTime);
}

// START TIMER
function startTimer() {
    if (isRunning) return; // prevent double start

    isRunning = true;
    startTime = Date.now() - elapsedTime;

    timerInterval = setInterval(updateTime,10);
}

// PAUSE TIMER
function pauseTimer() {
    if (!isRunning) return;

    clearInterval(timerInterval);
    isRunning = false;
}

// RESET TIMER
function resetTimer() {
    clearInterval(timerInterval);

    isRunning = false;
    elapsedTime = 0;
    startTime= 0;

    display.textContent = "00:00:00.000";
    laps.innerHTML = "";
}

// RECORD LAP
function recordLap() {
    if (!isRunning) return;

    const li = document.createElement("li");
    li.textContent = display.textContent;
    laps.appendChild(li);
}

// EVENT LISTENERS
startBtn.addEventListener("click",startTimer);
pauseBtn.addEventListener("click",pauseTimer);
resetBtn.addEventListener("click",resetTimer);
lapBtn.addEventListener("click",recordLap);