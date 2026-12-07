const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8091;
const ROOT_DIR = path.resolve(__dirname, '..');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const SCREENSHOTS_DIR = path.resolve(__dirname, 'screenshots');

if (!fs.existsSync(SCREENSHOTS_DIR)) {
    fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
}

const MIME_TYPES = {
    '.html': 'text/html; charset=UTF-8',
    '.css': 'text/css; charset=UTF-8',
    '.js': 'application/javascript; charset=UTF-8',
    '.json': 'application/json; charset=UTF-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml'
};

function startServer() {
    return new Promise((resolve) => {
        const server = http.createServer((req, res) => {
            let reqPath = decodeURI(req.url.split('?')[0]);
            if (reqPath === '/' || reqPath === '') reqPath = '/index.html';
            const filePath = path.join(ROOT_DIR, reqPath);

            fs.readFile(filePath, (err, data) => {
                if (err) {
                    res.writeHead(404, { 'Content-Type': 'text/plain' });
                    res.end('Not Found: ' + reqPath);
                    return;
                }
                const ext = path.extname(filePath).toLowerCase();
                res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
                res.end(data);
            });
        });

        server.listen(PORT, () => {
            console.log(`[Server] Topic Quiz test server running at http://localhost:${PORT}`);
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
    console.log('  STARTING E2E TESTS FOR TOPIC QUIZ FEATURE (TEMA 1)');
    console.log('====================================================\n');

    const server = await startServer();
    let browser = null;

    try {
        browser = await puppeteer.launch({
            executablePath: CHROME_PATH,
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });

        const page = await browser.newPage();
        await page.setViewport({ width: 1280, height: 900 });

        await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'domcontentloaded' });
        console.log('✓ Page loaded.');

        // 1. Verify Topic 1 Card in Topics Route
        console.log('\n--- SUITE 1: Topic 1 Card Entry Points ---');
        await page.waitForSelector('.topic-card');
        const cards = await page.$$('.topic-card');
        assert(cards.length >= 10, `Rendered ${cards.length} topic cards`);

        const sprintBtnT1 = await page.$('.topic-sprint-quick-btn[data-topic-id="1"]');
        assert(sprintBtnT1 !== null, 'Tema 1 card contains the ⚡ Sprint 10 button');

        const sprintBtnText = await page.evaluate(el => el.innerText, sprintBtnT1);
        assert(sprintBtnText.includes('Sprint 10'), `Sprint button shows: "${sprintBtnText}"`);

        const readBtnT1 = await page.$('.topic-footer-read-btn[data-topic-id="1"]');
        assert(readBtnT1 !== null, 'Tema 1 card footer contains the 📖 Lección button');

        // 2. Click Launch Bar -> Navigate to Quiz Tab
        console.log('\n--- SUITE 2: Launch Topic Quiz Mode ---');
        await readBtnT1.click();
        await page.waitForSelector('#reader-modal.active', { timeout: 4000 });
        await page.click('#btn-reader-quiz');
        await new Promise(r => setTimeout(r, 400));

        const activeTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(activeTab === 'tab-quiz', 'Switched to tab-quiz');

        const modeBadgeText = await page.$eval('.qmh-badge', el => el.innerText);
        assert(modeBadgeText.includes('Tema 1'), `Mode header indicates Tema 1: "${modeBadgeText}"`);

        const dots = await page.$$('.q-dot-btn');
        assert(dots.length === 38, `Exactly 38 question navigation dots rendered (found: ${dots.length})`);

        const q1StatementBadge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q1StatementBadge.includes('T01_S01'), `First question has statement badge: "${q1StatementBadge}"`);

        const q1Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q1Text.includes('ámbito de aplicación') || q1Text.includes('territorio nacional') || q1Text.includes('tráfico'), 'Question 1 text matches Statement 1');

        // 3. Test Answering Question 1
        console.log('\n--- SUITE 3: Answering Question and Linguistic Feedback ---');
        const options = await page.$$('.option-btn');
        assert(options.length === 3, 'Question 1 has 3 options');

        // Pick option B (correct)
        await options[1].click();
        await new Promise(r => setTimeout(r, 300));

        const feedbackVisible = await page.$eval('#quiz-feedback-box', el => el.style.display !== 'none');
        assert(feedbackVisible, 'Feedback box is visible after answering');

        const feedbackText = await page.$eval('#quiz-feedback-box', el => el.innerText);
        assert(feedbackText.includes('¡Correcto!'), 'Feedback indicates ¡Correcto!');

        const linguisticBox = await page.$('.linguistic-focus-box');
        assert(linguisticBox !== null, 'Linguistic and deontic analysis box is displayed');

        const linguisticText = await page.evaluate(el => el.innerText, linguisticBox);
        assert(linguisticText.includes('Análisis Lingüístico') && linguisticText.includes('T01_S01'), 'Linguistic box contains analysis and rule ID');

        // 4. Test Intention-Gated Translation Peek
        console.log('\n--- SUITE 4: Intention-Gated Peek Translation ---');
        const qPeekBtn = await page.$('.quiz-question-es .translation-peek-badge');
        assert(qPeekBtn !== null, 'Question has translation peek badge');

        await qPeekBtn.hover();
        await new Promise(r => setTimeout(r, 350)); // hold > 250ms for telemetry

        const revealedTrans = await page.$eval('#q-trans-box', el => el.innerText);
        assert(revealedTrans.includes('🇷🇺') && revealedTrans.length > 20, `Peek revealed Russian translation: "${revealedTrans.slice(0, 50)}..."`);

        await page.mouse.move(0, 0); // mouseleave
        await new Promise(r => setTimeout(r, 300)); // wait for question box CSS transition to finish

        // Test Option Peek Badges
        const optPeekBadges = await page.$$('.option-btn .translation-peek-badge');
        assert(optPeekBadges.length === 3, `Expected 3 option translation peek badges, found ${optPeekBadges.length}`);

        // Hover over Option B peek badge
        await optPeekBadges[1].hover();
        await new Promise(r => setTimeout(r, 350)); // hold > 250ms for telemetry

        const optTargetId = await page.evaluate(el => el.dataset.targetId, optPeekBadges[1]);
        assert(optTargetId !== undefined && optTargetId.length > 0, `Option badge has valid target ID: "${optTargetId}"`);

        const isOptRevealed = await page.$eval(`#${optTargetId}`, el => el.classList.contains('revealed'));
        assert(isOptRevealed, 'Option translation box has .revealed class');

        const revealedOptTrans = await page.$eval(`#${optTargetId}`, el => el.innerText);
        assert(revealedOptTrans.includes('🇷🇺') && revealedOptTrans.length > 10, `Option peek revealed Russian translation: "${revealedOptTrans.slice(0, 50)}..."`);

        await page.mouse.move(0, 0); // mouseleave
        await new Promise(r => setTimeout(r, 300)); // wait for CSS transition

        const isOptHiddenAfter = await page.$eval(`#${optTargetId}`, el => !el.classList.contains('revealed'));
        assert(isOptHiddenAfter, 'Option translation box hidden after mouseleave');

        // Test Click-to-Pin Feature
        await optPeekBadges[1].click();
        await new Promise(r => setTimeout(r, 100));

        const isPinned = await page.evaluate(el => el.classList.contains('pinned'), optPeekBadges[1]);
        assert(isPinned, 'Option badge has .pinned class after click');

        // Move mouse away to (0, 0)
        await page.mouse.move(0, 0);
        await new Promise(r => setTimeout(r, 350));

        // Translation box MUST still be revealed and pinned even after mouseleave!
        const isStillRevealed = await page.$eval(`#${optTargetId}`, el => el.classList.contains('revealed') && el.classList.contains('pinned'));
        assert(isStillRevealed, 'Pinned translation remains open and visible after mouseleave');

        // Click again on option badge to unpin
        await optPeekBadges[1].click();
        await page.mouse.move(0, 0);
        await new Promise(r => setTimeout(r, 350));

        const isUnpinnedAndClosed = await page.$eval(`#${optTargetId}`, el => !el.classList.contains('revealed') && !el.classList.contains('pinned'));
        assert(isUnpinnedAndClosed, 'Translation closes after clicking badge again to unpin');

        // 5. Test Navigation to Question 14 (V-16 Beacon)
        console.log('\n--- SUITE 5: Navigation to Question 14 (Norma V-16) ---');
        const freshDots = await page.$$('.q-dot-btn');
        assert(freshDots.length === 38, `Found ${freshDots.length} navigation dots`);
        await freshDots[13].click(); // 14th dot (0-indexed 13)
        await new Promise(r => setTimeout(r, 300));

        const q14Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q14Badge.includes('T01_S14'), `Navigated to Question 14 (statement: "${q14Badge}")`);

        const q14Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q14Text.includes('V-16') || q14Text.includes('preseñalización'), 'Question 14 tests V-16 preseñalización');

        // Take Screenshot of Topic Quiz Interface
        const screenshotPath = path.join(SCREENSHOTS_DIR, 'topic_quiz_ui.png');
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`Saved screenshot: topic_quiz_ui.png`);

        // 6. Test Reader Modal Entry Point
        console.log('\n--- SUITE 6: Reader Modal Entry Point ---');
        await page.click('.tab-btn[data-tab="topics"]');
        await new Promise(r => setTimeout(r, 300));

        // Click on Tema 1 card title to open reader for Tema 1
        await page.evaluate(() => {
            const readBtn = document.querySelector('.topic-footer-read-btn[data-topic-id="1"]');
            const card = readBtn.closest('.topic-card');
            const title = card.querySelector('.topic-title');
            title.click();
        });
        await new Promise(r => setTimeout(r, 300));

        const readerActive = await page.$eval('#reader-modal', el => el.classList.contains('active'));
        assert(readerActive, 'Topic reader modal opened');

        const readerQuizBtn = await page.$('#btn-reader-quiz');
        assert(readerQuizBtn !== null, 'Reader modal contains "Empezar Test" button at the top');

        await readerQuizBtn.click();
        await new Promise(r => setTimeout(r, 400));

        const readerClosed = await page.$eval('#reader-modal', el => !el.classList.contains('active'));
        assert(readerClosed, 'Reader modal automatically closed after starting quiz');

        const inQuizTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(inQuizTab === 'tab-quiz', 'Redirected to Quiz tab from reader modal');

        // 7. Verify Telemetry Logging
        console.log('\n--- SUITE 7: Telemetry Verification ---');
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
    console.log(`TOPIC QUIZ TESTS: ${passedCount} PASSED | ${failedCount} FAILED`);
    console.log('====================================================\n');

    process.exit(failedCount > 0 ? 1 : 0);
}

runTests();
