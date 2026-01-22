// Share functionality for Signal/Noise

/**
 * Generate the emoji barcode from results
 * @param {Array} results - Array of { correct: boolean, type: string }
 * @returns {string} Emoji string
 */
export function generateBarcode(results) {
    return results.map(r => {
        if (!r.correct) return '🟥';
        switch (r.type) {
            case 'true': return '🟩';
            case 'misleading': return '🟨';
            case 'false': return '🟩';
            default: return '⬜';
        }
    }).join('');
}

/**
 * Format time as M:SS
 * @param {number} seconds - Total seconds
 * @returns {string} Formatted time string
 */
export function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Generate the full share text
 * @param {Object} gameState - The complete game state
 * @returns {string} Share text
 */
export function generateShareText(gameState) {
    const { gameNumber, score, timeElapsed, checksUsed, results } = gameState;
    const barcode = generateBarcode(results);
    const time = formatTime(timeElapsed);

    return `Signal / Noise #${String(gameNumber).padStart(3, '0')}
Score: ${score} • ⏱️ ${time} • 🔍 ${checksUsed}

${barcode}`;
}

/**
 * Copy share text to clipboard
 * @param {Object} gameState - The complete game state
 * @returns {Promise<boolean>} Success status
 */
export async function copyToClipboard(gameState) {
    const shareText = generateShareText(gameState);

    try {
        await navigator.clipboard.writeText(shareText);
        return true;
    } catch (err) {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = shareText;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();

        try {
            document.execCommand('copy');
            document.body.removeChild(textarea);
            return true;
        } catch (e) {
            document.body.removeChild(textarea);
            return false;
        }
    }
}
