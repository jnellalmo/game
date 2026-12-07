/* ==========================================
   QUIZQUEST - BATTLE QUIZ (2-PLAYER PASS & PLAY)
========================================== */

const BATTLE_ROUNDS = 10;
const BATTLE_POINTS = 100;

let battleState = {
    player1: "Player 1",
    player2: "Player 2",
    category: "Programming",
    difficulty: "Medium",
    questions: [],
    roundIndex: 0,
    activePlayer: 1,
    p1Score: 0,
    p2Score: 0,
    p1Correct: 0,
    p2Correct: 0,
    p1ChoiceIndex: null,
    p2ChoiceIndex: null,
    pendingIndex: null
};

function openBattleSetup() {
    const player = getCurrentPlayer();
    if (!player) {
        showScreen("signupScreen");
        return;
    }

    const p1Input = document.getElementById("battlePlayer1Input");
    const p2Input = document.getElementById("battlePlayer2Input");
    p1Input.value = player.username;
    if (!p2Input.value.trim()) {
        p2Input.value = "";
    }

    const catSelect = document.getElementById("battleCategorySelect");
    if (selectedCategory) {
        catSelect.value = selectedCategory;
    }

    document.getElementById("battleSetupMessage").textContent = "";
    updateBattleFirstHint();
    showScreen("battleSetupScreen");
}

function updateBattleFirstHint() {
    const p1 = document.getElementById("battlePlayer1Input").value.trim() || "Player 1";
    document.getElementById("battleFirstHint").textContent = `${p1} goes first · No timer`;
}

function startBattleQuiz() {
    const p1 = document.getElementById("battlePlayer1Input").value.trim();
    const p2 = document.getElementById("battlePlayer2Input").value.trim();
    const category = document.getElementById("battleCategorySelect").value;
    const difficulty = document.getElementById("battleDifficultySelect").value;

    if (!p1 || !p2) {
        showMessage("battleSetupMessage", "Please enter names for both Player 1 and Player 2.", "error");
        return;
    }

    if (p1.toLowerCase() === p2.toLowerCase()) {
        showMessage("battleSetupMessage", "Player 1 and Player 2 need different names.", "error");
        return;
    }

    const pool = QUESTION_BANK.filter(
        q => q.category === category && q.difficulty === difficulty
    );

    if (pool.length < BATTLE_ROUNDS) {
        showMessage("battleSetupMessage", "Not enough questions for this category and difficulty.", "error");
        return;
    }

    battleState = {
        player1: p1,
        player2: p2,
        category,
        difficulty,
        questions: shuffleQuestions(pool).slice(0, BATTLE_ROUNDS),
        roundIndex: 0,
        activePlayer: 1,
        p1Score: 0,
        p2Score: 0,
        p1Correct: 0,
        p2Correct: 0,
        p1ChoiceIndex: null,
        p2ChoiceIndex: null,
        pendingIndex: null
    };

    renderBattleTurn();
    showScreen("battleScreen");
}

