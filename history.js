const $ = (id) => document.getElementById(id);
const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
const load = (key) => { try { return localStorage.getItem(key); } catch { return null; } };

// ===== THEME (same setting as the scoreboard) =====
const setTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    $("theme-toggle").textContent = theme === "dark" ? "Light mode" : "Dark mode";
    save("theme", theme);
};

setTheme(load("theme") === "light" ? "light" : "dark");
$("theme-toggle").addEventListener("click", () => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

// ===== HISTORY TABLE (newest first) =====
const addRow = (values) => {
    const row = $("history-rows").insertRow();
    values.forEach((value) => { row.insertCell().textContent = value; });
    return row;
};

const getHistory = () => {
    try { return JSON.parse(load("matchHistory")) || []; } catch { return []; }
};

const renderHistory = () => {
    const history = getHistory();

    $("history-rows").replaceChildren();
    $("clear-history").disabled = history.length === 0;
    $("export").disabled = history.length === 0;

    if (history.length === 0) {
        addRow(["No matches yet. Finish a match and it will show up here."]).cells[0].colSpan = 4;
    }

    [...history].reverse().forEach((m) => addRow([
        new Date(m.date).toLocaleString(),
        `${m.team1} vs ${m.team2}`,
        `${m.score1} – ${m.score2}`,
        m.winner,
    ]));
};

// ===== EXPORT TO TEXT FILE (oldest first) =====
$("export").addEventListener("click", () => {
    const text = getHistory().map((m) =>
        `${new Date(m.date).toLocaleString()} | ${m.team1} ${m.score1} - ${m.score2} ${m.team2} | Winner: ${m.winner}`
    ).join("\r\n");

    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    link.download = "match-history.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});

// Two clicks to clear, so it can't happen by accident
let armed = false;
$("clear-history").addEventListener("click", (e) => {
    if (!armed) {
        armed = true;
        e.target.textContent = "Click again to clear";
        return;
    }
    armed = false;
    e.target.textContent = "Clear history";
    save("matchHistory", "[]");
    renderHistory();
});

renderHistory();