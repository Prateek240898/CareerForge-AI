const { extractJSON } = require("./json.utils");

const MODEL = "gemini-3-flash-preview";
const MAX_RETRIES = 3;
const RETRY_DELAY = 500; // ms
const TIMEOUT = 15000; // ms

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function withTimeout(promise, ms = TIMEOUT) {
    return Promise.race([
        promise,
        new Promise((_, reject) =>
            setTimeout(() => reject(new Error("AI request timeout")), ms)
        )
    ]);
}

/**
 * Generic AI execution utility
 */
async function executeAI({ ai, prompt, schema, label }) {
    let attempts = MAX_RETRIES;

    while (attempts--) {
        try {
            const response = await withTimeout(
                ai.models.generateContent({
                    model: MODEL,
                    contents: prompt
                })
            );

            const rawText = response.text;

            if (process.env.NODE_ENV === "development") {
                console.log(`[${label}] RAW:\n`, rawText);
            }

            const parsed = extractJSON(rawText);

            if (!parsed) {
                if (!attempts) break;
                await sleep(RETRY_DELAY);
                continue;
            }

            const validated = schema.safeParse(parsed);

            if (!validated.success) {
                if (process.env.NODE_ENV === "development") {
                    console.log(`[${label}] Validation Error`, validated.error.format());
                }
                if (!attempts) break;
                await sleep(RETRY_DELAY);
                continue;
            }

            return validated.data;

        } catch (err) {
            if (process.env.NODE_ENV === "development") {
                console.log(`[${label}] Error`, err.message);
            }
            if (!attempts) break;
            await sleep(RETRY_DELAY);
        }
    }

    throw new Error(`${label} generation failed after retries`);
}

module.exports = { executeAI };