function renderBattleTurn() {
    const { player1, player2, category, difficulty, questions, roundIndex, activePlayer, p1Score, p2Score } = battleState;
    const q = questions[roundIndex];
    const activeName = activePlayer === 1 ? player1 : player2;
    battleState.pendingIndex = null;

    document.getElementById("battleP1Tag").textContent = `PLAYER 1 · ${player1}`;
    document.getElementById("battleP2Tag").textContent = `PLAYER 2 · ${player2}`;
    document.getElementById("battleP1Score").textContent = `${p1Score} pts`;
    document.getElementById("battleP2Score").textContent = `${p2Score} pts`;

    document.getElementById("battleP1Card").classList.toggle("active-turn", activePlayer === 1);
    document.getElementById("battleP2Card").classList.toggle("active-turn", activePlayer === 2);

    document.getElementById("battleRoundCounter").textContent = `Round ${roundIndex + 1} of ${BATTLE_ROUNDS}`;
    document.getElementById("battleTurnLabel").textContent = `${activeName}'s turn`;
    document.getElementById("battleProgress").style.width = ((roundIndex / BATTLE_ROUNDS) * 100) + "%";
    document.getElementById("battleTagLabel").textContent = `${category.toUpperCase()} · ${difficulty.toUpperCase()}`;
    document.getElementById("battleQuestionText").textContent = q.question;

    document.getElementById("battlePrivacyNote").textContent =
        activePlayer === 1
            ? `Your answer stays private until ${player2} has answered.`
            : `Same question, fresh turn. ${player1}'s answer is hidden.`;

    const optionsBox = document.getElementById("battleAnswerOptions");
    optionsBox.innerHTML = "";
    q.options.forEach((optText, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "answer-option";

        const letter = document.createElement("span");
        letter.className = "option-letter";
        letter.textContent = String.fromCharCode(65 + index);

        const label = document.createElement("span");
        label.className = "option-text";
        label.textContent = optText;

        btn.appendChild(letter);
        btn.appendChild(label);
        btn.addEventListener("click", () => selectBattleOption(index));
        optionsBox.appendChild(btn);
    });

    document.getElementById("lockBattleAnswerBtn").disabled = true;
    document.getElementById("battleActionHint").textContent = "Select an answer to continue.";
}

function selectBattleOption(index) {
    battleState.pendingIndex = index;
    const q = battleState.questions[battleState.roundIndex];

    document.querySelectorAll("#battleAnswerOptions .answer-option").forEach((btn, idx) => {
        btn.classList.toggle("selected", idx === index);
    });

    const letter = String.fromCharCode(65 + index);
    document.getElementById("lockBattleAnswerBtn").disabled = false;
    document.getElementById("battleActionHint").textContent = `Selected: ${letter} · ${q.options[index]}`;
}

function lockBattleAnswer() {
    if (battleState.pendingIndex === null) return;

    if (battleState.activePlayer === 1) {
        battleState.p1ChoiceIndex = battleState.pendingIndex;
        showBattleHandoff();
    } else {
        battleState.p2ChoiceIndex = battleState.pendingIndex;
        evaluateBattleRound();
    }
}

function showBattleHandoff() {
    const { player1, player2, roundIndex, p1Score, p2Score } = battleState;

    document.getElementById("handoffTitle").textContent = `Over to you, ${player2}`;
    document.getElementById("handoffSubtitle").textContent =
        `Round ${roundIndex + 1} of ${BATTLE_ROUNDS} · ${player1}'s answer is locked.`;
    document.getElementById("handoffPlayerTag").textContent = "PLAYER 2";
    document.getElementById("handoffTurnHeading").textContent = `${player2}'s turn`;
    document.getElementById("handoffPassDesc").textContent =
        `Pass the device to ${player2} before continuing.`;
    document.getElementById("handoffP1Tag").textContent = `PLAYER 1 · ${player1}`;
    document.getElementById("handoffP2Tag").textContent = `PLAYER 2 · ${player2}`;
    document.getElementById("handoffP1Score").textContent = `${p1Score} pts`;
    document.getElementById("handoffP2Score").textContent = `${p2Score} pts`;
    document.getElementById("handoffNoPeekBody").textContent =
        `${player2} will answer the same question. The correct answer and updated scores appear only after both turns.`;
    document.getElementById("showP2QuestionBtn").textContent = `I'm ${player2} · Show question`;
    document.getElementById("handoffFooterHint").textContent = `Only ${player2} should tap to continue`;

    showScreen("battleHandoffScreen");
}

function startPlayer2Turn() {
    battleState.activePlayer = 2;
    renderBattleTurn();
    showScreen("battleScreen");
}

