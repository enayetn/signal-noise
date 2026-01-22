// Signal/Noise - Core Game Logic
import { getTodaysGame } from './data.js';
import { copyToClipboard, generateBarcode, formatTime } from './share.js';

// Game States
const STATES = {
    INTRO: 'intro',
    PLAYING: 'playing',
    FEEDBACK: 'feedback',
    RESULTS: 'results'
};

// Scoring constants
const SCORING = {
    BASE_SCORE: 1000,
    CORRECT_NO_CHECK: 200,
    CORRECT_WITH_CHECK: 150,
    WRONG: 0,
    CHECK_PENALTY: 50,
    FREE_CHECKS: 2,
    TIME_LIMIT: 120, // 2 minutes in seconds
    TIME_PENALTY_PER_SEC: 1
};

// Game state
let state = {
    current: STATES.INTRO,
    gameData: null,
    currentClaimIndex: 0,
    score: SCORING.BASE_SCORE,
    checksUsed: 0,
    checksUsedThisClaim: 0,
    timeElapsed: 0,
    timerInterval: null,
    results: [], // { correct: boolean, type: string, usedCheck: boolean }
    gameNumber: 0
};

// DOM Elements
const elements = {
    introScreen: document.getElementById('intro-screen'),
    gameScreen: document.getElementById('game-screen'),
    resultsScreen: document.getElementById('results-screen'),
    feedbackOverlay: document.getElementById('feedback-overlay'),
    sourceModal: document.getElementById('source-modal'),
    topicHeadline: document.getElementById('topic-headline'),
    claimText: document.getElementById('claim-text'),
    timer: document.getElementById('timer'),
    progressDots: document.getElementById('progress-dots'),
    checksRemaining: document.getElementById('checks-remaining'),
    checkSourceBtn: document.getElementById('check-source-btn'),
    sourceText: document.getElementById('source-text'),
    feedbackIcon: document.getElementById('feedback-icon'),
    feedbackText: document.getElementById('feedback-text'),
    feedbackSourceText: document.getElementById('feedback-source-text'),
    feedbackSourceLink: document.getElementById('feedback-source-link'),
    feedbackSourceLinkText: document.getElementById('feedback-source-link-text'),
    continueBtn: document.getElementById('continue-btn'),
    finalScore: document.getElementById('final-score'),
    barcode: document.getElementById('barcode'),
    finalTime: document.getElementById('final-time'),
    finalChecks: document.getElementById('final-checks'),
    startBtn: document.getElementById('start-btn'),
    shareBtn: document.getElementById('share-btn'),
    closeSourceBtn: document.getElementById('close-source-btn'),
    answerBtns: document.querySelectorAll('.btn-answer')
};

// Initialize the game
function init() {
    state.gameData = getTodaysGame();
    state.gameNumber = state.gameData.gameNumber;

    // Set up the intro screen
    elements.topicHeadline.textContent = state.gameData.topic;

    // Bind event listeners
    elements.startBtn.addEventListener('click', startGame);
    elements.shareBtn.addEventListener('click', handleShare);
    elements.checkSourceBtn.addEventListener('click', showSource);
    elements.closeSourceBtn.addEventListener('click', hideSource);
    elements.continueBtn.addEventListener('click', hideFeedbackAndAdvance);

    elements.answerBtns.forEach(btn => {
        btn.addEventListener('click', () => handleAnswer(btn.dataset.answer));
    });

    // Initialize progress dots
    renderProgressDots();
}

// Render progress dots
function renderProgressDots() {
    elements.progressDots.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const dot = document.createElement('div');
        dot.className = 'progress-dot';
        if (i < state.results.length) {
            dot.classList.add(state.results[i].correct ? 'correct' : 'wrong');
        } else if (i === state.currentClaimIndex) {
            dot.classList.add('current');
        }
        elements.progressDots.appendChild(dot);
    }
}

// Start the game
function startGame() {
    state.current = STATES.PLAYING;
    state.currentClaimIndex = 0;
    state.score = SCORING.BASE_SCORE;
    state.checksUsed = 0;
    state.checksUsedThisClaim = 0;
    state.timeElapsed = 0;
    state.results = [];

    showScreen('game');
    renderClaim();
    startTimer();
    updateChecksDisplay();
}

// Show a specific screen
function showScreen(screen) {
    elements.introScreen.classList.add('hidden');
    elements.gameScreen.classList.add('hidden');
    elements.resultsScreen.classList.add('hidden');

    switch (screen) {
        case 'intro':
            elements.introScreen.classList.remove('hidden');
            break;
        case 'game':
            elements.gameScreen.classList.remove('hidden');
            break;
        case 'results':
            elements.resultsScreen.classList.remove('hidden');
            break;
    }
}

// Render current claim
function renderClaim() {
    const claim = state.gameData.claims[state.currentClaimIndex];
    elements.claimText.textContent = claim.text;
    state.checksUsedThisClaim = 0;
    renderProgressDots();

    // Re-enable answer buttons
    elements.answerBtns.forEach(btn => {
        btn.disabled = false;
    });
}

