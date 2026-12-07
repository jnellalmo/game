/* ==========================================
   QUIZQUEST - LOCAL STORAGE
========================================== */

const ACCOUNT_STORAGE_KEY = "quizquest_accounts";
const CURRENT_PLAYER_KEY = "quizquest_current_player";
const SETTINGS_STORAGE_KEY = "quizquest_settings";

const DEFAULT_SETTINGS = {
    soundEffects: true,
    backgroundMusic: false,
    darkMode: true
};

function normalizeAccount(account) {
    if (!account || typeof account !== "object") return null;

    return {
        username: String(account.username || "Player"),
        createdAt: account.createdAt || new Date().toISOString(),
        score: Number(account.score) || 0,
        highestScore: Number(account.highestScore) || 0,
        gamesPlayed: Number(account.gamesPlayed) || 0,
        history: Array.isArray(account.history) ? account.history : [],
        achievements: Array.isArray(account.achievements) ? account.achievements : [],
        tagline: account.tagline || "Curious mind. Growing every day."
    };
}

function getAccounts() {
    try {
        const raw = localStorage.getItem(ACCOUNT_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed)
            ? parsed.map(normalizeAccount).filter(Boolean)
            : [];
    } catch (error) {
        console.error("Unable to read accounts:", error);
        return [];
    }
}

function saveAccounts(accounts) {
    try {
        localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(accounts));
        return true;
    } catch (error) {
        console.error("Unable to save accounts:", error);
        return false;
    }
}

function registerAccount(username) {
    const accounts = getAccounts();
    const cleanUsername = username.trim();
    const normalizedUsername = cleanUsername.toLowerCase();

    const exists = accounts.some(
        acc => acc.username.toLowerCase() === normalizedUsername
    );

    if (exists) {
        return {
            success: false,
            message: "Username already exists. Please choose another."
        };
    }

    const newAccount = normalizeAccount({
        username: cleanUsername,
        createdAt: new Date().toISOString()
    });

    accounts.push(newAccount);

    if (!saveAccounts(accounts)) {
        return {
            success: false,
            message: "Unable to save account. Check browser storage settings."
        };
    }

    localStorage.setItem(CURRENT_PLAYER_KEY, newAccount.username);

    return {
        success: true,
        account: newAccount,
        message: "Account created successfully!"
    };
}

function loginAccount(username) {
    const accounts = getAccounts();
    const normalizedUsername = username.trim().toLowerCase();

    const account = accounts.find(
        acc => acc.username.toLowerCase() === normalizedUsername
    );

    if (!account) {
        return {
            success: false,
            message: "Username not found. Please sign up first."
        };
    }

    localStorage.setItem(CURRENT_PLAYER_KEY, account.username);

    return {
        success: true,
        account: account
    };
}

function getCurrentPlayer() {
    const currentUsername = localStorage.getItem(CURRENT_PLAYER_KEY);
    if (!currentUsername) return null;

    const accounts = getAccounts();
    return accounts.find(
        acc => acc.username.toLowerCase() === currentUsername.toLowerCase()
    ) || null;
}

function updatePlayer(updatedPlayer) {
    const accounts = getAccounts();
    const normalized = normalizeAccount(updatedPlayer);
    if (!normalized) return false;

    const index = accounts.findIndex(
        acc => acc.username.toLowerCase() === normalized.username.toLowerCase()
    );
    if (index === -1) return false;

    accounts[index] = normalized;
    return saveAccounts(accounts);
}

function logoutPlayer() {
    localStorage.removeItem(CURRENT_PLAYER_KEY);
}

function renameCurrentPlayer(newUsername, newTagline) {
    const current = getCurrentPlayer();
    if (!current) return { success: false, message: "No active player found." };

    const cleanUsername = newUsername.trim();
    if (!/^[A-Za-z0-9_]{3,16}$/.test(cleanUsername)) {
        return {
            success: false,
            message: "Username must be 3–16 characters (letters, numbers, underscores)."
        };
    }

    const accounts = getAccounts();
    const duplicate = accounts.find(
        acc =>
            acc.username.toLowerCase() === cleanUsername.toLowerCase() &&
            acc.username.toLowerCase() !== current.username.toLowerCase()
    );

    if (duplicate) {
        return { success: false, message: "That username is already taken on this device." };
    }

    const index = accounts.findIndex(
        acc => acc.username.toLowerCase() === current.username.toLowerCase()
    );
    if (index === -1) return { success: false, message: "Account not found." };

    accounts[index].username = cleanUsername;
    if (typeof newTagline === "string" && newTagline.trim()) {
        accounts[index].tagline = newTagline.trim().slice(0, 60);
    }

    if (!saveAccounts(accounts)) {
        return { success: false, message: "Unable to save profile changes." };
    }

    localStorage.setItem(CURRENT_PLAYER_KEY, cleanUsername);
    return { success: true, account: accounts[index], message: "Profile updated!" };
}

function resetCurrentPlayerProgress() {
    const player = getCurrentPlayer();
    if (!player) return false;

    player.score = 0;
    player.highestScore = 0;
    player.gamesPlayed = 0;
    player.history = [];
    player.achievements = [];
    return updatePlayer(player);
}

function getSettings() {
    try {
        const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : {};
        return {
            ...DEFAULT_SETTINGS,
            ...(parsed && typeof parsed === "object" ? parsed : {})
        };
    } catch (error) {
        return { ...DEFAULT_SETTINGS };
    }
}

function saveSettings(nextSettings) {
    try {
        const merged = { ...DEFAULT_SETTINGS, ...nextSettings };
        localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(merged));
        return merged;
    } catch (error) {
        return getSettings();
    }
}