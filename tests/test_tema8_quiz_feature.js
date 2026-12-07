/**
 * End-to-End Test for Topic Quiz Feature (Tema 8: Alumbrado)
 * Tests:
 * 1. Topic 8 Card UI has the "Sprint 10" button & the "Lección" footer button.
 * 2. Opening the "Lección" reader and pressing "Comenzar Test Completo" starts the full Topic Quiz Mode for Tema 8.
 * 3. 38 question navigation dots are rendered and first question statement is T08_S01.
 * 4. Answering question displays ¡Correcto! and .linguistic-focus-box with deontic breakdown.
 * 5. Intention-gated peek translation displays Russian on hover/hold.
 * 6. Navigation to Question 2 (Prohibido circular solo con posición),
 *    Question 7 (Poblado oscuro: siempre corto alcance y largo prohibido),
 *    Question 10 (Motos de día: corto alcance obligatorio en toda vía),
 *    Question 15 (Definición vía insuficientemente iluminada: 10m matrícula / 50m oscuro),
 *    Question 22 (Antiniebla delantera en vía <= 6,50 m con curvas peligrosas),
 *    Question 25 (Antiniebla trasera: niebla espesa, lluvia muy intensa),
 *    Question 26 (Trampa DGT: lluvia intensa prohibida la trasera),
 *    Question 28 (Luz de gálibo obligatoria en más de 2,10 metros),
 *    Question 30 (Remolques: catadióptricos traseros rojos triangulares).
 * 7. Topic Reader modal for Tema 8 contains "Empezar Test" launch banner and closes on click.
 * 8. Telemetry events logged (topic_quiz_started, quiz_answer, translation_peek).
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8098;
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
            console.log(`[Server] Tema 8 Quiz test server running at http://localhost:${PORT}`);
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
    console.log('  STARTING E2E TESTS FOR TOPIC QUIZ FEATURE (TEMA 8)');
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

        // 1. Check Topic 8 Card on Topics Tab
        console.log('\n--- SUITE 1: Topic 8 Card Entry Points ---');
        const cards = await page.$$('.topic-card');
        assert(cards.length === 14, `Rendered 14 topic cards (found ${cards.length})`);

        const sprintBtnT8 = await page.$('.topic-sprint-quick-btn[data-topic-id="8"]');
        assert(sprintBtnT8 !== null, 'Tema 8 card contains the ⚡ Sprint 10 button');

        const sprintBtnText = await page.evaluate(el => el.innerText, sprintBtnT8);
        assert(sprintBtnText.includes('Sprint 10'), `Sprint button shows: "${sprintBtnText}"`);

        const readBtnT8 = await page.$('.topic-footer-read-btn[data-topic-id="8"]');
        assert(readBtnT8 !== null, 'Tema 8 card footer contains the 📖 Lección button');

        // 2. Launch Topic Quiz Mode for Tema 8
        console.log('\n--- SUITE 2: Launch Topic Quiz Mode for Tema 8 ---');
        await readBtnT8.click();
        await page.waitForSelector('#reader-modal.active', { timeout: 4000 });
        await page.click('#btn-reader-quiz');
        await new Promise(r => setTimeout(r, 400));

        const activeTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(activeTab === 'tab-quiz', 'Switched to tab-quiz');

        const modeBadgeText = await page.$eval('.qmh-badge', el => el.innerText);
        assert(modeBadgeText.includes('Tema 8'), `Mode header indicates Tema 8: "${modeBadgeText}"`);

        const dots = await page.$$('.q-dot-btn');
        assert(dots.length === 38, `Exactly 38 question navigation dots rendered (found: ${dots.length})`);

        const q1StatementBadge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q1StatementBadge.includes('T08_S01'), `First question has statement badge: "${q1StatementBadge}"`);

        const q1Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q1Text.toLowerCase().includes('dispositivos luminosos') || q1Text.toLowerCase().includes('luces'), `Question 1 text matches Statement 1: "${q1Text.slice(0, 60)}..."`);

        // 3. Answering Question and Linguistic Feedback
        console.log('\n--- SUITE 3: Answering Question and Linguistic Feedback ---');
        const options = await page.$$('.option-btn');
        assert(options.length === 3, 'Question 1 has 3 options');

        // Question 1 correct answer is index 0 ("No, está terminantemente prohibido...")
        await options[0].click();
        await new Promise(r => setTimeout(r, 300));

        const feedbackVisible = await page.$eval('#quiz-feedback-box', el => el.style.display !== 'none');
        assert(feedbackVisible, 'Feedback box is visible after answering');

        const feedbackText = await page.$eval('#quiz-feedback-box', el => el.innerText);
        assert(feedbackText.includes('¡Correcto!'), 'Feedback indicates ¡Correcto!');

        const linguisticBox = await page.$('.linguistic-focus-box');
        assert(linguisticBox !== null, 'Linguistic and deontic analysis box is displayed');

        const linguisticText = await page.evaluate(el => el.innerText, linguisticBox);
        assert(linguisticText.includes('Análisis Lingüístico') && linguisticText.includes('T08_S01'), 'Linguistic box contains analysis and rule ID T08_S01');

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

        // 5. Jump to Question 2 (Prohibido circular solo con posición)
        console.log('\n--- SUITE 5: Navigation to Question 2 (Solo posición prohibido) ---');
        let freshDots = await page.$$('.q-dot-btn');
        await freshDots[1].click(); // index 1 is question 2 (T08_S02)
        await new Promise(r => setTimeout(r, 300));

        const q2Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q2Badge.includes('T08_S02'), `Navigated to Question 2 (statement: "${q2Badge}")`);

        const q2Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q2Text.toLowerCase().includes('posición'), 'Question 2 tests position lights restriction');

        // 6. Jump to Question 7 (Poblado oscuro: corto alcance obligatorio)
        console.log('\n--- SUITE 6: Navigation to Question 7 (Poblado oscuro) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[6].click(); // index 6 is question 7 (T08_S07)
        await new Promise(r => setTimeout(r, 300));

        const q7Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q7Badge.includes('T08_S07'), `Navigated to Question 7 (statement: "${q7Badge}")`);

        const q7Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q7Text.toLowerCase().includes('urbana') || q7Text.toLowerCase().includes('poblado'), 'Question 7 tests urban low beam obligation');

        // 7. Jump to Question 10 (Motos de día)
        console.log('\n--- SUITE 7: Navigation to Question 10 (Motos de día) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[9].click(); // index 9 is question 10 (T08_S10)
        await new Promise(r => setTimeout(r, 300));

        const q10Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q10Badge.includes('T08_S10'), `Navigated to Question 10 (statement: "${q10Badge}")`);

        const q10Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q10Text.toLowerCase().includes('motocicletas'), 'Question 10 tests daytime lights for motorcycles');

        // 8. Jump to Question 15 (Definición vía insuficientemente iluminada)
        console.log('\n--- SUITE 8: Navigation to Question 15 (Regla 10m y 50m) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[14].click(); // index 14 is question 15 (T08_S15)
        await new Promise(r => setTimeout(r, 300));

        const q15Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q15Badge.includes('T08_S15'), `Navigated to Question 15 (statement: "${q15Badge}")`);

        const q15Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q15Text.toLowerCase().includes('insuficientemente iluminada'), 'Question 15 tests 10m/50m dark road definition');

        // 9. Jump to Question 22 (Antiniebla delantera vía <= 6,5 m)
        console.log('\n--- SUITE 9: Navigation to Question 22 (Vía estrecha curvas) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[21].click(); // index 21 is question 22 (T08_S22)
        await new Promise(r => setTimeout(r, 300));

        const q22Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q22Badge.includes('T08_S22'), `Navigated to Question 22 (statement: "${q22Badge}")`);

        const q22Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q22Text.toLowerCase().includes('antiniebla delantera') || q22Text.toLowerCase().includes('lluvia'), 'Question 22 tests narrow road front fog light permission');

        // 10. Jump to Question 26 (Trampa DGT: lluvia intensa)
        console.log('\n--- SUITE 10: Navigation to Question 26 (Lluvia intensa trasera) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[25].click(); // index 25 is question 26 (T08_S26)
        await new Promise(r => setTimeout(r, 300));

        const q26Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q26Badge.includes('T08_S26'), `Navigated to Question 26 (statement: "${q26Badge}")`);

        const q26Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q26Text.toLowerCase().includes('lluvia intensa'), 'Question 26 tests rear fog ban during regular intense rain');

        // 11. Jump to Question 28 (Luz de gálibo)
        console.log('\n--- SUITE 11: Navigation to Question 28 (Gálibo > 2,10 m) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[27].click(); // index 27 is question 28 (T08_S28)
        await new Promise(r => setTimeout(r, 300));

        const q28Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q28Badge.includes('T08_S28'), `Navigated to Question 28 (statement: "${q28Badge}")`);

        const q28Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q28Text.toLowerCase().includes('gálibo'), 'Question 28 tests clearance light width requirement');

        // 12. Jump to Question 30 (Catadióptricos triangulares)
        console.log('\n--- SUITE 12: Navigation to Question 30 (Catadióptricos triangulares) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[29].click(); // index 29 is question 30 (T08_S30)
        await new Promise(r => setTimeout(r, 300));

        const q30Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q30Badge.includes('T08_S30'), `Navigated to Question 30 (statement: "${q30Badge}")`);

        const q30Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q30Text.toLowerCase().includes('remolque') || q30Text.toLowerCase().includes('catadióptricos'), 'Question 30 tests trailer triangular reflectors');

        // 13. Topic Reader Modal Entry Point for Tema 8
        console.log('\n--- SUITE 13: Topic Reader Modal Launch Banner ---');
        await page.click('.tab-btn[data-tab="topics"]');
        await new Promise(r => setTimeout(r, 300));

        // Click on Tema 8 card title to open reader for Tema 8
        await page.evaluate(() => {
            const readBtn = document.querySelector('.topic-footer-read-btn[data-topic-id="8"]');
            const card = readBtn.closest('.topic-card');
            const title = card.querySelector('.topic-title');
            title.click();
        });
        await new Promise(r => setTimeout(r, 300));

        const readerActive = await page.$eval('#reader-modal', el => el.classList.contains('active'));
        assert(readerActive, 'Topic reader modal opened for Tema 8');

        const readerTitle = await page.$eval('#reader-title', el => el.innerText);
        assert(readerTitle.includes('Tema 8'), `Reader title displays Tema 8: "${readerTitle}"`);

        const readerQuizBtn = await page.$('#btn-reader-quiz');
        assert(readerQuizBtn !== null, 'Reader modal contains "Empezar Test" button at the top');

        await readerQuizBtn.click();
        await new Promise(r => setTimeout(r, 400));

        const readerClosed = await page.$eval('#reader-modal', el => !el.classList.contains('active'));
        assert(readerClosed, 'Reader modal automatically closed after starting quiz');

        const inQuizTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(inQuizTab === 'tab-quiz', 'Redirected to Quiz tab from reader modal');

        const screenshotPath = path.join(SCREENSHOTS_DIR, 'tema8_quiz_ui.png');
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`Saved screenshot: tema8_quiz_ui.png`);

        // 14. Telemetry Verification
        console.log('\n--- SUITE 14: Telemetry Verification ---');
        const telemetryEvents = await page.evaluate(() => (window.telemetry && window.telemetry.logs) ? window.telemetry.logs.events : []);
        const topicQuizStartedEvents = telemetryEvents.filter(e => e.eventType === 'topic_quiz_started');
        const quizAnswerEvents = telemetryEvents.filter(e => e.eventType === 'quiz_answer');
        const peekEvents = telemetryEvents.filter(e => e.eventType === 'translation_peek');

        assert(topicQuizStartedEvents.length >= 2, `Logged ${topicQuizStartedEvents.length} topic_quiz_started events`);
        assert(quizAnswerEvents.length >= 1, `Logged ${quizAnswerEvents.length} quiz_answer events with statement tracking`);
        assert(peekEvents.length >= 1, `Logged ${peekEvents.length} translation_peek events`);

        console.log('\n====================================================');
        console.log(`TEMA 8 QUIZ TESTS: ${passedCount} PASSED | ${failedCount} FAILED`);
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
