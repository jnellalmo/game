/* ==========================================
   QUIZQUEST - NORMAL QUIZ ENGINE
========================================== */

const NORMAL_QUESTIONS_PER_GAME = 10;
const POINTS_PER_CORRECT = 100;
const TIMED_SECONDS = 30;

let normalSubMode = "Classic"; // "Classic" | "Timed"
let normalDifficulty = "Medium";
let quizQuestions = [];
let quizReviewLog = [];
let currentQuestionIndex = 0;
let currentScore = 0;
let correctCount = 0;
let wrongCount = 0;
let timedOutCount = 0;
let pendingOptionIndex = null;
let questionLocked = false;
let quizTimer = null;
let timeRemaining = TIMED_SECONDS;

function openPlayerSetup() {
    const player = getCurrentPlayer();
    if (!player) {
        showScreen("signupScreen");
        return;
    }

    document.getElementById("setupPlayerName").textContent = player.username;

    if (!selectedCategory) {
        selectedCategory = "Programming";
    }

    syncPlayerSetupUI();
    showScreen("playerSetupScreen");
}

function syncPlayerSetupUI() {
    document.querySelectorAll("[data-submode]").forEach(btn => {
        btn.classList.toggle("selected", btn.dataset.submode === normalSubMode);
    });

    document.querySelectorAll("[data-setup-category]").forEach(btn => {
        btn.classList.toggle("selected", btn.dataset.setupCategory === selectedCategory);
    });

    document.querySelectorAll("[data-difficulty]").forEach(btn => {
        const isSelected = btn.dataset.difficulty === normalDifficulty;
        btn.classList.toggle("selected", isSelected);
        btn.textContent = isSelected ? "✓ " + btn.dataset.difficulty : btn.dataset.difficulty;
    });

    document.getElementById("setupSummaryText").textContent =
        `${normalSubMode} · ${selectedCategory} · ${normalDifficulty}`;
}

function shuffleQuestions(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function startNormalQuiz() {
    const player = getCurrentPlayer();
    if (!player) {
        showScreen("signupScreen");
        return;
    }

    const pool = QUESTION_BANK.filter(
        q => q.category === selectedCategory && q.difficulty === normalDifficulty
    );

    if (pool.length < NORMAL_QUESTIONS_PER_GAME) {
        alert("Not enough questions available for this selection.");
        return;
    }

    quizQuestions = shuffleQuestions(pool).slice(0, NORMAL_QUESTIONS_PER_GAME);
    quizReviewLog = [];
    currentQuestionIndex = 0;
    currentScore = 0;
    correctCount = 0;
    wrongCount = 0;
    timedOutCount = 0;

    document.getElementById("currentQuizScore").textContent = "0 pts";
    document.getElementById("quizTagLabel").textContent =
        `${selectedCategory.toUpperCase()} · ${normalDifficulty.toUpperCase()}`;

    showScreen("quizScreen");
    displayQuestion();
}

function displayQuestion() {
    stopQuizTimer();
    pendingOptionIndex = null;
    questionLocked = false;
    timeRemaining = TIMED_SECONDS;

    const q = quizQuestions[currentQuestionIndex];
    const total = quizQuestions.length;

    document.getElementById("questionCounter").textContent =
        `Question ${currentQuestionIndex + 1} of ${total}`;
    document.getElementById("answeredCounter").textContent =
        `${currentQuestionIndex} of ${total} answered`;
    document.getElementById("quizProgress").style.width =
        ((currentQuestionIndex / total) * 100) + "%";
    document.getElementById("questionText").textContent = q.question;

    const timerEl = document.getElementById("timerStatusText");
    timerEl.classList.remove("warning");
    if (normalSubMode === "Timed") {
        timerEl.textContent = `⏱ ${timeRemaining}s left / ${TIMED_SECONDS}s`;
    } else {
        timerEl.textContent = "Classic · No timer";
    }

    const optionsBox = document.getElementById("answerOptions");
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

        const badge = document.createElement("span");
        badge.className = "option-badge";

        btn.appendChild(letter);
        btn.appendChild(label);
        btn.appendChild(badge);

        btn.addEventListener("click", () => selectOption(index));
        optionsBox.appendChild(btn);
    });

    const fbCard = document.getElementById("quizFeedbackCard");
    fbCard.className = "feedback-card info";
    document.getElementById("feedbackTitle").textContent = "ⓘ Every answer counts";
    document.getElementById("feedbackPoints").textContent = "";
    document.getElementById("feedbackBody").textContent =
        normalSubMode === "Timed"
            ? `Earn ${POINTS_PER_CORRECT} points for each correct answer. You have ${TIMED_SECONDS} seconds for each question. Choose one answer, then submit it below.`
            : `Earn ${POINTS_PER_CORRECT} points for each correct answer. Take your time, choose an answer, and submit it below.`;

    
    document.getElementById("submitAnswerBtn").disabled = true;
    document.getElementById("nextQuestionBtn").disabled = true;
    document.getElementById("nextQuestionBtn").textContent =
        currentQuestionIndex + 1 === total ? "Finish →" : "Next →";
    document.getElementById("quizActionHint").textContent = "Select an answer to continue.";

    if (normalSubMode === "Timed") {
        startQuizTimer();
    }
}

