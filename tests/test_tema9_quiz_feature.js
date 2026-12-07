/**
 * End-to-End Test for Topic Quiz Feature (Tema 9: Señales de circulación)
 * Tests:
 * 1. Topic 9 Card UI has the "Sprint 10" button & the "Lección" footer button.
 * 2. Opening the "Lección" reader and pressing "Comenzar Test Completo" starts the full Topic Quiz Mode for Tema 9.
 * 3. 38 question navigation dots are rendered and first question statement is T09_S01.
 * 4. Answering question displays ¡Correcto! and .linguistic-focus-box with deontic breakdown.
 * 5. Intention-gated peek translation displays Russian on hover/hold.
 * 6. Navigation to Question 2 (Contradicción del mismo rango: más restrictiva),
 *    Question 3 (Señales asimétricas: izquierda para frente y giro a izquierda),
 *    Question 5 (Brazo vertical del agente: detención universal),
 *    Question 8 (Bandera roja: calzada temporalmente cerrada),
 *    Question 15 (Amarillo fijo vs amarillo intermitente),
 *    Question 16 (Flecha verde de giro: obligación de avanzar si obstaculiza),
 *    Question 22 (STOP: detención obligatoria se aproximen o no),
 *    Question 28 (R-304 prohíbe cambio de sentido pero NO prohíbe girar a la izquierda),
 *    Question 30 (Primera quincena finaliza a las 9:00 del día 16),
 *    Question 34 (Calle residencial S-28: 20 km/h y prioridad peatonal),
 *    Question 38 (Cuadrícula amarilla: no entrar si es previsible quedar inmovilizado).
 * 7. Topic Reader modal for Tema 9 contains "Empezar Test" launch banner and closes on click.
 * 8. Telemetry events logged (topic_quiz_started, quiz_answer, translation_peek).
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8099;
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
            console.log(`[Server] Tema 9 Quiz test server running at http://localhost:${PORT}`);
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
    console.log('  STARTING E2E TESTS FOR TOPIC QUIZ FEATURE (TEMA 9)');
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

        // 1. Check Topic 9 Card on Topics Tab
        console.log('\n--- SUITE 1: Topic 9 Card Entry Points ---');
        const cards = await page.$$('.topic-card');
        assert(cards.length === 14, `Rendered 14 topic cards (found ${cards.length})`);

        const sprintBtnT9 = await page.$('.topic-sprint-quick-btn[data-topic-id="9"]');
        assert(sprintBtnT9 !== null, 'Tema 9 card contains the ⚡ Sprint 10 button');

        const sprintBtnText = await page.evaluate(el => el.innerText, sprintBtnT9);
        assert(sprintBtnText.includes('Sprint 10'), `Sprint button shows: "${sprintBtnText}"`);

        const readBtnT9 = await page.$('.topic-footer-read-btn[data-topic-id="9"]');
        assert(readBtnT9 !== null, 'Tema 9 card footer contains the 📖 Lección button');

        // 2. Launch Topic Quiz Mode for Tema 9
        console.log('\n--- SUITE 2: Launch Topic Quiz Mode for Tema 9 ---');
        await readBtnT9.click();
        await page.waitForSelector('#reader-modal.active', { timeout: 4000 });
        await page.click('#btn-reader-quiz');
        await new Promise(r => setTimeout(r, 400));

        const activeTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(activeTab === 'tab-quiz', 'Switched to tab-quiz');

        const modeBadgeText = await page.$eval('.qmh-badge', el => el.innerText);
        assert(modeBadgeText.includes('Tema 9'), `Mode header indicates Tema 9: "${modeBadgeText}"`);

        const dots = await page.$$('.q-dot-btn');
        assert(dots.length === 38, `Exactly 38 question navigation dots rendered (found: ${dots.length})`);

        const q1StatementBadge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q1StatementBadge.includes('T09_S01'), `First question has statement badge: "${q1StatementBadge}"`);

        const q1Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q1Text.toLowerCase().includes('semáforo') || q1Text.toLowerCase().includes('agente'), `Question 1 text matches Statement 1: "${q1Text.slice(0, 60)}..."`);

        // 3. Answering Question and Linguistic Feedback
        console.log('\n--- SUITE 3: Answering Question and Linguistic Feedback ---');
        const options = await page.$$('.option-btn');
        assert(options.length === 3, 'Question 1 has 3 options');

        // Question 1 correct answer is index 0 ("Obedecer las órdenes del agente...")
        await options[0].click();
        await new Promise(r => setTimeout(r, 300));

        const feedbackVisible = await page.$eval('#quiz-feedback-box', el => el.style.display !== 'none');
        assert(feedbackVisible, 'Feedback box is visible after answering');

        const feedbackText = await page.$eval('#quiz-feedback-box', el => el.innerText);
        assert(feedbackText.includes('¡Correcto!'), 'Feedback indicates ¡Correcto!');

        const linguisticBox = await page.$('.linguistic-focus-box');
        assert(linguisticBox !== null, 'Linguistic and deontic analysis box is displayed');

        const linguisticText = await page.evaluate(el => el.innerText, linguisticBox);
        assert(linguisticText.includes('Análisis Lingüístico') && linguisticText.includes('T09_S01'), 'Linguistic box contains analysis and rule ID T09_S01');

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

        // 5. Jump to Question 2 (Contradicción del mismo rango: más restrictiva)
        console.log('\n--- SUITE 5: Navigation to Question 2 (Mismo rango: más restrictiva) ---');
        let freshDots = await page.$$('.q-dot-btn');
        await freshDots[1].click(); // index 1 is question 2 (T09_S02)
        await new Promise(r => setTimeout(r, 300));

        const q2Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q2Badge.includes('T09_S02'), `Navigated to Question 2 (statement: "${q2Badge}")`);

        const q2Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q2Text.toLowerCase().includes('contradicción') || q2Text.toLowerCase().includes('mismo'), 'Question 2 tests contradiction between signs of the same rank');

        // 6. Jump to Question 3 (Señales asimétricas: izquierda para frente y giro a izquierda)
        console.log('\n--- SUITE 6: Navigation to Question 3 (Señales a izquierda y derecha) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[2].click(); // index 2 is question 3 (T09_S03)
        await new Promise(r => setTimeout(r, 300));

        const q3Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q3Badge.includes('T09_S03'), `Navigated to Question 3 (statement: "${q3Badge}")`);

        const q3Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q3Text.toLowerCase().includes('izquierda') || q3Text.toLowerCase().includes('frente'), 'Question 3 tests asymmetrical bilateral signage');

        // 7. Jump to Question 5 (Brazo vertical del agente)
        console.log('\n--- SUITE 7: Navigation to Question 5 (Brazo vertical) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[4].click(); // index 4 is question 5 (T09_S05)
        await new Promise(r => setTimeout(r, 300));

        const q5Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q5Badge.includes('T09_S05'), `Navigated to Question 5 (statement: "${q5Badge}")`);

        const q5Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q5Text.toLowerCase().includes('verticalmente') || q5Text.toLowerCase().includes('brazo'), 'Question 5 tests agent vertical arm signal');

        // 8. Jump to Question 8 (Bandera roja)
        console.log('\n--- SUITE 8: Navigation to Question 8 (Bandera roja policial) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[7].click(); // index 7 is question 8 (T09_S08)
        await new Promise(r => setTimeout(r, 300));

        const q8Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q8Badge.includes('T09_S08'), `Navigated to Question 8 (statement: "${q8Badge}")`);

        const q8Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q8Text.toLowerCase().includes('bandera roja'), 'Question 8 tests police motorcycle red flag rule');

        // 9. Jump to Question 15 (Amarillo fijo vs intermitente)
        console.log('\n--- SUITE 9: Navigation to Question 15 (Amarillo fijo vs intermitente) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[14].click(); // index 14 is question 15 (T09_S15)
        await new Promise(r => setTimeout(r, 300));

        const q15Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q15Badge.includes('T09_S15'), `Navigated to Question 15 (statement: "${q15Badge}")`);

        const q15Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q15Text.toLowerCase().includes('amarilla'), 'Question 15 tests traffic light yellow light rules');

        // 10. Jump to Question 16 (Flecha verde de giro con coche detrás)
        console.log('\n--- SUITE 10: Navigation to Question 16 (Flecha verde adicional) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[15].click(); // index 15 is question 16 (T09_S16)
        await new Promise(r => setTimeout(r, 300));

        const q16Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q16Badge.includes('T09_S16'), `Navigated to Question 16 (statement: "${q16Badge}")`);

        const q16Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q16Text.toLowerCase().includes('flecha verde'), 'Question 16 tests green arrow with car behind obligation');

        // 11. Jump to Question 22 (STOP: detención obligatoria absoluta)
        console.log('\n--- SUITE 11: Navigation to Question 22 (STOP absoluto) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[21].click(); // index 21 is question 22 (T09_S22)
        await new Promise(r => setTimeout(r, 300));

        const q22Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q22Badge.includes('T09_S22'), `Navigated to Question 22 (statement: "${q22Badge}")`);

        const q22Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q22Text.toLowerCase().includes('stop'), 'Question 22 tests STOP sign mandatory full halt');

        // 12. Jump to Question 28 (R-304 no prohíbe giro a izquierda)
        console.log('\n--- SUITE 12: Navigation to Question 28 (R-304 cambio de sentido) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[27].click(); // index 27 is question 28 (T09_S28)
        await new Promise(r => setTimeout(r, 300));

        const q28Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q28Badge.includes('T09_S28'), `Navigated to Question 28 (statement: "${q28Badge}")`);

        const q28Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q28Text.toLowerCase().includes('cambio de sentido') || q28Text.toLowerCase().includes('r-304'), 'Question 28 tests R-304 asymmetry (allows left turn)');

        // 13. Jump to Question 30 (R-308c primera quincena 9:00h del día 16)
        console.log('\n--- SUITE 13: Navigation to Question 30 (Quincenas a las 9:00h) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[29].click(); // index 29 is question 30 (T09_S30)
        await new Promise(r => setTimeout(r, 300));

        const q30Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q30Badge.includes('T09_S30'), `Navigated to Question 30 (statement: "${q30Badge}")`);

        const q30Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q30Text.toLowerCase().includes('quincena') || q30Text.toLowerCase().includes('r-308'), 'Question 30 tests parking ban end at 9:00 on the 16th');

        // 14. Jump to Question 34 (S-28 calle residencial 20 km/h)
        console.log('\n--- SUITE 14: Navigation to Question 34 (Calle residencial S-28) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[33].click(); // index 33 is question 34 (T09_S34)
        await new Promise(r => setTimeout(r, 300));

        const q34Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q34Badge.includes('T09_S34'), `Navigated to Question 34 (statement: "${q34Badge}")`);

        const q34Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q34Text.toLowerCase().includes('residencial') || q34Text.toLowerCase().includes('s-28'), 'Question 34 tests residential street 20 km/h and pedestrian priority');

        // 15. Jump to Question 38 (Cuadrícula amarilla)
        console.log('\n--- SUITE 15: Navigation to Question 38 (Cuadrícula amarilla) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[37].click(); // index 37 is question 38 (T09_S38)
        await new Promise(r => setTimeout(r, 300));

        const q38Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q38Badge.includes('T09_S38'), `Navigated to Question 38 (statement: "${q38Badge}")`);

        const q38Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q38Text.toLowerCase().includes('cuadrícula') || q38Text.toLowerCase().includes('amarillas'), 'Question 38 tests yellow grid road marking prohibition');

        // 16. Topic Reader Modal Entry Point for Tema 9
        console.log('\n--- SUITE 16: Topic Reader Modal Launch Banner ---');
        await page.click('.tab-btn[data-tab="topics"]');
        await new Promise(r => setTimeout(r, 300));

        // Click on Tema 9 card title to open reader for Tema 9
        await page.evaluate(() => {
            const readBtn = document.querySelector('.topic-footer-read-btn[data-topic-id="9"]');
            const card = readBtn.closest('.topic-card');
            const title = card.querySelector('.topic-title');
            title.click();
        });
        await new Promise(r => setTimeout(r, 300));

        const readerActive = await page.$eval('#reader-modal', el => el.classList.contains('active'));
        assert(readerActive, 'Topic reader modal opened for Tema 9');

        const readerTitle = await page.$eval('#reader-title', el => el.innerText);
        assert(readerTitle.includes('Tema 9'), `Reader title displays Tema 9: "${readerTitle}"`);

        const readerQuizBtn = await page.$('#btn-reader-quiz');
        assert(readerQuizBtn !== null, 'Reader modal contains "Empezar Test" button at the top');

        await readerQuizBtn.click();
        await new Promise(r => setTimeout(r, 400));

        const readerClosed = await page.$eval('#reader-modal', el => !el.classList.contains('active'));
        assert(readerClosed, 'Reader modal automatically closed after starting quiz');

        const inQuizTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(inQuizTab === 'tab-quiz', 'Redirected to Quiz tab from reader modal');

        const screenshotPath = path.join(SCREENSHOTS_DIR, 'tema9_quiz_ui.png');
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`Saved screenshot: tema9_quiz_ui.png`);

        // 17. Telemetry Verification
        console.log('\n--- SUITE 17: Telemetry Verification ---');
        const telemetryEvents = await page.evaluate(() => (window.telemetry && window.telemetry.logs) ? window.telemetry.logs.events : []);
        const topicQuizStartedEvents = telemetryEvents.filter(e => e.eventType === 'topic_quiz_started');
        const quizAnswerEvents = telemetryEvents.filter(e => e.eventType === 'quiz_answer');
        const peekEvents = telemetryEvents.filter(e => e.eventType === 'translation_peek');

        assert(topicQuizStartedEvents.length >= 2, `Logged ${topicQuizStartedEvents.length} topic_quiz_started events`);
        assert(quizAnswerEvents.length >= 1, `Logged ${quizAnswerEvents.length} quiz_answer events with statement tracking`);
        assert(peekEvents.length >= 1, `Logged ${peekEvents.length} translation_peek events`);

        console.log('\n====================================================');
        console.log(`TEMA 9 QUIZ TESTS: ${passedCount} PASSED | ${failedCount} FAILED`);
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
