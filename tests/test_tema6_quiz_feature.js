/**
 * End-to-End Test for Topic Quiz Feature (Tema 6: Intersecciones y prioridad de paso)
 * Tests:
 * 1. Topic 6 Card UI has the "Sprint 10" button & the "Lección" footer button.
 * 2. Opening the "Lección" reader and pressing "Comenzar Test Completo" starts the full Topic Quiz Mode for Tema 6.
 * 3. 38 question navigation dots are rendered and first question statement is T06_S01.
 * 4. Answering question displays ¡Correcto! and .linguistic-focus-box with deontic breakdown.
 * 5. Intention-gated peek translation displays Russian on hover/hold.
 * 6. Navigation to Question 7 (Glorieta: prioridad a los que circulan dentro),
 *    Question 17 (Grupo de ciclistas como unidad única),
 *    Question 21 (Vehículos prioritarios y particulares en urgencia),
 *    Question 30 (Estrechamiento en pendiente >= 7% ascendente),
 *    Question 37 (Incendio en túnel: llaves puestas y puertas sin bloquear).
 * 7. Topic Reader modal for Tema 6 contains "Empezar Test" launch banner and closes on click.
 * 8. Telemetry events logged (topic_quiz_started, quiz_answer, translation_peek).
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8096;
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
            console.log(`[Server] Tema 6 Quiz test server running at http://localhost:${PORT}`);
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
    console.log('  STARTING E2E TESTS FOR TOPIC QUIZ FEATURE (TEMA 6)');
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

        // 1. Check Topic 6 Card on Topics Tab
        console.log('\n--- SUITE 1: Topic 6 Card Entry Points ---');
        const cards = await page.$$('.topic-card');
        assert(cards.length === 14, `Rendered 14 topic cards (found ${cards.length})`);

        const sprintBtnT6 = await page.$('.topic-sprint-quick-btn[data-topic-id="6"]');
        assert(sprintBtnT6 !== null, 'Tema 6 card contains the ⚡ Sprint 10 button');

        const sprintBtnText = await page.evaluate(el => el.innerText, sprintBtnT6);
        assert(sprintBtnText.includes('Sprint 10'), `Sprint button shows: "${sprintBtnText}"`);

        const readBtnT6 = await page.$('.topic-footer-read-btn[data-topic-id="6"]');
        assert(readBtnT6 !== null, 'Tema 6 card footer contains the 📖 Lección button');

        // 2. Launch Topic Quiz Mode for Tema 6
        console.log('\n--- SUITE 2: Launch Topic Quiz Mode for Tema 6 ---');
        await readBtnT6.click();
        await page.waitForSelector('#reader-modal.active', { timeout: 4000 });
        await page.click('#btn-reader-quiz');
        await new Promise(r => setTimeout(r, 400));

        const activeTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(activeTab === 'tab-quiz', 'Switched to tab-quiz');

        const modeBadgeText = await page.$eval('.qmh-badge', el => el.innerText);
        assert(modeBadgeText.includes('Tema 6'), `Mode header indicates Tema 6: "${modeBadgeText}"`);

        const dots = await page.$$('.q-dot-btn');
        assert(dots.length === 38, `Exactly 38 question navigation dots rendered (found: ${dots.length})`);

        const q1StatementBadge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q1StatementBadge.includes('T06_S01'), `First question has statement badge: "${q1StatementBadge}"`);

        const q1Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q1Text.includes('intersección') || q1Text.includes('cruce'), `Question 1 text matches Statement 1: "${q1Text.slice(0, 60)}..."`);

        // 3. Answering Question and Linguistic Feedback
        console.log('\n--- SUITE 3: Answering Question and Linguistic Feedback ---');
        const options = await page.$$('.option-btn');
        assert(options.length === 3, 'Question 1 has 3 options');

        // Question 1 correct answer is index 0 ("El nudo de la red viaria...")
        await options[0].click();
        await new Promise(r => setTimeout(r, 300));

        const feedbackVisible = await page.$eval('#quiz-feedback-box', el => el.style.display !== 'none');
        assert(feedbackVisible, 'Feedback box is visible after answering');

        const feedbackText = await page.$eval('#quiz-feedback-box', el => el.innerText);
        assert(feedbackText.includes('¡Correcto!'), 'Feedback indicates ¡Correcto!');

        const linguisticBox = await page.$('.linguistic-focus-box');
        assert(linguisticBox !== null, 'Linguistic and deontic analysis box is displayed');

        const linguisticText = await page.evaluate(el => el.innerText, linguisticBox);
        assert(linguisticText.includes('Análisis Lingüístico') && linguisticText.includes('T06_S01'), 'Linguistic box contains analysis and rule ID T06_S01');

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

        // 5. Jump to Question 7 (Glorieta: prioridad a los que circulan dentro)
        console.log('\n--- SUITE 5: Navigation to Question 7 (Glorietas) ---');
        let freshDots = await page.$$('.q-dot-btn');
        await freshDots[6].click(); // index 6 is question 7 (T06_S07)
        await new Promise(r => setTimeout(r, 300));

        const q7Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q7Badge.includes('T06_S07'), `Navigated to Question 7 (statement: "${q7Badge}")`);

        const q7Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q7Text.toLowerCase().includes('glorieta'), 'Question 7 tests glorieta priority');

        // 6. Jump to Question 17 (Grupo de ciclistas como unidad)
        console.log('\n--- SUITE 6: Navigation to Question 17 (Ciclistas como unidad) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[16].click(); // index 16 is question 17 (T06_S17)
        await new Promise(r => setTimeout(r, 300));

        const q17Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q17Badge.includes('T06_S17'), `Navigated to Question 17 (statement: "${q17Badge}")`);

        const q17Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q17Text.toLowerCase().includes('ciclistas'), 'Question 17 tests cyclists entering roundabout as a single unit');

        // 7. Jump to Question 30 (Estrechamiento pendiente >= 7% ascendente)
        console.log('\n--- SUITE 7: Navigation to Question 30 (Pendiente ascendente >= 7%) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[29].click(); // index 29 is question 30 (T06_S30)
        await new Promise(r => setTimeout(r, 300));

        const q30Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q30Badge.includes('T06_S30'), `Navigated to Question 30 (statement: "${q30Badge}")`);

        const q30Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q30Text.toLowerCase().includes('pendiente') || q30Text.toLowerCase().includes('7%'), 'Question 30 tests narrow pass on steep gradient >= 7%');

        // 8. Jump to Question 37 (Incendio en túnel: llaves puestas y puertas sin bloquear)
        console.log('\n--- SUITE 8: Navigation to Question 37 (Incendio en túnel) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[36].click(); // index 36 is question 37 (T06_S37)
        await new Promise(r => setTimeout(r, 300));

        const q37Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q37Badge.includes('T06_S37'), `Navigated to Question 37 (statement: "${q37Badge}")`);

        const q37Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q37Text.toLowerCase().includes('incendio') || q37Text.toLowerCase().includes('túnel'), 'Question 37 tests vehicle fire protocol in tunnel');

        // 9. Topic Reader Modal Entry Point for Tema 6
        console.log('\n--- SUITE 9: Topic Reader Modal Launch Banner ---');
        await page.click('.tab-btn[data-tab="topics"]');
        await new Promise(r => setTimeout(r, 300));

        // Click on Tema 6 card title to open reader for Tema 6
        await page.evaluate(() => {
            const readBtn = document.querySelector('.topic-footer-read-btn[data-topic-id="6"]');
            const card = readBtn.closest('.topic-card');
            const title = card.querySelector('.topic-title');
            title.click();
        });
        await new Promise(r => setTimeout(r, 300));

        const readerActive = await page.$eval('#reader-modal', el => el.classList.contains('active'));
        assert(readerActive, 'Topic reader modal opened for Tema 6');

        const readerTitle = await page.$eval('#reader-title', el => el.innerText);
        assert(readerTitle.includes('Tema 6'), `Reader title displays Tema 6: "${readerTitle}"`);

        const readerQuizBtn = await page.$('#btn-reader-quiz');
        assert(readerQuizBtn !== null, 'Reader modal contains "Empezar Test" button at the top');

        await readerQuizBtn.click();
        await new Promise(r => setTimeout(r, 400));

        const readerClosed = await page.$eval('#reader-modal', el => !el.classList.contains('active'));
        assert(readerClosed, 'Reader modal automatically closed after starting quiz');

        const inQuizTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(inQuizTab === 'tab-quiz', 'Redirected to Quiz tab from reader modal');

        const screenshotPath = path.join(SCREENSHOTS_DIR, 'tema6_quiz_ui.png');
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`Saved screenshot: tema6_quiz_ui.png`);

        // 10. Telemetry Verification
        console.log('\n--- SUITE 10: Telemetry Verification ---');
        const telemetryEvents = await page.evaluate(() => (window.telemetry && window.telemetry.logs) ? window.telemetry.logs.events : []);
        const topicQuizStartedEvents = telemetryEvents.filter(e => e.eventType === 'topic_quiz_started');
        const quizAnswerEvents = telemetryEvents.filter(e => e.eventType === 'quiz_answer');
        const peekEvents = telemetryEvents.filter(e => e.eventType === 'translation_peek');

        assert(topicQuizStartedEvents.length >= 2, `Logged ${topicQuizStartedEvents.length} topic_quiz_started events`);
        assert(quizAnswerEvents.length >= 1, `Logged ${quizAnswerEvents.length} quiz_answer events with statement tracking`);
        assert(peekEvents.length >= 1, `Logged ${peekEvents.length} translation_peek events`);

        console.log('\n====================================================');
        console.log(`TEMA 6 QUIZ TESTS: ${passedCount} PASSED | ${failedCount} FAILED`);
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
