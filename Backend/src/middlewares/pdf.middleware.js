const puppeteer = require("puppeteer");

/**
 * Generates PDF buffer from HTML content
 * @param {string} htmlContent
 * @returns {Promise<Buffer>}
 */
async function generatePdfFromHtml(htmlContent) {
    const browser = await puppeteer.launch({ headless: "new" });
    const page = await browser.newPage();

    await page.setContent(htmlContent, { waitUntil: "networkidle0" });

    const pdfBuffer = await page.pdf({
        format: "A4",
        printBackground: true
    });

    await browser.close();
    return pdfBuffer;
}

module.exports = { generatePdfFromHtml };