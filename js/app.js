/* ==========================================
   QUIZQUEST - MAIN APPLICATION
========================================== */

const screens = document.querySelectorAll(".screen");

let selectedCategory = "";
let selectedGameMode = "normal";
let showAllHistory = false;

/* SCREEN NAVIGATION */

function showScreen(screenId) {
    screens.forEach(screen => screen.classList.remove("active"));

    const target = document.getElementById(screenId);
    if (target) {
        target.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    document.querySelectorAll(".nav-item").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.screen === screenId);
    });
}

function showMessage(elementId, message, type) {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.textContent = message;
    el.className = "form-message " + (type || "");
}

function clearMessages() {
    showMessage("signupMessage", "", "");
    showMessage("loginMessage", "", "");
    showMessage("modeMessage", "", "");
}

/* LEVEL & RANK HELPERS */

function getLevelInfo(totalScore) {
    const level = Math.floor((totalScore || 0) / 500) + 1;
    let title = "Curious explorer";
    if (level >= 10) title = "Grandmaster";
    else if (level >= 7) title = "Quest champion";
    else if (level >= 4) title = "Knowledge seeker";
    return { level, title };
}

function formatHistoryDate(isoOrDateText) {
    if (!isoOrDateText) return "Recently";
    const parsed = new Date(isoOrDateText);
    if (Number.isNaN(parsed.getTime())) return String(isoOrDateText);

    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (parsed.toDateString() === today.toDateString()) return "Today";
    if (parsed.toDateString() === yesterday.toDateString()) return "Yesterday";
    return parsed.toLocaleDateString();
}

/* LOAD HOME DASHBOARD */
   

function loadDashboard() {
    const player = getCurrentPlayer();
    if (!player) {
        showScreen("signupScreen");
        return;
    }

    document.getElementById("homeUsername").textContent = player.username;
    document.getElementById("profileUsernamePreview").textContent = player.username;

    const { level, title } = getLevelInfo(player.score);
    document.getElementById("homeLevelText").textContent = `Level ${level} · ${title}`;

    renderPreviousScores(player);
     evaluateAndSaveAchievements(player);
    renderLeaderboard();
    renderProfile();
    renderAchievements();
}

function renderPreviousScores(player) {
    const container = document.getElementById("previousScores");
    const viewAllBtn = document.getElementById("viewAllHistoryBtn");
    container.innerHTML = "";

    const history = Array.isArray(player.history) ? player.history : [];
    viewAllBtn.hidden = history.length <= 2;
    viewAllBtn.textContent = showAllHistory ? "Show less" : "View all";

    if (history.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-card";
        empty.textContent = "No games played yet. Pick a category and tap Play!";
        container.appendChild(empty);
        return;
    }

    const items = showAllHistory
        ? history.slice().reverse()
        : history.slice(-2).reverse();

    items.forEach(entry => {
        const card = document.createElement("div");
        card.className = "history-card";

        const left = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = entry.category || "Quiz";

        const meta = document.createElement("small");
        meta.textContent = formatHistoryDate(entry.playedAt || entry.date);
        left.appendChild(title);
        left.appendChild(meta);

        const right = document.createElement("span");
        right.className = "history-score-pill";
        if (typeof entry.correct === "number" && typeof entry.totalQuestions === "number") {
            right.textContent = `${entry.correct}/${entry.totalQuestions}`;
        } else {
            right.textContent = `${entry.score || 0} pts`;
        }

        card.appendChild(left);
        card.appendChild(right);
        container.appendChild(card);
    });
}

/* AUTH EVENTS */

document.querySelectorAll("[data-auth-target]").forEach(tab => {
    tab.addEventListener("click", () => {
        clearMessages();
        showScreen(tab.dataset.authTarget);
    });
});

document.getElementById("signupToLoginBtn").addEventListener("click", () => {
    clearMessages();
    showScreen("loginScreen");
});

document.getElementById("loginToSignupBtn").addEventListener("click", () => {
    clearMessages();
    showScreen("signupScreen");
});

