/**
 * End-to-End Test for Topic Quiz Feature (Tema 5: Velocidad)
 * Tests:
 * 1. Topic 5 Card UI has the "Sprint 10" button & the "Lección" footer button.
 * 2. Opening the "Lección" reader and pressing "Comenzar Test Completo" starts the full Topic Quiz Mode for Tema 5.
 * 3. 38 question navigation dots are rendered and first question statement is T05_S01.
 * 4. Answering question displays ¡Correcto! and .linguistic-focus-box with deontic breakdown.
 * 5. Intention-gated peek translation displays Russian on hover/hold.
 * 6. Navigation to Question 7 (Autopistas 120/60 km/h), Question 10 (Carreteras convencionales 90/45 km/h),
 *    Question 23 (Plataforma única 20 km/h), Question 25 (Carril bus no contabilizado -> 30 km/h),
 *    Question 31 (Supresión histórica de +20 km/h al adelantar), y Question 38 (Regla de 50 m y 4 excepciones).
 * 7. Topic Reader modal for Tema 5 contains "Empezar Test" launch banner and closes on click.
 * 8. Telemetry events logged (topic_quiz_started, quiz_answer, translation_peek).
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8095;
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
            console.log(`[Server] Tema 5 Quiz test server running at http://localhost:${PORT}`);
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
    console.log('  STARTING E2E TESTS FOR TOPIC QUIZ FEATURE (TEMA 5)');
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

        // 1. Check Topic 5 Card on Topics Tab
        console.log('\n--- SUITE 1: Topic 5 Card Entry Points ---');
        const cards = await page.$$('.topic-card');
        assert(cards.length === 14, `Rendered 14 topic cards (found ${cards.length})`);

        const sprintBtnT5 = await page.$('.topic-sprint-quick-btn[data-topic-id="5"]');
        assert(sprintBtnT5 !== null, 'Tema 5 card contains the ⚡ Sprint 10 button');

        const sprintBtnText = await page.evaluate(el => el.innerText, sprintBtnT5);
        assert(sprintBtnText.includes('Sprint 10'), `Sprint button shows: "${sprintBtnText}"`);

        const readBtnT5 = await page.$('.topic-footer-read-btn[data-topic-id="5"]');
        assert(readBtnT5 !== null, 'Tema 5 card footer contains the 📖 Lección button');

        // 2. Launch Topic Quiz Mode for Tema 5
        console.log('\n--- SUITE 2: Launch Topic Quiz Mode for Tema 5 ---');
        await readBtnT5.click();
        await page.waitForSelector('#reader-modal.active', { timeout: 4000 });
        await page.click('#btn-reader-quiz');
        await new Promise(r => setTimeout(r, 400));

        const activeTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(activeTab === 'tab-quiz', 'Switched to tab-quiz');

        const modeBadgeText = await page.$eval('.qmh-badge', el => el.innerText);
        assert(modeBadgeText.includes('Tema 5'), `Mode header indicates Tema 5: "${modeBadgeText}"`);

        const dots = await page.$$('.q-dot-btn');
        assert(dots.length === 38, `Exactly 38 question navigation dots rendered (found: ${dots.length})`);

        const q1StatementBadge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q1StatementBadge.includes('T05_S01'), `First question has statement badge: "${q1StatementBadge}"`);

        const q1Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q1Text.includes('porcentaje') || q1Text.includes('siniestros'), `Question 1 text matches Statement 1: "${q1Text.slice(0, 60)}..."`);

        // 3. Answering Question and Linguistic Feedback
        console.log('\n--- SUITE 3: Answering Question and Linguistic Feedback ---');
        const options = await page.$$('.option-btn');
        assert(options.length === 3, 'Question 1 has 3 options');

        // Question 1 correct answer is index 0 ("En más de un 25%...")
        await options[0].click();
        await new Promise(r => setTimeout(r, 300));

        const feedbackVisible = await page.$eval('#quiz-feedback-box', el => el.style.display !== 'none');
        assert(feedbackVisible, 'Feedback box is visible after answering');

        const feedbackText = await page.$eval('#quiz-feedback-box', el => el.innerText);
        assert(feedbackText.includes('¡Correcto!'), 'Feedback indicates ¡Correcto!');

        const linguisticBox = await page.$('.linguistic-focus-box');
        assert(linguisticBox !== null, 'Linguistic and deontic analysis box is displayed');

        const linguisticText = await page.evaluate(el => el.innerText, linguisticBox);
        assert(linguisticText.includes('Análisis Lingüístico') && linguisticText.includes('T05_S01'), 'Linguistic box contains analysis and rule ID T05_S01');

        // 4. Intention-Gated Peek Translation
        console.log('\n--- SUITE 4: Intention-Gated Peek Translation ---');
        const qPeekBtn = await page.$('.quiz-question-es .translation-peek-badge');
        assert(qPeekBtn !== null, 'Question has translation peek badge');

        await qPeekBtn.hover();
        await new Promise(r => setTimeout(r, 350)); // hold > 250ms for telemetry

        const revealedTrans = await page.$eval('#q-trans-box', el => el.innerText);
        assert(revealedTrans.includes('🇷🇺') && revealedTrans.length > 20, `Peek revealed Russian translation: "${revealedTrans.slice(0, 50)}..."`);

        await page.mouse.move(0, 0); // mouseleave
        await new Promise(r => setTimeout(r, 100));

        // 5. Jump to Question 7 (Autopistas 120/60 km/h)
        console.log('\n--- SUITE 5: Navigation to Question 7 (Autopistas 120/60 km/h) ---');
        let freshDots = await page.$$('.q-dot-btn');
        await freshDots[6].click(); // index 6 is question 7
        await new Promise(r => setTimeout(r, 300));

        const q7Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q7Badge.includes('T05_S07'), `Navigated to Question 7 (statement: "${q7Badge}")`);

        const q7Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q7Text.includes('120') || q7Text.includes('autopista'), 'Question 7 tests autopista speed limits');

        // 6. Jump to Question 10 (Carreteras convencionales 90/45 km/h)
        console.log('\n--- SUITE 6: Navigation to Question 10 (Carreteras convencionales 90/45 km/h) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[9].click(); // index 9 is question 10
        await new Promise(r => setTimeout(r, 300));

        const q10Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q10Badge.includes('T05_S10'), `Navigated to Question 10 (statement: "${q10Badge}")`);

        const q10Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q10Text.includes('convencional') || q10Text.includes('autobús'), 'Question 10 tests conventional road 90 km/h');

        // 7. Jump to Question 23 (Plataforma única 20 km/h)
        console.log('\n--- SUITE 7: Navigation to Question 23 (Plataforma única 20 km/h) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[22].click(); // index 22 is question 23
        await new Promise(r => setTimeout(r, 300));

        const q23Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q23Badge.includes('T05_S23'), `Navigated to Question 23 (statement: "${q23Badge}")`);

        const q23Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q23Text.includes('plataforma única'), 'Question 23 tests urban plataforma única 20 km/h');

        // 8. Jump to Question 25 (Carril bus no contabilizado -> 30 km/h)
        console.log('\n--- SUITE 8: Navigation to Question 25 (Carril bus no contabilizado) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[24].click(); // index 24 is question 25
        await new Promise(r => setTimeout(r, 300));

        const q25Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q25Badge.includes('T05_S25'), `Navigated to Question 25 (statement: "${q25Badge}")`);

        const q25Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q25Text.includes('carril') && (q25Text.includes('bus') || q25Text.includes('taxi')), 'Question 25 tests carril bus exclusion');

        // 9. Jump to Question 31 (Supresión de +20 km/h al adelantar)
        console.log('\n--- SUITE 9: Navigation to Question 31 (Supresión de +20 km/h) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[30].click(); // index 30 is question 31
        await new Promise(r => setTimeout(r, 300));

        const q31Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q31Badge.includes('T05_S31'), `Navigated to Question 31 (statement: "${q31Badge}")`);

        const q31Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q31Text.includes('adelantar') && q31Text.includes('20'), 'Question 31 tests +20 km/h suppression rule');

        // 10. Jump to Question 38 (Regla de 50 metros y excepciones)
        console.log('\n--- SUITE 10: Navigation to Question 38 (Regla de 50 metros) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[37].click(); // index 37 is question 38
        await new Promise(r => setTimeout(r, 300));

        const q38Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q38Badge.includes('T05_S38'), `Navigated to Question 38 (statement: "${q38Badge}")`);

        const q38Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q38Text.includes('50 metros') || q38Text.includes('3.500 kg'), 'Question 38 tests 50m separation rule and exceptions');

        // 11. Topic Reader Modal Entry Point for Tema 5
        console.log('\n--- SUITE 11: Topic Reader Modal Launch Banner ---');
        await page.click('.tab-btn[data-tab="topics"]');
        await new Promise(r => setTimeout(r, 300));

        // Click on Tema 5 card title to open reader for Tema 5
        await page.evaluate(() => {
            const readBtn = document.querySelector('.topic-footer-read-btn[data-topic-id="5"]');
            const card = readBtn.closest('.topic-card');
            const title = card.querySelector('.topic-title');
            title.click();
        });
        await new Promise(r => setTimeout(r, 300));

        const readerActive = await page.$eval('#reader-modal', el => el.classList.contains('active'));
        assert(readerActive, 'Topic reader modal opened for Tema 5');

        const readerTitle = await page.$eval('#reader-title', el => el.innerText);
        assert(readerTitle.includes('Tema 5'), `Reader title displays Tema 5: "${readerTitle}"`);

        const readerQuizBtn = await page.$('#btn-reader-quiz');
        assert(readerQuizBtn !== null, 'Reader modal contains "Empezar Test" button at the top');

        await readerQuizBtn.click();
        await new Promise(r => setTimeout(r, 400));

        const readerClosed = await page.$eval('#reader-modal', el => !el.classList.contains('active'));
        assert(readerClosed, 'Reader modal automatically closed after starting quiz');

        const inQuizTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(inQuizTab === 'tab-quiz', 'Redirected to Quiz tab from reader modal');

        const screenshotPath = path.join(SCREENSHOTS_DIR, 'tema5_quiz_ui.png');
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`Saved screenshot: tema5_quiz_ui.png`);

        // 12. Telemetry Verification
        console.log('\n--- SUITE 12: Telemetry Verification ---');
        const telemetryEvents = await page.evaluate(() => (window.telemetry && window.telemetry.logs) ? window.telemetry.logs.events : []);
        const topicQuizStartedEvents = telemetryEvents.filter(e => e.eventType === 'topic_quiz_started');
        const quizAnswerEvents = telemetryEvents.filter(e => e.eventType === 'quiz_answer');
        const peekEvents = telemetryEvents.filter(e => e.eventType === 'translation_peek');

        assert(topicQuizStartedEvents.length >= 2, `Logged ${topicQuizStartedEvents.length} topic_quiz_started events`);
        assert(quizAnswerEvents.length >= 1, `Logged ${quizAnswerEvents.length} quiz_answer events with statement tracking`);
        assert(peekEvents.length >= 1, `Logged ${peekEvents.length} translation_peek events`);

        console.log('\n====================================================');
        console.log(`TEMA 5 QUIZ TESTS: ${passedCount} PASSED | ${failedCount} FAILED`);
        console.log('====================================================\n');

    } catch (err) {
        console.error('Fatal test error:', err);
        failedCount++;
    } finally {
        if (browser) await browser.close();
        server.close();
        if (failedCount > 0) {
            process.exit(1);
        } else {
            process.exit(0);
        }
    }
}

runTests();