function evaluateBattleRound() {
    const q = battleState.questions[battleState.roundIndex];
    const correctIndex = q.options.findIndex(opt => opt.trim() === q.answer.trim());

    const p1Right = battleState.p1ChoiceIndex === correctIndex;
    const p2Right = battleState.p2ChoiceIndex === correctIndex;

    if (p1Right) {
        battleState.p1Score += BATTLE_POINTS;
        battleState.p1Correct++;
    }
    if (p2Right) {
        battleState.p2Score += BATTLE_POINTS;
        battleState.p2Correct++;
    }

    const { player1, player2, roundIndex, p1Score, p2Score, p1ChoiceIndex, p2ChoiceIndex } = battleState;
    const roundsLeft = BATTLE_ROUNDS - (roundIndex + 1);

    let headline = "Scores are tied!";
    if (p1Score > p2Score) headline = `${player1} takes the lead`;
    else if (p2Score > p1Score) headline = `${player2} takes the lead`;

    document.getElementById("roundResultHeadline").textContent = headline;
    document.getElementById("roundResultSubtitle").textContent =
        roundsLeft > 0
            ? `Round ${roundIndex + 1} complete · ${roundsLeft} round${roundsLeft === 1 ? "" : "s"} to go`
            : `Round ${BATTLE_ROUNDS} complete · Final round finished`;

    document.getElementById("roundP1Tag").textContent = `PLAYER 1 · ${player1}`;
    document.getElementById("roundP2Tag").textContent = `PLAYER 2 · ${player2}`;
    document.getElementById("roundP1Score").textContent = `${p1Score} pts`;
    document.getElementById("roundP2Score").textContent = `${p2Score} pts`;

    const correctLetter = correctIndex !== -1 ? String.fromCharCode(65 + correctIndex) : "";
    document.getElementById("roundCorrectAnswer").textContent = `${correctLetter} · ${q.answer}`;
    document.getElementById("roundExplanation").textContent = q.explanation || "";

    const p1Letter = String.fromCharCode(65 + p1ChoiceIndex);
    const p2Letter = String.fromCharCode(65 + p2ChoiceIndex);
    document.getElementById("roundP1Pick").textContent = `${player1} · ${p1Letter} · ${q.options[p1ChoiceIndex]}`;
    document.getElementById("roundP1Status").textContent = p1Right ? `Correct · +${BATTLE_POINTS} pts` : "Incorrect · +0 pts";
    document.getElementById("roundP1Card").className =
        `player-round-card ${p1Right ? "round-correct" : "round-incorrect"}`;

    document.getElementById("roundP2Pick").textContent = `${player2} · ${p2Letter} · ${q.options[p2ChoiceIndex]}`;
    document.getElementById("roundP2Status").textContent = p2Right ? `Correct · +${BATTLE_POINTS} pts` : "Incorrect · +0 pts";
    document.getElementById("roundP2Card").className =
        `player-round-card ${p2Right ? "round-correct" : "round-incorrect"}`;

    if (roundsLeft > 0) {
        document.getElementById("roundNextTitle").textContent = `Next up: ${player1}`;
        document.getElementById("roundNextBody").textContent =
            `Pass the device to ${player1} for Round ${roundIndex + 2}. Both players will get the same new question.`;
        document.getElementById("nextBattleRoundBtn").textContent = `Next round · ${player1}`;
    } else {
        document.getElementById("roundNextTitle").textContent = "All 10 rounds complete";
        document.getElementById("roundNextBody").textContent =
            "Both players have answered all 10 questions. Tap below to see the final results.";
        document.getElementById("nextBattleRoundBtn").textContent = "View final results";
    }

    showScreen("battleRoundResultScreen");
}

function advanceBattleRound() {
    battleState.roundIndex++;
    if (battleState.roundIndex >= BATTLE_ROUNDS) {
        finishBattleQuiz();
        return;
    }

    battleState.activePlayer = 1;
    battleState.p1ChoiceIndex = null;
    battleState.p2ChoiceIndex = null;
    renderBattleTurn();
    showScreen("battleScreen");
}

