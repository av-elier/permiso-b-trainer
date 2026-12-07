/**
 * End-to-End Test for Topic Quiz Feature (Tema 11: Accidentes y primeros auxilios)
 * Tests:
 * 1. Topic 11 Card UI has the "Sprint 10" button & the "Lección" footer button.
 * 2. Opening the "Lección" reader and pressing "Comenzar Test Completo" starts the full Topic Quiz Mode for Tema 11.
 * 3. 38 question navigation dots are rendered and first question statement is T11_S01.
 * 4. Answering question displays ¡Correcto! and .linguistic-focus-box with deontic breakdown.
 * 5. Intention-gated peek translation displays Russian on hover/hold.
 * 6. Navigation to:
 *    - Question 2 (Chaleco reflectante)
 *    - Question 4 (Señalización V-16 / triángulos)
 *    - Question 6 (Teléfono 112)
 *    - Question 10 (NO mover heridos salvo incendio/explosión)
 *    - Question 12 (NO quitar casco a motorista)
 *    - Question 14 (Maniobra frente-mentón)
 *    - Question 16 (RCP 30:2 a 100-120 cpm)
 *    - Question 18 (PLS inconsciente que respira)
 *    - Question 21 (Presión directa en hemorragias)
 *    - Question 24 (Torniquete: último recurso)
 *    - Question 26 (Otorragia: NO taponar oído)
 *    - Question 30 (Quemaduras: agua limpia, no romper ampollas)
 *    - Question 34 (NO dar de beber ni medicamentos)
 *    - Question 37 (Botiquín recomendable pero no obligatorio).
 * 7. Topic Reader modal for Tema 11 contains "Empezar Test" launch banner and closes on click.
 * 8. Telemetry events logged (topic_quiz_started, quiz_answer, translation_peek).
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8101;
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

        fs.readFile(filePath, (err, content) => {
            if (err) {
                res.writeHead(err.code === 'ENOENT' ? 404 : 500);
                res.end(`Error: ${err.code}`);
                return;
            }
            const ext = path.extname(filePath).toLowerCase();
            res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
            res.end(content);
        });
    });

    return new Promise((resolve) => {
        server.listen(PORT, () => {
            console.log(`Test static server running at http://localhost:${PORT}`);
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
    console.log('  TESTING TOPIC 11 QUIZ FEATURE & INTEGRATION       ');
    console.log('====================================================\n');

    const server = await startStaticServer();
    let browser;

    try {
        browser = await puppeteer.launch({
            executablePath: getChromePath(),
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });

        const page = await browser.newPage();
        await page.setViewport({ width: 1280, height: 900 });

        page.on('console', msg => {
            if (msg.type() === 'error') {
                console.log(`BROWSER ERROR: ${msg.text()}`);
            }
        });

        await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'domcontentloaded' });
        await new Promise(r => setTimeout(r, 600));
        console.log('✓ Page loaded.');

        // 1. Check Topic 11 Card on Topics Tab
        console.log('\n--- SUITE 1: Topic 11 Card Entry Points ---');
        const cards = await page.$$('.topic-card');
        assert(cards.length === 14, `Rendered 14 topic cards (found ${cards.length})`);

        const sprintBtnT11 = await page.$('.topic-sprint-quick-btn[data-topic-id="11"]');
        assert(sprintBtnT11 !== null, 'Tema 11 card contains the ⚡ Sprint 10 button');

        const sprintBtnText = await page.evaluate(el => el.innerText, sprintBtnT11);
        assert(sprintBtnText.includes('Sprint 10'), `Sprint button shows: "${sprintBtnText}"`);

        const readBtnT11 = await page.$('.topic-footer-read-btn[data-topic-id="11"]');
        assert(readBtnT11 !== null, 'Tema 11 card footer contains the 📖 Lección button');

        // 2. Launch Topic Quiz Mode for Tema 11
        console.log('\n--- SUITE 2: Launch Topic Quiz Mode for Tema 11 ---');
        await readBtnT11.click();
        await page.waitForSelector('#reader-modal.active', { timeout: 4000 });
        await page.click('#btn-reader-quiz');
        await new Promise(r => setTimeout(r, 400));

        const activeTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(activeTab === 'tab-quiz', 'Switched to tab-quiz');

        const modeBadgeText = await page.$eval('.qmh-badge', el => el.innerText);
        assert(modeBadgeText.includes('Tema 11'), `Mode header indicates Tema 11: "${modeBadgeText}"`);

        const dots = await page.$$('.q-dot-btn');
        assert(dots.length === 38, `Exactly 38 question navigation dots rendered (found: ${dots.length})`);

        const q1StatementBadge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q1StatementBadge.includes('T11_S01'), `First question has statement badge: "${q1StatementBadge}"`);

        const q1Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q1Text.toLowerCase().includes('factor humano') || q1Text.toLowerCase().includes('porcentaje'), `Question 1 text matches Statement 1: "${q1Text.slice(0, 60)}..."`);

        // 3. Answering Question and Linguistic Feedback
        console.log('\n--- SUITE 3: Answering Question and Linguistic Feedback ---');
        const options = await page.$$('.option-btn');
        assert(options.length === 3, 'Question 1 has 3 options');

        // Question 1 correct answer is index 0 ("En entre el 70% y el 90%...")
        await options[0].click();
        await new Promise(r => setTimeout(r, 300));

        const feedbackVisible = await page.$eval('#quiz-feedback-box', el => el.style.display !== 'none');
        assert(feedbackVisible, 'Feedback box is visible after answering');

        const feedbackText = await page.$eval('#quiz-feedback-box', el => el.innerText);
        assert(feedbackText.includes('¡Correcto!'), 'Feedback indicates ¡Correcto!');

        const linguisticBox = await page.$('.linguistic-focus-box');
        assert(linguisticBox !== null, 'Linguistic and deontic analysis box is displayed');

        const linguisticText = await page.evaluate(el => el.innerText, linguisticBox);
        assert(linguisticText.includes('Análisis Lingüístico') && linguisticText.includes('T11_S01'), 'Linguistic box contains analysis and rule ID T11_S01');

        // 4. Intention-Gated Peek Translation
        console.log('\n--- SUITE 4: Intention-Gated Peek Translation ---');
        const qPeekBtn = await page.$('.quiz-question-es .translation-peek-badge');
        assert(qPeekBtn !== null, 'Question has translation peek badge');

        await qPeekBtn.hover();
        await new Promise(r => setTimeout(r, 350)); // hold > 250ms for telemetry

        const revealedTrans = await page.$eval('#q-trans-box', el => el.innerText);
        assert(revealedTrans.includes('🇷🇺') && revealedTrans.length > 20, `Peek revealed Russian translation: "${revealedTrans.slice(0, 50)}..."`);

        await page.mouse.move(0, 0);
        await new Promise(r => setTimeout(r, 100));

        // 5. Jump to Question 6 (P.A.S.)
        console.log('\n--- SUITE 5: Navigation to Question 6 (P.A.S. Orden de actuación) ---');
        let freshDots = await page.$$('.q-dot-btn');
        await freshDots[5].click(); // index 5 is question 6 (T11_S06)
        await new Promise(r => setTimeout(r, 300));

        const q6Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q6Badge.includes('T11_S06'), `Navigated to Question 6 (statement: "${q6Badge}")`);

        const q6Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q6Text.toLowerCase().includes('orden') || q6Text.toLowerCase().includes('actuación'), 'Question 6 tests chronological order P.A.S.');

        // 6. Jump to Question 8 (Chaleco reflectante)
        console.log('\n--- SUITE 6: Navigation to Question 8 (Chaleco reflectante) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[7].click(); // index 7 is question 8 (T11_S08)
        await new Promise(r => setTimeout(r, 300));

        const q8Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q8Badge.includes('T11_S08'), `Navigated to Question 8 (statement: "${q8Badge}")`);

        const q8Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q8Text.toLowerCase().includes('chaleco') || q8Text.toLowerCase().includes('carretera'), 'Question 8 tests reflective vest before exiting');

        // 7. Jump to Question 10 (Teléfono 112)
        console.log('\n--- SUITE 7: Navigation to Question 10 (Teléfono 112) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[9].click(); // index 9 is question 10 (T11_S10)
        await new Promise(r => setTimeout(r, 300));

        const q10Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q10Badge.includes('T11_S10'), `Navigated to Question 10 (statement: "${q10Badge}")`);

        const q10Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q10Text.includes('112'), 'Question 10 tests emergency number 112');

        // 8. Jump to Question 12 (NO mover heridos salvo incendio/explosión)
        console.log('\n--- SUITE 8: Navigation to Question 12 (NO mover heridos) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[11].click(); // index 11 is question 12 (T11_S12)
        await new Promise(r => setTimeout(r, 300));

        const q12Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q12Badge.includes('T11_S12'), `Navigated to Question 12 (statement: "${q12Badge}")`);

        const q12Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q12Text.toLowerCase().includes('mover') || q12Text.toLowerCase().includes('sacar'), 'Question 12 tests prohibition of moving victims');

        // 9. Jump to Question 13 (NO quitar casco a motorista)
        console.log('\n--- SUITE 9: Navigation to Question 13 (NO quitar casco) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[12].click(); // index 12 is question 13 (T11_S13)
        await new Promise(r => setTimeout(r, 300));

        const q13Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q13Badge.includes('T11_S13'), `Navigated to Question 13 (statement: "${q13Badge}")`);

        const q13Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q13Text.toLowerCase().includes('casco') || q13Text.toLowerCase().includes('motorista'), 'Question 13 tests prohibition of helmet removal');

        // 10. Jump to Question 14 (NO dar agua ni comida)
        console.log('\n--- SUITE 10: Navigation to Question 14 (NO dar agua) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[13].click(); // index 13 is question 14 (T11_S14)
        await new Promise(r => setTimeout(r, 300));

        const q14Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q14Badge.includes('T11_S14'), `Navigated to Question 14 (statement: "${q14Badge}")`);

        const q14Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q14Text.toLowerCase().includes('agua') || q14Text.toLowerCase().includes('beber'), 'Question 14 tests prohibition of giving water');

        // 11. Jump to Question 18 (Maniobra frente-mentón)
        console.log('\n--- SUITE 11: Navigation to Question 18 (Maniobra frente-mentón) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[17].click(); // index 17 is question 18 (T11_S18)
        await new Promise(r => setTimeout(r, 300));

        const q18Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q18Badge.includes('T11_S18'), `Navigated to Question 18 (statement: "${q18Badge}")`);

        const q18Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q18Text.toLowerCase().includes('frente-mentón') || q18Text.toLowerCase().includes('vía aérea'), 'Question 18 tests airway clearance');

        // 12. Jump to Question 20 (Posición Lateral de Seguridad PLS)
        console.log('\n--- SUITE 12: Navigation to Question 20 (PLS) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[19].click(); // index 19 is question 20 (T11_S20)
        await new Promise(r => setTimeout(r, 300));

        const q20Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q20Badge.includes('T11_S20'), `Navigated to Question 20 (statement: "${q20Badge}")`);

        const q20Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q20Text.toLowerCase().includes('lateral de seguridad') || q20Text.toLowerCase().includes('inconsciente'), 'Question 20 tests recovery position PLS');

        // 13. Jump to Question 21 (RCP 30:2)
        console.log('\n--- SUITE 13: Navigation to Question 21 (RCP 30:2) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[20].click(); // index 20 is question 21 (T11_S21)
        await new Promise(r => setTimeout(r, 300));

        const q21Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q21Badge.includes('T11_S21'), `Navigated to Question 21 (statement: "${q21Badge}")`);

        const q21Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q21Text.toLowerCase().includes('compresiones') || q21Text.toLowerCase().includes('insuflaciones'), 'Question 21 tests CPR protocol 30:2');

        // 14. Jump to Question 25 (Presión directa sobre herida)
        console.log('\n--- SUITE 14: Navigation to Question 25 (Presión directa en hemorragias) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[24].click(); // index 24 is question 25 (T11_S25)
        await new Promise(r => setTimeout(r, 300));

        const q25Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q25Badge.includes('T11_S25'), `Navigated to Question 25 (statement: "${q25Badge}")`);

        const q25Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q25Text.toLowerCase().includes('sangra') || q25Text.toLowerCase().includes('presión'), 'Question 25 tests direct pressure on bleeding');

        // 15. Jump to Question 26 (Torniquete: último recurso)
        console.log('\n--- SUITE 15: Navigation to Question 26 (Torniquete: último recurso) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[25].click(); // index 25 is question 26 (T11_S26)
        await new Promise(r => setTimeout(r, 300));

        const q26Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q26Badge.includes('T11_S26'), `Navigated to Question 26 (statement: "${q26Badge}")`);

        const q26Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q26Text.toLowerCase().includes('torniquete'), 'Question 26 tests tourniquet indication and protocol');

        // 16. Jump to Question 27 (Otorragia: NO taponar)
        console.log('\n--- SUITE 16: Navigation to Question 27 (Otorragia: NO taponar) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[26].click(); // index 26 is question 27 (T11_S27)
        await new Promise(r => setTimeout(r, 300));

        const q27Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q27Badge.includes('T11_S27'), `Navigated to Question 27 (statement: "${q27Badge}")`);

        const q27Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q27Text.toLowerCase().includes('oído') || q27Text.toLowerCase().includes('sangre'), 'Question 27 tests ear bleeding (otorragia) protocol');

        // 17. Jump to Question 30 (Maniobra de Rautek)
        console.log('\n--- SUITE 17: Navigation to Question 30 (Maniobra de Rautek) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[29].click(); // index 29 is question 30 (T11_S30)
        await new Promise(r => setTimeout(r, 300));

        const q30Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q30Badge.includes('T11_S30'), `Navigated to Question 30 (statement: "${q30Badge}")`);

        const q30Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q30Text.toLowerCase().includes('rautek') || q30Text.toLowerCase().includes('evacuar'), 'Question 30 tests Rautek maneuver');

        // 18. Jump to Question 33 (Botiquín recomendable no obligatorio)
        console.log('\n--- SUITE 18: Navigation to Question 33 (Botiquín no obligatorio en turismos) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[32].click(); // index 32 is question 33 (T11_S33)
        await new Promise(r => setTimeout(r, 300));

        const q33Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q33Badge.includes('T11_S33'), `Navigated to Question 33 (statement: "${q33Badge}")`);

        const q33Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q33Text.toLowerCase().includes('botiquín'), 'Question 33 tests first-aid kit non-mandatory status in passenger cars');

        // 19. Topic Reader Modal Entry Point for Tema 11
        console.log('\n--- SUITE 19: Topic Reader Modal Launch Banner ---');
        await page.click('.tab-btn[data-tab="topics"]');
        await new Promise(r => setTimeout(r, 300));

        await page.evaluate(() => {
            const readBtn = document.querySelector('.topic-footer-read-btn[data-topic-id="11"]');
            const card = readBtn.closest('.topic-card');
            const title = card.querySelector('.topic-title');
            title.click();
        });
        await new Promise(r => setTimeout(r, 300));

        const readerActive = await page.$eval('#reader-modal', el => el.classList.contains('active'));
        assert(readerActive, 'Topic reader modal opened for Tema 11');

        const readerTitle = await page.$eval('#reader-title', el => el.innerText);
        assert(readerTitle.includes('Tema 11'), `Reader title displays Tema 11: "${readerTitle}"`);

        const readerQuizBtn = await page.$('#btn-reader-quiz');
        assert(readerQuizBtn !== null, 'Reader modal contains "Empezar Test" button at the top');

        await readerQuizBtn.click();
        await new Promise(r => setTimeout(r, 400));

        const readerClosed = await page.$eval('#reader-modal', el => !el.classList.contains('active'));
        assert(readerClosed, 'Reader modal automatically closed after starting quiz');

        const inQuizTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(inQuizTab === 'tab-quiz', 'Redirected to Quiz tab from reader modal');

        const screenshotPath = path.join(SCREENSHOTS_DIR, 'tema11_quiz_ui.png');
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`Saved screenshot: tema11_quiz_ui.png`);

        // 20. Telemetry Verification
        console.log('\n--- SUITE 20: Telemetry Verification ---');
        const telemetryEvents = await page.evaluate(() => (window.telemetry && window.telemetry.logs) ? window.telemetry.logs.events : []);
        const topicQuizStartedEvents = telemetryEvents.filter(e => e.eventType === 'topic_quiz_started');
        const quizAnswerEvents = telemetryEvents.filter(e => e.eventType === 'quiz_answer');
        const peekEvents = telemetryEvents.filter(e => e.eventType === 'translation_peek');

        assert(topicQuizStartedEvents.length >= 2, `Logged ${topicQuizStartedEvents.length} topic_quiz_started events`);
        assert(quizAnswerEvents.length >= 1, `Logged ${quizAnswerEvents.length} quiz_answer events with statement tracking`);
        assert(peekEvents.length >= 1, `Logged ${peekEvents.length} translation_peek events`);

        console.log('\n====================================================');
        console.log(`TEMA 11 QUIZ TESTS: ${passedCount} PASSED | ${failedCount} FAILED`);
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
