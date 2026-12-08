/**
 * End-to-End Test Suite for Wave 2 Bite-Sized Practice Modes:
 * 1. Short Topic Sprints (10 / 20 / 38 + Topic Card Quick Launch + "Solo nuevas" + Scaled Results)
 * 2. Cross-Topic Mistakes Drill ("⚠️ Mis Fallos" across all 14 topics, recovery badge, empty state)
 * 3. "🔢 Cifras y Plazos DGT" Blitz Trainer (12 dato/excepcion questions, filters, 3:00 timer, hidden 🇷🇺 peek, scorecard)
 * 4. Mobile Portrait (390x844) Zero Horizontal Overflow across all 3 modes
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8132;
const ROOT_DIR = path.resolve(__dirname, '..');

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
        '.html': 'text/html; charset=utf-8',
        '.js': 'application/javascript; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.json': 'application/json; charset=utf-8',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.svg': 'image/svg+xml'
    };

    const server = http.createServer((req, res) => {
        let reqPath = decodeURI(req.url.split('?')[0]);
        if (reqPath === '/' || reqPath === '') reqPath = '/index.html';
        const filePath = path.join(ROOT_DIR, reqPath);

        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end(`File not found: ${reqPath}`);
                return;
            }
            const ext = path.extname(filePath).toLowerCase();
            res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
            res.end(data);
        });
    });

    return new Promise((resolve) => {
        server.listen(PORT, () => {
            console.log(`[Wave 2 E2E Server] running at http://localhost:${PORT}`);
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

const delay = ms => new Promise(r => setTimeout(r, ms));

async function dismissLevelUpIfOpen(page) {
    const isOpen = await page.$eval('#level-up-modal', el => el.classList.contains('active')).catch(() => false);
    if (isOpen) {
        await page.click('#btn-close-level-up');
        await delay(100);
    }
}

async function runTests() {
    console.log('==========================================================');
    console.log('  WAVE 2 E2E: TOPIC SPRINTS, MIS FALLOS & CIFRAS BLITZ    ');
    console.log('==========================================================\n');

    const server = await startStaticServer();
    let browser = null;

    try {
        browser = await puppeteer.launch({
            executablePath: getChromePath(),
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });

        const page = await browser.newPage();
        await page.setViewport({ width: 1280, height: 900 });

        const pageErrors = [];
        page.on('pageerror', err => {
            pageErrors.push(err.toString());
            console.error(`  [Uncaught Page Error] ${err.toString()}`);
        });

        await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'domcontentloaded' });
        await page.evaluate(() => {
            localStorage.clear();
            location.reload();
        });
        await page.waitForNavigation({ waitUntil: 'domcontentloaded' });
        await delay(300);

        // ====================================================
        // SUITE 1: Short Topic Sprints (10 / 20 / 38 + Solo nuevas + Scaled Results)
        // ====================================================
        console.log('--- SUITE 1: Short Topic Sprints & Solo nuevas ---');

        const quickSprintBtns = await page.$$('.topic-sprint-quick-btn');
        assert(quickSprintBtns.length === 14, `All 14 topic cards have "⚡ Sprint 10" quick-launch button (found: ${quickSprintBtns.length})`);

        // Launch Tema 5 Sprint 10 from topic card
        await page.click('.topic-sprint-quick-btn[data-topic-id="5"]');
        await delay(200);

        const dots10 = await page.$$eval('.q-dot-btn', els => els.length);
        assert(dots10 === 10, `Tema 5 Sprint 10 renders 10 navigation dots (found: ${dots10})`);

        const activeSprintPill10 = await page.$eval('.sprint-pill.active', el => el.dataset.sprintLimit);
        assert(activeSprintPill10 === '10', `Sprint 10 pill is active (found: ${activeSprintPill10})`);

        // The sprint runs inside the Examen tab behind a compact practice runner bar
        const sprintRunner = await page.$eval('#quiz-container .practice-runner-bar', el => ({
            mode: el.dataset.runnerMode,
            title: el.querySelector('.practice-runner-title').innerText.trim(),
            backText: el.querySelector('#btn-runner-back-topics').innerText.trim()
        }));
        assert(sprintRunner.mode === 'topic' && sprintRunner.title.includes('Sprint 10'), `Practice runner bar identifies the topic sprint ("${sprintRunner.title}")`);
        assert(sprintRunner.backText === '← Volver a Ruta', `Runner bar offers the "← Volver a Ruta" button (found "${sprintRunner.backText}")`);
        assert((await page.$('#quiz-container .qmh-actions')) === null, 'Topic sprint header has no leftover mode-switch buttons');

        // Switch to Medio 20
        await page.click('.sprint-pill[data-sprint-limit="20"]');
        await delay(150);
        const dots20 = await page.$$eval('.q-dot-btn', els => els.length);
        assert(dots20 === 20, `Switching to Medio 20 renders 20 dots (found: ${dots20})`);

        // Switch to Completo 38
        await page.click('.sprint-pill[data-sprint-limit="38"]');
        await delay(150);
        const dots38 = await page.$$eval('.q-dot-btn', els => els.length);
        assert(dots38 === 38, `Switching to Completo 38 renders 38 dots (found: ${dots38})`);

        // Test "Solo nuevas" filter: mark 33 of 38 questions in Tema 5 as cold-seen
        await page.evaluate(() => {
            window.streamEngine.resetProgress();
            const t5 = window.DGT_DATA.tema_5_quiz;
            for (let i = 0; i < 33; i++) {
                window.streamEngine.recordAnswer(t5[i].id, true, { source: 'stream' });
            }
            window.startTopicQuiz(5, { limit: 10, onlyNew: false, resetAnswers: true });
        });
        await delay(150);

        await page.click('#btn-topic-only-new');
        await delay(150);

        const onlyNewCheck = await page.evaluate(() => {
            const dots = document.querySelectorAll('.q-dot-btn').length;
            const active = document.getElementById('btn-topic-only-new').classList.contains('active');
            const subText = document.querySelector('.qmh-sub').innerText;
            const stmt = document.querySelector('.statement-badge').innerText.match(/T05_S\d{2}/)[0];
            const q = window.DGT_DATA.tema_5_quiz.find(x => x.statement_id === stmt);
            const stat = window.streamEngine.getQuestionStat(q.id);
            return { dots, active, subText, coldSeenCount: stat ? stat.coldSeenCount : 0 };
        });
        assert(onlyNewCheck.active && onlyNewCheck.dots === 5, `"Solo nuevas" filters strictly to the 5 remaining unseen questions (found: ${onlyNewCheck.dots})`);
        assert(onlyNewCheck.coldSeenCount === 0, `Question served under "Solo nuevas" has coldSeenCount === 0 (found: ${onlyNewCheck.coldSeenCount})`);

        // Mark all 38 questions in Tema 5 as cold-seen -> verify graceful empty message
        await page.evaluate(() => {
            const t5 = window.DGT_DATA.tema_5_quiz;
            for (let i = 33; i < t5.length; i++) {
                window.streamEngine.recordAnswer(t5[i].id, true, { source: 'stream' });
            }
            window.startTopicQuiz(5, { limit: 10, onlyNew: true, resetAnswers: true });
        });
        await delay(150);

        const allSeenState = await page.evaluate(() => {
            const box = document.getElementById('topic-only-new-empty');
            const notMasteredBtn = document.getElementById('btn-topic-practice-not-mastered');
            const showAllBtn = document.getElementById('btn-topic-show-all');
            return {
                hasBox: box !== null,
                text: box ? box.innerText : '',
                hasNotMasteredBtn: notMasteredBtn !== null,
                hasShowAllBtn: showAllBtn !== null
            };
        });
        assert(allSeenState.hasBox && allSeenState.text.includes('todas las preguntas'), 'Graceful all-seen banner displayed when 0 unseen questions remain in topic');
        assert(allSeenState.hasNotMasteredBtn && allSeenState.hasShowAllBtn, 'All-seen banner offers both "Repasar sin dominar" and "Mostrar todas" buttons');

        // Click "Mostrar todas" -> launches 10-question sprint cleanly
        await page.click('#btn-topic-show-all');
        await delay(150);
        const dotsAfterShowAll = await page.$$eval('.q-dot-btn', els => els.length);
        assert(dotsAfterShowAll === 10, `Clicking "Mostrar todas" resumes a 10-question sprint (found: ${dotsAfterShowAll})`);

        // Answer all 10 questions: 9 correct, 1 wrong -> verify 90% pass threshold (max 1 error -> ¡APROBADO!)
        for (let i = 0; i < 10; i++) {
            const correctIdx = await page.evaluate(() => {
                const stmt = document.querySelector('.statement-badge').innerText.match(/T05_S\d{2}/)[0];
                const q = window.DGT_DATA.tema_5_quiz.find(x => x.statement_id === stmt);
                return q.correct_index;
            });
            const pickIdx = i === 0 ? (correctIdx + 1) % 3 : correctIdx;
            await page.click(`.option-btn[data-index="${pickIdx}"]`);
            await delay(80);
            await page.click('#btn-next-quiz');
            await delay(80);
            await dismissLevelUpIfOpen(page);
        }

        const sprintPassResults = await page.$eval('#exam-results-card', el => el.innerText);
        assert(/APTO PURO|APROBADO/i.test(sprintPassResults) && !sprintPassResults.includes('NO APTO'), '9/10 on Sprint 10 passes (90% threshold scaled to 10 questions)');
        assert(sprintPassResults.includes('9/10') && /m[aá]x\.\s*1|макс\.\s*1/i.test(sprintPassResults), `Scaled results screen displays "9/10" and "máx. 1": "${sprintPassResults.replace(/\s+/g, ' ').slice(0, 220)}"`);

        // "← Volver a Ruta" leaves the sprint and returns to the Ruta de Temas
        assert((await page.$eval('#quiz-container .practice-runner-bar', el => el.dataset.runnerMode)) === 'topic', 'Practice runner bar stays above the sprint results');
        await page.click('#btn-runner-back-topics');
        await delay(200);
        const backToRoute = await page.evaluate(() => ({
            tab: document.querySelector('.tab-content.active').id,
            activeTabBtn: document.querySelector('.tab-btn.active').dataset.tab
        }));
        assert(backToRoute.tab === 'tab-topics' && backToRoute.activeTabBtn === 'topics', '"← Volver a Ruta" returns from the sprint to the Ruta de Temas');

        // ====================================================
        // SUITE 2: Cross-Topic Mistakes Drill ("⚠️ Mis Fallos")
        // ====================================================
        console.log('\n--- SUITE 2: Cross-Topic Mistakes Drill ("⚠️ Mis Fallos") ---');

        // 2A. Empty State (0 pending errors)
        await page.evaluate(() => {
            window.streamEngine.resetProgress();
            window.switchToMistakesDrill();
        });
        await delay(150);

        const emptyMistakesCheck = await page.evaluate(() => {
            const badge = document.getElementById('mistakes-count-badge');
            const emptyBox = document.getElementById('mistakes-empty-state');
            return {
                badgeText: badge ? badge.innerText.trim() : '',
                hasEmptyBox: emptyBox !== null,
                emptyText: emptyBox ? emptyBox.innerText : '',
                hasStreamCta: document.getElementById('btn-mistakes-empty-stream') !== null,
                hasCifrasCta: document.getElementById('btn-mistakes-empty-cifras') !== null
            };
        });
        assert(emptyMistakesCheck.badgeText === '0', `Mistakes badge shows 0 when no errors exist (found: "${emptyMistakesCheck.badgeText}")`);
        assert(emptyMistakesCheck.hasEmptyBox && emptyMistakesCheck.emptyText.includes('Cero fallos'), 'Encouraging empty state shown when user has 0 pending failures');
        assert(emptyMistakesCheck.hasStreamCta && emptyMistakesCheck.hasCifrasCta, 'Empty state provides CTAs to Stream Infinito and Cifras y Plazos');

        // 2B. Seed multi-topic errors: T5 (step 0), T10 (step 0), T2 (step 1 recovering)
        const seededIds = await page.evaluate(() => {
            const eng = window.streamEngine;
            eng.resetProgress();
            const qT5 = window.DGT_DATA.tema_5_quiz[0];
            const qT10 = window.DGT_DATA.tema_10_quiz[0];
            const qT2 = window.DGT_DATA.tema_2_quiz[0];
            const now = Date.now();

            // T2: failed then recovered once -> reviewStep = 1 (recovering)
            eng.recordAnswer(qT2.id, false, { source: 'stream', now: now - 50000 });
            eng.recordAnswer(qT2.id, true, { source: 'stream', now: now - 40000 });

            // T5 & T10: unresolved cold errors -> reviewStep = 0
            eng.recordAnswer(qT5.id, false, { source: 'exam_ticket', now: now - 30000 });
            eng.recordAnswer(qT10.id, false, { source: 'topic_test', now: now - 20000 });

            return { qT5: qT5.id, qT10: qT10.id, qT2: qT2.id };
        });

        // Mis Fallos now launches from the quick-practice strip: leave the empty runner first
        assert((await page.$eval('#quiz-container .practice-runner-bar', el => el.dataset.runnerMode)) === 'mistakes', 'Empty mistakes state keeps its practice runner bar');
        await page.click('#btn-runner-back-topics');
        await delay(200);
        await page.click('#btn-quick-mistakes');
        await delay(200);

        const badgeWith3 = await page.$eval('#mistakes-count-badge', el => el.innerText.trim());
        assert(badgeWith3 === '3', `Live Mis Fallos badge shows 3 across T5, T10 & T2 (found: "${badgeWith3}")`);
        assert(await page.$eval('#mistakes-count-badge', el => el.closest('#quick-modes-bar') !== null && el.classList.contains('has-errors')), 'The live fallos counter sits in the quick-practice strip and switches to its "has errors" style');

        const mistakesRunner = await page.$eval('#quiz-container .practice-runner-bar', el => ({ mode: el.dataset.runnerMode, title: el.querySelector('.practice-runner-title').innerText.trim() }));
        assert(mistakesRunner.mode === 'mistakes' && mistakesRunner.title.includes('Mis Fallos'), `Practice runner bar identifies the mistakes drill ("${mistakesRunner.title}")`);

        const drillVisitedTopics = [];
        const drillStepOrder = [];
        let sawConqueredBadge = false;

        for (let step = 0; step < 3; step++) {
            const cur = await page.evaluate(() => {
                const badgeEl = document.querySelector('.mistakes-card .statement-badge');
                const stmt = badgeEl ? badgeEl.innerText.match(/T\d{2}_S\d{2}/)[0] : '';
                const stepBadge = document.querySelector('.mistakes-step-badge');
                const isStep0 = stepBadge ? stepBadge.classList.contains('step-0') : false;
                let found = null;
                for (let t = 0; t <= 13; t++) {
                    const q = (window.DGT_DATA[`tema_${t}_quiz`] || []).find(x => x.statement_id === stmt);
                    if (q) { found = { id: q.id, topic_id: t, correct_index: q.correct_index }; break; }
                }
                return { found, isStep0 };
            });

            drillVisitedTopics.push(cur.found.topic_id);
            drillStepOrder.push(cur.isStep0 ? 0 : 1);

            // Answer correctly!
            await page.click(`.mistakes-card .option-btn[data-mistakes-idx="${cur.found.correct_index}"]`);
            await delay(150);
            await dismissLevelUpIfOpen(page);

            const fbText = await page.$eval('#quiz-feedback-box', el => el.innerText);
            if (fbText.includes('🎉 ¡Error superado!')) sawConqueredBadge = true;

            await page.click('#btn-mistakes-next');
            await delay(150);
        }

        assert(
            drillVisitedTopics.includes(5) && drillVisitedTopics.includes(10) && drillVisitedTopics.includes(2),
            `Cross-topic Mistakes Drill pulled errors from T5, T10, and T2 (visited: ${JSON.stringify(drillVisitedTopics)})`
        );
        assert(
            drillStepOrder[0] === 0 && drillStepOrder[1] === 0 && drillStepOrder[2] === 1,
            `Unresolved Step-0 fallos ordered strictly before recovering Step-1 item (order: ${JSON.stringify(drillStepOrder)})`
        );
        assert(sawConqueredBadge, 'Answering previously failed question correctly displays "🎉 ¡Error superado!" badge');

        const recoveryState = await page.evaluate((ids) => {
            const s5 = window.streamEngine.getQuestionStat(ids.qT5);
            const s10 = window.streamEngine.getQuestionStat(ids.qT10);
            const summaryExists = document.getElementById('mistakes-summary') !== null;
            const telemetryEvents = window.telemetry.logs.events.filter(e => e.eventType === 'quiz_answer' && e.payload.mode === 'mistakes_drill');
            return {
                t5Recovered: s5 && s5.reviewStep === 1 && s5.coldLastOutcome === 'correct',
                t10Recovered: s10 && s10.reviewStep === 1 && s10.coldLastOutcome === 'correct',
                summaryExists,
                telemetryCount: telemetryEvents.length
            };
        }, seededIds);
        assert(recoveryState.t5Recovered && recoveryState.t10Recovered, 'Mistakes Drill answers recorded as cold recoveries in StreamEngine (reviewStep 0 -> 1)');
        assert(recoveryState.summaryExists, 'End-of-drill summary card rendered after completing Mistakes queue');
        assert(recoveryState.telemetryCount === 3, `Logged 3 mistakes_drill quiz_answer telemetry events (found: ${recoveryState.telemetryCount})`);

        // ====================================================
        // SUITE 3: "🔢 Cifras y Plazos DGT" Blitz Mode
        // ====================================================
        console.log('\n--- SUITE 3: "🔢 Cifras y Plazos DGT" Blitz Mode ---');

        // Leave the mistakes runner with its back button, then launch Cifras from the quick-practice strip
        await page.click('#btn-runner-back-topics');
        await delay(200);
        assert(await page.$eval('#tab-topics', el => el.classList.contains('active')), '"← Volver a Ruta" returns from the mistakes drill to the Ruta de Temas');
        await page.click('#btn-quick-cifras');
        await delay(200);

        const cifrasRunner = await page.$eval('#quiz-container .practice-runner-bar', el => ({ mode: el.dataset.runnerMode, title: el.querySelector('.practice-runner-title').innerText.trim() }));
        assert(cifrasRunner.mode === 'cifras' && cifrasRunner.title.includes('Cifras y Plazos'), `Practice runner bar identifies the Cifras blitz ("${cifrasRunner.title}")`);

        const initialCifras = await page.evaluate(() => {
            const progress = document.querySelector('.cifras-progress-pill').innerText;
            const timer = document.getElementById('cifras-timer-display').innerText;
            const filterCount = document.querySelectorAll('.cifras-filter-pill').length;
            const card = document.querySelector('.cifras-card');
            return {
                progress,
                timer,
                filterCount,
                deonticClass: card ? card.dataset.deonticClass : null
            };
        });
        assert(initialCifras.progress.includes('1 / 12'), `Cifras Blitz starts at 1 / 12 (found: "${initialCifras.progress}")`);
        assert(initialCifras.timer.includes('03:00') || initialCifras.timer.includes('02:59'), `3:00 countdown timer initialized (found: "${initialCifras.timer}")`);
        assert(initialCifras.filterCount === 5, `Rendered all 5 Cifras topic filter pills (found: ${initialCifras.filterCount})`);
        assert(initialCifras.deonticClass === 'dato' || initialCifras.deonticClass === 'excepcion', `First Cifras question is dato/excepcion (found: ${initialCifras.deonticClass})`);

        // Verify countdown timer ticks down cleanly
        const timerBefore = await page.$eval('#cifras-timer-display', el => el.innerText);
        await delay(1250);
        const timerAfter = await page.$eval('#cifras-timer-display', el => el.innerText);
        assert(timerBefore !== timerAfter, `Cifras 3:00 timer ticks down live (${timerBefore} -> ${timerAfter})`);

        // Verify ALL 5 filter pools strictly return dato/excepcion questions & matching topics
        const poolAudit = await page.evaluate(() => {
            const filters = [
                { key: 'all', allowed: null },
                { key: 'velocidad', allowed: [5] },
                { key: 'permisos', allowed: [10] },
                { key: 'senales', allowed: [4, 9] },
                { key: 'seguridad', allowed: [2, 3, 13] }
            ];
            return filters.map(f => {
                const pool = window.getCifrasPool(f.key);
                const allValidClass = pool.every(q => q.deontic_class === 'dato' || q.deontic_class === 'excepcion');
                const allValidTopics = !f.allowed || pool.every(q => f.allowed.includes(q.topic_id));
                return { key: f.key, size: pool.length, allValidClass, allValidTopics };
            });
        });
        for (const item of poolAudit) {
            assert(
                item.size >= 12 && item.allValidClass && item.allValidTopics,
                `Cifras pool "${item.key}" has ${item.size} questions, 100% dato/excepcion and valid topic scope`
            );
        }

        // Click "Velocidad (T5)" filter pill and complete all 12 questions (with 1 hidden 🇷🇺 peek!)
        await page.click('.cifras-filter-pill[data-cifras-filter="velocidad"]');
        await delay(150);

        let allT5AndDatoExc = true;
        let peekVerified = false;
        let highlightVerified = false;

        for (let i = 0; i < 12; i++) {
            const qInfo = await page.evaluate(() => {
                const card = document.querySelector('.cifras-card');
                const topicId = parseInt(card.dataset.topicId, 10);
                const cls = card.dataset.deonticClass;
                const stmt = card.querySelector('.statement-badge').innerText.match(/T\d{2}_S\d{2}/)[0];
                const q = (window.DGT_DATA[`tema_${topicId}_quiz`] || []).find(x => x.statement_id === stmt);
                // Confirm Russian translation box is hidden by default
                const transBox = document.getElementById('cifras-q-trans');
                const hiddenByDefault = transBox && !transBox.classList.contains('revealed');
                return { topicId, cls, correct_index: q.correct_index, hiddenByDefault };
            });

            if (qInfo.topicId !== 5 || (qInfo.cls !== 'dato' && qInfo.cls !== 'excepcion')) {
                allT5AndDatoExc = false;
            }

            // On Q1, test hidden 🇷🇺 peek before answering
            if (i === 0) {
                assert(qInfo.hiddenByDefault, 'Cifras Blitz hides Russian translation by default');
                const peekBadge = await page.$('.cifras-card .quiz-question-es .translation-peek-badge');
                await peekBadge.hover();
                await delay(300);
                const revealed = await page.$eval('#cifras-q-trans', el => el.classList.contains('revealed') && el.innerText.includes('🇷🇺'));
                await page.mouse.move(0, 0);
                await delay(100);
                peekVerified = revealed;
            }

            await page.click(`.cifras-card .option-btn[data-cifras-idx="${qInfo.correct_index}"]`);
            await delay(80);

            if (i === 0) {
                const fbCheck = await page.evaluate(() => {
                    const hl = document.querySelector('.cifras-rule-highlight');
                    const explBox = document.getElementById('cifras-expl-trans');
                    return {
                        hasHighlight: hl !== null && hl.innerText.trim().length > 10,
                        explHiddenByDefault: explBox && !explBox.classList.contains('revealed')
                    };
                });
                highlightVerified = fbCheck.hasHighlight && fbCheck.explHiddenByDefault;
            }

            await page.click('#btn-cifras-next');
            await delay(80);
        }

        assert(allT5AndDatoExc, 'All 12 questions in "Velocidad (T5)" blitz belonged strictly to Topic 5 and dato/excepcion');
        assert(peekVerified, 'Intention-gated [ 🇷🇺 ] peek works cleanly inside Cifras Blitz');
        assert(highlightVerified, 'Cifras feedback highlights numeric/exception rule and keeps explanation_ru hidden behind [ 🇷🇺 ] peek');

        const scorecard = await page.evaluate(() => {
            const card = document.getElementById('cifras-scorecard');
            return {
                exists: card !== null,
                text: card ? card.innerText : '',
                hasAnotherBtn: document.getElementById('btn-cifras-another') !== null
            };
        });
        assert(scorecard.exists, 'End-of-blitz scorecard (#cifras-scorecard) rendered after Q12');
        assert(
            scorecard.text.includes('12/12') && scorecard.text.includes('11/12') && scorecard.text.includes('XP'),
            `Scorecard displays score (12/12), clean without 🇷🇺 (11/12), pace, and +XP`
        );
        assert(scorecard.hasAnotherBtn, 'Scorecard shows "Otro Blitz ➔" button');

        // Click "Otro Blitz ➔" -> resets to 1 / 12 and 03:00
        await page.click('#btn-cifras-another');
        await delay(150);
        const restartedBlitz = await page.evaluate(() => ({
            progress: document.querySelector('.cifras-progress-pill').innerText,
            timer: document.getElementById('cifras-timer-display').innerText
        }));
        assert(restartedBlitz.progress.includes('1 / 12'), `"Otro Blitz ➔" deals a fresh 12-question blitz (${restartedBlitz.progress})`);
        assert(restartedBlitz.timer.includes('03:00') || restartedBlitz.timer.includes('02:59'), `Timer resets cleanly to 03:00 (${restartedBlitz.timer})`);

        // ====================================================
        // SUITE 4: Mobile Portrait (390x844) Responsive Check
        // ====================================================
        console.log('\n--- SUITE 4: Mobile Portrait (390x844) Zero Horizontal Overflow ---');
        const mobilePage = await browser.newPage();
        await mobilePage.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
        mobilePage.on('pageerror', err => {
            pageErrors.push(err.toString());
            console.error(`  [Mobile Uncaught Page Error] ${err.toString()}`);
        });
        await mobilePage.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'domcontentloaded' });
        await delay(300);

        const mobileTopicsOverflow = await mobilePage.evaluate(() => document.documentElement.scrollWidth <= 390);
        assert(mobileTopicsOverflow, 'Topics grid with Sprint 10 quick button has zero horizontal overflow at 390px mobile portrait');

        await mobilePage.click('.topic-sprint-quick-btn[data-topic-id="5"]');
        await delay(200);
        const mobileSprintOverflow = await mobilePage.evaluate(() => document.documentElement.scrollWidth <= 390);
        assert(mobileSprintOverflow, 'Topic Sprints view has zero horizontal overflow at 390px mobile portrait');

        const mobileSprintChrome = await mobilePage.evaluate(() => ({
            headerShown: getComputedStyle(document.querySelector('header')).display !== 'none',
            navVisibility: getComputedStyle(document.querySelector('nav.tab-nav')).visibility,
            barTitle: document.querySelector('.practice-runner-title').innerText.trim(),
            missionSegments: document.querySelectorAll('.mission-seg').length
        }));
        assert(mobileSprintChrome.headerShown && mobileSprintChrome.navVisibility === 'visible' && mobileSprintChrome.barTitle.length > 0 && mobileSprintChrome.missionSegments === 0,
            'Topic Sprint keeps the app header, the bottom tab bar and the full runner bar on mobile (the compact bar belongs to the mission only)');

        // Launch Mis Fallos from the Home quick-practice strip after leaving the sprint
        await mobilePage.click('#btn-runner-back-topics');
        await delay(200);
        await mobilePage.evaluate(() => document.getElementById('quick-modes-bar').scrollIntoView({ block: 'center' }));
        await delay(100);
        await mobilePage.click('#btn-quick-mistakes');
        await delay(200);
        const mobileMistakesOverflow = await mobilePage.evaluate(() => document.documentElement.scrollWidth <= 390);
        assert(mobileMistakesOverflow, 'Mis Fallos Drill has zero horizontal overflow at 390px mobile portrait');

        await mobilePage.click('#btn-runner-back-topics');
        await delay(200);
        await mobilePage.evaluate(() => document.getElementById('quick-modes-bar').scrollIntoView({ block: 'center' }));
        await delay(100);
        await mobilePage.click('#btn-quick-cifras');
        await delay(200);
        const mobileCifrasOverflow = await mobilePage.evaluate(() => document.documentElement.scrollWidth <= 390);
        assert(mobileCifrasOverflow, 'Cifras y Plazos Blitz has zero horizontal overflow at 390px mobile portrait');

        await mobilePage.close();

        assert(pageErrors.length === 0, `Zero uncaught runtime page errors (found: ${pageErrors.length})`);

    } catch (err) {
        console.error('Test execution error:', err);
        failedCount++;
    } finally {
        if (browser) await browser.close();
        server.close();
    }

    console.log('\n==========================================================');
    console.log(`WAVE 2 SPRINTS/MISTAKES/CIFRAS E2E: ${passedCount} PASSED | ${failedCount} FAILED`);
    console.log('==========================================================\n');

    process.exit(failedCount > 0 ? 1 : 0);
}

runTests();
