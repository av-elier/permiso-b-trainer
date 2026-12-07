/**
 * End-to-End Test for Topic Quiz Feature (Tema 13: Técnicas de conducción eficiente y preventiva)
 * Tests:
 * 1. Topic 13 Card UI has the "Sprint 10" button & the "Lección" footer button.
 * 2. Opening the "Lección" reader and pressing "Comenzar Test Completo" starts the full Topic Quiz Mode for Tema 13.
 * 3. 38 question navigation dots are rendered and first question statement is T13_S01.
 * 4. Answering question displays ¡Correcto! and .linguistic-focus-box with deontic breakdown.
 * 5. Intention-gated peek translation displays Russian on hover/hold.
 * 6. Navigation to:
 *    - Question 2 (Mirar a lo lejos 15 a 20 segundos)
 *    - Question 3 (Retrovisores en ciudad cada 5 a 10 segundos)
 *    - Question 4 (Barrido visual de izquierda a derecha)
 *    - Question 5 (Efecto túnel)
 *    - Question 6 (Principio de desconfianza y vía de escape)
 *    - Question 8 (Pie sobre el freno ante usuarios vulnerables)
 *    - Question 10 (Regla de los dos segundos)
 *    - Question 11 (Distancia en mojado 3 o 4 segundos)
 *    - Question 12 (Vehículo pegado detrás: aumentar distancia delantera)
 *    - Question 13 (Ver ruedas traseras apoyadas en detención)
 *    - Question 15 (Colchón de seguridad)
 *    - Question 18 (Ahorro del 15% al 20% en conducción eficiente)
 *    - Question 19 (Arrancar sin pisar el acelerador)
 *    - Question 21 (Primera velocidad: 2 segundos o 6 metros)
 *    - Question 22 (Marchas largas a bajas revoluciones)
 *    - Question 23 (Gasolina: cambio entre 2.000 y 2.500 rpm)
 *    - Question 24 (Diésel: cambio entre 1.500 y 2.000 rpm)
 *    - Question 25 (Consumo cero 0,0 l/100 km en retención)
 *    - Question 26 (Peligro de bajar en punto muerto)
 *    - Question 28 (Apagar motor en detenciones de más de 60 segundos)
 *    - Question 30 (Aire acondicionado: consumo 5% al 20%)
 *    - Question 31 (Autopista: ventanillas cerradas con aire acondicionado)
 *    - Question 32 (Baca vacía: aumento del 10% al 25%)
 *    - Question 35 (Responsabilidad legal exclusiva del conductor con ADAS)
 *    - Question 36 (Frenado autónomo de emergencia AEB)
 *    - Question 37 (Asistente inteligente de velocidad ISA)
 *    - Question 38 (Detector de fatiga: taza de café).
 * 7. Topic Reader modal for Tema 13 contains "Empezar Test" launch banner and closes on click.
 * 8. Telemetry events logged (topic_quiz_started, quiz_answer, translation_peek).
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8103;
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
    console.log('  TESTING TOPIC 13 QUIZ FEATURE & INTEGRATION       ');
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

        // 1. Check Topic 13 Card on Topics Tab
        console.log('\n--- SUITE 1: Topic 13 Card Entry Points ---');
        const cards = await page.$$('.topic-card');
        assert(cards.length === 14, `Rendered 14 topic cards (found ${cards.length})`);

        const sprintBtnT13 = await page.$('.topic-sprint-quick-btn[data-topic-id="13"]');
        assert(sprintBtnT13 !== null, 'Tema 13 card contains the ⚡ Sprint 10 button');

        const sprintBtnText = await page.evaluate(el => el.innerText, sprintBtnT13);
        assert(sprintBtnText.includes('Sprint 10'), `Sprint button shows: "${sprintBtnText}"`);

        const readBtnT13 = await page.$('.topic-footer-read-btn[data-topic-id="13"]');
        assert(readBtnT13 !== null, 'Tema 13 card footer contains the 📖 Lección button');

        // 2. Launch Topic Quiz Mode for Tema 13
        console.log('\n--- SUITE 2: Launch Topic Quiz Mode for Tema 13 ---');
        await readBtnT13.click();
        await page.waitForSelector('#reader-modal.active', { timeout: 4000 });
        await page.click('#btn-reader-quiz');
        await new Promise(r => setTimeout(r, 400));

        const activeTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(activeTab === 'tab-quiz', 'Switched to tab-quiz');

        const modeBadgeText = await page.$eval('.qmh-badge', el => el.innerText);
        assert(modeBadgeText.includes('Tema 13'), `Mode header indicates Tema 13: "${modeBadgeText}"`);

        const dots = await page.$$('.q-dot-btn');
        assert(dots.length === 38, `Exactly 38 question navigation dots rendered (found: ${dots.length})`);

        const q1StatementBadge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q1StatementBadge.includes('T13_S01'), `First question has statement badge: "${q1StatementBadge}"`);

        const q1Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q1Text.toLowerCase().includes('conducción preventiva') || q1Text.toLowerCase().includes('objetivo'), `Question 1 text matches Statement 1: "${q1Text.slice(0, 60)}..."`);

        // 3. Answering Question 1 and Linguistic Feedback
        console.log('\n--- SUITE 3: Answering Question and Linguistic Feedback ---');
        const options = await page.$$('.option-btn');
        assert(options.length === 3, 'Question 1 has 3 options');

        // Question 1 correct answer is index 0 ("Anticipar con tiempo suficiente...")
        await options[0].click();
        await new Promise(r => setTimeout(r, 300));

        const feedbackVisible = await page.$eval('#quiz-feedback-box', el => el.style.display !== 'none');
        assert(feedbackVisible, 'Feedback box is visible after answering');

        const feedbackText = await page.$eval('#quiz-feedback-box', el => el.innerText);
        assert(feedbackText.includes('¡Correcto!'), 'Feedback indicates ¡Correcto!');

        const linguisticBox = await page.$('.linguistic-focus-box');
        assert(linguisticBox !== null, 'Linguistic and deontic analysis box is displayed');

        const linguisticText = await page.evaluate(el => el.innerText, linguisticBox);
        assert(linguisticText.includes('Análisis Lingüístico') && linguisticText.includes('T13_S01'), 'Linguistic box contains analysis and rule ID T13_S01');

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

        // 5. Jump to Question 2 (Mirar a lo lejos 15 a 20 s)
        console.log('\n--- SUITE 5: Navigation to Question 2 (Mirar a lo lejos) ---');
        let freshDots = await page.$$('.q-dot-btn');
        await freshDots[1].click(); // index 1 is question 2 (T13_S02)
        await new Promise(r => setTimeout(r, 300));

        const q2Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q2Badge.includes('T13_S02'), `Navigated to Question 2 (statement: "${q2Badge}")`);

        const q2Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q2Text.toLowerCase().includes('mirada') || q2Text.toLowerCase().includes('visión'), 'Question 2 tests far vision technique');

        // 6. Jump to Question 3 (Retrovisores en ciudad 5 a 10 s)
        console.log('\n--- SUITE 6: Navigation to Question 3 (Retrovisores en ciudad) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[2].click(); // index 2 is question 3 (T13_S03)
        await new Promise(r => setTimeout(r, 300));

        const q3Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q3Badge.includes('T13_S03'), `Navigated to Question 3 (statement: "${q3Badge}")`);

        const q3Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q3Text.toLowerCase().includes('retrovisores') || q3Text.toLowerCase().includes('frecuencia'), 'Question 3 tests mirror check frequency in town');

        // 7. Jump to Question 4 (Barrido visual de izquierda a derecha)
        console.log('\n--- SUITE 7: Navigation to Question 4 (Barrido visual) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[3].click(); // index 3 is question 4 (T13_S04)
        await new Promise(r => setTimeout(r, 300));

        const q4Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q4Badge.includes('T13_S04'), `Navigated to Question 4 (statement: "${q4Badge}")`);

        const q4Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q4Text.toLowerCase().includes('barrido visual') || q4Text.toLowerCase().includes('intersección'), 'Question 4 tests visual sweep before intersections');

        // 8. Jump to Question 5 (Efecto túnel)
        console.log('\n--- SUITE 8: Navigation to Question 5 (Efecto túnel) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[4].click(); // index 4 is question 5 (T13_S05)
        await new Promise(r => setTimeout(r, 300));

        const q5Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q5Badge.includes('T13_S05'), `Navigated to Question 5 (statement: "${q5Badge}")`);

        const q5Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q5Text.toLowerCase().includes('efecto túnel') || q5Text.toLowerCase().includes('perceptivo'), 'Question 5 tests tunnel effect');

        // 9. Jump to Question 6 (Principio de desconfianza)
        console.log('\n--- SUITE 9: Navigation to Question 6 (Principio de desconfianza) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[5].click(); // index 5 is question 6 (T13_S06)
        await new Promise(r => setTimeout(r, 300));

        const q6Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q6Badge.includes('T13_S06'), `Navigated to Question 6 (statement: "${q6Badge}")`);

        const q6Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q6Text.toLowerCase().includes('desconfianza') || q6Text.toLowerCase().includes('anticipación'), 'Question 6 tests distrust principle and escape path');

        // 10. Jump to Question 8 (Pie sobre el pedal de freno)
        console.log('\n--- SUITE 10: Navigation to Question 8 (Pie sobre el freno) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[7].click(); // index 7 is question 8 (T13_S08)
        await new Promise(r => setTimeout(r, 300));

        const q8Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q8Badge.includes('T13_S08'), `Navigated to Question 8 (statement: "${q8Badge}")`);

        const q8Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q8Text.toLowerCase().includes('niños') || q8Text.toLowerCase().includes('pedal de freno'), 'Question 8 tests foot hovering over brake pedal');

        // 11. Jump to Question 10 (Regla de los 2 segundos)
        console.log('\n--- SUITE 11: Navigation to Question 10 (Regla de los 2 segundos) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[9].click(); // index 9 is question 10 (T13_S10)
        await new Promise(r => setTimeout(r, 300));

        const q10Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q10Badge.includes('T13_S10'), `Navigated to Question 10 (statement: "${q10Badge}")`);

        const q10Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q10Text.toLowerCase().includes('dos segundos') || q10Text.toLowerCase().includes('distancia frontal'), 'Question 10 tests two-second rule');

        // 12. Jump to Question 11 (Distancia en mojado 3 o 4 segundos)
        console.log('\n--- SUITE 12: Navigation to Question 11 (Distancia en mojado) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[10].click(); // index 10 is question 11 (T13_S11)
        await new Promise(r => setTimeout(r, 300));

        const q11Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q11Badge.includes('T13_S11'), `Navigated to Question 11 (statement: "${q11Badge}")`);

        const q11Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q11Text.toLowerCase().includes('llover') || q11Text.toLowerCase().includes('mojado'), 'Question 11 tests distance increase in rain');

        // 13. Jump to Question 12 (Vehículo pegado detrás)
        console.log('\n--- SUITE 13: Navigation to Question 12 (Vehículo pegado detrás) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[11].click(); // index 11 is question 12 (T13_S12)
        await new Promise(r => setTimeout(r, 300));

        const q12Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q12Badge.includes('T13_S12'), `Navigated to Question 12 (statement: "${q12Badge}")`);

        const q12Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q12Text.toLowerCase().includes('pegado') || q12Text.toLowerCase().includes('trasera'), 'Question 12 tests tailgating management');

        // 14. Jump to Question 13 (Ver ruedas traseras apoyadas)
        console.log('\n--- SUITE 14: Navigation to Question 13 (Ruedas traseras apoyadas) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[12].click(); // index 12 is question 13 (T13_S13)
        await new Promise(r => setTimeout(r, 300));

        const q13Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q13Badge.includes('T13_S13'), `Navigated to Question 13 (statement: "${q13Badge}")`);

        const q13Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q13Text.toLowerCase().includes('ruedas traseras') || q13Text.toLowerCase().includes('semáforo'), 'Question 13 tests rear wheels visual cue in stops');

        // 15. Jump to Question 15 (Colchón de seguridad)
        console.log('\n--- SUITE 15: Navigation to Question 15 (Colchón de seguridad) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[14].click(); // index 14 is question 15 (T13_S15)
        await new Promise(r => setTimeout(r, 300));

        const q15Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q15Badge.includes('T13_S15'), `Navigated to Question 15 (statement: "${q15Badge}")`);

        const q15Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q15Text.toLowerCase().includes('colchón') || q15Text.toLowerCase().includes('seguridad'), 'Question 15 tests space cushion around car');

        // 16. Jump to Question 18 (Ahorro 15% a 20%)
        console.log('\n--- SUITE 16: Navigation to Question 18 (Ahorro de combustible 15-20%) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[17].click(); // index 17 is question 18 (T13_S18)
        await new Promise(r => setTimeout(r, 300));

        const q18Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q18Badge.includes('T13_S18'), `Navigated to Question 18 (statement: "${q18Badge}")`);

        const q18Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q18Text.toLowerCase().includes('ventajas') || q18Text.toLowerCase().includes('eficiente'), 'Question 18 tests efficient driving savings percentage');

        // 17. Jump to Question 19 (Arranque sin pisar acelerador)
        console.log('\n--- SUITE 17: Navigation to Question 19 (Arranque sin acelerador) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[18].click(); // index 18 is question 19 (T13_S19)
        await new Promise(r => setTimeout(r, 300));

        const q19Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q19Badge.includes('T13_S19'), `Navigated to Question 19 (statement: "${q19Badge}")`);

        const q19Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q19Text.toLowerCase().includes('arrancar') || q19Text.toLowerCase().includes('inyección'), 'Question 19 tests starting without accelerator');

        // 18. Jump to Question 21 (Primera marcha: 2 segundos o 6 metros)
        console.log('\n--- SUITE 18: Navigation to Question 21 (Primera marcha) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[20].click(); // index 20 is question 21 (T13_S21)
        await new Promise(r => setTimeout(r, 300));

        const q21Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q21Badge.includes('T13_S21'), `Navigated to Question 21 (statement: "${q21Badge}")`);

        const q21Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q21Text.toLowerCase().includes('primera') || q21Text.toLowerCase().includes('distancia'), 'Question 21 tests 1st gear duration');

        // 19. Jump to Question 22 (Marchas largas a bajas rpm)
        console.log('\n--- SUITE 19: Navigation to Question 22 (Marchas largas) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[21].click(); // index 21 is question 22 (T13_S22)
        await new Promise(r => setTimeout(r, 300));

        const q22Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q22Badge.includes('T13_S22'), `Navigated to Question 22 (statement: "${q22Badge}")`);

        const q22Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q22Text.toLowerCase().includes('marchas') || q22Text.toLowerCase().includes('cambio'), 'Question 22 tests higher gears low revs rule');

        // 20. Jump to Question 23 (Gasolina: 2.000 a 2.500 rpm)
        console.log('\n--- SUITE 20: Navigation to Question 23 (Gasolina 2.000-2.500 rpm) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[22].click(); // index 22 is question 23 (T13_S23)
        await new Promise(r => setTimeout(r, 300));

        const q23Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q23Badge.includes('T13_S23'), `Navigated to Question 23 (statement: "${q23Badge}")`);

        const q23Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q23Text.toLowerCase().includes('gasolina'), 'Question 23 tests petrol engine shift points');

        // 21. Jump to Question 24 (Diésel: 1.500 a 2.000 rpm)
        console.log('\n--- SUITE 21: Navigation to Question 24 (Diésel 1.500-2.000 rpm) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[23].click(); // index 23 is question 24 (T13_S24)
        await new Promise(r => setTimeout(r, 300));

        const q24Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q24Badge.includes('T13_S24'), `Navigated to Question 24 (statement: "${q24Badge}")`);

        const q24Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q24Text.toLowerCase().includes('diésel'), 'Question 24 tests diesel engine shift points');

        // 22. Jump to Question 25 (Consumo 0,0 l/100km en retención)
        console.log('\n--- SUITE 22: Navigation to Question 25 (Consumo 0,0 en retención) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[24].click(); // index 24 is question 25 (T13_S25)
        await new Promise(r => setTimeout(r, 300));

        const q25Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q25Badge.includes('T13_S25'), `Navigated to Question 25 (statement: "${q25Badge}")`);

        const q25Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q25Text.toLowerCase().includes('combustible') || q25Text.toLowerCase().includes('consume'), 'Question 25 tests zero fuel consumption on over-run');

        // 23. Jump to Question 26 (Peligro de bajar en punto muerto)
        console.log('\n--- SUITE 23: Navigation to Question 26 (Punto muerto en bajada) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[25].click(); // index 25 is question 26 (T13_S26)
        await new Promise(r => setTimeout(r, 300));

        const q26Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q26Badge.includes('T13_S26'), `Navigated to Question 26 (statement: "${q26Badge}")`);

        const q26Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q26Text.toLowerCase().includes('punto muerto') || q26Text.toLowerCase().includes('pendiente'), 'Question 26 tests danger of neutral gear on descents');

        // 24. Jump to Question 28 (Apagar motor > 60 segundos)
        console.log('\n--- SUITE 24: Navigation to Question 28 (Apagar motor > 60 s) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[27].click(); // index 27 is question 28 (T13_S28)
        await new Promise(r => setTimeout(r, 300));

        const q28Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q28Badge.includes('T13_S28'), `Navigated to Question 28 (statement: "${q28Badge}")`);

        const q28Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q28Text.toLowerCase().includes('apagar') || q28Text.toLowerCase().includes('detención'), 'Question 28 tests engine shutoff for stops over 60s');

        // 25. Jump to Question 30 (Aire acondicionado: 5% a 20%)
        console.log('\n--- SUITE 25: Navigation to Question 30 (Aire acondicionado consumo) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[29].click(); // index 29 is question 30 (T13_S30)
        await new Promise(r => setTimeout(r, 300));

        const q30Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q30Badge.includes('T13_S30'), `Navigated to Question 30 (statement: "${q30Badge}")`);

        const q30Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q30Text.toLowerCase().includes('aire acondicionado') || q30Text.toLowerCase().includes('climatizador'), 'Question 30 tests AC fuel consumption');

        // 26. Jump to Question 31 (Autopista: ventanillas cerradas con aire)
        console.log('\n--- SUITE 26: Navigation to Question 31 (Autopista ventanillas) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[30].click(); // index 30 is question 31 (T13_S31)
        await new Promise(r => setTimeout(r, 300));

        const q31Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q31Badge.includes('T13_S31'), `Navigated to Question 31 (statement: "${q31Badge}")`);

        const q31Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q31Text.toLowerCase().includes('ventanillas') || q31Text.toLowerCase().includes('120 km/h'), 'Question 31 tests AC vs open windows at high speed');

        // 27. Jump to Question 32 (Baca vacía: aumento 10% a 25%)
        console.log('\n--- SUITE 27: Navigation to Question 32 (Baca vacía) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[31].click(); // index 31 is question 32 (T13_S32)
        await new Promise(r => setTimeout(r, 300));

        const q32Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q32Badge.includes('T13_S32'), `Navigated to Question 32 (statement: "${q32Badge}")`);

        const q32Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q32Text.toLowerCase().includes('baca') || q32Text.toLowerCase().includes('portaequipajes'), 'Question 32 tests roof rack fuel consumption');

        // 28. Jump to Question 35 (Responsabilidad legal del conductor ante ADAS)
        console.log('\n--- SUITE 28: Navigation to Question 35 (Responsabilidad ADAS) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[34].click(); // index 34 is question 35 (T13_S35)
        await new Promise(r => setTimeout(r, 300));

        const q35Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q35Badge.includes('T13_S35'), `Navigated to Question 35 (statement: "${q35Badge}")`);

        const q35Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q35Text.toLowerCase().includes('responsabilidad') || q35Text.toLowerCase().includes('adas'), 'Question 35 tests driver sole legal liability with ADAS');

        // 29. Jump to Question 36 (Frenado autónomo AEB)
        console.log('\n--- SUITE 29: Navigation to Question 36 (Frenado autónomo AEB) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[35].click(); // index 35 is question 36 (T13_S36)
        await new Promise(r => setTimeout(r, 300));

        const q36Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q36Badge.includes('T13_S36'), `Navigated to Question 36 (statement: "${q36Badge}")`);

        const q36Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q36Text.toLowerCase().includes('aeb') || q36Text.toLowerCase().includes('frenado autónomo'), 'Question 36 tests autonomous emergency braking AEB');

        // 30. Jump to Question 37 (Asistente inteligente de velocidad ISA)
        console.log('\n--- SUITE 30: Navigation to Question 37 (Asistente ISA) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[36].click(); // index 36 is question 37 (T13_S37)
        await new Promise(r => setTimeout(r, 300));

        const q37Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q37Badge.includes('T13_S37'), `Navigated to Question 37 (statement: "${q37Badge}")`);

        const q37Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q37Text.toLowerCase().includes('isa') || q37Text.toLowerCase().includes('velocidad'), 'Question 37 tests intelligent speed assistance ISA');

        // 31. Jump to Question 38 (Detector de fatiga: taza de café)
        console.log('\n--- SUITE 31: Navigation to Question 38 (Detector de fatiga) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[37].click(); // index 37 is question 38 (T13_S38)
        await new Promise(r => setTimeout(r, 300));

        const q38Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q38Badge.includes('T13_S38'), `Navigated to Question 38 (statement: "${q38Badge}")`);

        const q38Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q38Text.toLowerCase().includes('fatiga') || q38Text.toLowerCase().includes('somnolencia') || q38Text.toLowerCase().includes('café'), 'Question 38 tests fatigue detector coffee cup icon');

        // 32. Topic Reader Modal Entry Point for Tema 13
        console.log('\n--- SUITE 32: Topic Reader Modal Launch Banner ---');
        await page.click('.tab-btn[data-tab="topics"]');
        await new Promise(r => setTimeout(r, 300));

        await page.evaluate(() => {
            const readBtn = document.querySelector('.topic-footer-read-btn[data-topic-id="13"]');
            const card = readBtn.closest('.topic-card');
            const title = card.querySelector('.topic-title');
            title.click();
        });
        await new Promise(r => setTimeout(r, 300));

        const readerActive = await page.$eval('#reader-modal', el => el.classList.contains('active'));
        assert(readerActive, 'Topic reader modal opened for Tema 13');

        const readerTitle = await page.$eval('#reader-title', el => el.innerText);
        assert(readerTitle.includes('Tema 13'), `Reader title displays Tema 13: "${readerTitle}"`);

        const readerQuizBtn = await page.$('#btn-reader-quiz');
        assert(readerQuizBtn !== null, 'Reader modal contains "Empezar Test" button at the top');

        await readerQuizBtn.click();
        await new Promise(r => setTimeout(r, 400));

        const readerClosed = await page.$eval('#reader-modal', el => !el.classList.contains('active'));
        assert(readerClosed, 'Reader modal automatically closed after starting quiz');

        const inQuizTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(inQuizTab === 'tab-quiz', 'Redirected to Quiz tab from reader modal');

        const screenshotPath = path.join(SCREENSHOTS_DIR, 'tema13_quiz_ui.png');
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`Saved screenshot: tema13_quiz_ui.png`);

        // 33. Telemetry Verification
        console.log('\n--- SUITE 33: Telemetry Verification ---');
        const telemetryEvents = await page.evaluate(() => (window.telemetry && window.telemetry.logs) ? window.telemetry.logs.events : []);
        const topicQuizStartedEvents = telemetryEvents.filter(e => e.eventType === 'topic_quiz_started');
        const quizAnswerEvents = telemetryEvents.filter(e => e.eventType === 'quiz_answer');
        const peekEvents = telemetryEvents.filter(e => e.eventType === 'translation_peek');

        assert(topicQuizStartedEvents.length >= 2, `Logged ${topicQuizStartedEvents.length} topic_quiz_started events`);
        assert(quizAnswerEvents.length >= 1, `Logged ${quizAnswerEvents.length} quiz_answer events with statement tracking`);
        assert(peekEvents.length >= 1, `Logged ${peekEvents.length} translation_peek events`);

        console.log('\n====================================================');
        console.log(`TEMA 13 QUIZ TESTS: ${passedCount} PASSED | ${failedCount} FAILED`);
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
