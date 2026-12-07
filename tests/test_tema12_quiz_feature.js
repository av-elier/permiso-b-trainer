/**
 * End-to-End Test for Topic Quiz Feature (Tema 12: Mecánica básica y mantenimiento del vehículo)
 * Tests:
 * 1. Topic 12 Card UI has the "Sprint 10" button & the "Lección" footer button.
 * 2. Opening the "Lección" reader and pressing "Comenzar Test Completo" starts the full Topic Quiz Mode for Tema 12.
 * 3. 38 question navigation dots are rendered and first question statement is T12_S01.
 * 4. Answering question displays ¡Correcto! and .linguistic-focus-box with deontic breakdown.
 * 5. Intention-gated peek translation displays Russian on hover/hold.
 * 6. Navigation to:
 *    - Question 2 (Comprobación en terreno horizontal y en frío)
 *    - Question 4 (Testigo de aceitera roja: parar de inmediato)
 *    - Question 7 (Vaso de expansión: prohibido abrir en caliente)
 *    - Question 10 (Freno de servicio: cuatro ruedas simultáneamente)
 *    - Question 13 (Líquido de frenos: desgaste de pastillas o fuga)
 *    - Question 14 (Líquido de frenos: higroscópico)
 *    - Question 15 (Pedal esponjoso: aire en el circuito)
 *    - Question 16 (Efecto fading por sobrecalentamiento)
 *    - Question 17 (ABS: evita bloqueo y mantiene control direccional)
 *    - Question 18 (ABS: pedal vibra y pisar a fondo)
 *    - Question 19 (Profundidad mínima legal de 1,6 mm)
 *    - Question 20 (Testigos TWI enrasados)
 *    - Question 23 (Presión siempre en frío)
 *    - Question 24 (Nunca desinflar rueda caliente)
 *    - Question 25 (Presión baja: desgaste en bordes/hombros)
 *    - Question 26 (Presión alta: desgaste en el centro)
 *    - Question 28 (Rueda de galleta: máx 80 km/h)
 *    - Question 31 (Cadenas al menos en ruedas motrices)
 *    - Question 34 (Batería: agua destilada, nunca ácido)
 *    - Question 36 (Humo azulado: quema aceite)
 *    - Question 37 (Humo negro: filtro de aire sucio)
 *    - Question 38 (Amortiguadores: distancia hasta 50% mayor y desgaste a parches).
 * 7. Topic Reader modal for Tema 12 contains "Empezar Test" launch banner and closes on click.
 * 8. Telemetry events logged (topic_quiz_started, quiz_answer, translation_peek).
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8102;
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
    console.log('  TESTING TOPIC 12 QUIZ FEATURE & INTEGRATION       ');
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

        // 1. Check Topic 12 Card on Topics Tab
        console.log('\n--- SUITE 1: Topic 12 Card Entry Points ---');
        const cards = await page.$$('.topic-card');
        assert(cards.length === 14, `Rendered 14 topic cards (found ${cards.length})`);

        const sprintBtnT12 = await page.$('.topic-sprint-quick-btn[data-topic-id="12"]');
        assert(sprintBtnT12 !== null, 'Tema 12 card contains the ⚡ Sprint 10 button');

        const sprintBtnText = await page.evaluate(el => el.innerText, sprintBtnT12);
        assert(sprintBtnText.includes('Sprint 10'), `Sprint button shows: "${sprintBtnText}"`);

        const readBtnT12 = await page.$('.topic-footer-read-btn[data-topic-id="12"]');
        assert(readBtnT12 !== null, 'Tema 12 card footer contains the 📖 Lección button');

        // 2. Launch Topic Quiz Mode for Tema 12
        console.log('\n--- SUITE 2: Launch Topic Quiz Mode for Tema 12 ---');
        await readBtnT12.click();
        await page.waitForSelector('#reader-modal.active', { timeout: 4000 });
        await page.click('#btn-reader-quiz');
        await new Promise(r => setTimeout(r, 400));

        const activeTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(activeTab === 'tab-quiz', 'Switched to tab-quiz');

        const modeBadgeText = await page.$eval('.qmh-badge', el => el.innerText);
        assert(modeBadgeText.includes('Tema 12'), `Mode header indicates Tema 12: "${modeBadgeText}"`);

        const dots = await page.$$('.q-dot-btn');
        assert(dots.length === 38, `Exactly 38 question navigation dots rendered (found: ${dots.length})`);

        const q1StatementBadge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q1StatementBadge.includes('T12_S01'), `First question has statement badge: "${q1StatementBadge}"`);

        const q1Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q1Text.toLowerCase().includes('aceite') || q1Text.toLowerCase().includes('lubricante'), `Question 1 text matches Statement 1: "${q1Text.slice(0, 60)}..."`);

        // 3. Answering Question 1 and Linguistic Feedback
        console.log('\n--- SUITE 3: Answering Question and Linguistic Feedback ---');
        const options = await page.$$('.option-btn');
        assert(options.length === 3, 'Question 1 has 3 options');

        // Question 1 correct answer is index 0 ("Lubricar las piezas metálicas...")
        await options[0].click();
        await new Promise(r => setTimeout(r, 300));

        const feedbackVisible = await page.$eval('#quiz-feedback-box', el => el.style.display !== 'none');
        assert(feedbackVisible, 'Feedback box is visible after answering');

        const feedbackText = await page.$eval('#quiz-feedback-box', el => el.innerText);
        assert(feedbackText.includes('¡Correcto!'), 'Feedback indicates ¡Correcto!');

        const linguisticBox = await page.$('.linguistic-focus-box');
        assert(linguisticBox !== null, 'Linguistic and deontic analysis box is displayed');

        const linguisticText = await page.evaluate(el => el.innerText, linguisticBox);
        assert(linguisticText.includes('Análisis Lingüístico') && linguisticText.includes('T12_S01'), 'Linguistic box contains analysis and rule ID T12_S01');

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

        // 5. Jump to Question 2 (Comprobación en horizontal y frío)
        console.log('\n--- SUITE 5: Navigation to Question 2 (Comprobación nivel aceite) ---');
        let freshDots = await page.$$('.q-dot-btn');
        await freshDots[1].click(); // index 1 is question 2 (T12_S02)
        await new Promise(r => setTimeout(r, 300));

        const q2Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q2Badge.includes('T12_S02'), `Navigated to Question 2 (statement: "${q2Badge}")`);

        const q2Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q2Text.toLowerCase().includes('horizontal') || q2Text.toLowerCase().includes('varilla') || q2Text.toLowerCase().includes('frío'), 'Question 2 tests horizontal & cold engine oil check');

        // 6. Jump to Question 4 (Testigo aceitera roja: parar de inmediato)
        console.log('\n--- SUITE 6: Navigation to Question 4 (Testigo aceitera roja) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[3].click(); // index 3 is question 4 (T12_S04)
        await new Promise(r => setTimeout(r, 300));

        const q4Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q4Badge.includes('T12_S04'), `Navigated to Question 4 (statement: "${q4Badge}")`);

        const q4Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q4Text.toLowerCase().includes('aceitera') || q4Text.toLowerCase().includes('testigo'), 'Question 4 tests oil pressure warning lamp');

        // 7. Jump to Question 7 (Vaso de expansión: prohibido abrir en caliente)
        console.log('\n--- SUITE 7: Navigation to Question 7 (Vaso de expansión en caliente) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[6].click(); // index 6 is question 7 (T12_S07)
        await new Promise(r => setTimeout(r, 300));

        const q7Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q7Badge.includes('T12_S07'), `Navigated to Question 7 (statement: "${q7Badge}")`);

        const q7Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q7Text.toLowerCase().includes('expansión') || q7Text.toLowerCase().includes('caliente'), 'Question 7 tests ban on opening coolant reservoir hot');

        // 8. Jump to Question 10 (Freno de servicio: cuatro ruedas)
        console.log('\n--- SUITE 8: Navigation to Question 10 (Freno de servicio) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[9].click(); // index 9 is question 10 (T12_S10)
        await new Promise(r => setTimeout(r, 300));

        const q10Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q10Badge.includes('T12_S10'), `Navigated to Question 10 (statement: "${q10Badge}")`);

        const q10Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q10Text.toLowerCase().includes('freno de servicio') || q10Text.toLowerCase().includes('ruedas'), 'Question 10 tests four-wheel service brake action');

        // 9. Jump to Question 13 (Líquido de frenos: desgaste o fuga)
        console.log('\n--- SUITE 9: Navigation to Question 13 (Líquido de frenos descenso) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[12].click(); // index 12 is question 13 (T12_S13)
        await new Promise(r => setTimeout(r, 300));

        const q13Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q13Badge.includes('T12_S13'), `Navigated to Question 13 (statement: "${q13Badge}")`);

        const q13Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q13Text.toLowerCase().includes('líquido de frenos') || q13Text.toLowerCase().includes('desciende'), 'Question 13 tests brake fluid drop cause');

        // 10. Jump to Question 14 (Líquido de frenos: higroscópico)
        console.log('\n--- SUITE 10: Navigation to Question 14 (Líquido de frenos higroscópico) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[13].click(); // index 13 is question 14 (T12_S14)
        await new Promise(r => setTimeout(r, 300));

        const q14Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q14Badge.includes('T12_S14'), `Navigated to Question 14 (statement: "${q14Badge}")`);

        const q14Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q14Text.toLowerCase().includes('dos años') || q14Text.toLowerCase().includes('líquido de frenos'), 'Question 14 tests biennial brake fluid replacement');

        // 11. Jump to Question 15 (Pedal esponjoso: aire en circuito)
        console.log('\n--- SUITE 11: Navigation to Question 15 (Pedal esponjoso) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[14].click(); // index 14 is question 15 (T12_S15)
        await new Promise(r => setTimeout(r, 300));

        const q15Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q15Badge.includes('T12_S15'), `Navigated to Question 15 (statement: "${q15Badge}")`);

        const q15Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q15Text.toLowerCase().includes('esponjoso') || q15Text.toLowerCase().includes('blando'), 'Question 15 tests spongy brake pedal');

        // 12. Jump to Question 16 (Efecto fading)
        console.log('\n--- SUITE 12: Navigation to Question 16 (Efecto fading) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[15].click(); // index 15 is question 16 (T12_S16)
        await new Promise(r => setTimeout(r, 300));

        const q16Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q16Badge.includes('T12_S16'), `Navigated to Question 16 (statement: "${q16Badge}")`);

        const q16Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q16Text.toLowerCase().includes('fading') || q16Text.toLowerCase().includes('sobrecalentamiento'), 'Question 16 tests fading effect on mountain descent');

        // 13. Jump to Question 17 (ABS y control direccional)
        console.log('\n--- SUITE 13: Navigation to Question 17 (ABS) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[16].click(); // index 16 is question 17 (T12_S17)
        await new Promise(r => setTimeout(r, 300));

        const q17Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q17Badge.includes('T12_S17'), `Navigated to Question 17 (statement: "${q17Badge}")`);

        const q17Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q17Text.toLowerCase().includes('abs') || q17Text.toLowerCase().includes('antibloqueo'), 'Question 17 tests ABS steering control');

        // 14. Jump to Question 18 (ABS: vibración en pedal)
        console.log('\n--- SUITE 14: Navigation to Question 18 (ABS vibración) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[17].click(); // index 17 is question 18 (T12_S18)
        await new Promise(r => setTimeout(r, 300));

        const q18Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q18Badge.includes('T12_S18'), `Navigated to Question 18 (statement: "${q18Badge}")`);

        const q18Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q18Text.toLowerCase().includes('vibra') || q18Text.toLowerCase().includes('tiembla'), 'Question 18 tests ABS pedal vibration response');

        // 15. Jump to Question 19 (Profundidad mínima 1,6 mm)
        console.log('\n--- SUITE 15: Navigation to Question 19 (Profundidad mínima 1,6 mm) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[18].click(); // index 18 is question 19 (T12_S19)
        await new Promise(r => setTimeout(r, 300));

        const q19Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q19Badge.includes('T12_S19'), `Navigated to Question 19 (statement: "${q19Badge}")`);

        const q19Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q19Text.toLowerCase().includes('profundidad') || q19Text.toLowerCase().includes('dibujo'), 'Question 19 tests 1.6 mm legal minimum tread');

        // 16. Jump to Question 20 (Testigos TWI)
        console.log('\n--- SUITE 16: Navigation to Question 20 (Testigos TWI) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[19].click(); // index 19 is question 20 (T12_S20)
        await new Promise(r => setTimeout(r, 300));

        const q20Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q20Badge.includes('T12_S20'), `Navigated to Question 20 (statement: "${q20Badge}")`);

        const q20Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q20Text.toLowerCase().includes('límite') || q20Text.toLowerCase().includes('desgaste') || q20Text.toLowerCase().includes('1,6 mm'), 'Question 20 tests wear limit indicators');

        // 17. Jump to Question 23 (Presión en frío)
        console.log('\n--- SUITE 17: Navigation to Question 23 (Presión en frío) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[22].click(); // index 22 is question 23 (T12_S23)
        await new Promise(r => setTimeout(r, 300));

        const q23Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q23Badge.includes('T12_S23'), `Navigated to Question 23 (statement: "${q23Badge}")`);

        const q23Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q23Text.toLowerCase().includes('frío') || q23Text.toLowerCase().includes('presión'), 'Question 23 tests cold tire pressure check');

        // 18. Jump to Question 25 (Presión baja: hombros/bordes)
        console.log('\n--- SUITE 18: Navigation to Question 25 (Presión baja desgaste hombros) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[24].click(); // index 24 is question 25 (T12_S25)
        await new Promise(r => setTimeout(r, 300));

        const q25Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q25Badge.includes('T12_S25'), `Navigated to Question 25 (statement: "${q25Badge}")`);

        const q25Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q25Text.toLowerCase().includes('inferior') || q25Text.toLowerCase().includes('presión'), 'Question 25 tests low pressure shoulder wear');

        // 19. Jump to Question 26 (Presión alta: centro)
        console.log('\n--- SUITE 19: Navigation to Question 26 (Presión alta desgaste centro) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[25].click(); // index 25 is question 26 (T12_S26)
        await new Promise(r => setTimeout(r, 300));

        const q26Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q26Badge.includes('T12_S26'), `Navigated to Question 26 (statement: "${q26Badge}")`);

        const q26Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q26Text.toLowerCase().includes('superior') || q26Text.toLowerCase().includes('presión'), 'Question 26 tests high pressure center wear');

        // 20. Jump to Question 28 (Rueda de galleta: máx 80 km/h)
        console.log('\n--- SUITE 20: Navigation to Question 28 (Rueda de galleta máx 80 km/h) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[27].click(); // index 27 is question 28 (T12_S28)
        await new Promise(r => setTimeout(r, 300));

        const q28Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q28Badge.includes('T12_S28'), `Navigated to Question 28 (statement: "${q28Badge}")`);

        const q28Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q28Text.toLowerCase().includes('galleta') || q28Text.toLowerCase().includes('velocidad'), 'Question 28 tests space saver 80 km/h speed limit');

        // 21. Jump to Question 31 (Cadenas al menos en motrices)
        console.log('\n--- SUITE 21: Navigation to Question 31 (Cadenas en motrices) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[30].click(); // index 30 is question 31 (T12_S31)
        await new Promise(r => setTimeout(r, 300));

        const q31Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q31Badge.includes('T12_S31'), `Navigated to Question 31 (statement: "${q31Badge}")`);

        const q31Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q31Text.toLowerCase().includes('cadenas') || q31Text.toLowerCase().includes('motrices'), 'Question 31 tests snow chains on drive wheels');

        // 22. Jump to Question 34 (Batería: agua destilada, nunca ácido)
        console.log('\n--- SUITE 22: Navigation to Question 34 (Batería agua destilada) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[33].click(); // index 33 is question 34 (T12_S34)
        await new Promise(r => setTimeout(r, 300));

        const q34Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q34Badge.includes('T12_S34'), `Navigated to Question 34 (statement: "${q34Badge}")`);

        const q34Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q34Text.toLowerCase().includes('batería') || q34Text.toLowerCase().includes('electrolito'), 'Question 34 tests battery distilled water only');

        // 23. Jump to Question 36 (Humo azulado: quema aceite)
        console.log('\n--- SUITE 23: Navigation to Question 36 (Humo azulado) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[35].click(); // index 35 is question 36 (T12_S36)
        await new Promise(r => setTimeout(r, 300));

        const q36Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q36Badge.includes('T12_S36'), `Navigated to Question 36 (statement: "${q36Badge}")`);

        const q36Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q36Text.toLowerCase().includes('humo') || q36Text.toLowerCase().includes('azulado'), 'Question 36 tests bluish exhaust smoke');

        // 24. Jump to Question 37 (Humo negro: filtro de aire sucio)
        console.log('\n--- SUITE 24: Navigation to Question 37 (Humo negro) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[36].click(); // index 36 is question 37 (T12_S37)
        await new Promise(r => setTimeout(r, 300));

        const q37Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q37Badge.includes('T12_S37'), `Navigated to Question 37 (statement: "${q37Badge}")`);

        const q37Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q37Text.toLowerCase().includes('humo negro'), 'Question 37 tests black exhaust smoke');

        // 25. Jump to Question 38 (Amortiguadores: 50% distancia y desgaste a parches)
        console.log('\n--- SUITE 25: Navigation to Question 38 (Amortiguadores gastados) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[37].click(); // index 37 is question 38 (T12_S38)
        await new Promise(r => setTimeout(r, 300));

        const q38Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q38Badge.includes('T12_S38'), `Navigated to Question 38 (statement: "${q38Badge}")`);

        const q38Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q38Text.toLowerCase().includes('amortiguadores'), 'Question 38 tests shock absorber effects');

        // 26. Topic Reader Modal Entry Point for Tema 12
        console.log('\n--- SUITE 26: Topic Reader Modal Launch Banner ---');
        await page.click('.tab-btn[data-tab="topics"]');
        await new Promise(r => setTimeout(r, 300));

        await page.evaluate(() => {
            const readBtn = document.querySelector('.topic-footer-read-btn[data-topic-id="12"]');
            const card = readBtn.closest('.topic-card');
            const title = card.querySelector('.topic-title');
            title.click();
        });
        await new Promise(r => setTimeout(r, 300));

        const readerActive = await page.$eval('#reader-modal', el => el.classList.contains('active'));
        assert(readerActive, 'Topic reader modal opened for Tema 12');

        const readerTitle = await page.$eval('#reader-title', el => el.innerText);
        assert(readerTitle.includes('Tema 12'), `Reader title displays Tema 12: "${readerTitle}"`);

        const readerQuizBtn = await page.$('#btn-reader-quiz');
        assert(readerQuizBtn !== null, 'Reader modal contains "Empezar Test" button at the top');

        await readerQuizBtn.click();
        await new Promise(r => setTimeout(r, 400));

        const readerClosed = await page.$eval('#reader-modal', el => !el.classList.contains('active'));
        assert(readerClosed, 'Reader modal automatically closed after starting quiz');

        const inQuizTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(inQuizTab === 'tab-quiz', 'Redirected to Quiz tab from reader modal');

        const screenshotPath = path.join(SCREENSHOTS_DIR, 'tema12_quiz_ui.png');
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`Saved screenshot: tema12_quiz_ui.png`);

        // 27. Telemetry Verification
        console.log('\n--- SUITE 27: Telemetry Verification ---');
        const telemetryEvents = await page.evaluate(() => (window.telemetry && window.telemetry.logs) ? window.telemetry.logs.events : []);
        const topicQuizStartedEvents = telemetryEvents.filter(e => e.eventType === 'topic_quiz_started');
        const quizAnswerEvents = telemetryEvents.filter(e => e.eventType === 'quiz_answer');
        const peekEvents = telemetryEvents.filter(e => e.eventType === 'translation_peek');

        assert(topicQuizStartedEvents.length >= 2, `Logged ${topicQuizStartedEvents.length} topic_quiz_started events`);
        assert(quizAnswerEvents.length >= 1, `Logged ${quizAnswerEvents.length} quiz_answer events with statement tracking`);
        assert(peekEvents.length >= 1, `Logged ${peekEvents.length} translation_peek events`);

        console.log('\n====================================================');
        console.log(`TEMA 12 QUIZ TESTS: ${passedCount} PASSED | ${failedCount} FAILED`);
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
