/**
 * End-to-End Test for Topic Quiz Feature (Tema 10: Documentos, mandos y permiso por puntos)
 * Tests:
 * 1. Topic 10 Card UI has the "Sprint 10" button & the "Lección" footer button.
 * 2. Opening the "Lección" reader and pressing "Comenzar Test Completo" starts the full Topic Quiz Mode for Tema 10.
 * 3. 38 question navigation dots are rendered and first question statement is T10_S01.
 * 4. Answering question displays ¡Correcto! and .linguistic-focus-box with deontic breakdown.
 * 5. Intention-gated peek translation displays Russian on hover/hold.
 * 6. Navigation to Question 2 (Moto 125cc con permiso B solo en España),
 *    Question 4 (Vigencia ordinaria 10 años hasta 65),
 *    Question 7 (Placa L en parte posterior izquierda),
 *    Question 8 (Alcoholemia noveles 0,15 mg/l durante 2 años),
 *    Question 11 (Máximo absoluto de 15 puntos),
 *    Question 13 (Móvil en mano: 6 puntos),
 *    Question 14 (Cinturón de seguridad: 4 puntos),
 *    Question 20 (Inhabilitación: 6 meses particulares, 3 meses profesionales),
 *    Question 23 (Cambio de domicilio: plazo 15 días),
 *    Question 26 (ITV 4 a 10 años: bienal),
 *    Question 30 (ITV Negativa: grúa obligatoria),
 *    Question 32 (SOA: exclusión daños propios conductor culpable),
 *    Question 37 (Retrovisor derecho obligatorio si interior tapado).
 * 7. Topic Reader modal for Tema 10 contains "Empezar Test" launch banner and closes on click.
 * 8. Telemetry events logged (topic_quiz_started, quiz_answer, translation_peek).
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8100;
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
            console.log(`[Server] Tema 10 Quiz test server running at http://localhost:${PORT}`);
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
    console.log('  STARTING E2E TESTS FOR TOPIC QUIZ FEATURE (TEMA 10)');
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

        // 1. Check Topic 10 Card on Topics Tab
        console.log('\n--- SUITE 1: Topic 10 Card Entry Points ---');
        const cards = await page.$$('.topic-card');
        assert(cards.length === 14, `Rendered 14 topic cards (found ${cards.length})`);

        const sprintBtnT10 = await page.$('.topic-sprint-quick-btn[data-topic-id="10"]');
        assert(sprintBtnT10 !== null, 'Tema 10 card contains the ⚡ Sprint 10 button');

        const sprintBtnText = await page.evaluate(el => el.innerText, sprintBtnT10);
        assert(sprintBtnText.includes('Sprint 10'), `Sprint button shows: "${sprintBtnText}"`);

        const readBtnT10 = await page.$('.topic-footer-read-btn[data-topic-id="10"]');
        assert(readBtnT10 !== null, 'Tema 10 card footer contains the 📖 Lección button');

        // 2. Launch Topic Quiz Mode for Tema 10
        console.log('\n--- SUITE 2: Launch Topic Quiz Mode for Tema 10 ---');
        await readBtnT10.click();
        await page.waitForSelector('#reader-modal.active', { timeout: 4000 });
        await page.click('#btn-reader-quiz');
        await new Promise(r => setTimeout(r, 400));

        const activeTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(activeTab === 'tab-quiz', 'Switched to tab-quiz');

        const modeBadgeText = await page.$eval('.qmh-badge', el => el.innerText);
        assert(modeBadgeText.includes('Tema 10'), `Mode header indicates Tema 10: "${modeBadgeText}"`);

        const dots = await page.$$('.q-dot-btn');
        assert(dots.length === 38, `Exactly 38 question navigation dots rendered (found: ${dots.length})`);

        const q1StatementBadge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q1StatementBadge.includes('T10_S01'), `First question has statement badge: "${q1StatementBadge}"`);

        const q1Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q1Text.toLowerCase().includes('permiso') || q1Text.toLowerCase().includes('remolque'), `Question 1 text matches Statement 1: "${q1Text.slice(0, 60)}..."`);

        // 3. Answering Question and Linguistic Feedback
        console.log('\n--- SUITE 3: Answering Question and Linguistic Feedback ---');
        const options = await page.$$('.option-btn');
        assert(options.length === 3, 'Question 1 has 3 options');

        // Question 1 correct answer is index 0 ("Sí, con el permiso B se puede llevar enganchado en todo caso un remolque ligero...")
        await options[0].click();
        await new Promise(r => setTimeout(r, 300));

        const feedbackVisible = await page.$eval('#quiz-feedback-box', el => el.style.display !== 'none');
        assert(feedbackVisible, 'Feedback box is visible after answering');

        const feedbackText = await page.$eval('#quiz-feedback-box', el => el.innerText);
        assert(feedbackText.includes('¡Correcto!'), 'Feedback indicates ¡Correcto!');

        const linguisticBox = await page.$('.linguistic-focus-box');
        assert(linguisticBox !== null, 'Linguistic and deontic analysis box is displayed');

        const linguisticText = await page.evaluate(el => el.innerText, linguisticBox);
        assert(linguisticText.includes('Análisis Lingüístico') && linguisticText.includes('T10_S01'), 'Linguistic box contains analysis and rule ID T10_S01');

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

        // 5. Jump to Question 2 (Moto 125 cc solo en España)
        console.log('\n--- SUITE 5: Navigation to Question 2 (Motos 125cc solo en España) ---');
        let freshDots = await page.$$('.q-dot-btn');
        await freshDots[1].click(); // index 1 is question 2 (T10_S02)
        await new Promise(r => setTimeout(r, 300));

        const q2Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q2Badge.includes('T10_S02'), `Navigated to Question 2 (statement: "${q2Badge}")`);

        const q2Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q2Text.toLowerCase().includes('motocicleta') || q2Text.toLowerCase().includes('francia'), 'Question 2 tests 125cc motorcycle restriction outside Spain');

        // 6. Jump to Question 4 (Vigencia 10 años hasta los 65)
        console.log('\n--- SUITE 6: Navigation to Question 4 (Vigencia del carné B) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[3].click(); // index 3 is question 4 (T10_S04)
        await new Promise(r => setTimeout(r, 300));

        const q4Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q4Badge.includes('T10_S04'), `Navigated to Question 4 (statement: "${q4Badge}")`);

        const q4Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q4Text.toLowerCase().includes('vigencia') || q4Text.toLowerCase().includes('65 años'), 'Question 4 tests 10-year validity rule');

        // 7. Jump to Question 7 (Placa L en parte posterior izquierda)
        console.log('\n--- SUITE 7: Navigation to Question 7 (Placa L) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[6].click(); // index 6 is question 7 (T10_S07)
        await new Promise(r => setTimeout(r, 300));

        const q7Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q7Badge.includes('T10_S07'), `Navigated to Question 7 (statement: "${q7Badge}")`);

        const q7Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q7Text.toLowerCase().includes('placa') || q7Text.toLowerCase().includes('v-13'), 'Question 7 tests L-plate position');

        // 8. Jump to Question 8 (Alcoholemia noveles 2 años)
        console.log('\n--- SUITE 8: Navigation to Question 8 (Alcoholemia 2 años) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[7].click(); // index 7 is question 8 (T10_S08)
        await new Promise(r => setTimeout(r, 300));

        const q8Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q8Badge.includes('T10_S08'), `Navigated to Question 8 (statement: "${q8Badge}")`);

        const q8Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q8Text.toLowerCase().includes('alcoholemia') || q8Text.toLowerCase().includes('dos primeros años'), 'Question 8 tests 2-year alcohol limit for noveles');

        // 9. Jump to Question 11 (Máximo 15 puntos)
        console.log('\n--- SUITE 9: Navigation to Question 11 (Máximo 15 puntos) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[10].click(); // index 10 is question 11 (T10_S11)
        await new Promise(r => setTimeout(r, 300));

        const q11Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q11Badge.includes('T10_S11'), `Navigated to Question 11 (statement: "${q11Badge}")`);

        const q11Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q11Text.toLowerCase().includes('máximo') || q11Text.toLowerCase().includes('15 puntos'), 'Question 11 tests absolute 15-point cap');

        // 10. Jump to Question 13 (Móvil en mano: 6 puntos)
        console.log('\n--- SUITE 10: Navigation to Question 13 (Móvil en mano: 6 puntos) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[12].click(); // index 12 is question 13 (T10_S13)
        await new Promise(r => setTimeout(r, 300));

        const q13Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q13Badge.includes('T10_S13'), `Navigated to Question 13 (statement: "${q13Badge}")`);

        const q13Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q13Text.toLowerCase().includes('móvil') || q13Text.toLowerCase().includes('teléfono'), 'Question 13 tests mobile phone in hand 6-point deduction');

        // 11. Jump to Question 14 (Cinturón: 4 puntos)
        console.log('\n--- SUITE 11: Navigation to Question 14 (Cinturón: 4 puntos) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[13].click(); // index 13 is question 14 (T10_S14)
        await new Promise(r => setTimeout(r, 300));

        const q14Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q14Badge.includes('T10_S14'), `Navigated to Question 14 (statement: "${q14Badge}")`);

        const q14Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q14Text.toLowerCase().includes('cinturón'), 'Question 14 tests seatbelt 4-point penalty');

        // 12. Jump to Question 20 (Inhabilitación 6 meses)
        console.log('\n--- SUITE 12: Navigation to Question 20 (Inhabilitación 6 meses) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[19].click(); // index 19 is question 20 (T10_S20)
        await new Promise(r => setTimeout(r, 300));

        const q20Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q20Badge.includes('T10_S20'), `Navigated to Question 20 (statement: "${q20Badge}")`);

        const q20Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q20Text.toLowerCase().includes('inhabilitación') || q20Text.toLowerCase().includes('esperar'), 'Question 20 tests 6-month ban');

        // 13. Jump to Question 23 (Cambio de domicilio 15 días)
        console.log('\n--- SUITE 13: Navigation to Question 23 (Cambio de domicilio 15 días) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[22].click(); // index 22 is question 23 (T10_S23)
        await new Promise(r => setTimeout(r, 300));

        const q23Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q23Badge.includes('T10_S23'), `Navigated to Question 23 (statement: "${q23Badge}")`);

        const q23Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q23Text.toLowerCase().includes('domicilio'), 'Question 23 tests 15-day address change notification');

        // 14. Jump to Question 26 (ITV turismos 4 a 10 años)
        console.log('\n--- SUITE 14: Navigation to Question 26 (ITV 4 a 10 años bienal) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[25].click(); // index 25 is question 26 (T10_S26)
        await new Promise(r => setTimeout(r, 300));

        const q26Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q26Badge.includes('T10_S26'), `Navigated to Question 26 (statement: "${q26Badge}")`);

        const q26Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q26Text.toLowerCase().includes('seis años') || q26Text.toLowerCase().includes('itv'), 'Question 26 tests passenger car ITV periodicity');

        // 15. Jump to Question 30 (ITV Negativa: grúa obligatoria)
        console.log('\n--- SUITE 15: Navigation to Question 30 (ITV Negativa: grúa) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[29].click(); // index 29 is question 30 (T10_S30)
        await new Promise(r => setTimeout(r, 300));

        const q30Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q30Badge.includes('T10_S30'), `Navigated to Question 30 (statement: "${q30Badge}")`);

        const q30Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q30Text.toLowerCase().includes('negativo') || q30Text.toLowerCase().includes('negativa'), 'Question 30 tests ITV negative consequence (mandatory tow truck)');

        // 16. Jump to Question 32 (SOA exclusión daños propios)
        console.log('\n--- SUITE 16: Navigation to Question 32 (SOA exclusión conductor culpable) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[31].click(); // index 31 is question 32 (T10_S32)
        await new Promise(r => setTimeout(r, 300));

        const q32Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q32Badge.includes('T10_S32'), `Navigated to Question 32 (statement: "${q32Badge}")`);

        const q32Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q32Text.toLowerCase().includes('seguro obligatorio') || q32Text.toLowerCase().includes('conductor'), 'Question 32 tests compulsory insurance fault exclusions');

        // 17. Jump to Question 37 (Retrovisor derecho obligatorio si interior tapado)
        console.log('\n--- SUITE 17: Navigation to Question 37 (Retrovisor derecho obligatorio) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[36].click(); // index 36 is question 37 (T10_S37)
        await new Promise(r => setTimeout(r, 300));

        const q37Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q37Badge.includes('T10_S37'), `Navigated to Question 37 (statement: "${q37Badge}")`);

        const q37Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q37Text.toLowerCase().includes('retrovisores') || q37Text.toLowerCase().includes('luneta trasera'), 'Question 37 tests right mirror requirement when interior blocked');

        // 18. Topic Reader Modal Entry Point for Tema 10
        console.log('\n--- SUITE 18: Topic Reader Modal Launch Banner ---');
        await page.click('.tab-btn[data-tab="topics"]');
        await new Promise(r => setTimeout(r, 300));

        // Click on Tema 10 card title to open reader for Tema 10
        await page.evaluate(() => {
            const readBtn = document.querySelector('.topic-footer-read-btn[data-topic-id="10"]');
            const card = readBtn.closest('.topic-card');
            const title = card.querySelector('.topic-title');
            title.click();
        });
        await new Promise(r => setTimeout(r, 300));

        const readerActive = await page.$eval('#reader-modal', el => el.classList.contains('active'));
        assert(readerActive, 'Topic reader modal opened for Tema 10');

        const readerTitle = await page.$eval('#reader-title', el => el.innerText);
        assert(readerTitle.includes('Tema 10'), `Reader title displays Tema 10: "${readerTitle}"`);

        const readerQuizBtn = await page.$('#btn-reader-quiz');
        assert(readerQuizBtn !== null, 'Reader modal contains "Empezar Test" button at the top');

        await readerQuizBtn.click();
        await new Promise(r => setTimeout(r, 400));

        const readerClosed = await page.$eval('#reader-modal', el => !el.classList.contains('active'));
        assert(readerClosed, 'Reader modal automatically closed after starting quiz');

        const inQuizTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(inQuizTab === 'tab-quiz', 'Redirected to Quiz tab from reader modal');

        const screenshotPath = path.join(SCREENSHOTS_DIR, 'tema10_quiz_ui.png');
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`Saved screenshot: tema10_quiz_ui.png`);

        // 19. Telemetry Verification
        console.log('\n--- SUITE 19: Telemetry Verification ---');
        const telemetryEvents = await page.evaluate(() => (window.telemetry && window.telemetry.logs) ? window.telemetry.logs.events : []);
        const topicQuizStartedEvents = telemetryEvents.filter(e => e.eventType === 'topic_quiz_started');
        const quizAnswerEvents = telemetryEvents.filter(e => e.eventType === 'quiz_answer');
        const peekEvents = telemetryEvents.filter(e => e.eventType === 'translation_peek');

        assert(topicQuizStartedEvents.length >= 2, `Logged ${topicQuizStartedEvents.length} topic_quiz_started events`);
        assert(quizAnswerEvents.length >= 1, `Logged ${quizAnswerEvents.length} quiz_answer events with statement tracking`);
        assert(peekEvents.length >= 1, `Logged ${peekEvents.length} translation_peek events`);

        console.log('\n====================================================');
        console.log(`TEMA 10 QUIZ TESTS: ${passedCount} PASSED | ${failedCount} FAILED`);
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
