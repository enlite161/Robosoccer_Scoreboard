/** Scoreboard logic
 * Timer: instead of a Promise loop, we remember WHEN the match should end
 * and redraw a few times a second. This stays accurate even if the tab lags.
 */

const $ = (id) => document.getElementById(id);

const t1points = $("team1-score");
const t2points = $("team2-score");
const time = $("time");

// ===== SAVED SETTINGS (theme, names, match length) =====
const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
const load = (key) => { try { return localStorage.getItem(key); } catch { return null; } };


// ===== THEME =====
const setTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    $("theme-toggle").textContent = theme === "dark" ? "Light mode" : "Dark mode";
    save("theme", theme);
};

setTheme(load("theme") === "light" ? "light" : "dark");

$("theme-toggle").addEventListener("click", () => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});


// ===== SCORES =====
const changePoints = (el, amount) => {
    el.textContent = Math.max(0, Number(el.textContent) + amount);
};


// ===== TEAM NAMES =====
[1, 2].forEach((n) => {
    const input = $(`team${n}-name`);
    const label = $(`team${n}-label`);
    const fallback = input.value;
    let previous;

    input.value = load(`team${n}`) || fallback;
    label.textContent = input.value;

    input.addEventListener("focus", () => { previous = input.value; input.select(); });
    input.addEventListener("input", () => { label.textContent = input.value || fallback; });
    input.addEventListener("keydown", (e) => {
        if (e.key === "Escape") input.value = previous;
        if (e.key === "Enter" || e.key === "Escape") input.blur();
    });
    input.addEventListener("blur", () => {
        input.value = input.value.trim() || fallback;
        label.textContent = input.value;
        save(`team${n}`, input.value);
    });
});


// ===== TIMER =====
let matchLength = Number(load("matchLength")) || 300; // seconds
let remaining = matchLength * 1000;                   // milliseconds
let endsAt = 0;
let ticker = null;

let isRunning = false;
let isPaused = false;

const format = (totalSeconds) => {
    const m = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const s = String(totalSeconds % 60).padStart(2, "0");
    return `${m}:${s}`;
};

// Accepts "7:30", or "7" (= 7 minutes). Returns seconds, or null if invalid.
const parseTime = (text) => {
    const match = text.trim().match(/^(\d{1,2})(?::([0-5]?\d))?$/);
    if (!match) return null;
    const total = Number(match[1]) * 60 + Number(match[2] || 0);
    return total > 0 ? total : null;
};

const render = () => {
    const finished = remaining <= 0;
    if (document.activeElement !== time) time.value = format(Math.ceil(remaining / 1000));

    $("time-status").textContent =
        finished ? "Full time" : isRunning ? "Live" : isPaused ? "Paused" : "Ready";
    $("time-display").classList.toggle("finished", finished);

    $("time-start").textContent = isPaused ? "Resume" : "Start";
    $("time-start").disabled = isRunning || finished;
    $("time-pause").disabled = !isRunning;
};

const stopTicker = () => {
    clearInterval(ticker);
    isRunning = false;
};

const tick = () => {
    remaining = Math.max(0, endsAt - Date.now());
    if (remaining === 0) {
        stopTicker();
        isPaused = false;
    }
    render();
};

const startTime = () => {
    if (isRunning || remaining <= 0) return; // no double timers
    isRunning = true;
    isPaused = false;
    endsAt = Date.now() + remaining;
    ticker = setInterval(tick, 200);
    render();
};

const pauseTime = () => {
    if (!isRunning) return;
    remaining = Math.max(0, endsAt - Date.now());
    stopTicker();
    isPaused = remaining > 0;
    render();
};

const resetTime = () => {
    stopTicker();
    isPaused = false;
    remaining = matchLength * 1000;
    render();
};


// ===== EDITING THE CLOCK =====
let cancelEdit = false;
let timeBefore = "";

time.addEventListener("focus", () => {
    pauseTime();          // clicking the clock pauses it
    timeBefore = time.value;
    cancelEdit = false;
    time.select();
});

time.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cancelEdit = true;
    if (e.key === "Enter" || e.key === "Escape") time.blur();
});

time.addEventListener("blur", () => {
    const seconds = parseTime(time.value);
    // only apply if it was really changed and is valid
    if (!cancelEdit && seconds !== null && time.value !== timeBefore) {
        matchLength = seconds;
        save("matchLength", seconds);
        resetTime();
    } else {
        render();
    }
});


// ===== BUTTONS =====
$("team1-plus").addEventListener("click", () => changePoints(t1points, 1));
$("team1-minus").addEventListener("click", () => changePoints(t1points, -1));
$("team1-reset").addEventListener("click", () => { t1points.textContent = 0; });

$("team2-plus").addEventListener("click", () => changePoints(t2points, 1));
$("team2-minus").addEventListener("click", () => changePoints(t2points, -1));
$("team2-reset").addEventListener("click", () => { t2points.textContent = 0; });

$("time-start").addEventListener("click", startTime);
$("time-pause").addEventListener("click", pauseTime);
$("time-reset").addEventListener("click", resetTime);

render();