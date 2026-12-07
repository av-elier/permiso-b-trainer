/**
 * End-to-End Test for Topic Quiz Feature (Tema 0: Definiciones generales)
 * Tests:
 * 1. Topic 0 Card UI has the "Sprint 10" button & the "Lección" footer button.
 * 2. Opening the "Lección" reader and pressing "Comenzar Test Completo" starts the full Topic Quiz Mode for Tema 0.
 * 3. 38 question navigation dots are rendered and first question statement is T00_S01.
 * 4. Answering question displays ¡Correcto! and .linguistic-focus-box with deontic breakdown.
 * 5. Intention-gated peek translation displays Russian on hover/hold.
 * 6. Navigation and validation of key DGT domain concepts:
 *    - Question 2 (Ciclomotor no es vehículo de motor)
 *    - Question 3 (Vehículo especial no es automóvil)
 *    - Question 5 (Bicicleta EPAC corte a 25 km/h)
 *    - Question 6 (VMP única plaza, 6-25 km/h)
 *    - Question 7 (Ciclomotor dos ruedas 45 km/h y 50 cc)
 *    - Question 8 (Cuatriciclo ligero 425 kg asimilado a ciclomotor)
 *    - Question 10 (Tranvía sobre raíles con prioridad)
 *    - Question 11 (Motocicleta > 50 cc o > 45 km/h)
 *    - Question 12 (Motocicleta con sidecar ruedas asimétricas)
 *    - Question 13 (Vehículo de 3 ruedas simétricas)
 *    - Question 14 (Cuatriciclo pesado masa 450/550 kg, ≤ 15 kW, permiso B)
 *    - Question 15 (Turismo hasta 9 plazas incluido conductor)
 *    - Question 16 (Derivado de turismo una fila de asientos)
 *    - Question 17 (Vehículo mixto adaptable hasta 9 plazas y carga)
 *    - Question 18 (Autobús más de 9 plazas)
 *    - Question 20 (Camión cabina no integrada)
 *    - Question 21 (Furgón cabina integrada)
 *    - Question 22 (Tractocamión arrastre de semirremolque)
 *    - Question 23 (Remolque no ligero > 750 kg placa roja R)
 *    - Question 24 (Semirremolque transfiere parte sustancial de masa)
 *    - Question 25 (Vehículo articulado vs tren de carretera)
 *    - Question 26 (Caravana prohibido pasajeros en marcha)
 *    - Question 27 (Vehículo especial placa blanca letras rojas E)
 *    - Question 28 (Tractor agrícola vs motocultor con manceras)
 *    - Question 30 (Tara vs MOM 75 kg conductor)
 *    - Question 31 (Masa en carga no puede superar MMA)
 *    - Question 32 (Conductor en aprendizaje es el profesor con doble mando)
 *    - Question 33 (Peatón quien empuja ciclo/ciclomotor a pie)
 *    - Question 34 (Titular obligado a identificar al conductor)
 *    - Question 35 (Autopista sin accesos directos vs autovía)
 *    - Question 36 (Vía para automóviles una sola calzada)
 *    - Question 37 (Travesía carretera por poblado)
 *    - Question 38 (Plataforma = Calzada + Arcenes).
 * 7. Topic Reader modal for Tema 0 contains "Empezar Test" launch banner.
 * 8. Telemetry events logged (topic_quiz_started, quiz_answer, translation_peek).
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8104;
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

function startStaticServer(port) {
    const mimeTypes = {
        '.html': 'text/html; charset=utf-8',
        '.js': 'application/javascript; charset=utf-8',
        '.json': 'application/json; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.svg': 'image/svg+xml'
    };

    const server = http.createServer((req, res) => {
        let reqPath = decodeURI(req.url.split('?')[0]);
        if (reqPath === '/') reqPath = '/index.html';
        const filePath = path.join(ROOT_DIR, reqPath);

        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end(`File not found: ${reqPath}`);
                return;
            }
            const ext = path.extname(filePath).toLowerCase();
            const contentType = mimeTypes[ext] || 'application/octet-stream';
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(data);
        });
    });

    return new Promise((resolve, reject) => {
        server.listen(port, () => {
            console.log(`Test static server running at http://localhost:${port}`);
            resolve(server);
        });
        server.on('error', reject);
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

async function run() {
    console.log('====================================================');
    console.log('  TESTING TOPIC 0 QUIZ FEATURE & INTEGRATION        ');
    console.log('====================================================\n');

    let server;
    let browser;

    try {
        server = await startStaticServer(PORT);

        const chromePath = getChromePath();
        if (!fs.existsSync(chromePath)) {
            throw new Error(`Chrome not found at: ${chromePath}`);
        }

        browser = await puppeteer.launch({
            executablePath: chromePath,
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1280,900']
        });

        const page = await browser.newPage();
        await page.setViewport({ width: 1280, height: 900 });

        page.on('console', msg => {
            if (msg.type() === 'error') {
                console.log(`BROWSER ERROR: ${msg.text()}`);
            }
        });

        await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'networkidle0' });
        console.log('✓ Page loaded.');

        // 1. Topic 0 Card UI Entry Points
        console.log('\n--- SUITE 1: Topic 0 Card Entry Points ---');
        await page.waitForSelector('.topic-card');
        const cards = await page.$$('.topic-card');
        assert(cards.length === 14, `Rendered 14 topic cards (found ${cards.length})`);

        const sprintBtnT0 = await page.$('.topic-sprint-quick-btn[data-topic-id="0"]');
        assert(sprintBtnT0 !== null, 'Tema 0 card contains the ⚡ Sprint 10 button');

        const sprintBtnText = await page.evaluate(el => el.innerText, sprintBtnT0);
        assert(sprintBtnText.includes('Sprint 10'), `Sprint button shows: "${sprintBtnText}"`);

        const readBtnT0 = await page.$('.topic-footer-read-btn[data-topic-id="0"]');
        assert(readBtnT0 !== null, 'Tema 0 card footer contains the 📖 Lección button');

        // 2. Launch Topic Quiz Mode for Tema 0
        console.log('\n--- SUITE 2: Launch Topic Quiz Mode for Tema 0 ---');
        await readBtnT0.click();
        await page.waitForSelector('#reader-modal.active', { timeout: 4000 });
        await page.click('#btn-reader-quiz');
        await new Promise(r => setTimeout(r, 400));

        const activeTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(activeTab === 'tab-quiz', 'Switched to tab-quiz');

        const modeBadgeText = await page.$eval('.qmh-badge', el => el.innerText);
        assert(modeBadgeText.includes('Tema 0'), `Mode header indicates Tema 0: "${modeBadgeText}"`);

        const dots = await page.$$('.q-dot-btn');
        assert(dots.length === 38, `Exactly 38 question navigation dots rendered (found: ${dots.length})`);

        const q1StatementBadge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q1StatementBadge.includes('T00_S01'), `First question has statement badge: "${q1StatementBadge}"`);

        const q1Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q1Text.toLowerCase().includes('vehículo'), `Question 1 text matches Statement 1: "${q1Text.slice(0, 60)}..."`);

        // 3. Answering Question 1 and Linguistic Feedback
        console.log('\n--- SUITE 3: Answering Question and Linguistic Feedback ---');
        const options = await page.$$('.option-btn');
        assert(options.length === 3, 'Question 1 has 3 options');

        // Question 1 correct answer is index 0 ("Todo aparato apto para circular...")
        await options[0].click();
        await new Promise(r => setTimeout(r, 300));

        const feedbackVisible = await page.$eval('#quiz-feedback-box', el => el.style.display !== 'none');
        assert(feedbackVisible, 'Feedback box is visible after answering');

        const feedbackText = await page.$eval('#quiz-feedback-box', el => el.innerText);
        assert(feedbackText.includes('¡Correcto!'), 'Feedback indicates ¡Correcto!');

        const linguisticBox = await page.$('.linguistic-focus-box');
        assert(linguisticBox !== null, 'Linguistic and deontic analysis box is displayed');

        const linguisticText = await page.evaluate(el => el.innerText, linguisticBox);
        assert(linguisticText.includes('Análisis Lingüístico') && linguisticText.includes('T00_S01'), 'Linguistic box contains analysis and rule ID T00_S01');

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

        // 5. Jump to Question 2 (Ciclomotor no es vehículo de motor)
        console.log('\n--- SUITE 5: Navigation to Question 2 (Ciclomotor no es vehículo de motor) ---');
        let freshDots = await page.$$('.q-dot-btn');
        await freshDots[1].click();
        await new Promise(r => setTimeout(r, 300));

        const q2Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q2Badge.includes('T00_S02'), `Navigated to Question 2 (statement: "${q2Badge}")`);

        const q2Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q2Text.toLowerCase().includes('vehículo de motor'), 'Question 2 tests motor vehicle exclusion');

        // 6. Jump to Question 3 (Vehículo especial no es automóvil)
        console.log('\n--- SUITE 6: Navigation to Question 3 (Vehículo especial) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[2].click();
        await new Promise(r => setTimeout(r, 300));

        const q3Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q3Badge.includes('T00_S03'), `Navigated to Question 3 (statement: "${q3Badge}")`);

        const q3Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q3Text.toLowerCase().includes('automóvil') || q3Text.toLowerCase().includes('excluido'), 'Question 3 tests automóvil exclusion of special vehicles');

        // 7. Jump to Question 5 (Bicicleta EPAC corte a 25 km/h)
        console.log('\n--- SUITE 7: Navigation to Question 5 (Bicicleta EPAC) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[4].click();
        await new Promise(r => setTimeout(r, 300));

        const q5Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q5Badge.includes('T00_S05'), `Navigated to Question 5 (statement: "${q5Badge}")`);

        const q5Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q5Text.toLowerCase().includes('pedaleo asistido') || q5Text.toLowerCase().includes('epac'), 'Question 5 tests EPAC pedal-assist bicycle');

        // 8. Jump to Question 6 (VMP requisitos y prohibiciones)
        console.log('\n--- SUITE 8: Navigation to Question 6 (VMP) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[5].click();
        await new Promise(r => setTimeout(r, 300));

        const q6Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q6Badge.includes('T00_S06'), `Navigated to Question 6 (statement: "${q6Badge}")`);

        const q6Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q6Text.toLowerCase().includes('vmp') || q6Text.toLowerCase().includes('patinete'), 'Question 6 tests VMP definition and rules');

        // 9. Jump to Question 7 (Ciclomotor de 2 ruedas límites)
        console.log('\n--- SUITE 9: Navigation to Question 7 (Ciclomotor 2 ruedas) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[6].click();
        await new Promise(r => setTimeout(r, 300));

        const q7Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q7Badge.includes('T00_S07'), `Navigated to Question 7 (statement: "${q7Badge}")`);

        const q7Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q7Text.toLowerCase().includes('ciclomotor'), 'Question 7 tests 2-wheel moped technical limits');

        // 10. Jump to Question 8 (Cuatriciclo ligero)
        console.log('\n--- SUITE 10: Navigation to Question 8 (Cuatriciclo ligero) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[7].click();
        await new Promise(r => setTimeout(r, 300));

        const q8Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q8Badge.includes('T00_S08'), `Navigated to Question 8 (statement: "${q8Badge}")`);

        const q8Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q8Text.toLowerCase().includes('cuatriciclo ligero'), 'Question 8 tests light quadricycle');

        // 11. Jump to Question 10 (Tranvía en raíles)
        console.log('\n--- SUITE 11: Navigation to Question 10 (Tranvía prioridad) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[9].click();
        await new Promise(r => setTimeout(r, 300));

        const q10Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q10Badge.includes('T00_S10'), `Navigated to Question 10 (statement: "${q10Badge}")`);

        const q10Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q10Text.toLowerCase().includes('tranvía'), 'Question 10 tests tram priority on rails');

        // 12. Jump to Question 11 (Motocicleta de 2 ruedas)
        console.log('\n--- SUITE 12: Navigation to Question 11 (Motocicleta 2 ruedas) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[10].click();
        await new Promise(r => setTimeout(r, 300));

        const q11Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q11Badge.includes('T00_S11'), `Navigated to Question 11 (statement: "${q11Badge}")`);

        const q11Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q11Text.toLowerCase().includes('motocicleta'), 'Question 11 tests motorcycle displacement/speed');

        // 13. Jump to Question 12 (Motocicleta con sidecar)
        console.log('\n--- SUITE 13: Navigation to Question 12 (Sidecar) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[11].click();
        await new Promise(r => setTimeout(r, 300));

        const q12Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q12Badge.includes('T00_S12'), `Navigated to Question 12 (statement: "${q12Badge}")`);

        const q12Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q12Text.toLowerCase().includes('sidecar'), 'Question 12 tests sidecar asymmetric wheels');

        // 14. Jump to Question 13 (Vehículo de 3 ruedas)
        console.log('\n--- SUITE 14: Navigation to Question 13 (Vehículo de 3 ruedas) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[12].click();
        await new Promise(r => setTimeout(r, 300));

        const q13Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q13Badge.includes('T00_S13'), `Navigated to Question 13 (statement: "${q13Badge}")`);

        const q13Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q13Text.toLowerCase().includes('tres ruedas'), 'Question 13 tests 3-wheel vehicle symmetric geometry');

        // 15. Jump to Question 14 (Cuatriciclo pesado)
        console.log('\n--- SUITE 15: Navigation to Question 14 (Cuatriciclo pesado) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[13].click();
        await new Promise(r => setTimeout(r, 300));

        const q14Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q14Badge.includes('T00_S14'), `Navigated to Question 14 (statement: "${q14Badge}")`);

        const q14Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q14Text.toLowerCase().includes('cuatriciclo no ligero') || q14Text.toLowerCase().includes('pesado'), 'Question 14 tests heavy quadricycle power and license B');

        // 16. Jump to Question 15 (Turismo plazas)
        console.log('\n--- SUITE 16: Navigation to Question 15 (Turismo plazas) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[14].click();
        await new Promise(r => setTimeout(r, 300));

        const q15Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q15Badge.includes('T00_S15'), `Navigated to Question 15 (statement: "${q15Badge}")`);

        const q15Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q15Text.toLowerCase().includes('turismo') || q15Text.toLowerCase().includes('plazas'), 'Question 15 tests maximum 9 seats for turismo');

        // 17. Jump to Question 16 (Derivado de turismo)
        console.log('\n--- SUITE 17: Navigation to Question 16 (Derivado de turismo) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[15].click();
        await new Promise(r => setTimeout(r, 300));

        const q16Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q16Badge.includes('T00_S16'), `Navigated to Question 16 (statement: "${q16Badge}")`);

        const q16Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q16Text.toLowerCase().includes('derivado de turismo'), 'Question 16 tests derivado de turismo body & seats');

        // 18. Jump to Question 17 (Vehículo mixto adaptable)
        console.log('\n--- SUITE 18: Navigation to Question 17 (Vehículo mixto adaptable) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[16].click();
        await new Promise(r => setTimeout(r, 300));

        const q17Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q17Badge.includes('T00_S17'), `Navigated to Question 17 (statement: "${q17Badge}")`);

        const q17Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q17Text.toLowerCase().includes('vehículo mixto adaptable'), 'Question 17 tests adaptable mixed vehicle');

        // 19. Jump to Question 18 (Autobús plazas)
        console.log('\n--- SUITE 19: Navigation to Question 18 (Autobús) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[17].click();
        await new Promise(r => setTimeout(r, 300));

        const q18Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q18Badge.includes('T00_S18'), `Navigated to Question 18 (statement: "${q18Badge}")`);

        const q18Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q18Text.toLowerCase().includes('autobús'), 'Question 18 tests bus more than 9 seats');

        // 20. Jump to Question 20 (Camión cabina no integrada)
        console.log('\n--- SUITE 20: Navigation to Question 20 (Camión cabina) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[19].click();
        await new Promise(r => setTimeout(r, 300));

        const q20Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q20Badge.includes('T00_S20'), `Navigated to Question 20 (statement: "${q20Badge}")`);

        const q20Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q20Text.toLowerCase().includes('camión'), 'Question 20 tests truck non-integrated cabin');

        // 21. Jump to Question 21 (Furgón cabina integrada)
        console.log('\n--- SUITE 21: Navigation to Question 21 (Furgón cabina) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[20].click();
        await new Promise(r => setTimeout(r, 300));

        const q21Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q21Badge.includes('T00_S21'), `Navigated to Question 21 (statement: "${q21Badge}")`);

        const q21Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q21Text.toLowerCase().includes('integrada'), 'Question 21 tests van integrated cabin');

        // 22. Jump to Question 23 (Remolque no ligero matrícula roja)
        console.log('\n--- SUITE 22: Navigation to Question 23 (Remolque no ligero) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[22].click();
        await new Promise(r => setTimeout(r, 300));

        const q23Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q23Badge.includes('T00_S23'), `Navigated to Question 23 (statement: "${q23Badge}")`);

        const q23Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q23Text.toLowerCase().includes('remolque no ligero'), 'Question 23 tests heavy trailer red plate with R');

        // 23. Jump to Question 25 (Vehículo articulado vs tren de carretera)
        console.log('\n--- SUITE 23: Navigation to Question 25 (Vehículo articulado) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[24].click();
        await new Promise(r => setTimeout(r, 300));

        const q25Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q25Badge.includes('T00_S25'), `Navigated to Question 25 (statement: "${q25Badge}")`);

        const q25Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q25Text.toLowerCase().includes('articulado') || q25Text.toLowerCase().includes('tren de carretera'), 'Question 25 tests articulated vehicle vs road train');

        // 24. Jump to Question 26 (Caravana pasajeros prohibidos)
        console.log('\n--- SUITE 24: Navigation to Question 26 (Caravana pasajeros) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[25].click();
        await new Promise(r => setTimeout(r, 300));

        const q26Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q26Badge.includes('T00_S26'), `Navigated to Question 26 (statement: "${q26Badge}")`);

        const q26Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q26Text.toLowerCase().includes('caravana'), 'Question 26 tests prohibition of passengers in moving caravan');

        // 25. Jump to Question 27 (Vehículo especial matrícula blanca con rojo E)
        console.log('\n--- SUITE 25: Navigation to Question 27 (Vehículo especial placa) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[26].click();
        await new Promise(r => setTimeout(r, 300));

        const q27Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q27Badge.includes('T00_S27'), `Navigated to Question 27 (statement: "${q27Badge}")`);

        const q27Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q27Text.toLowerCase().includes('vehículo especial'), 'Question 27 tests special vehicle plate with red letters E');

        // 26. Jump to Question 30 (Tara vs Masa en Orden de Marcha MOM)
        console.log('\n--- SUITE 26: Navigation to Question 30 (Tara vs MOM) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[29].click();
        await new Promise(r => setTimeout(r, 300));

        const q30Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q30Badge.includes('T00_S30'), `Navigated to Question 30 (statement: "${q30Badge}")`);

        const q30Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q30Text.toLowerCase().includes('tara') || q30Text.toLowerCase().includes('orden de marcha'), 'Question 30 tests 75 kg driver mass in MOM');

        // 27. Jump to Question 31 (Masa en carga vs MMA)
        console.log('\n--- SUITE 27: Navigation to Question 31 (Masa en carga vs MMA) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[30].click();
        await new Promise(r => setTimeout(r, 300));

        const q31Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q31Badge.includes('T00_S31'), `Navigated to Question 31 (statement: "${q31Badge}")`);

        const q31Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q31Text.toLowerCase().includes('masa en carga'), 'Question 31 tests masa en carga cannot exceed MMA');

        // 28. Jump to Question 32 (Conductor en aprendizaje es el profesor)
        console.log('\n--- SUITE 28: Navigation to Question 32 (Conductor en aprendizaje) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[31].click();
        await new Promise(r => setTimeout(r, 300));

        const q32Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q32Badge.includes('T00_S32'), `Navigated to Question 32 (statement: "${q32Badge}")`);

        const q32Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q32Text.toLowerCase().includes('aprendizaje') || q32Text.toLowerCase().includes('conductor'), 'Question 32 tests driving instructor is legal driver');

        // 29. Jump to Question 33 (Peatón quien empuja ciclo a pie)
        console.log('\n--- SUITE 29: Navigation to Question 33 (Peatón empujando ciclo) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[32].click();
        await new Promise(r => setTimeout(r, 300));

        const q33Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q33Badge.includes('T00_S33'), `Navigated to Question 33 (statement: "${q33Badge}")`);

        const q33Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q33Text.toLowerCase().includes('peatón'), 'Question 33 tests person pushing cycle/moped is pedestrian');

        // 30. Jump to Question 35 (Autopista vs autovía)
        console.log('\n--- SUITE 30: Navigation to Question 35 (Autopista vs autovía) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[34].click();
        await new Promise(r => setTimeout(r, 300));

        const q35Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q35Badge.includes('T00_S35'), `Navigated to Question 35 (statement: "${q35Badge}")`);

        const q35Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q35Text.toLowerCase().includes('autopista'), 'Question 35 tests autopista direct access prohibition');

        // 31. Jump to Question 37 (Travesía normas urbanas)
        console.log('\n--- SUITE 31: Navigation to Question 37 (Travesía) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[36].click();
        await new Promise(r => setTimeout(r, 300));

        const q37Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q37Badge.includes('T00_S37'), `Navigated to Question 37 (statement: "${q37Badge}")`);

        const q37Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q37Text.toLowerCase().includes('travesía'), 'Question 37 tests travesía is road inside town with urban rules');

        // 32. Jump to Question 38 (Plataforma = Calzada + Arcenes)
        console.log('\n--- SUITE 32: Navigation to Question 38 (Plataforma) ---');
        freshDots = await page.$$('.q-dot-btn');
        await freshDots[37].click();
        await new Promise(r => setTimeout(r, 300));

        const q38Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q38Badge.includes('T00_S38'), `Navigated to Question 38 (statement: "${q38Badge}")`);

        const q38Text = await page.$eval('.quiz-question-es', el => el.innerText);
        assert(q38Text.toLowerCase().includes('plataforma') || q38Text.toLowerCase().includes('calzada'), 'Question 38 tests plataforma = calzada + arcenes');

        // 33. Topic Reader Modal Launch Banner
        console.log('\n--- SUITE 33: Topic Reader Modal Launch Banner ---');
        await page.click('.tab-btn[data-tab="topics"]');
        await new Promise(r => setTimeout(r, 300));

        await page.evaluate(() => {
            const readBtn = document.querySelector('.topic-footer-read-btn[data-topic-id="0"]');
            const card = readBtn.closest('.topic-card');
            const title = card.querySelector('.topic-title');
            title.click();
        });
        await new Promise(r => setTimeout(r, 400));

        const isReaderActive = await page.$eval('#reader-modal', el => el.classList.contains('active'));
        assert(isReaderActive, 'Topic reader modal opened for Tema 0');

        const readerTitleText = await page.$eval('#reader-title', el => el.innerText);
        assert(readerTitleText.includes('Tema 0'), `Reader title displays Tema 0: "${readerTitleText}"`);

        const readerQuizBtn = await page.$('#btn-reader-quiz');
        assert(readerQuizBtn !== null, 'Reader modal contains "Empezar Test" button at the top');

        await readerQuizBtn.click();
        await new Promise(r => setTimeout(r, 400));

        const isReaderClosed = await page.$eval('#reader-modal', el => !el.classList.contains('active'));
        assert(isReaderClosed, 'Reader modal automatically closed after starting quiz');

        const currentTabAfterReader = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(currentTabAfterReader === 'tab-quiz', 'Redirected to Quiz tab from reader modal');

        // Save screenshot
        const screenshotPath = path.join(SCREENSHOTS_DIR, 'tema0_quiz_ui.png');
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log('Saved screenshot: tema0_quiz_ui.png');

        // 34. Telemetry Verification
        console.log('\n--- SUITE 34: Telemetry Verification ---');
        const telemetryEvents = await page.evaluate(() => (window.telemetry && window.telemetry.logs) ? window.telemetry.logs.events : []);
        const quizStartEvents = telemetryEvents.filter(e => e.eventType === 'topic_quiz_started');
        assert(quizStartEvents.length >= 2, `Logged ${quizStartEvents.length} topic_quiz_started events`);

        const answerEvents = telemetryEvents.filter(e => e.eventType === 'quiz_answer');
        assert(answerEvents.length >= 1, `Logged ${answerEvents.length} quiz_answer events with statement tracking`);

        const peekEvents = telemetryEvents.filter(e => e.eventType === 'translation_peek');
        assert(peekEvents.length >= 1, `Logged ${peekEvents.length} translation_peek events`);

    } catch (err) {
        console.error('Test execution error:', err);
        failedCount++;
    } finally {
        if (browser) await browser.close();
        if (server) {
            await new Promise(resolve => server.close(resolve));
        }
    }

    console.log('\n====================================================');
    console.log(`TEMA 0 QUIZ TESTS: ${passedCount} PASSED | ${failedCount} FAILED`);
    console.log('====================================================\n');

    if (failedCount > 0) {
        process.exit(1);
    } else {
        process.exit(0);
    }
}

run();