document.getElementById("signupForm").addEventListener("submit", event => {
    event.preventDefault();
    const input = document.getElementById("signupUsername");
    const username = input.value.trim();

    if (!/^[A-Za-z0-9_]{3,16}$/.test(username)) {
        showMessage("signupMessage", "Use 3–16 characters: letters, numbers, or underscores only.", "error");
        return;
    }

    const result = registerAccount(username);
    if (result.success) {
        showMessage("signupMessage", result.message, "success");
        input.value = "";
        setTimeout(() => {
            clearMessages();
            loadDashboard();
            showScreen("homeScreen");
        }, 400);
    } else {
        showMessage("signupMessage", result.message, "error");
    }
});

document.getElementById("loginForm").addEventListener("submit", event => {
    event.preventDefault();
    const input = document.getElementById("loginUsername");
    const username = input.value.trim();

    if (!username) {
        showMessage("loginMessage", "Please enter your username.", "error");
        return;
    }

    const result = loginAccount(username);
    if (result.success) {
        showMessage("loginMessage", "Welcome back!", "success");
        input.value = "";
        setTimeout(() => {
            clearMessages();
            loadDashboard();
            showScreen("homeScreen");
        }, 300);
    } else {
        showMessage("loginMessage", result.message, "error");
    }
});

/* DASHBOARD, NAV & BACK BUTTONS */

document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => {
        showScreen(btn.dataset.screen);
    });
});

document.querySelectorAll(".back-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        if (btn.dataset.target) {
            clearMessages();
            showScreen(btn.dataset.target);
        }
    });
});

document.getElementById("homeProfileBanner").addEventListener("click", () => {
    showScreen("profileScreen");
});

document.getElementById("settingsBtn").addEventListener("click", () => {
    showScreen("settingsScreen");
});

document.getElementById("viewAllHistoryBtn").addEventListener("click", () => {
    const player = getCurrentPlayer();
    if (!player) return;
    showAllHistory = !showAllHistory;
    renderPreviousScores(player);
});

/* CATEGORY SELECTION & PLAY CTA */

document.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", () => {
        document.querySelectorAll(".category-card").forEach(c => c.classList.remove("selected"));
        card.classList.add("selected");
        selectedCategory = card.dataset.category;
        document.getElementById("playHelperText").textContent = `Selected: ${selectedCategory}`;
    });
});

document.getElementById("playNowBtn").addEventListener("click", () => {
    if (!selectedCategory) {
        document.getElementById("playHelperText").textContent = "Please choose a category above first.";
        return;
    }
    clearMessages();
    showScreen("gameModeScreen");
});

/* GAME MODE SELECTION */

document.querySelectorAll(".mode-option-card").forEach(card => {
    card.addEventListener("click", () => {
        document.querySelectorAll(".mode-option-card").forEach(c => c.classList.remove("selected"));
        card.classList.add("selected");
        selectedGameMode = card.dataset.mode;
        document.getElementById("selectedModeLabel").textContent =
            selectedGameMode === "battle" ? "Battle Quiz" : "Normal Quiz";
        showMessage("modeMessage", "", "");
    });
});

document.getElementById("continueModeBtn").addEventListener("click", () => {
    if (selectedGameMode === "battle") {
        openBattleSetup();
    } else {
        openPlayerSetup();
    }
});



/* BATTLE QUIZ EVENTS */

document.getElementById("startBattleBtn").addEventListener("click", startBattleQuiz);

document.getElementById("lockBattleAnswerBtn").addEventListener("click", lockBattleAnswer);

document.getElementById("battlePlayer1Input").addEventListener("input", updateBattleFirstHint);

document.getElementById("showP2QuestionBtn").addEventListener("click", startPlayer2Turn);

document.getElementById("nextBattleRoundBtn").addEventListener("click", advanceBattleRound);

document.getElementById("battlePlayAgainBtn").addEventListener("click", startBattleQuiz);

document.getElementById("battleResultsHomeBtn").addEventListener("click", () => {
    showScreen("homeScreen");
});

document.getElementById("exitBattleBtn").addEventListener("click", exitBattleQuiz);

document.getElementById("exitBattleHandoffBtn").addEventListener("click", exitBattleQuiz);

document.getElementById("exitBattleRoundBtn").addEventListener("click", exitBattleQuiz);

