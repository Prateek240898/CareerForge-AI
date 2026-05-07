/**
 * Extracts JSON object from raw AI response text
 * Handles cases where JSON is wrapped in text/markdown
 * @param {string} text
 * @returns {Object|null}
 */
function extractJSON(text) {
    try {
        const match = text.match(/\{[\s\S]*\}/);
        return match ? JSON.parse(match[0]) : null;
    } catch {
        return null;
    }
}

module.exports = { extractJSON };