// Start the timer
function startTimer() {
    updateTimerDisplay();
    state.timerInterval = setInterval(() => {
        state.timeElapsed++;
        updateTimerDisplay();
    }, 1000);
}

// Update timer display
function updateTimerDisplay() {
    const remaining = Math.max(0, SCORING.TIME_LIMIT - state.timeElapsed);
    const mins = Math.floor(remaining / 60);
    const secs = remaining % 60;
    elements.timer.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;

    // Visual warnings
    elements.timer.classList.remove('warning', 'danger');
    if (remaining <= 30) {
        elements.timer.classList.add('danger');
    } else if (remaining <= 60) {
        elements.timer.classList.add('warning');
    }
}

// Update checks display
function updateChecksDisplay() {
    const remaining = Math.max(0, SCORING.FREE_CHECKS - state.checksUsed);
    elements.checksRemaining.textContent = remaining;

    // Disable if no free checks and will incur penalty (still allow with penalty)
    // Actually, we allow using checks but show remaining as 0 if depleted
    elements.checkSourceBtn.disabled = false;
}

// Show source modal
function showSource() {
    const claim = state.gameData.claims[state.currentClaimIndex];
    elements.sourceText.textContent = claim.source;
    elements.sourceModal.classList.remove('hidden');

    state.checksUsed++;
    state.checksUsedThisClaim++;
    updateChecksDisplay();
}

// Hide source modal
function hideSource() {
    elements.sourceModal.classList.add('hidden');
}

// Handle answer selection
function handleAnswer(answer) {
    const claim = state.gameData.claims[state.currentClaimIndex];
    const correct = answer === claim.type;

    // Disable buttons to prevent double-tap
    elements.answerBtns.forEach(btn => {
        btn.disabled = true;
    });

    // Calculate score for this claim
    if (correct) {
        if (state.checksUsedThisClaim === 0) {
            state.score += SCORING.CORRECT_NO_CHECK;
        } else {
            state.score += SCORING.CORRECT_WITH_CHECK;
        }
    }

    // Apply check penalty for checks beyond free allowance
    if (state.checksUsed > SCORING.FREE_CHECKS) {
        const penaltyChecks = state.checksUsed - SCORING.FREE_CHECKS;
        state.score -= penaltyChecks * SCORING.CHECK_PENALTY;
    }

    // Store result
    state.results.push({
        correct,
        type: claim.type,
        usedCheck: state.checksUsedThisClaim > 0
    });

    // Show feedback
    showFeedback(correct, claim.explanation, claim.source);
}

// Show feedback overlay
function showFeedback(correct, explanation, source) {
    state.current = STATES.FEEDBACK;

    elements.feedbackIcon.textContent = correct ? '✓' : '✗';
    elements.feedbackIcon.className = 'feedback-icon ' + (correct ? 'correct' : 'wrong');
    elements.feedbackText.textContent = explanation;
    elements.feedbackSourceText.textContent = source;

    // Set source link
    elements.feedbackSourceLink.href = state.gameData.sourceUrl;
    elements.feedbackSourceLinkText.textContent = state.gameData.sourceTitle;

    elements.feedbackOverlay.classList.remove('hidden');
}

// Hide feedback and advance to next claim
function hideFeedbackAndAdvance() {
    elements.feedbackOverlay.classList.add('hidden');
    advanceGame();
}

// Advance to next claim or results
function advanceGame() {
    state.currentClaimIndex++;

    if (state.currentClaimIndex >= 5) {
        endGame();
    } else {
        state.current = STATES.PLAYING;
        renderClaim();
    }
}

// End the game
function endGame() {
    clearInterval(state.timerInterval);
    state.current = STATES.RESULTS;

    // Apply time penalty if over limit
    if (state.timeElapsed > SCORING.TIME_LIMIT) {
        const overtime = state.timeElapsed - SCORING.TIME_LIMIT;
        state.score -= overtime * SCORING.TIME_PENALTY_PER_SEC;
    }

    // Ensure score doesn't go negative
    state.score = Math.max(0, state.score);

    // Render results
    elements.finalScore.textContent = state.score;
    elements.barcode.textContent = generateBarcode(state.results);
    elements.finalTime.textContent = formatTime(state.timeElapsed);
    elements.finalChecks.textContent = `${state.checksUsed} used`;

    showScreen('results');
}

// Handle share button
async function handleShare() {
    const success = await copyToClipboard({
        gameNumber: state.gameNumber,
        score: state.score,
        timeElapsed: state.timeElapsed,
        checksUsed: state.checksUsed,
        results: state.results
    });

    if (success) {
        const originalText = elements.shareBtn.textContent;
        elements.shareBtn.textContent = 'Copied!';
        setTimeout(() => {
            elements.shareBtn.textContent = originalText;
        }, 2000);
    }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', init);
