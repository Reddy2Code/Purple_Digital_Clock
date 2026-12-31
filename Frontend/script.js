
// Get HTML elements
const clock = document.getElementById("clock");
const date = document.getElementById("date");

const formatBtn = document.getElementById("format-btn");

const stopwatch = document.getElementById("stopwatch");
const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");

const themeBtn = document.getElementById("theme-btn");


// 1. DIGITAL CLOCK

let is24Hour = true;

function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let period = "";

    if (!is24Hour) {

        period = hours >= 12 ? "PM" : "AM";

        hours = hours % 12;

        if (hours === 0) {
            hours = 12;
        }
    }

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    clock.textContent = `${hours}:${minutes}:${seconds} ${period}`;

    // Update Date
    date.textContent = now.toDateString();
}

// Update clock every second
updateClock();
setInterval(updateClock, 1000);


// 2. 12-HOUR / 24-HOUR FORMAT

formatBtn.addEventListener("click", function () {

    is24Hour = !is24Hour;

    if (is24Hour) {
        formatBtn.textContent = "Switch to 12-hour format";
    } else {
        formatBtn.textContent = "Switch to 24-hour format";
    }

    updateClock();
});


// 3. STOPWATCH

let totalSeconds = 0;
let stopwatchInterval = null;

function updateStopwatch() {

    let hours = Math.floor(totalSeconds / 3600);

    let minutes = Math.floor((totalSeconds % 3600) / 60);

    let seconds = totalSeconds % 60;

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    stopwatch.textContent = `${hours}:${minutes}:${seconds}`;
}


// START BUTTON

startBtn.addEventListener("click", function () {

    if (stopwatchInterval !== null) {
        return;
    }

    stopwatchInterval = setInterval(function () {

        totalSeconds++;

        updateStopwatch();

    }, 1000);

});


// PAUSE BUTTON

pauseBtn.addEventListener("click", function () {

    clearInterval(stopwatchInterval);

    stopwatchInterval = null;

});


// RESET BUTTON

resetBtn.addEventListener("click", function () {

    clearInterval(stopwatchInterval);

    stopwatchInterval = null;

    totalSeconds = 0;

    updateStopwatch();

});


// 4. LIGHT / DARK THEME

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {

        themeBtn.textContent = "🌙 Switch to Dark Theme";

    } else {

        themeBtn.textContent = "☀️ Switch to Light Theme";

    }

});


// Initialize stopwatch
updateStopwatch();