function selectOption(index) {
    if (questionLocked) return;
    pendingOptionIndex = index;

    document.querySelectorAll("#answerOptions .answer-option").forEach((btn, idx) => {
        btn.classList.toggle("selected", idx === index);
    });

    document.getElementById("submitAnswerBtn").disabled = false;
    document.getElementById("quizActionHint").textContent = "Tap Submit to lock your answer.";
}

function startQuizTimer() {
    stopQuizTimer();
    quizTimer = setInterval(() => {
        timeRemaining--;
        const timerEl = document.getElementById("timerStatusText");
        timerEl.textContent = `⏱ ${timeRemaining}s left / ${TIMED_SECONDS}s`;
        if (timeRemaining <= 5) timerEl.classList.add("warning");

        if (timeRemaining <= 0) {
            stopQuizTimer();
            handleTimeOut();
        }
    }, 1000);
}

function stopQuizTimer() {
    if (quizTimer !== null) {
        clearInterval(quizTimer);
        quizTimer = null;
    }
}

function submitQuizAnswer() {
    if (questionLocked || pendingOptionIndex === null) return;
    questionLocked = true;
    stopQuizTimer();

    const q = quizQuestions[currentQuestionIndex];
    const buttons = document.querySelectorAll("#answerOptions .answer-option");
    const correctIndex = q.options.findIndex(opt => opt.trim() === q.answer.trim());
    const isCorrect = pendingOptionIndex === correctIndex;

    buttons.forEach(btn => {
        btn.disabled = true;
        btn.classList.remove("selected");
    });

    if (correctIndex !== -1) {
        buttons[correctIndex].classList.add("correct");
        buttons[correctIndex].querySelector(".option-badge").textContent = "✓ Correct";
    }

    const fbCard = document.getElementById("quizFeedbackCard");
    if (isCorrect) {
        correctCount++;
        currentScore += POINTS_PER_CORRECT;
        fbCard.className = "feedback-card correct";
        document.getElementById("feedbackTitle").textContent = "✓ Correct answer!";
        document.getElementById("feedbackPoints").textContent = `+${POINTS_PER_CORRECT} pts`;
    } else {
        wrongCount++;
        buttons[pendingOptionIndex].classList.add("incorrect");
        buttons[pendingOptionIndex].querySelector(".option-badge").textContent = "✕ Your answer";
        fbCard.className = "feedback-card incorrect";
        document.getElementById("feedbackTitle").textContent = "✕ Incorrect answer!";
        document.getElementById("feedbackPoints").textContent = "0 pts";
    }

    document.getElementById("feedbackBody").textContent =
        q.explanation || `The correct answer is ${q.answer}.`;
    document.getElementById("currentQuizScore").textContent = `${currentScore} pts`;
    document.getElementById("answeredCounter").textContent =
        `${currentQuestionIndex + 1} of ${quizQuestions.length} answered`;

    if (normalSubMode === "Timed") {
        document.getElementById("timerStatusText").textContent = `⏱ ${timeRemaining}s · Timer stopped`;
    }

    quizReviewLog.push({
        question: q.question,
        selectedAnswer: q.options[pendingOptionIndex],
        correctAnswer: q.answer,
        explanation: q.explanation || "",
        status: isCorrect ? "correct" : "incorrect"
    });

    document.getElementById("submitAnswerBtn").disabled = true;
    document.getElementById("nextQuestionBtn").disabled = false;
    document.getElementById("quizActionHint").textContent = "Answer locked · Continue when you're ready.";
}

function handleTimeOut() {
    if (questionLocked) return;
    questionLocked = true;
    timedOutCount++;

    const q = quizQuestions[currentQuestionIndex];
    const buttons = document.querySelectorAll("#answerOptions .answer-option");
    const correctIndex = q.options.findIndex(opt => opt.trim() === q.answer.trim());
    const correctLetter = correctIndex !== -1 ? String.fromCharCode(65 + correctIndex) : "";

    buttons.forEach(btn => {
        btn.disabled = true;
        btn.classList.remove("selected");
    });

    if (correctIndex !== -1) {
        buttons[correctIndex].classList.add("correct");
        buttons[correctIndex].querySelector(".option-badge").textContent = "✓ Correct";
    }

    document.getElementById("timerStatusText").textContent = "⏱ 0s · Time's up";
    document.getElementById("answeredCounter").textContent =
        `${currentQuestionIndex + 1} of ${quizQuestions.length} answered`;

    const fbCard = document.getElementById("quizFeedbackCard");
    fbCard.className = "feedback-card timeout";
    document.getElementById("feedbackTitle").textContent = "⏱ Time's up!";
    document.getElementById("feedbackPoints").textContent = "+0 pts";
    document.getElementById("feedbackBody").textContent =
        `${q.explanation || ""} No answer submitted. The correct answer is ${correctLetter} · ${q.answer}.`.trim();

    quizReviewLog.push({
        question: q.question,
        selectedAnswer: null,
        correctAnswer: q.answer,
        explanation: q.explanation || "",
        status: "timeout"
    });

        document.getElementById("submitAnswerBtn").disabled = true;
    const nextBtn = document.getElementById("nextQuestionBtn");
    nextBtn.disabled = false;
    nextBtn.textContent =
        currentQuestionIndex + 1 === quizQuestions.length ? "View results →" : "Next →";
    document.getElementById("quizActionHint").textContent = "Time expired · Continue when you're ready.";
}