document.getElementById("battleResultsCloseBtn").addEventListener("click", exitBattleQuiz);




/* LOGOUT */

function handleLogout() {
    if (!confirm("Are you sure you want to log out?")) return;
    logoutPlayer();
    selectedCategory = "";
    showAllHistory = false;
    document.querySelectorAll(".category-card").forEach(c => c.classList.remove("selected"));
    document.getElementById("playHelperText").textContent = "Pick a category. Put your knowledge to the test.";
    clearMessages();
    showScreen("loginScreen");
}

document.getElementById("profileLogoutBtn").addEventListener("click", handleLogout);
document.getElementById("settingsLogoutBtn").addEventListener("click", handleLogout);

/* INIT */

window.addEventListener("DOMContentLoaded", () => {
    const currentPlayer = getCurrentPlayer();
    if (currentPlayer) {
        loadDashboard();
        showScreen("homeScreen");
    } else {
        showScreen("signupScreen");
    }
});

/* NORMAL QUIZ SETUP & GAMEPLAY EVENTS */

document.querySelectorAll("[data-submode]").forEach(btn => {
    btn.addEventListener("click", () => {
        normalSubMode = btn.dataset.submode;
        syncPlayerSetupUI();
    });
});



document.querySelectorAll("[data-setup-category]").forEach(btn => {
    btn.addEventListener("click", () => {
        selectedCategory = btn.dataset.setupCategory;
        document.querySelectorAll(".category-card").forEach(c => {
            c.classList.toggle("selected", c.dataset.category === selectedCategory);
        });
        document.getElementById("playHelperText").textContent = `Selected: ${selectedCategory}`;
        syncPlayerSetupUI();
    });
});

document.querySelectorAll("[data-difficulty]").forEach(btn => {
    btn.addEventListener("click", () => {
        normalDifficulty = btn.dataset.difficulty;
        syncPlayerSetupUI();
    });
});

document.getElementById("startQuizBtn").addEventListener("click", startNormalQuiz);
document.getElementById("submitAnswerBtn").addEventListener("click", submitQuizAnswer);
document.getElementById("nextQuestionBtn").addEventListener("click", nextQuestion);
document.getElementById("exitQuizBtn").addEventListener("click", exitNormalQuiz);

document.getElementById("reviewAnswersBtn").addEventListener("click", renderReviewAnswers);
document.getElementById("playAgainBtn").addEventListener("click", startNormalQuiz);

function goHomeFromResults() {
    loadDashboard();
    showScreen("homeScreen");
}

document.getElementById("resultsCloseBtn").addEventListener("click", goHomeFromResults);
document.getElementById("resultsHomeBtn").addEventListener("click", goHomeFromResults);
document.getElementById("reviewHomeBtn").addEventListener("click", goHomeFromResults);

/* ==========================================
   ACHIEVEMENTS, LEADERBOARD, PROFILE & SETTINGS
========================================== */

const ACHIEVEMENT_DEFS = [
    {
        id: "first_quiz",
        title: "First Quiz Completed",
        desc: "Finish your very first quiz.",
        icon: "📖",
        check: p => p.gamesPlayed >= 1,
        progress: p => `${Math.min(p.gamesPlayed, 1)} / 1`
    },
    {
        id: "perfect_score",
        title: "Perfect Score",
        desc: "Answer every question correctly in a quiz.",
        icon: "★",
        check: p => p.history.some(h => h.totalQuestions && h.correct === h.totalQuestions),
        progress: p => (p.history.some(h => h.totalQuestions && h.correct === h.totalQuestions) ? "1 / 1" : "0 / 1")
    },
    {
        id: "quiz_master",
        title: "Quiz Master",
        desc: "Complete 25 quiz sessions.",
        icon: "🎓",
        check: p => p.gamesPlayed >= 25,
        progress: p => `${Math.min(p.gamesPlayed, 25)} / 25`
    },
    {
        id: "high_scorer",
        title: "High Scorer",
        desc: "Earn 800+ points in a single quiz run.",
        icon: "⚡",
        check: p => (p.highestScore || 0) >= 800,
        progress: p => `best ${Math.min(p.highestScore || 0, 800)} / 800 pts`
    },
    {
        id: "battle_winner",
        title: "Battle Winner",
        desc: "Win your first head-to-head battle.",
        icon: "🏆",
        check: p => p.history.some(h => h.mode === "Battle Quiz" && h.outcome === "win"),
        progress: p => (p.history.some(h => h.mode === "Battle Quiz" && h.outcome === "win") ? "1 / 1" : "0 / 1")
    }
];

