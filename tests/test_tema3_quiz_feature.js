/**
 * End-to-End Test for Topic Quiz Feature (Tema 3: Seguridad vial y factores de riesgo)
 * Tests:
 * 1. Topic 3 Card UI has the "Sprint 10" button & the "Lección" footer button.
 * 2. Opening the "Lección" reader and pressing "Comenzar Test Completo" starts the full Topic Quiz Mode for Tema 3.
 * 3. 38 question navigation dots are rendered and first question statement is T03_S01.
 * 4. Answering question displays ¡Correcto! and .linguistic-focus-box with deontic breakdown.
 * 5. Intention-gated peek translation displays Russian on hover/hold.
 * 6. Navigation to Question 18 (Tasa 0,25), Question 20 (Tasa Cero 0,0) and Question 31 (1,6 mm neumáticos).
 * 7. Topic Reader modal for Tema 3 contains "Empezar Test" launch banner and closes on click.
 * 8. Telemetry events logged (topic_quiz_started, quiz_answer, translation_peek).
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8093;
const ROOT_DIR = path.resolve(__dirname, '..');
const SCREENSHOTS_DIR = path.join(__dirname, 'screenshots');
if (!fs.existsSync(SCREENSHOTS_DIR)) fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });

function getChromePath() {
    if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
        return process.env.CHROME_PATH;
    }
    const defaultPaths = [
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        path.join(process.env.LOCALAPPDATA || '', 'Google', 'Chrome', 'Application', 'chrome.exe')
    ];
    for (const p of defaultPaths) {
        if (fs.existsSync(p)) return p;
    }
    return 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
}

function startStaticServer() {
    const mimeTypes = {
        '.html': 'text/html',
        '.js': 'text/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpeg'
    };

    const server = http.createServer((req, res) => {
        let reqPath = req.url.split('?')[0];
        if (reqPath === '/') reqPath = '/index.html';
        const filePath = path.join(ROOT_DIR, reqPath);

        const ext = path.extname(filePath).toLowerCase();
        const contentType = mimeTypes[ext] || 'application/octet-stream';

        fs.readFile(filePath, (err, content) => {
            if (err) {
                res.writeHead(err.code === 'ENOENT' ? 404 : 500);
                res.end(`File not found: ${reqPath}`);
            } else {
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(content, 'utf-8');
            }
        });
    });

    return new Promise((resolve) => {
        server.listen(PORT, () => {
            console.log(`[Server] Tema 3 Quiz test server running at http://localhost:${PORT}`);
            resolve(server);
        });
    });
}

let passedCount = 0;
let failedCount = 0;

function assert(condition, message) {
    if (condition) {
        console.log(`  ✓ PASS: ${message}`);
        passedCount++;
    } else {
        console.error(`  ✗ FAIL: ${message}`);
        failedCount++;
    }
}

async function runTests() {
    console.log('====================================================');
    console.log('  STARTING E2E TESTS FOR TOPIC QUIZ FEATURE (TEMA 3)');
    console.log('====================================================\n');

    const server = await startStaticServer();
    let browser;

    try {
        const chromePath = getChromePath();
        browser = await puppeteer.launch({
            executablePath: chromePath,
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });

        const page = await browser.newPage();
        await page.setViewport({ width: 1280, height: 900 });

        page.on('console', msg => {
            if (msg.type() === 'error') console.log(`  [Browser Error] ${msg.text()}`);
        });

        await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'domcontentloaded' });
        await new Promise(r => setTimeout(r, 600));
        console.log('✓ Page loaded.');

        // 1. Check Topic 3 Card on Topics Tab
        console.log('\n--- SUITE 1: Topic 3 Card Entry Points ---');
        const cards = await page.$$('.topic-card');
        assert(cards.length === 14, `Rendered 14 topic cards (found ${cards.length})`);

        const sprintBtnT3 = await page.$('.topic-sprint-quick-btn[data-topic-id="3"]');
        assert(sprintBtnT3 !== null, 'Tema 3 card contains the ⚡ Sprint 10 button');

        const sprintBtnText = await page.evaluate(el => el.innerText, sprintBtnT3);
        assert(sprintBtnText.includes('Sprint 10'), `Sprint button shows: "${sprintBtnText}"`);

        const readBtnT3 = await page.$('.topic-footer-read-btn[data-topic-id="3"]');
        assert(readBtnT3 !== null, 'Tema 3 card footer contains the 📖 Lección button');

        // 2. Click Launch Bar -> Switch to Quiz Tab in Topic Mode
        console.log('\n--- SUITE 2: Launch Topic Quiz Mode for Tema 3 ---');
        await readBtnT3.click();
        await page.waitForSelector('#reader-modal.active', { timeout: 4000 });
        await page.click('#btn-reader-quiz');
        await new Promise(r => setTimeout(r, 400));

        const activeTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(activeTab === 'tab-quiz', 'Switched to tab-quiz');

        const modeBadgeText = await page.$eval('.qmh-badge', el => el.innerText);
        assert(modeBadgeText.includes('Tema 3'), `Mode header indicates Tema 3: "${modeBadgeText}"`);

        const dots = await page.$$('.q-dot-btn');
        assert(dots.length === 38, `Exactly 38 question navigation dots rendered (found: ${dots.length})`);

        const q1StatementBadge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q1StatementBadge.includes('T03_S01'), `First question has statement badge: "${q1StatementBadge}"`);

        const q1Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q1Text.includes('factor') && q1Text.includes('accidentes'), `Question 1 text matches Statement 1: "${q1Text.slice(0, 60)}..."`);

        // 3. Test Answering Question 1
        console.log('\n--- SUITE 3: Answering Question and Linguistic Feedback ---');
        const options = await page.$$('.option-btn');
        assert(options.length === 3, 'Question 1 has 3 options');

        // Pick option B (index 1 is correct for quiz_t3_s01: factor humano)
        await options[1].click();
        await new Promise(r => setTimeout(r, 300));

        const feedbackVisible = await page.$eval('#quiz-feedback-box', el => el.style.display !== 'none');
        assert(feedbackVisible, 'Feedback box is visible after answering');

        const feedbackText = await page.$eval('#quiz-feedback-box', el => el.innerText);
        assert(feedbackText.includes('¡Correcto!'), 'Feedback indicates ¡Correcto!');

        const linguisticBox = await page.$('.linguistic-focus-box');
        assert(linguisticBox !== null, 'Linguistic and deontic analysis box is displayed');

        const linguisticText = await page.evaluate(el => el.innerText, linguisticBox);
        assert(linguisticText.includes('Análisis Lingüístico') && linguisticText.includes('T03_S01'), 'Linguistic box contains analysis and rule ID T03_S01');

        // 4. Test Intention-Gated Peek Translation
        console.log('\n--- SUITE 4: Intention-Gated Peek Translation ---');
        const qPeekBtn = await page.$('.quiz-question-es .translation-peek-badge');
        assert(qPeekBtn !== null, 'Question has translation peek badge');

        await qPeekBtn.hover();
        await new Promise(r => setTimeout(r, 350)); // hold > 250ms for telemetry

        const revealedTrans = await page.$eval('#q-trans-box', el => el.innerText);
        assert(revealedTrans.includes('🇷🇺') && revealedTrans.length > 20, `Peek revealed Russian translation: "${revealedTrans.slice(0, 50)}..."`);

        await page.mouse.move(0, 0); // mouseleave
        await new Promise(r => setTimeout(r, 100));

        // 5. Test Navigation to Question 18 (Tasa general de alcohol: 0,25)
        console.log('\n--- SUITE 5: Navigation to Question 18 (Tasa 0,25 mg/l) ---');
        let freshDots = await page.$$('.q-dot-btn');
        await freshDots[17].click(); // 18th dot (0-indexed 17)
        await new Promise(r => setTimeout(r, 300));

        const q18Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q18Badge.includes('T03_S18'), `Navigated to Question 18 (statement: "${q18Badge}")`);

        const q18Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q18Text.includes('tasa máxima de alcohol') || q18Text.includes('turismos y ciclistas'), 'Question 18 tests general alcohol limit');

        // 6. Test Navigation to Question 20 (Tasa Cero para menores: 0,0)
        console.log('\n--- SUITE 6: Navigation to Question 20 (Tasa Cero 0,0) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[19].click(); // 20th dot (0-indexed 19)
        await new Promise(r => setTimeout(r, 300));

        const q20Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q20Badge.includes('T03_S20'), `Navigated to Question 20 (statement: "${q20Badge}")`);

        const q20Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q20Text.includes('menor de edad') || q20Text.includes('patinete') || q20Text.includes('ciclomotor'), 'Question 20 tests Tasa Cero for minors');

        // 7. Test Navigation to Question 31 (Profundidad mínima neumáticos: 1,6 mm)
        console.log('\n--- SUITE 7: Navigation to Question 31 (Neumáticos: 1,6 mm) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[30].click(); // 31st dot (0-indexed 30)
        await new Promise(r => setTimeout(r, 300));

        const q31Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q31Badge.includes('T03_S31'), `Navigated to Question 31 (statement: "${q31Badge}")`);

        const q31Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q31Text.includes('profundidad mínima') || q31Text.includes('banda de rodadura'), 'Question 31 tests tyre tread depth');

        // Take Screenshot of Tema 3 Quiz Interface
        const screenshotPath = path.join(SCREENSHOTS_DIR, 'tema3_quiz_ui.png');
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`Saved screenshot: tema3_quiz_ui.png`);

        // 8. Test Reader Modal Entry Point for Tema 3
        console.log('\n--- SUITE 8: Reader Modal Entry Point for Tema 3 ---');
        await page.click('.tab-btn[data-tab="topics"]');
        await new Promise(r => setTimeout(r, 300));

        // Click on Tema 3 card title to open reader for Tema 3
        await page.evaluate(() => {
            const readBtn = document.querySelector('.topic-footer-read-btn[data-topic-id="3"]');
            const card = readBtn.closest('.topic-card');
            const title = card.querySelector('.topic-title');
            title.click();
        });
        await new Promise(r => setTimeout(r, 300));

        const readerActive = await page.$eval('#reader-modal', el => el.classList.contains('active'));
        assert(readerActive, 'Topic reader modal opened for Tema 3');

        const readerTitle = await page.$eval('#reader-title', el => el.innerText);
        assert(readerTitle.includes('Tema 3'), `Reader title displays Tema 3: "${readerTitle}"`);

        const readerQuizBtn = await page.$('#btn-reader-quiz');
        assert(readerQuizBtn !== null, 'Reader modal contains "Empezar Test" button at the top');

        await readerQuizBtn.click();
        await new Promise(r => setTimeout(r, 400));

        const readerClosed = await page.$eval('#reader-modal', el => !el.classList.contains('active'));
        assert(readerClosed, 'Reader modal automatically closed after starting quiz');

        const inQuizTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(inQuizTab === 'tab-quiz', 'Redirected to Quiz tab from reader modal');

        // 9. Verify Telemetry Logging
        console.log('\n--- SUITE 9: Telemetry Verification ---');
        const telemetryEvents = await page.evaluate(() => (window.telemetry && window.telemetry.logs) ? window.telemetry.logs.events : []);
        const topicQuizStartedEvents = telemetryEvents.filter(e => e.eventType === 'topic_quiz_started');
        const quizAnswerEvents = telemetryEvents.filter(e => e.eventType === 'quiz_answer');
        const peekEvents = telemetryEvents.filter(e => e.eventType === 'translation_peek');

        assert(topicQuizStartedEvents.length >= 2, `Logged ${topicQuizStartedEvents.length} topic_quiz_started events`);
        assert(quizAnswerEvents.length >= 1, `Logged ${quizAnswerEvents.length} quiz_answer events with statement tracking`);
        assert(peekEvents.length >= 1, `Logged ${peekEvents.length} translation_peek events`);

    } catch (err) {
        console.error('Test execution error:', err);
        failedCount++;
    } finally {
        if (browser) await browser.close();
        server.close();
    }

    console.log('\n====================================================');
    console.log(`TEMA 3 QUIZ TESTS: ${passedCount} PASSED | ${failedCount} FAILED`);
    console.log('====================================================\n');

    process.exit(failedCount > 0 ? 1 : 0);
}

runTests();