function finishBattleQuiz() {
    const { player1, player2, category, difficulty, p1Score, p2Score, p1Correct, p2Correct } = battleState;
    const isDraw = p1Score === p2Score;
    const p1Won = p1Score > p2Score;
    const winner = p1Won ? player1 : player2;
    const lead = Math.abs(p1Score - p2Score);

    document.getElementById("battleFinalSubtitle").textContent =
        `${BATTLE_ROUNDS} rounds complete · ${category} · ${difficulty}`;

    if (isDraw) {
        document.getElementById("battleFinalHeadline").textContent = "It's a Draw!";
        document.getElementById("battleHeroEyebrow").textContent = "BATTLE DRAW";
        document.getElementById("battleHeroTitle").textContent = `${p1Score} — ${p2Score}`;
        document.getElementById("battleHeroStat").textContent = "The same score. Twice the bragging rights.";
        document.getElementById("battleHeroDetail").textContent =
            `You both answered ${p1Correct} of ${BATTLE_ROUNDS} correctly.`;
        document.getElementById("battleSummaryTitle").textContent = "No winner this time";
        document.getElementById("battleSummaryBody").textContent =
            "Equal scores mean a draw. Start a rematch with a fresh set of questions to settle it.";
    } else {
        const winScore = p1Won ? p1Score : p2Score;
        const winCorrect = p1Won ? p1Correct : p2Correct;
        document.getElementById("battleFinalHeadline").textContent = `${winner} wins!`;
        document.getElementById("battleHeroEyebrow").textContent = "BATTLE WINNER";
        document.getElementById("battleHeroTitle").textContent = winner;
        document.getElementById("battleHeroStat").textContent = `${winScore} pts · ${lead} points ahead`;
        document.getElementById("battleHeroDetail").textContent =
            `${winCorrect} correct answers × ${BATTLE_POINTS} points`;
        document.getElementById("battleSummaryTitle").textContent = "A well-earned win";
        document.getElementById("battleSummaryBody").textContent =
            `Both players answered the same ${BATTLE_ROUNDS} questions. Each correct answer earned ${BATTLE_POINTS} points; ${winner} finished with the higher score.`;
    }

    document.getElementById("battleFinalP1Name").textContent =
        isDraw ? `${player1} · Tied` : p1Won ? `${player1} · Winner` : player1;
    document.getElementById("battleFinalP1Record").textContent =
        `${p1Correct} correct · ${BATTLE_ROUNDS - p1Correct} incorrect`;
    document.getElementById("battleFinalP1Score").textContent = `${p1Score} pts`;

    document.getElementById("battleFinalP2Name").textContent =
        isDraw ? `${player2} · Tied` : !p1Won ? `${player2} · Winner` : player2;
    document.getElementById("battleFinalP2Record").textContent =
        `${p2Correct} correct · ${BATTLE_ROUNDS - p2Correct} incorrect`;
    document.getElementById("battleFinalP2Score").textContent = `${p2Score} pts`;

    // Save result to logged-in player's LocalStorage account
    const account = getCurrentPlayer();
    if (account) {
        account.score = (account.score || 0) + p1Score;
        account.highestScore = Math.max(account.highestScore || 0, p1Score);
        account.gamesPlayed = (account.gamesPlayed || 0) + 1;
        account.history.push({
            category,
            mode: "Battle Quiz",
            difficulty,
            opponent: player2,
            score: p1Score,
            opponentScore: p2Score,
            correct: p1Correct,
            totalQuestions: BATTLE_ROUNDS,
            outcome: isDraw ? "draw" : p1Won ? "win" : "loss",
            playedAt: new Date().toISOString(),
            date: new Date().toLocaleDateString()
        });

        if (p1Won && !account.achievements.some(a => a === "battle_winner" || a?.id === "battle_winner")) {
            account.achievements.push({
                id: "battle_winner",
                unlockedAt: new Date().toLocaleDateString()
            });
        }

        updatePlayer(account);
        loadDashboard();
    }

    showScreen("battleResultsScreen");
}

function exitBattleQuiz() {
    if (!confirm("Leave this Battle Quiz? Current round scores will be lost.")) {
        return;
    }
    showScreen("homeScreen");
}