let leaderboardFilter = "all";

function getUnlockedMap(player) {
    const map = {};
    (player.achievements || []).forEach(item => {
        if (typeof item === "string") map[item] = "Unlocked";
        else if (item && item.id) map[item.id] = item.unlockedAt || "Unlocked";
    });
    return map;
}

function evaluateAndSaveAchievements(player) {
    const unlockedMap = getUnlockedMap(player);
    let changed = false;

    ACHIEVEMENT_DEFS.forEach(def => {
        if (!unlockedMap[def.id] && def.check(player)) {
            player.achievements.push({
                id: def.id,
                unlockedAt: new Date().toLocaleDateString()
            });
            changed = true;
        }
    });

    if (changed) updatePlayer(player);
}

/* LEADERBOARD */

function getAccountBestScore(account, filterMode) {
    if (filterMode === "all") {
        return account.highestScore || account.score || 0;
    }

    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const recent = (account.history || []).filter(entry => {
        const ts = new Date(entry.playedAt || entry.date).getTime();
        return !Number.isNaN(ts) && ts >= weekAgo;
    });

    if (recent.length === 0) return 0;
    return Math.max(...recent.map(e => Number(e.score) || 0));
}

function renderLeaderboard() {
    const podiumBox = document.getElementById("leaderboardPodium");
    const listBox = document.getElementById("leaderboardList");
    if (!podiumBox || !listBox) return;

    const current = getCurrentPlayer();
    const ranked = getAccounts()
        .map(acc => ({
            username: acc.username,
            gamesPlayed: acc.gamesPlayed || 0,
            bestScore: getAccountBestScore(acc, leaderboardFilter)
        }))
        .sort((a, b) => b.bestScore - a.bestScore || b.gamesPlayed - a.gamesPlayed);

    podiumBox.innerHTML = "";
    listBox.innerHTML = "";

    const podiumOrder = [
        { item: ranked[1], rank: 2, cls: "" },
        { item: ranked[0], rank: 1, cls: "first-place" },
        { item: ranked[2], rank: 3, cls: "" }
    ];

    podiumOrder.forEach(slot => {
        const card = document.createElement("div");
        card.className = `podium-card ${slot.cls}`.trim();

        const avatar = document.createElement("div");
        avatar.className = "podium-avatar";
        avatar.textContent = slot.item ? slot.item.username[0].toUpperCase() : "—";

        const name = document.createElement("div");
        name.className = "podium-name";
        name.textContent = slot.item ? `#${slot.rank} ${slot.item.username}` : `#${slot.rank} —`;

        const score = document.createElement("div");
        score.className = "podium-score";
        score.textContent = slot.item ? slot.item.bestScore : "0";

        const games = document.createElement("div");
        games.className = "podium-games";
        games.textContent = slot.item ? `${slot.item.gamesPlayed} games` : "No games";

        card.append(avatar, name, score, games);
        podiumBox.appendChild(card);
    });

    if (ranked.length <= 3) {
        const note = document.createElement("p");
        note.className = "empty-card";
        note.textContent =
            ranked.length === 0
                ? "No players registered on this device yet."
                : "Create more local accounts or play rounds to fill ranks #4 and below!";
        listBox.appendChild(note);
        return;
    }

    ranked.slice(3).forEach((entry, idx) => {
        const isYou = current && current.username.toLowerCase() === entry.username.toLowerCase();
        const row = document.createElement("div");
        row.className = `lb-row ${isYou ? "is-you" : ""}`.trim();

        const left = document.createElement("div");
        left.className = "lb-row-left";

        const rank = document.createElement("span");
        rank.className = "lb-rank-num";
        rank.textContent = String(idx + 4);

        const textWrap = document.createElement("div");
        const name = document.createElement("strong");
        name.textContent = isYou ? `${entry.username} (you)` : entry.username;
        const games = document.createElement("small");
        games.textContent = `${entry.gamesPlayed} games played`;
        textWrap.append(name, games);

        left.append(rank, textWrap);

        const score = document.createElement("span");
        score.className = "lb-row-score";
        score.textContent = entry.bestScore;

        row.append(left, score);
        listBox.appendChild(row);
    });
}