function nextQuestion() {
    if (!questionLocked) return;
    currentQuestionIndex++;
    if (currentQuestionIndex >= quizQuestions.length) {
        finishQuiz();
    } else {
        displayQuestion();
    }
}

function finishQuiz() {
    stopQuizTimer();
    const player = getCurrentPlayer();
    if (!player) {
        showScreen("signupScreen");
        return;
    }

    const total = quizQuestions.length;
    const accuracy = Math.round((correctCount / total) * 100);

    player.score = (player.score || 0) + currentScore;
    player.highestScore = Math.max(player.highestScore || 0, currentScore);
    player.gamesPlayed = (player.gamesPlayed || 0) + 1;
    player.history.push({
        category: selectedCategory,
        mode: "Normal Quiz",
        subMode: normalSubMode,
        difficulty: normalDifficulty,
        score: currentScore,
        correct: correctCount,
        incorrect: wrongCount,
        timedOut: timedOutCount,
        totalQuestions: total,
        playedAt: new Date().toISOString(),
        date: new Date().toLocaleDateString()
    });

    updatePlayer(player);

    // Submit score to the global leaderboard
        submitLeaderboardScore(
            player.username,
            currentScore,
            selectedCategory,
            normalDifficulty
        );

    document.getElementById("resultsMetaSubtitle").textContent =
        `${selectedCategory} · ${normalDifficulty} · Normal mode (${normalSubMode})`;
    document.getElementById("finalScore").textContent = `${currentScore} pts`;
    document.getElementById("finalScoreBreakdown").textContent =
        `${correctCount} correct answers × ${POINTS_PER_CORRECT} points`;
    document.getElementById("finalCompletionText").textContent =
        `${total} of ${total} questions completed`;

    document.getElementById("correctAnswers").textContent = correctCount;
    document.getElementById("wrongAnswers").textContent = wrongCount;
    document.getElementById("timedOutAnswers").textContent = timedOutCount;

    const missed = wrongCount + timedOutCount;
    document.getElementById("resultAdviceTitle").textContent =
        accuracy === 100 ? "Perfect quest!" : "Keep your knowledge growing";
    document.getElementById("resultMessage").textContent =
        missed === 0
            ? `You got 100% of the questions right! Amazing mastery in ${selectedCategory}.`
            : `You got ${accuracy}% of the questions right. Review the ${missed} question${missed === 1 ? "" : "s"} you missed to learn why each answer is correct.`;

    loadDashboard();
    showScreen("resultsScreen");
}

function renderReviewAnswers() {
    const list = document.getElementById("reviewList");
    list.innerHTML = "";
    document.getElementById("reviewMetaText").textContent =
        `${selectedCategory} · ${normalDifficulty} · ${correctCount} of ${quizReviewLog.length} correct`;

    quizReviewLog.forEach((entry, index) => {
        const card = document.createElement("div");
        card.className = "review-item";

        const head = document.createElement("div");
        head.className = "review-item-head";

        const qNum = document.createElement("span");
        qNum.textContent = `Question ${index + 1}`;

        const badge = document.createElement("span");
        badge.className = `review-badge ${entry.status}`;
        badge.textContent =
            entry.status === "correct"
                ? "Correct"
                : entry.status === "incorrect"
                ? "Incorrect"
                : "Timed out";

        head.appendChild(qNum);
        head.appendChild(badge);

        const qText = document.createElement("strong");
        qText.textContent = entry.question;

        const yourPick = document.createElement("p");
        yourPick.className = "review-answer-line";
        yourPick.textContent = entry.selectedAnswer
            ? `Your answer: ${entry.selectedAnswer}`
            : "Your answer: No answer submitted";

        const rightPick = document.createElement("p");
        rightPick.className = "review-answer-line";
        rightPick.textContent = `Correct answer: ${entry.correctAnswer}`;

        card.appendChild(head);
        card.appendChild(qText);
        card.appendChild(yourPick);
        card.appendChild(rightPick);

        if (entry.explanation) {
            const exp = document.createElement("p");
            exp.className = "subtitle";
            exp.textContent = entry.explanation;
            card.appendChild(exp);
        }

        list.appendChild(card);
    });

    showScreen("reviewAnswersScreen");
}

function exitNormalQuiz() {
    if (!confirm("Leave this quiz? Your current round progress will not be saved.")) {
        return;
    }
    stopQuizTimer();
    showScreen("homeScreen");
}