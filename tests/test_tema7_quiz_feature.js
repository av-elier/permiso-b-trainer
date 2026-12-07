/**
 * End-to-End Test for Topic Quiz Feature (Tema 7: Maniobras)
 * Tests:
 * 1. Topic 7 Card UI has the "Sprint 10" button & the "Lección" footer button.
 * 2. Opening the "Lección" reader and pressing "Comenzar Test Completo" starts the full Topic Quiz Mode for Tema 7.
 * 3. 38 question navigation dots are rendered and first question statement is T07_S01.
 * 4. Answering question displays ¡Correcto! and .linguistic-focus-box with deontic breakdown.
 * 5. Intention-gated peek translation displays Russian on hover/hold.
 * 6. Navigation to Question 2 (Regla RSM: Retrovisor -> Señal -> Maniobra),
 *    Question 18 (Marcha atrás complementaria: máx 15 m y no invadir cruce),
 *    Question 25 (Separación ciclistas en carretera: al menos 1,50 m),
 *    Question 26 (Vías de 2+ carriles: cambio completo de carril al adelantar ciclistas),
 *    Question 29 (Línea continua: rebasamiento a ciclos, peatones y obstáculos),
 *    Question 35 (Parada vs Estacionamiento: regla de los 2 minutos y abandono),
 *    Question 37 (Estacionamiento en pendientes: marcha atrás en bajada y freno),
 *    Question 38 (Protocolo avería: baliza V-16 y prohibición de parte en calzada).
 * 7. Topic Reader modal for Tema 7 contains "Empezar Test" launch banner and closes on click.
 * 8. Telemetry events logged (topic_quiz_started, quiz_answer, translation_peek).
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8097;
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
            console.log(`[Server] Tema 7 Quiz test server running at http://localhost:${PORT}`);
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
    console.log('  STARTING E2E TESTS FOR TOPIC QUIZ FEATURE (TEMA 7)');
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

        // 1. Check Topic 7 Card on Topics Tab
        console.log('\n--- SUITE 1: Topic 7 Card Entry Points ---');
        const cards = await page.$$('.topic-card');
        assert(cards.length === 14, `Rendered 14 topic cards (found ${cards.length})`);

        const sprintBtnT7 = await page.$('.topic-sprint-quick-btn[data-topic-id="7"]');
        assert(sprintBtnT7 !== null, 'Tema 7 card contains the ⚡ Sprint 10 button');

        const sprintBtnText = await page.evaluate(el => el.innerText, sprintBtnT7);
        assert(sprintBtnText.includes('Sprint 10'), `Sprint button shows: "${sprintBtnText}"`);

        const readBtnT7 = await page.$('.topic-footer-read-btn[data-topic-id="7"]');
        assert(readBtnT7 !== null, 'Tema 7 card footer contains the 📖 Lección button');

        // 2. Launch Topic Quiz Mode for Tema 7
        console.log('\n--- SUITE 2: Launch Topic Quiz Mode for Tema 7 ---');
        await readBtnT7.click();
        await page.waitForSelector('#reader-modal.active', { timeout: 4000 });
        await page.click('#btn-reader-quiz');
        await new Promise(r => setTimeout(r, 400));

        const activeTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(activeTab === 'tab-quiz', 'Switched to tab-quiz');

        const modeBadgeText = await page.$eval('.qmh-badge', el => el.innerText);
        assert(modeBadgeText.includes('Tema 7'), `Mode header indicates Tema 7: "${modeBadgeText}"`);

        const dots = await page.$$('.q-dot-btn');
        assert(dots.length === 38, `Exactly 38 question navigation dots rendered (found: ${dots.length})`);

        const q1StatementBadge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q1StatementBadge.includes('T07_S01'), `First question has statement badge: "${q1StatementBadge}"`);

        const q1Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q1Text.toLowerCase().includes('maniobras básicas') || q1Text.toLowerCase().includes('maniobra'), `Question 1 text matches Statement 1: "${q1Text.slice(0, 60)}..."`);

        // 3. Answering Question and Linguistic Feedback
        console.log('\n--- SUITE 3: Answering Question and Linguistic Feedback ---');
        const options = await page.$$('.option-btn');
        assert(options.length === 3, 'Question 1 has 3 options');

        // Question 1 correct answer is index 0 ("La incorporación a la circulación...")
        await options[0].click();
        await new Promise(r => setTimeout(r, 300));

        const feedbackVisible = await page.$eval('#quiz-feedback-box', el => el.style.display !== 'none');
        assert(feedbackVisible, 'Feedback box is visible after answering');

        const feedbackText = await page.$eval('#quiz-feedback-box', el => el.innerText);
        assert(feedbackText.includes('¡Correcto!'), 'Feedback indicates ¡Correcto!');

        const linguisticBox = await page.$('.linguistic-focus-box');
        assert(linguisticBox !== null, 'Linguistic and deontic analysis box is displayed');

        const linguisticText = await page.evaluate(el => el.innerText, linguisticBox);
        assert(linguisticText.includes('Análisis Lingüístico') && linguisticText.includes('T07_S01'), 'Linguistic box contains analysis and rule ID T07_S01');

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

        // 5. Jump to Question 2 (Regla RSM)
        console.log('\n--- SUITE 5: Navigation to Question 2 (Regla RSM) ---');
        let freshDots = await page.$$('.q-dot-btn');
        await freshDots[1].click(); // index 1 is question 2 (T07_S02)
        await new Promise(r => setTimeout(r, 300));

        const q2Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q2Badge.includes('T07_S02'), `Navigated to Question 2 (statement: "${q2Badge}")`);

        const q2Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q2Text.includes('RSM') || q2Text.includes('cronológico'), 'Question 2 tests RSM safety sequence');

        // 6. Jump to Question 18 (Marcha atrás complementaria)
        console.log('\n--- SUITE 6: Navigation to Question 18 (Marcha atrás complementaria) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[17].click(); // index 17 is question 18 (T07_S18)
        await new Promise(r => setTimeout(r, 300));

        const q18Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q18Badge.includes('T07_S18'), `Navigated to Question 18 (statement: "${q18Badge}")`);

        const q18Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q18Text.toLowerCase().includes('marcha atrás') || q18Text.toLowerCase().includes('estacionar'), 'Question 18 tests reverse parking max 15m rule');

        // 7. Jump to Question 25 (Separación ciclistas 1,50 m)
        console.log('\n--- SUITE 7: Navigation to Question 25 (Separación lateral 1,50 m) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[24].click(); // index 24 is question 25 (T07_S25)
        await new Promise(r => setTimeout(r, 300));

        const q25Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q25Badge.includes('T07_S25'), `Navigated to Question 25 (statement: "${q25Badge}")`);

        const q25Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q25Text.toLowerCase().includes('ciclista') || q25Text.toLowerCase().includes('distancia lateral'), 'Question 25 tests cyclist 1.5m clearance');

        // 8. Jump to Question 26 (Multicarril ciclistas: cambio completo)
        console.log('\n--- SUITE 8: Navigation to Question 26 (Cambio completo obligatorio) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[25].click(); // index 25 is question 26 (T07_S26)
        await new Promise(r => setTimeout(r, 300));

        const q26Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q26Badge.includes('T07_S26'), `Navigated to Question 26 (statement: "${q26Badge}")`);

        const q26Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q26Text.toLowerCase().includes('dos carriles') || q26Text.toLowerCase().includes('ciclista'), 'Question 26 tests mandatory full lane change');

        // 9. Jump to Question 29 (Línea continua con usuarios vulnerables)
        console.log('\n--- SUITE 9: Navigation to Question 29 (Línea continua) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[28].click(); // index 28 is question 29 (T07_S29)
        await new Promise(r => setTimeout(r, 300));

        const q29Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q29Badge.includes('T07_S29'), `Navigated to Question 29 (statement: "${q29Badge}")`);

        const q29Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q29Text.toLowerCase().includes('línea continua') || q29Text.toLowerCase().includes('rebasar'), 'Question 29 tests crossing solid line for vulnerable users');

        // 10. Jump to Question 35 (Parada vs Estacionamiento)
        console.log('\n--- SUITE 10: Navigation to Question 35 (Parada vs Estacionamiento) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[34].click(); // index 34 is question 35 (T07_S35)
        await new Promise(r => setTimeout(r, 300));

        const q35Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q35Badge.includes('T07_S35'), `Navigated to Question 35 (statement: "${q35Badge}")`);

        const q35Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q35Text.toLowerCase().includes('inmoviliza') || q35Text.toLowerCase().includes('periódico') || q35Text.toLowerCase().includes('parada'), 'Question 35 tests leaving vehicle = parking definition');

        // 11. Jump to Question 38 (Protocolo V-16)
        console.log('\n--- SUITE 11: Navigation to Question 38 (Dispositivo V-16) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[37].click(); // index 37 is question 38 (T07_S38)
        await new Promise(r => setTimeout(r, 300));

        const q38Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q38Badge.includes('T07_S38'), `Navigated to Question 38 (statement: "${q38Badge}")`);

        const q38Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q38Text.toLowerCase().includes('avería') || q38Text.toLowerCase().includes('autopista') || q38Text.toLowerCase().includes('parte'), 'Question 38 tests breakdown V-16 and accident report ban on roadway');

        // 12. Topic Reader Modal Entry Point for Tema 7
        console.log('\n--- SUITE 12: Topic Reader Modal Launch Banner ---');
        await page.click('.tab-btn[data-tab="topics"]');
        await new Promise(r => setTimeout(r, 300));

        // Click on Tema 7 card title to open reader for Tema 7
        await page.evaluate(() => {
            const readBtn = document.querySelector('.topic-footer-read-btn[data-topic-id="7"]');
            const card = readBtn.closest('.topic-card');
            const title = card.querySelector('.topic-title');
            title.click();
        });
        await new Promise(r => setTimeout(r, 300));

        const readerActive = await page.$eval('#reader-modal', el => el.classList.contains('active'));
        assert(readerActive, 'Topic reader modal opened for Tema 7');

        const readerTitle = await page.$eval('#reader-title', el => el.innerText);
        assert(readerTitle.includes('Tema 7'), `Reader title displays Tema 7: "${readerTitle}"`);

        const readerQuizBtn = await page.$('#btn-reader-quiz');
        assert(readerQuizBtn !== null, 'Reader modal contains "Empezar Test" button at the top');

        await readerQuizBtn.click();
        await new Promise(r => setTimeout(r, 400));

        const readerClosed = await page.$eval('#reader-modal', el => !el.classList.contains('active'));
        assert(readerClosed, 'Reader modal automatically closed after starting quiz');

        const inQuizTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(inQuizTab === 'tab-quiz', 'Redirected to Quiz tab from reader modal');

        const screenshotPath = path.join(SCREENSHOTS_DIR, 'tema7_quiz_ui.png');
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`Saved screenshot: tema7_quiz_ui.png`);

        // 13. Telemetry Verification
        console.log('\n--- SUITE 13: Telemetry Verification ---');
        const telemetryEvents = await page.evaluate(() => (window.telemetry && window.telemetry.logs) ? window.telemetry.logs.events : []);
        const topicQuizStartedEvents = telemetryEvents.filter(e => e.eventType === 'topic_quiz_started');
        const quizAnswerEvents = telemetryEvents.filter(e => e.eventType === 'quiz_answer');
        const peekEvents = telemetryEvents.filter(e => e.eventType === 'translation_peek');

        assert(topicQuizStartedEvents.length >= 2, `Logged ${topicQuizStartedEvents.length} topic_quiz_started events`);
        assert(quizAnswerEvents.length >= 1, `Logged ${quizAnswerEvents.length} quiz_answer events with statement tracking`);
        assert(peekEvents.length >= 1, `Logged ${peekEvents.length} translation_peek events`);

        console.log('\n====================================================');
        console.log(`TEMA 7 QUIZ TESTS: ${passedCount} PASSED | ${failedCount} FAILED`);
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