document.querySelectorAll("[data-lb-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
        leaderboardFilter = btn.dataset.lbFilter;
        document.querySelectorAll("[data-lb-filter]").forEach(b =>
            b.classList.toggle("active", b.dataset.lbFilter === leaderboardFilter)
        );
        renderLeaderboard();
    });
});

/* PROFILE & ACHIEVEMENTS */

function renderProfile() {
    const player = getCurrentPlayer();
    if (!player) return;

    document.getElementById("profileUsernamePreview").textContent = player.username;
    document.getElementById("profileTaglineText").textContent =
        player.tagline || "Curious mind. Growing every day.";
    document.getElementById("profileGames").textContent = player.gamesPlayed || 0;
    document.getElementById("profileHighestScore").textContent = player.highestScore || 0;
    document.getElementById("profileTotalScore").textContent = player.score || 0;

    const unlockedMap = getUnlockedMap(player);
    const previewBox = document.getElementById("profileAchievementsPreview");
    previewBox.innerHTML = "";

    const featured = [ACHIEVEMENT_DEFS[0], ACHIEVEMENT_DEFS[4]];
    featured.forEach(def => {
        const isUnlocked = Boolean(unlockedMap[def.id]);
        const card = document.createElement("div");
        card.className = `ach-mini-card ${isUnlocked ? "unlocked" : ""}`.trim();

        const icon = document.createElement("div");
        icon.className = "ach-mini-icon";
        icon.textContent = def.icon;

        const title = document.createElement("strong");
        title.textContent = def.title;

        const status = document.createElement("small");
        status.textContent = isUnlocked ? "Unlocked" : "Locked";

        card.append(icon, title, status);
        previewBox.appendChild(card);
    });

    const nextUp = ACHIEVEMENT_DEFS.find(def => !unlockedMap[def.id]);
    const nextBox = document.getElementById("profileNextAchievement");
    nextBox.innerHTML = nextUp
        ? `<strong>🔒 Next up: ${nextUp.title}</strong><p class="subtitle">${nextUp.desc}</p>`
        : `<strong>🎉 All milestones unlocked!</strong><p class="subtitle">You collected every QuizQuest achievement.</p>`;
}

function renderAchievements() {
    const player = getCurrentPlayer();
    if (!player) return;

    const unlockedMap = getUnlockedMap(player);
    const unlockedCount = ACHIEVEMENT_DEFS.filter(d => Boolean(unlockedMap[d.id])).length;

    document.getElementById("achievementsCounterText").textContent =
        `${unlockedCount} of ${ACHIEVEMENT_DEFS.length} unlocked`;
    document.getElementById("achievementsProgressBar").style.width =
        ((unlockedCount / ACHIEVEMENT_DEFS.length) * 100) + "%";

    const list = document.getElementById("achievementsFullList");
    list.innerHTML = "";

    ACHIEVEMENT_DEFS.forEach(def => {
        const isUnlocked = Boolean(unlockedMap[def.id]);
        const card = document.createElement("div");
        card.className = `ach-full-card ${isUnlocked ? "unlocked" : ""}`.trim();

        const icon = document.createElement("div");
        icon.className = "ach-mini-icon";
        icon.textContent = def.icon;

        const copy = document.createElement("div");
        copy.className = "ach-full-copy";

        const title = document.createElement("strong");
        title.textContent = def.title;

        const desc = document.createElement("small");
        desc.textContent = def.desc;

        const prog = document.createElement("small");
        prog.textContent = isUnlocked
            ? `Unlocked · ${unlockedMap[def.id]}`
            : `Locked · ${def.progress(player)}`;

        copy.append(title, desc, prog);

        const state = document.createElement("span");
        state.textContent = isUnlocked ? "✓" : "🔒";

        card.append(icon, copy, state);
        list.appendChild(card);
    });
}

