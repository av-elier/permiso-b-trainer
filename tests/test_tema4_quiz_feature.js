/**
 * End-to-End Test for Topic Quiz Feature (Tema 4: La vía y utilización de carriles)
 * Tests:
 * 1. Topic 4 Card UI has the "Sprint 10" button & the "Lección" footer button.
 * 2. Opening the "Lección" reader and pressing "Comenzar Test Completo" starts the full Topic Quiz Mode for Tema 4.
 * 3. 38 question navigation dots are rendered and first question statement is T04_S01.
 * 4. Answering question displays ¡Correcto! and .linguistic-focus-box with deontic breakdown.
 * 5. Intention-gated peek translation displays Russian on hover/hold.
 * 6. Navigation to Question 21 (3 carriles doble sentido), Question 23 (prohibición 3er carril camiones >3.500 kg / >7 m),
 *    Question 25 (carril reversible alumbrado), Question 29 (VAO prohibido remolques) y Question 33 (sentido contrario fluidez).
 * 7. Topic Reader modal for Tema 4 contains "Empezar Test" launch banner and closes on click.
 * 8. Telemetry events logged (topic_quiz_started, quiz_answer, translation_peek).
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8094;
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
            console.log(`[Server] Tema 4 Quiz test server running at http://localhost:${PORT}`);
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
    console.log('  STARTING E2E TESTS FOR TOPIC QUIZ FEATURE (TEMA 4)');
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

        // 1. Check Topic 4 Card on Topics Tab
        console.log('\n--- SUITE 1: Topic 4 Card Entry Points ---');
        const cards = await page.$$('.topic-card');
        assert(cards.length === 14, `Rendered 14 topic cards (found ${cards.length})`);

        const sprintBtnT4 = await page.$('.topic-sprint-quick-btn[data-topic-id="4"]');
        assert(sprintBtnT4 !== null, 'Tema 4 card contains the ⚡ Sprint 10 button');

        const sprintBtnText = await page.evaluate(el => el.innerText, sprintBtnT4);
        assert(sprintBtnText.includes('Sprint 10'), `Sprint button shows: "${sprintBtnText}"`);

        const readBtnT4 = await page.$('.topic-footer-read-btn[data-topic-id="4"]');
        assert(readBtnT4 !== null, 'Tema 4 card footer contains the 📖 Lección button');

        // 2. Click Launch Bar -> Switch to Quiz Tab in Topic Mode
        console.log('\n--- SUITE 2: Launch Topic Quiz Mode for Tema 4 ---');
        await readBtnT4.click();
        await page.waitForSelector('#reader-modal.active', { timeout: 4000 });
        await page.click('#btn-reader-quiz');
        await new Promise(r => setTimeout(r, 400));

        const activeTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(activeTab === 'tab-quiz', 'Switched to tab-quiz');

        const modeBadgeText = await page.$eval('.qmh-badge', el => el.innerText);
        assert(modeBadgeText.includes('Tema 4'), `Mode header indicates Tema 4: "${modeBadgeText}"`);

        const dots = await page.$$('.q-dot-btn');
        assert(dots.length === 38, `Exactly 38 question navigation dots rendered (found: ${dots.length})`);

        const q1StatementBadge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q1StatementBadge.includes('T04_S01'), `First question has statement badge: "${q1StatementBadge}"`);

        const q1Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q1Text.includes('travesía') || q1Text.includes('vía urbana'), `Question 1 text matches Statement 1: "${q1Text.slice(0, 60)}..."`);

        // 3. Test Answering Question 1
        console.log('\n--- SUITE 3: Answering Question and Linguistic Feedback ---');
        const options = await page.$$('.option-btn');
        assert(options.length === 3, 'Question 1 has 3 options');

        // Pick option B (index 1 is correct for quiz_t4_s01: No, es el tramo de una carretera...)
        await options[1].click();
        await new Promise(r => setTimeout(r, 300));

        const feedbackVisible = await page.$eval('#quiz-feedback-box', el => el.style.display !== 'none');
        assert(feedbackVisible, 'Feedback box is visible after answering');

        const feedbackText = await page.$eval('#quiz-feedback-box', el => el.innerText);
        assert(feedbackText.includes('¡Correcto!'), 'Feedback indicates ¡Correcto!');

        const linguisticBox = await page.$('.linguistic-focus-box');
        assert(linguisticBox !== null, 'Linguistic and deontic analysis box is displayed');

        const linguisticText = await page.evaluate(el => el.innerText, linguisticBox);
        assert(linguisticText.includes('Análisis Lingüístico') && linguisticText.includes('T04_S01'), 'Linguistic box contains analysis and rule ID T04_S01');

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

        // 5. Test Navigation to Question 21 (3 carriles doble sentido: carril central)
        console.log('\n--- SUITE 5: Navigation to Question 21 (3 carriles con doble sentido) ---');
        let freshDots = await page.$$('.q-dot-btn');
        await freshDots[20].click(); // 21st dot (0-indexed 20)
        await new Promise(r => setTimeout(r, 300));

        const q21Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q21Badge.includes('T04_S21'), `Navigated to Question 21 (statement: "${q21Badge}")`);

        const q21Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q21Text.includes('TRES carriles') || q21Text.includes('carril central'), 'Question 21 tests 3-lane road carril central usage');

        // 6. Test Navigation to Question 23 (Prohibición 3er carril: camiones > 3.500 kg y > 7 m)
        console.log('\n--- SUITE 6: Navigation to Question 23 (Restricción 3er carril) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[22].click(); // 23rd dot (0-indexed 22)
        await new Promise(r => setTimeout(r, 300));

        const q23Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q23Badge.includes('T04_S23'), `Navigated to Question 23 (statement: "${q23Badge}")`);

        const q23Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q23Text.includes('tercer carril') || q23Text.includes('PROHIBIDO'), 'Question 23 tests 3rd lane restriction for heavy/long vehicles');

        // 7. Test Navigation to Question 25 (Carril reversible: luz de cruce día y noche)
        console.log('\n--- SUITE 7: Navigation to Question 25 (Carril reversible alumbrado) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[24].click(); // 25th dot (0-indexed 24)
        await new Promise(r => setTimeout(r, 300));

        const q25Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q25Badge.includes('T04_S25'), `Navigated to Question 25 (statement: "${q25Badge}")`);

        const q25Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q25Text.includes('reversible') && q25Text.includes('alumbrado'), 'Question 25 tests carril reversible mandatory lighting');

        // 8. Test Navigation to Question 29 (Carril VAO: prohibición turismos con remolque)
        console.log('\n--- SUITE 8: Navigation to Question 29 (Carril VAO veto a remolques) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[28].click(); // 29th dot (0-indexed 28)
        await new Promise(r => setTimeout(r, 300));

        const q29Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q29Badge.includes('T04_S29'), `Navigated to Question 29 (statement: "${q29Badge}")`);

        const q29Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q29Text.includes('VAO') && q29Text.includes('remolque'), 'Question 29 tests VAO lane restriction for cars with trailers');

        // 9. Test Navigation to Question 33 (Sentido contrario por fluidez: SOLO turismos y motos)
        console.log('\n--- SUITE 9: Navigation to Question 33 (Sentido contrario por fluidez) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[32].click(); // 33rd dot (0-indexed 32)
        await new Promise(r => setTimeout(r, 300));

        const q33Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q33Badge.includes('T04_S33'), `Navigated to Question 33 (statement: "${q33Badge}")`);

        const q33Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q33Text.includes('FLUIDEZ') && q33Text.includes('sentido contrario'), 'Question 33 tests contraflow lane for fluidez');

        // 10. Test Topic Reader Modal Launch Banner
        console.log('\n--- SUITE 10: Topic Reader Modal Launch Banner ---');
        await page.click('.tab-btn[data-tab="topics"]');
        await new Promise(r => setTimeout(r, 300));

        // Click on Tema 4 card title to open reader for Tema 4
        await page.evaluate(() => {
            const readBtn = document.querySelector('.topic-footer-read-btn[data-topic-id="4"]');
            const card = readBtn.closest('.topic-card');
            const title = card.querySelector('.topic-title');
            title.click();
        });
        await new Promise(r => setTimeout(r, 300));

        const readerActive = await page.$eval('#reader-modal', el => el.classList.contains('active'));
        assert(readerActive, 'Topic reader modal opened for Tema 4');

        const readerTitle = await page.$eval('#reader-title', el => el.innerText);
        assert(readerTitle.includes('Tema 4'), `Reader title displays Tema 4: "${readerTitle}"`);

        const readerQuizBtn = await page.$('#btn-reader-quiz');
        assert(readerQuizBtn !== null, 'Reader modal contains "Empezar Test" button at the top');

        await readerQuizBtn.click();
        await new Promise(r => setTimeout(r, 400));

        const readerClosed = await page.$eval('#reader-modal', el => !el.classList.contains('active'));
        assert(readerClosed, 'Reader modal automatically closed after starting quiz');

        const inQuizTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(inQuizTab === 'tab-quiz', 'Redirected to Quiz tab from reader modal');

        // Screenshot
        const screenshotPath = path.join(SCREENSHOTS_DIR, 'tema4_quiz_ui.png');
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`Saved screenshot: tema4_quiz_ui.png`);

        // 11. Verify Telemetry Logging
        console.log('\n--- SUITE 11: Telemetry Verification ---');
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
    console.log(`TEMA 4 QUIZ TESTS: ${passedCount} PASSED | ${failedCount} FAILED`);
    console.log('====================================================\n');

    process.exit(failedCount > 0 ? 1 : 0);
}

runTests();