document.getElementById("viewAllAchievementsBtn").addEventListener("click", () => {
    renderAchievements();
    showScreen("achievementsScreen");
});

/* EDIT PROFILE MODAL */

const editModal = document.getElementById("editProfileModal");

document.getElementById("editProfileBtn").addEventListener("click", () => {
    const player = getCurrentPlayer();
    if (!player) return;
    document.getElementById("editUsernameInput").value = player.username;
    document.getElementById("editTaglineInput").value = player.tagline || "";
    showMessage("editProfileMessage", "", "");
    editModal.hidden = false;
});

document.getElementById("cancelEditProfileBtn").addEventListener("click", () => {
    editModal.hidden = true;
});

document.getElementById("editProfileForm").addEventListener("submit", event => {
    event.preventDefault();
    const newName = document.getElementById("editUsernameInput").value;
    const newTag = document.getElementById("editTaglineInput").value;
    const res = renameCurrentPlayer(newName, newTag);

    if (res.success) {
        editModal.hidden = true;
        loadDashboard();
    } else {
        showMessage("editProfileMessage", res.message, "error");
    }
});

/* OFFLINE WEB AUDIO & SETTINGS */

let audioCtx = null;
let musicInterval = null;

function playClickSound() {
    const s = getSettings();
    if (!s.soundEffects) return;
    try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        if (!audioCtx) audioCtx = new Ctx();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(520, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.08);
    } catch (_) {}
}

function syncBackgroundMusic(enabled) {
    if (musicInterval) {
        clearInterval(musicInterval);
        musicInterval = null;
    }
    if (!enabled) return;

    const notes = [261.63, 329.63, 392.0, 493.88];
    let step = 0;
    musicInterval = setInterval(() => {
        try {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return;
            if (!audioCtx) audioCtx = new Ctx();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = "triangle";
            osc.frequency.setValueAtTime(notes[step % notes.length], audioCtx.currentTime);
            gain.gain.setValueAtTime(0.015, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0008, audioCtx.currentTime + 0.7);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.7);
            step++;
        } catch (_) {}
    }, 900);
}

function applySettingsToUI() {
    const s = getSettings();
    document.getElementById("soundToggle").checked = s.soundEffects;
    document.getElementById("musicToggle").checked = s.backgroundMusic;
    document.getElementById("darkModeToggle").checked = s.darkMode;

    document.getElementById("soundStatusDesc").textContent = s.soundEffects
        ? "On · Feedback and button sounds"
        : "Off · Muted feedback sounds";
    document.getElementById("musicStatusDesc").textContent = s.backgroundMusic
        ? "On · Soft ambient background music"
        : "Off · Play without background music";
    document.getElementById("darkModeStatusDesc").textContent = s.darkMode
        ? "On · Deep purple night appearance"
        : "Off · Using the light appearance";

    document.body.classList.toggle("light-mode", !s.darkMode);
}

["soundToggle", "musicToggle", "darkModeToggle"].forEach(id => {
    document.getElementById(id).addEventListener("change", () => {
        const updated = saveSettings({
            soundEffects: document.getElementById("soundToggle").checked,
            backgroundMusic: document.getElementById("musicToggle").checked,
            darkMode: document.getElementById("darkModeToggle").checked
        });
        applySettingsToUI();
        syncBackgroundMusic(updated.backgroundMusic);
    });
});

document.addEventListener("click", event => {
    if (event.target.closest("button")) playClickSound();
});

document.getElementById("resetProgressBtn").addEventListener("click", () => {
    if (!confirm("Reset all your scores, history, and achievements? This cannot be undone.")) {
        return;
    }
    resetCurrentPlayerProgress();
    loadDashboard();
    alert("Your game progress has been reset.");
});

/* SETTINGS INIT & OFFLINE SERVICE WORKER REGISTRATION */

window.addEventListener("DOMContentLoaded", () => {
    applySettingsToUI();

    if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
        navigator.serviceWorker.register("./service-worker.js").catch(() => {});
    }
});