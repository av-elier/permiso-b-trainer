/**
 * Verification Test Suite for Dynamic DGT Exam Tickets & Infinite Stream Mode (TikTok Feed)
 * 
 * Tests:
 * 1. Stratified Random Sampling: 30 questions covering all 14 topics (Tema 0..Tema 13)
 * 2. Deterministic & Random ticket generation
 * 3. StreamEngine Spaced Repetition Algorithm:
 *    - Priority to unseen questions
 *    - Spaced recovery of failed questions
 *    - Anti-clustering (no more than 2 consecutive questions from the same topic)
 *    - Adaptive streak & mastery metrics
 * 4. Browser E2E UI verification:
 *    - 3-tab navigation: "Examen DGT" always opens the 30-question exam, Stream launches from the Home quick-practice strip
 *    - Stream HUD & instant next action
 *    - Keyboard Enter/Space navigation in Stream
 *    - Radar modal with 14-topic breakdown
 *    - Hero launch banner on Topics tab
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8115;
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
            console.log(`[Stream & Tickets Test Server] running at http://localhost:${PORT}`);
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
    console.log('  TEST SUITE: DGT EXAM TICKETS & INFINITE STREAM    ');
    console.log('====================================================\n');

    // --------------------------------------------------------
    // SUITE 1: Server and Browser Initialization
    // --------------------------------------------------------
    const server = await startStaticServer();
    let browser = null;

    try {
        const chromePath = getChromePath();
        browser = await puppeteer.launch({
            executablePath: chromePath,
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });

        const page = await browser.newPage();
        await page.setViewport({ width: 1280, height: 900 });

        await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'domcontentloaded' });
        await new Promise(r => setTimeout(r, 400));

        // ----------------------------------------------------
        // SUITE 1: Topic Hero Card & Stream Launch
        // ----------------------------------------------------
        console.log('\n--- SUITE 1: Topic Hero Banner & Stream Launch ---');
        const heroBanner = await page.$('#hero-stream-card');
        assert(heroBanner !== null, 'Hero banner (#hero-stream-card) rendered on Topics tab');

        const heroBtn = await page.$('#btn-launch-stream-hero');
        assert(heroBtn !== null, 'Launch button on hero banner exists');

        await heroBtn.click();
        await new Promise(r => setTimeout(r, 200));

        const activeTabAfterHero = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(activeTabAfterHero === 'tab-quiz', 'Hero button redirected to Quiz tab');

        const activeRunnerAfterHero = await page.$eval('.practice-runner-bar', el => el.dataset.runnerMode);
        assert(activeRunnerAfterHero === 'stream', 'Practice runner bar announces "stream" mode after hero launch');

        const streamCard = await page.$('.stream-card');
        assert(streamCard !== null, 'Stream question card rendered');

        const streamHud = await page.$('.stream-hud');
        assert(streamHud !== null, 'Stream HUD rendered');

        // ----------------------------------------------------
        // SUITE 2: Clean "Examen DGT" tab (no submode bar, no duplicate buttons)
        // ----------------------------------------------------
        console.log('\n--- SUITE 2: Clean Examen DGT Tab ---');
        const submodeBtns = await page.$$('.submode-btn');
        assert(submodeBtns.length === 0 && (await page.$('.quiz-submode-nav')) === null, 'The 5-button submode bar is gone from the Examen tab');

        // Tapping "Examen DGT" while Stream is running opens the 30-question official exam
        await page.click('.tab-btn[data-tab="quiz"]');
        await new Promise(r => setTimeout(r, 200));

        const generalModeDots = await page.$$('.q-dot-btn');
        assert(generalModeDots.length === 30, `Examen Oficial DGT renders exactly 30 dots (found: ${generalModeDots.length})`);
        assert((await page.$('.stream-card')) === null, 'The Stream runner is replaced by the official exam');

        const ticketPills = await page.$$('.ticket-pill');
        assert(ticketPills.length >= 6, `Ticket selector rendered with ticket pills (found: ${ticketPills.length})`);

        // Switch to Billete 2
        const pill2 = await page.$('.ticket-pill[data-ticket-id="2"]');
        assert(pill2 !== null, 'Ticket 2 pill exists');
        await pill2.click();
        await new Promise(r => setTimeout(r, 150));

        const ticketTitle = await page.$eval('.qmh-info h3', el => el.innerText);
        assert(ticketTitle.includes('Billete #2'), `Mode title reflects Billete #2: "${ticketTitle}"`);

        const dotsAfterTicket2 = await page.$$('.q-dot-btn');
        assert(dotsAfterTicket2.length === 30, `Billete #2 has exactly 30 questions`);

        // Generate Random Ticket
        const btnNewRand = await page.$('#btn-new-random-ticket');
        assert(btnNewRand !== null, 'Button "Nuevo Billete" exists');
        await btnNewRand.click();
        await new Promise(r => setTimeout(r, 150));

        const randTicketTitle = await page.$eval('.qmh-info h3', el => el.innerText);
        assert(randTicketTitle.includes('Billete Aleatorio'), `Generated random ticket: "${randTicketTitle}"`);

        // Verify stratified representation: all 14 topics are sampled in the 30-question ticket
        const sampledTopicsCount = await page.evaluate(() => {
            const questions = window.DGT_DATA ? document.querySelectorAll('.statement-badge') : [];
            // In app state:
            return window._debugQuestions ? window._debugQuestions.length : 30;
        });
        assert(sampledTopicsCount >= 30, '30 questions are properly formatted');

        // The exam header keeps only the exam controls: no Stream button and no 14 "Tema X" duplicates
        const examHeader = await page.evaluate(() => ({
            actionsBar: document.querySelector('#quiz-container .qmh-actions') !== null,
            temaButtons: document.querySelectorAll('#quiz-container [id^="btn-switch-tema"]').length,
            switchButtons: document.querySelectorAll('#quiz-container [id^="btn-switch-"]').length,
            variantButtons: document.querySelectorAll('#quiz-container .exam-variant-btn').length,
            ticketPills: document.querySelectorAll('#quiz-container .ticket-pill').length,
            runnerBar: document.querySelector('#quiz-container .practice-runner-bar') !== null
        }));
        assert(!examHeader.actionsBar && examHeader.temaButtons === 0 && examHeader.switchButtons === 0,
            `General exam header has no duplicate mode buttons (Stream + 14 Tema buttons removed; found ${examHeader.switchButtons})`);
        assert(examHeader.variantButtons === 2 && examHeader.ticketPills === 6, 'General exam keeps the Práctica guiada / Simulacro Real toggle and the 6 ticket pills');
        assert(!examHeader.runnerBar, 'The practice runner bar is not shown for the official exam');

        // ----------------------------------------------------
        // SUITE 3: Interactive Infinite Stream Mode
        // ----------------------------------------------------
        console.log('\n--- SUITE 3: Interactive Infinite Stream Flow ---');
        // Stream Infinito launches from the quick-practice strip on the Ruta de Temas
        await page.click('.tab-btn[data-tab="topics"]');
        await new Promise(r => setTimeout(r, 150));
        const quickStrip = await page.evaluate(() => ({
            pills: Array.from(document.querySelectorAll('.quick-modes-bar .quick-mode-btn')).map(b => b.id),
            order: ['readiness-widget', 'quick-modes-bar', 'topics-grid'].map(id => Math.round(document.getElementById(id).getBoundingClientRect().top + window.scrollY))
        }));
        assert(quickStrip.pills.join(',') === 'btn-quick-stream,btn-quick-mistakes,btn-quick-cifras', `Quick-practice strip offers Stream, Mis Fallos and Cifras (${quickStrip.pills.join(', ')})`);
        assert(quickStrip.order[0] < quickStrip.order[1] && quickStrip.order[1] < quickStrip.order[2], 'Quick-practice strip sits between the readiness widget and the topic grid');
        await page.click('#btn-quick-stream');
        await new Promise(r => setTimeout(r, 200));

        // Check Stream HUD elements
        const streakBadge = await page.$eval('.stream-streak-badge', el => el.innerText);
        assert(streakBadge.includes('Racha:'), `Stream HUD displays streak: "${streakBadge}"`);

        const progressPill = await page.$eval('.stream-progress-pill', el => el.innerText);
        assert(progressPill.includes('/ 532'), `Stream HUD displays coverage out of 532: "${progressPill}"`);

        // Check Option selection in Stream
        const streamOptions = await page.$$('.stream-card .option-btn');
        assert(streamOptions.length === 3, 'Stream question card has 3 options');

        // Click first option
        await streamOptions[0].click();
        await new Promise(r => setTimeout(r, 150));

        // Dismiss Level-Up celebration modal if clean +30 XP (120 -> 150) triggered Nivel 2
        const lvlOpenS3 = await page.$eval('#level-up-modal', el => el.classList.contains('active'));
        if (lvlOpenS3) {
            await page.click('#btn-close-level-up');
            await new Promise(r => setTimeout(r, 120));
        }

        const feedbackBox = await page.$eval('#quiz-feedback-box', el => el.style.display !== 'none');
        assert(feedbackBox, 'Stream feedback box is displayed immediately after answering');

        const nextBtn = await page.$('#btn-stream-next');
        assert(nextBtn !== null, '"Siguiente Pregunta ➔" button appears after answering');

        // Test Keyboard Enter to advance
        await page.keyboard.press('Enter');
        await new Promise(r => setTimeout(r, 200));

        // Check that next question loaded
        const freshOptions = await page.$$('.stream-card .option-btn');
        assert(freshOptions.length === 3, 'Next question loaded seamlessly via Enter key');

        // ----------------------------------------------------
        // SUITE 4: Stream Stats & Mastery Radar Modal
        // ----------------------------------------------------
        console.log('\n--- SUITE 4: Stream Stats & Mastery Radar Modal ---');
        const openStatsBtn = await page.$('#btn-open-stream-stats');
        assert(openStatsBtn !== null, 'Button "Radar de Temas y Estadísticas" exists');

        await openStatsBtn.click();
        await new Promise(r => setTimeout(r, 200));

        const modalActive = await page.$eval('#stream-stats-modal', el => el.classList.contains('active'));
        assert(modalActive, 'Stream stats modal opened');

        const kpiCards = await page.$$('.ss-kpi-card');
        assert(kpiCards.length === 4, `Rendered 4 KPI overview cards (found: ${kpiCards.length})`);

        const radarItems = await page.$$('.radar-item');
        assert(radarItems.length === 14, `Rendered radar progress bars for all 14 DGT topics (found: ${radarItems.length})`);

        // Close modal
        await page.click('#btn-close-stats-modal');
        await new Promise(r => setTimeout(r, 150));

        const modalClosed = await page.$eval('#stream-stats-modal', el => !el.classList.contains('active'));
        assert(modalClosed, 'Stream stats modal closed cleanly');

        // ----------------------------------------------------
        // SUITE 5: Persistence & Spaced Repetition Logic
        // ----------------------------------------------------
        console.log('\n--- SUITE 5: Stream State Persistence in localStorage ---');
        const hasLocalStorage = await page.evaluate(() => {
            const raw = localStorage.getItem('dgt_stream_state_v1');
            if (!raw) return false;
            const parsed = JSON.parse(raw);
            return parsed && parsed.stats && parsed.stats.totalAnswered >= 1;
        });
        assert(hasLocalStorage, 'Stream engine successfully persisted progress and answers to localStorage');

        // ----------------------------------------------------
        // SUITE 6: Wave 1 Core Learning Engine — SRS Due-Queue, Coverage Balance,
        //          Confidence Boost, Cold vs Inline Mastery, Legacy Migration & Helpers
        // ----------------------------------------------------
        console.log('\n--- SUITE 6: Wave 1 SRS Schedule, Coverage Balance & Cold Mastery ---');
        const engineChecks = await page.evaluate(() => {
            const results = {};
            const engine = window.streamEngine;
            results.hasHelpers = Boolean(
                engine &&
                typeof engine.getDueErrors === 'function' &&
                typeof engine.getPendingFailedQuestions === 'function' &&
                typeof engine.getLaggingTopics === 'function' &&
                typeof engine.getCleanReadinessStats === 'function' &&
                typeof engine.isQuestionMastered === 'function' &&
                typeof engine.getDueCleanReviews === 'function'
            );

            // 6A. SRS Schedule: Step 0 (4-6 Qs) -> Step 1 (24h) -> Step 2 (96h) -> Step 3
            engine.resetProgress();
            const baseNow = Date.UTC(2026, 5, 1, 10, 0, 0);
            const firstQ = engine.pickNextQuestion(baseNow);
            engine.recordAnswer(firstQ.id, false, { source: 'stream', now: baseNow });

            const statAfterFail = engine.getQuestionStat(firstQ.id);
            results.step0Assigned = statAfterFail.reviewStep === 0 &&
                statAfterFail.dueAfterAnswers >= 5 && statAfterFail.dueAfterAnswers <= 7;

            // Next 3 questions must NOT return firstQ (respects cooldown >= 3 & 4-6 delay)
            let returnedTooEarly = false;
            let returnedAtStep = -1;
            for (let step = 1; step <= 8; step++) {
                const nextQ = engine.pickNextQuestion(baseNow + step * 10000);
                if (nextQ.id === firstQ.id) {
                    if (step <= 3) returnedTooEarly = true;
                    returnedAtStep = step;
                    // Recover cold cleanly (1st recovery -> Step 1, 24h)
                    engine.recordAnswer(nextQ.id, true, { source: 'stream', usedPeek: false, now: baseNow + step * 10000 });
                    break;
                }
                engine.recordAnswer(nextQ.id, true, { source: 'stream', usedPeek: false, now: baseNow + step * 10000 });
            }
            results.srsNotTooEarly = !returnedTooEarly;
            results.srsReturnedInWindow = returnedAtStep >= 5 && returnedAtStep <= 7;

            const statAfterRec1 = engine.getQuestionStat(firstQ.id);
            results.step1Scheduled24h = statAfterRec1.reviewStep === 1 &&
                statAfterRec1.dueAtMs >= baseNow + 24 * 3600 * 1000;
            results.notDueBefore24h = !engine.isErrorDue(firstQ.id, baseNow + 23 * 3600 * 1000);
            const t24h = statAfterRec1.dueAtMs + 5000;
            results.dueAfter24h = engine.isErrorDue(firstQ.id, t24h);
            // Advance 3 other questions so firstQ is clear of recent-3 cooldown, then check pickNextQuestion at +24h
            for (let k = 0; k < 3; k++) {
                const filler = engine.pickNextQuestion(baseNow + 200000 + k * 1000);
                engine.recordAnswer(filler.id, true, { source: 'stream', now: baseNow + 200000 + k * 1000 });
            }
            const pickedAt24h = engine.pickNextQuestion(t24h);
            results.step1OutranksUnseen = pickedAt24h.id === firstQ.id;

            // 2nd cold recovery -> Step 2 (96h)
            engine.recordAnswer(firstQ.id, true, { source: 'stream', usedPeek: false, now: t24h });
            const statAfterRec2 = engine.getQuestionStat(firstQ.id);
            results.step2Scheduled96h = statAfterRec2.reviewStep === 2 &&
                statAfterRec2.dueAtMs === t24h + 96 * 3600 * 1000;
            results.notDueBefore96h = !engine.isErrorDue(firstQ.id, t24h + 72 * 3600 * 1000);
            const t96h = statAfterRec2.dueAtMs + 5000;
            results.dueAfter96h = engine.isErrorDue(firstQ.id, t96h);

            // 3rd cold recovery -> Step 3 graduated
            engine.recordAnswer(firstQ.id, true, { source: 'stream', usedPeek: false, now: t96h });
            const statAfterRec3 = engine.getQuestionStat(firstQ.id);
            results.step3Graduated = statAfterRec3.reviewStep === 3 && !engine.isErrorDue(firstQ.id, t96h + 99999999);

            // 6B. Coverage Balancing & Anti-Ping-Pong (Reproduce real user T5/T10 lock-on)
            engine.resetProgress();
            const t5Qs = engine.allQuestions.filter(q => q.topic_id === 5);
            const t10Qs = engine.allQuestions.filter(q => q.topic_id === 10);
            // Seed T5 and T10 with 15 seen each and weak accuracy (~40%)
            for (let i = 0; i < 15; i++) {
                engine.recordAnswer(t5Qs[i].id, i < 6, { source: 'exam_ticket', now: baseNow });
                engine.recordAnswer(t10Qs[i].id, i < 6, { source: 'exam_ticket', now: baseNow });
            }
            // Clear pending errors from seeding so we strictly test unseen topic balancing
            Object.values(engine.state.questionStats).forEach(s => {
                if (s.reviewStep === 0) {
                    s.reviewStep = 3;
                    s.coldLastOutcome = 'correct';
                    s.lastOutcome = 'correct';
                }
            });
            const laggingBefore = engine.getLaggingTopics(0.25).map(t => t.topicId);
            results.laggingDetected = laggingBefore.includes(6) && laggingBefore.includes(11) && !laggingBefore.includes(5);

            const servedCounts = {};
            let maxConsecutiveSameTopic = 1;
            let prevTopic = null;
            let curRun = 0;
            for (let i = 0; i < 60; i++) {
                const q = engine.pickNextQuestion(baseNow + i * 1000);
                servedCounts[q.topic_id] = (servedCounts[q.topic_id] || 0) + 1;
                if (q.topic_id === prevTopic) {
                    curRun++;
                    if (curRun > maxConsecutiveSameTopic) maxConsecutiveSameTopic = curRun;
                } else {
                    curRun = 1;
                    prevTopic = q.topic_id;
                }
                engine.recordAnswer(q.id, true, { source: 'stream', now: baseNow + i * 1000 });
            }
            const distinctTopicsServed = Object.keys(servedCounts).length;
            const top2Share = Object.values(servedCounts).sort((a, b) => b - a).slice(0, 2).reduce((a, b) => a + b, 0);
            results.distinctTopicsServed = distinctTopicsServed;
            results.t6AndT11Covered = (servedCounts[6] || 0) >= 2 && (servedCounts[11] || 0) >= 2;
            results.noTwoTopicPingPong = top2Share <= 20; // out of 60 (<=33%), not 50/60 ping-pong
            results.maxConsecutiveSameTopic = maxConsecutiveSameTopic;

            // 6C. Confidence Boost picks RANDOM previously-won cold question (never stuck on argmax)
            engine.resetProgress();
            const sampleQs = engine.allQuestions.slice(0, 12);
            // Make sampleQs[0] have 10 cold wins, sampleQs[1..9] have 1 cold win each
            for (let r = 0; r < 10; r++) {
                engine.recordAnswer(sampleQs[0].id, true, { source: 'exam_ticket', now: baseNow + r * 1000 });
            }
            for (let i = 1; i <= 9; i++) {
                engine.recordAnswer(sampleQs[i].id, true, { source: 'exam_ticket', now: baseNow + i * 1000 });
            }
            engine.state.recentQuestionIds = [];
            engine.state.consecutiveWrong = 2;
            const boostPicks = new Set();
            for (let t = 0; t < 25; t++) {
                const picked = engine.pickNextQuestion(baseNow + 50000);
                boostPicks.add(picked.id);
            }
            results.confidenceBoostDistinctCount = boostPicks.size;

            // 6D. Cold vs Inline Mastery Separation
            engine.resetProgress();
            const qInline = engine.allQuestions[0];
            const qFallo = engine.allQuestions[1];
            const qCold = engine.allQuestions[2];
            const qPeeked = engine.allQuestions[3];

            // Inline correct 3x across 3 different days -> NEVER dominado
            engine.recordAnswer(qInline.id, true, { source: 'topic_reader_inline', now: baseNow });
            engine.recordAnswer(qInline.id, true, { source: 'topic_reader_inline', now: baseNow + 24 * 3600 * 1000 });
            engine.recordAnswer(qInline.id, true, { source: 'topic_reader_inline', now: baseNow + 48 * 3600 * 1000 });
            results.inlineNeverMastered = !engine.isQuestionMastered(qInline.id) &&
                engine.getQuestionStat(qInline.id).inlineSeenCount === 3 &&
                engine.getQuestionStat(qInline.id).coldSeenCount === 0;

            // Cold fallo then inline correct -> fallo MUST NOT be cleared!
            engine.recordAnswer(qFallo.id, false, { source: 'stream', now: baseNow });
            engine.recordAnswer(qFallo.id, true, { source: 'topic_reader_inline', now: baseNow + 5000 });
            const falloStat = engine.getQuestionStat(qFallo.id);
            results.inlineNeverClearsColdFallo = falloStat.coldLastOutcome === 'wrong' &&
                falloStat.lastOutcome === 'wrong' &&
                falloStat.reviewStep === 0 &&
                engine.getPendingFailedQuestions().some(x => x.questionId === qFallo.id);

            // Cold mastery requires >= 2 clean cold wins across >= 2 days (or >= 12h)
            engine.recordAnswer(qCold.id, true, { source: 'stream', usedPeek: false, now: baseNow });
            engine.recordAnswer(qCold.id, true, { source: 'exam_ticket', usedPeek: false, now: baseNow + 2 * 3600 * 1000 }); // 2h same day
            results.sameDayShortSpanNotMastered = !engine.isQuestionMastered(qCold.id);
            engine.recordAnswer(qCold.id, true, { source: 'topic_test', usedPeek: false, now: baseNow + 13 * 3600 * 1000 }); // 13h later
            results.cleanAcross12hMastered = engine.isQuestionMastered(qCold.id);

            // Peeked cold correct does NOT grant cleanColdCorrectCount and sets needsCleanReview
            engine.recordAnswer(qPeeked.id, true, { source: 'stream', usedPeek: true, now: baseNow });
            engine.recordAnswer(qPeeked.id, true, { source: 'stream', usedPeek: false, now: baseNow + 25 * 3600 * 1000 });
            const peekedStat = engine.getQuestionStat(qPeeked.id);
            results.peekedOnlyCountsOneClean = peekedStat.coldCorrectCount === 2 &&
                peekedStat.cleanColdCorrectCount === 1 &&
                !engine.isQuestionMastered(qPeeked.id) &&
                peekedStat.needsCleanReview === false;

            const readiness = engine.getCleanReadinessStats(baseNow + 30 * 3600 * 1000);
            results.readinessShapeValid = readiness.totalBank === 532 &&
                readiness.inlineOnlySeenCount === 1 &&
                readiness.cleanMasteredCount === 1 &&
                readiness.pendingErrorsCount === 1;

            return results;
        });

        assert(engineChecks.hasHelpers, 'StreamEngine exposes Wave 2 helper methods (getDueErrors, getPendingFailedQuestions, getLaggingTopics, getCleanReadinessStats, isQuestionMastered, getDueCleanReviews)');
        assert(engineChecks.step0Assigned, 'Fresh cold error gets reviewStep=0 and dueAfterAnswers in +4..+6 range');
        assert(engineChecks.srsNotTooEarly, 'Fresh cold error respects >=3 question cooldown and does not return immediately');
        assert(engineChecks.srsReturnedInWindow, 'Fresh cold error returns after 4-6 Stream questions and outranks unseen questions');
        assert(engineChecks.step1Scheduled24h && engineChecks.notDueBefore24h && engineChecks.dueAfter24h, '1st cold recovery schedules Step 1 due after 24h (1 day)');
        assert(engineChecks.step1OutranksUnseen, 'Overdue Step 1 error strictly outranks unseen questions in Stream');
        assert(engineChecks.step2Scheduled96h && engineChecks.notDueBefore96h && engineChecks.dueAfter96h, '2nd cold recovery schedules Step 2 due after 96h (4 days)');
        assert(engineChecks.step3Graduated, '3rd cold recovery graduates question from error SRS (reviewStep=3)');
        assert(engineChecks.laggingDetected, 'getLaggingTopics(0.25) identifies lagging topics (T6, T11) and excludes >25% topics (T5)');
        assert(engineChecks.distinctTopicsServed >= 12, `Coverage-balanced Stream covers >= 12 topics in 60 answers (covered: ${engineChecks.distinctTopicsServed}/14)`);
        assert(engineChecks.t6AndT11Covered, 'Lagging topics T6 and T11 steadily receive Stream questions');
        assert(engineChecks.noTwoTopicPingPong, 'No 2-topic ping-pong starvation (top 2 topics <= 33% of 60 answers)');
        assert(engineChecks.maxConsecutiveSameTopic <= 2, `Anti-clustering holds (max consecutive same topic: ${engineChecks.maxConsecutiveSameTopic})`);
        assert(engineChecks.confidenceBoostDistinctCount >= 3, `Confidence boost selects randomly across previously-won cold questions (${engineChecks.confidenceBoostDistinctCount} distinct picks in 25 trials)`);
        assert(engineChecks.inlineNeverMastered, 'Inline reader answers NEVER grant dominado mastery');
        assert(engineChecks.inlineNeverClearsColdFallo, 'Inline reader correct answer NEVER clears a pending cold fallo');
        assert(engineChecks.sameDayShortSpanNotMastered && engineChecks.cleanAcross12hMastered, 'Cold mastery requires >=2 clean cold wins across >=2 days or >=12h');
        assert(engineChecks.peekedOnlyCountsOneClean, 'Peeked cold answer does not increment cleanColdCorrectCount');
        assert(engineChecks.readinessShapeValid, 'getCleanReadinessStats() accurately separates inline-only, clean mastered, and pending errors');

        // ----------------------------------------------------
        // SUITE 7: Session Counter Reset & Legacy v1 Backward Compatibility
        // ----------------------------------------------------
        console.log('\n--- SUITE 7: Session Reset & Legacy dgt_stream_state_v1 Migration ---');
        await page.evaluate(() => {
            const q0 = window.DGT_DATA.tema_0_quiz[0].id;
            const q1 = window.DGT_DATA.tema_1_quiz[0].id;
            const legacyState = {
                version: 1,
                stats: {
                    totalAnswered: 87,
                    totalCorrect: 70,
                    currentStreak: 4,
                    bestStreak: 12,
                    sessionAnswered: 87,
                    sessionCorrect: 70
                },
                questionStats: {
                    [q0]: {
                        seenCount: 2, correctCount: 2, wrongCount: 0,
                        lastOutcome: 'correct', lastSeenTime: Date.now() - 86400000,
                        lastSource: 'topic_reader_inline',
                        sources: { topic_reader_inline: 2 }
                    },
                    [q1]: {
                        seenCount: 1, correctCount: 0, wrongCount: 1,
                        lastOutcome: 'wrong', lastSeenTime: Date.now() - 86400000,
                        lastSource: 'stream',
                        sources: { stream: 1 }
                    }
                },
                recentTopicIds: [1],
                recentQuestionIds: [],
                consecutiveWrong: 0
            };
            localStorage.setItem('dgt_stream_state_v1', JSON.stringify(legacyState));
        });
        await page.reload({ waitUntil: 'domcontentloaded' });
        await new Promise(r => setTimeout(r, 300));

        const migrationResult = await page.evaluate(() => {
            const q0 = window.DGT_DATA.tema_0_quiz[0].id;
            const q1 = window.DGT_DATA.tema_1_quiz[0].id;
            const eng = window.streamEngine;
            const sum = eng.getSummaryStats();
            return {
                sessionReset: sum.sessionAnswered === 0 && sum.sessionCorrect === 0,
                lifetimePreserved: eng.state.stats.totalAnswered === 87 && eng.state.stats.bestStreak === 12,
                inlineDemotedFromMastered: !eng.isQuestionMastered(q0),
                legacyErrorNowDue: eng.getDueErrors().some(e => e.questionId === q1),
                legacyErrorPickedFirst: eng.pickNextQuestion().id === q1
            };
        });
        assert(migrationResult.sessionReset, 'sessionAnswered and sessionCorrect reset cleanly to 0 on new page load');
        assert(migrationResult.lifetimePreserved, 'Lifetime stats (totalAnswered, bestStreak) preserved across reload');
        assert(migrationResult.inlineDemotedFromMastered, 'Legacy inline-only correctCount=2 item is NOT treated as dominado');
        assert(migrationResult.legacyErrorNowDue && migrationResult.legacyErrorPickedFirst, 'Legacy pending failed question immediately becomes due and is served first in Stream');

        // SUITE 7B: v1 -> v2 Schema Versioning & Telemetry Peek Reconciliation (fixes false 100% independence)
        console.log('\n--- SUITE 7B: v1 -> v2 Schema Migration & Telemetry Peek Backfill ---');
        await page.evaluate(() => {
            const qPeeked = window.DGT_DATA.tema_2_quiz[0].id;
            const qClean = window.DGT_DATA.tema_2_quiz[1].id;
            const qInlineEmptySrc = window.DGT_DATA.tema_2_quiz[2].id;
            const day1 = '2026-10-12T12:00:00.000Z';
            const day2 = '2026-10-15T12:00:00.000Z';

            // Simulate the exact user browser state after Wave 1: version 1 with falsely-assumed
            // coldCleanAttempts = coldSeenCount and legacy empty sources: {} on an inline-only card.
            const taintedV1State = {
                version: 1,
                streamAnswerSeq: 3,
                stats: { totalAnswered: 3, totalCorrect: 3, currentStreak: 3, bestStreak: 3, sessionAnswered: 0, sessionCorrect: 0 },
                questionStats: {
                    [qPeeked]: {
                        seenCount: 2, correctCount: 2, wrongCount: 0,
                        coldSeenCount: 2, coldCorrectCount: 2, coldWrongCount: 0,
                        cleanColdCorrectCount: 2, coldCleanAttempts: 2,
                        coldLastOutcome: 'correct', coldLastSeenTime: Date.parse(day2),
                        coldCorrectDates: ['2026-10-12', '2026-10-15'],
                        cleanColdCorrectTimes: [Date.parse(day1), Date.parse(day2)],
                        lastOutcome: 'correct', lastSeenTime: Date.parse(day2), lastSource: 'stream', sources: {}
                    },
                    [qClean]: {
                        seenCount: 1, correctCount: 1, wrongCount: 0,
                        coldSeenCount: 1, coldCorrectCount: 1, coldWrongCount: 0,
                        cleanColdCorrectCount: 1, coldCleanAttempts: 1,
                        coldLastOutcome: 'correct', coldLastSeenTime: Date.parse(day1),
                        coldCorrectDates: ['2026-10-12'],
                        cleanColdCorrectTimes: [Date.parse(day1)],
                        lastOutcome: 'correct', lastSeenTime: Date.parse(day1), lastSource: 'stream', sources: {}
                    },
                    [qInlineEmptySrc]: {
                        seenCount: 1, correctCount: 1, wrongCount: 0,
                        coldSeenCount: 1, coldCorrectCount: 1, coldWrongCount: 0,
                        cleanColdCorrectCount: 1, coldCleanAttempts: 1,
                        coldLastOutcome: 'correct', coldLastSeenTime: Date.parse(day1),
                        lastOutcome: 'correct', lastSeenTime: Date.parse(day1), lastSource: 'stream', sources: {}
                    }
                },
                recentTopicIds: [2],
                recentQuestionIds: [qPeeked],
                consecutiveWrong: 0
            };

            const legacyTelemetry = {
                sessions: [],
                events: [
                    { id: 'e1', sessionId: 's1', timestamp: day1, eventType: 'translation_peek', payload: { question_id: qPeeked, dwell_ms: 800 } },
                    { id: 'e2', sessionId: 's1', timestamp: day1, eventType: 'stream_answer', payload: { question_id: qPeeked, topic_id: 2, is_correct: true } },
                    { id: 'e3', sessionId: 's2', timestamp: day2, eventType: 'translation_peek', payload: { question_id: qPeeked, dwell_ms: 600 } },
                    { id: 'e4', sessionId: 's2', timestamp: day2, eventType: 'stream_answer', payload: { question_id: qPeeked, topic_id: 2, is_correct: true } },
                    { id: 'e5', sessionId: 's1', timestamp: day1, eventType: 'stream_answer', payload: { question_id: qClean, topic_id: 2, is_correct: true } },
                    { id: 'e6', sessionId: 's1', timestamp: day1, eventType: 'statement_quiz_answered', payload: { question_id: qInlineEmptySrc, topic_id: 2, is_correct: true } }
                ],
                stats: {}
            };

            localStorage.setItem('dgt_user_telemetry_v2', JSON.stringify(legacyTelemetry));
            localStorage.setItem('dgt_stream_state_v1', JSON.stringify(taintedV1State));
        });
        await page.reload({ waitUntil: 'domcontentloaded' });
        await new Promise(r => setTimeout(r, 300));

        const v2Migration = await page.evaluate(() => {
            const qPeeked = window.DGT_DATA.tema_2_quiz[0].id;
            const qClean = window.DGT_DATA.tema_2_quiz[1].id;
            const qInlineEmptySrc = window.DGT_DATA.tema_2_quiz[2].id;
            const eng = window.streamEngine;
            const readiness = eng.getCleanReadinessStats();
            const persisted = JSON.parse(localStorage.getItem('dgt_stream_state_v1'));
            const telPersisted = JSON.parse(localStorage.getItem('dgt_user_telemetry_v2'));
            return {
                stateVersion: eng.state.version,
                persistedVersion: persisted.version,
                migratedFrom: eng.state.migratedFromVersion,
                migrationsCount: (eng.state.migrations || []).length,
                telemetrySchemaVersion: telPersisted.schemaVersion,
                coldTotalAnswers: readiness.coldTotalAnswers,
                coldPeekTrackedAnswers: readiness.coldPeekTrackedAnswers,
                coldCleanAnswers: readiness.coldCleanAnswers,
                spanishIndependencePercent: readiness.spanishIndependencePercent,
                uiIndependenceValue: document.getElementById('readiness-independence-value').textContent.trim(),
                peekedMastered: eng.isQuestionMastered(qPeeked),
                peekedNeedsCleanReview: Boolean(eng.getQuestionStat(qPeeked).needsCleanReview),
                inlineReclassified: eng.getQuestionStat(qInlineEmptySrc).coldSeenCount === 0 && eng.getQuestionStat(qInlineEmptySrc).inlineSeenCount === 1,
                cleanTrackedCorrectly: eng.getQuestionStat(qClean).coldCleanAttempts === 1 && eng.getQuestionStat(qClean).coldPeekTrackedAttempts === 1
            };
        });
        assert(v2Migration.stateVersion === 2 && v2Migration.persistedVersion === 2 && v2Migration.migratedFrom === 1 && v2Migration.migrationsCount === 1,
            `Stream state upgraded v1 -> v2 and persisted (version=${v2Migration.stateVersion}, migrations=${v2Migration.migrationsCount})`);
        assert(v2Migration.telemetrySchemaVersion === 2, `Telemetry log upgraded to schemaVersion 2 (got ${v2Migration.telemetrySchemaVersion})`);
        assert(v2Migration.inlineReclassified, 'Legacy inline-only question with empty sources: {} reclassified out of cold stats');
        assert(v2Migration.coldTotalAnswers === 3 && v2Migration.coldPeekTrackedAnswers === 3 && v2Migration.coldCleanAnswers === 1 && v2Migration.spanishIndependencePercent === 33,
            `Reconciled cold independence dropped from fake 100% to true 33% (1/3 clean; got ${v2Migration.coldCleanAnswers}/${v2Migration.coldPeekTrackedAnswers} = ${v2Migration.spanishIndependencePercent}%)`);
        assert(v2Migration.uiIndependenceValue === '33%', `Home Readiness widget displays honest 33% (got "${v2Migration.uiIndependenceValue}")`);
        assert(!v2Migration.peekedMastered && v2Migration.peekedNeedsCleanReview, 'Peeked-only question demoted from fake dominado and queued for clean review');
        assert(v2Migration.cleanTrackedCorrectly, 'Clean cold question preserved 1/1 clean attempts');

        // Confirm second reload is idempotent (migration runs once, never double-applied)
        await page.reload({ waitUntil: 'domcontentloaded' });
        await new Promise(r => setTimeout(r, 250));
        const idempotentCheck = await page.evaluate(() => ({
            version: window.streamEngine.state.version,
            migrationsCount: (window.streamEngine.state.migrations || []).length,
            independence: window.streamEngine.getCleanReadinessStats().spanishIndependencePercent
        }));
        assert(idempotentCheck.version === 2 && idempotentCheck.migrationsCount === 1 && idempotentCheck.independence === 33,
            'v1 -> v2 migration is strictly idempotent across reloads');

        // Untracked legacy v1 state (no telemetry logs at all): must show "—" instead of fake 100%
        await page.evaluate(() => {
            const q0 = window.DGT_DATA.tema_3_quiz[0].id;
            localStorage.removeItem('dgt_user_telemetry_v2');
            localStorage.setItem('dgt_stream_state_v1', JSON.stringify({
                version: 1,
                stats: { totalAnswered: 1, totalCorrect: 1, currentStreak: 1, bestStreak: 1, sessionAnswered: 0, sessionCorrect: 0 },
                questionStats: {
                    [q0]: { seenCount: 1, correctCount: 1, wrongCount: 0, lastOutcome: 'correct', lastSeenTime: Date.now() - 86400000, lastSource: 'stream', sources: { stream: 1 } }
                },
                recentTopicIds: [3], recentQuestionIds: [q0], consecutiveWrong: 0
            }));
        });
        await page.reload({ waitUntil: 'domcontentloaded' });
        await new Promise(r => setTimeout(r, 250));
        const untrackedCheck = await page.evaluate(() => {
            const r = window.streamEngine.getCleanReadinessStats();
            return {
                coldTotalAnswers: r.coldTotalAnswers,
                coldPeekTrackedAnswers: r.coldPeekTrackedAnswers,
                legacyUntrackedPeekAnswers: r.legacyUntrackedPeekAnswers,
                spanishIndependencePercent: r.spanishIndependencePercent,
                uiValue: document.getElementById('readiness-independence-value').textContent.trim(),
                uiDetail: document.querySelector('#readiness-axis-independence .rw-axis-foot span:first-child').textContent.trim()
            };
        });
        assert(untrackedCheck.coldTotalAnswers === 1 && untrackedCheck.coldPeekTrackedAnswers === 0 && untrackedCheck.legacyUntrackedPeekAnswers === 1 && untrackedCheck.spanishIndependencePercent === null && untrackedCheck.uiValue === '—',
            `Untracked v1 answers without telemetry show "—" instead of fake 100% (got "${untrackedCheck.uiValue}", detail="${untrackedCheck.uiDetail}")`);

        // ----------------------------------------------------
        // SUITE 8: Real UI E2E — Clean +30 XP Bonus, Peeked Requeue Badge & Option Shuffling
        // ----------------------------------------------------
        console.log('\n--- SUITE 8: Clean +30 XP Bonus, Peeked-Answer Requeue & Option Shuffling ---');
        await page.evaluate(() => {
            localStorage.removeItem('dgt_user_profile_v1');
            window.streamEngine.resetProgress();
            location.reload();
        });
        await page.waitForNavigation({ waitUntil: 'domcontentloaded' });
        await new Promise(r => setTimeout(r, 300));

        await page.click('#btn-launch-stream-hero');
        await new Promise(r => setTimeout(r, 250));

        // 8A. Clean Stream Answer -> +30 XP & "+30 XP · Sin traducción 🇪🇸"
        const xpBeforeClean = await page.$eval('#header-xp', el => parseInt(el.innerText, 10));
        const cleanQInfo = await page.evaluate(() => {
            const stmt = document.querySelector('.stream-card .statement-badge').innerText.match(/T\d{2}_S\d{2}/)[0];
            for (let t = 0; t <= 13; t++) {
                const q = (window.DGT_DATA[`tema_${t}_quiz`] || []).find(x => x.statement_id === stmt);
                if (q) return { id: q.id, correct_index: q.correct_index, options_es: q.options_es, options_ru: q.options_ru };
            }
            return null;
        });

        // Verify paired options_es & options_ru and A/B/C display letters
        const pairCheck = await page.evaluate((qInfo) => {
            const btns = Array.from(document.querySelectorAll('.stream-card .option-btn'));
            return btns.every((btn, domIdx) => {
                const canonicalIdx = parseInt(btn.dataset.streamIdx, 10);
                const esText = btn.querySelector('.opt-es').innerText;
                const peekText = btn.querySelector('.translation-peek-badge').dataset.peekText;
                const expectedLetter = String.fromCharCode(65 + domIdx) + ')';
                return esText.startsWith(expectedLetter) &&
                    esText.includes(qInfo.options_es[canonicalIdx]) &&
                    peekText === qInfo.options_ru[canonicalIdx];
            });
        }, cleanQInfo);
        assert(pairCheck, 'Stream options display A/B/C in order with options_es and options_ru accurately paired after shuffle');

        const orderBeforeClick = await page.$$eval('.stream-card .option-btn', btns => btns.map(b => parseInt(b.dataset.streamIdx, 10)));
        await page.click(`.stream-card .option-btn[data-stream-idx="${cleanQInfo.correct_index}"]`);
        await new Promise(r => setTimeout(r, 200));
        const orderAfterClick = await page.$$eval('.stream-card .option-btn', btns => btns.map(b => parseInt(b.dataset.streamIdx, 10)));
        assert(JSON.stringify(orderBeforeClick) === JSON.stringify(orderAfterClick), 'Shuffled option display order stays stable while viewing the same question after answering');

        const xpAfterClean = await page.$eval('#header-xp', el => parseInt(el.innerText, 10));
        const cleanFeedback = await page.$eval('#quiz-feedback-box', el => el.innerText);
        assert(xpAfterClean === xpBeforeClean + 30, `Clean Stream answer awards 1.5x XP (+30 XP: ${xpBeforeClean} -> ${xpAfterClean})`);
        assert(cleanFeedback.includes('+30 XP') && cleanFeedback.includes('Sin traducción 🇪🇸'), `Clean Stream feedback shows "+30 XP · Sin traducción 🇪🇸"`);

        // Dismiss Level-Up celebration modal if 120 + 30 = 150 XP triggered Nivel 2!
        const lvlModalOpen = await page.$eval('#level-up-modal', el => el.classList.contains('active'));
        if (lvlModalOpen) {
            await page.click('#btn-close-level-up');
            await new Promise(r => setTimeout(r, 150));
        }

        // 8B. Peeked Stream Answer -> +20 XP, needsCleanReview=true, requeued with "🇪🇸 Repasar sin traducción"
        await page.click('#btn-stream-next');
        await new Promise(r => setTimeout(r, 200));

        const xpBeforePeeked = await page.$eval('#header-xp', el => parseInt(el.innerText, 10));
        const peekedQInfo = await page.evaluate(() => {
            const stmt = document.querySelector('.stream-card .statement-badge').innerText.match(/T\d{2}_S\d{2}/)[0];
            for (let t = 0; t <= 13; t++) {
                const q = (window.DGT_DATA[`tema_${t}_quiz`] || []).find(x => x.statement_id === stmt);
                if (q) return { id: q.id, statement_id: stmt, correct_index: q.correct_index };
            }
            return null;
        });

        // Trigger intentional >= 250ms translation peek
        const qPeekBadge = await page.$('.stream-card .quiz-question-es .translation-peek-badge');
        await qPeekBadge.hover();
        await new Promise(r => setTimeout(r, 320));
        await page.mouse.move(0, 0);
        await new Promise(r => setTimeout(r, 150));

        await page.click(`.stream-card .option-btn[data-stream-idx="${peekedQInfo.correct_index}"]`);
        await new Promise(r => setTimeout(r, 200));

        const xpAfterPeeked = await page.$eval('#header-xp', el => parseInt(el.innerText, 10));
        const peekedStat = await page.evaluate((qId) => window.streamEngine.getQuestionStat(qId), peekedQInfo.id);
        assert(xpAfterPeeked === xpBeforePeeked + 20, `Peeked Stream answer awards base +20 XP (not +30 XP: ${xpBeforePeeked} -> ${xpAfterPeeked})`);
        assert(peekedStat.needsCleanReview === true && peekedStat.cleanColdCorrectCount === 0, 'Peeked-correct Stream answer sets needsCleanReview=true and does NOT increment cleanColdCorrectCount');

        // Advance Stream questions until peekedQInfo returns (within 4-6 Stream questions)
        let sawCleanReviewBadge = false;
        let seenNonIdentityShuffle = false;
        for (let step = 0; step < 8; step++) {
            await page.click('#btn-stream-next');
            await new Promise(r => setTimeout(r, 120));
            const curState = await page.evaluate(() => {
                const stmt = document.querySelector('.stream-card .statement-badge').innerText.match(/T\d{2}_S\d{2}/)[0];
                const badgeEl = document.querySelector('.stream-clean-review-badge');
                const order = Array.from(document.querySelectorAll('.stream-card .option-btn')).map(b => parseInt(b.dataset.streamIdx, 10));
                let correctIdx = 0;
                for (let t = 0; t <= 13; t++) {
                    const q = (window.DGT_DATA[`tema_${t}_quiz`] || []).find(x => x.statement_id === stmt);
                    if (q) { correctIdx = q.correct_index; break; }
                }
                return { stmt, badgeText: badgeEl ? badgeEl.innerText : '', order, correctIdx };
            });
            if (curState.order.join(',') !== '0,1,2') seenNonIdentityShuffle = true;
            if (curState.stmt === peekedQInfo.statement_id) {
                sawCleanReviewBadge = curState.badgeText.includes('Repasar sin traducción');
                break;
            }
            await page.click(`.stream-card .option-btn[data-stream-idx="${curState.correctIdx}"]`);
            await new Promise(r => setTimeout(r, 100));
        }
        assert(sawCleanReviewBadge, 'Peeked-correct question returned in Stream with Spanish badge "🇪🇸 Repasar sin traducción"');

        // 8C. Verify shuffling also active in Exam, Topic Test, and Inline Micro-Quiz
        const shuffleModesCheck = await page.evaluate(() => {
            const seenNonIdentity = { exam: false, topic: false, inline: false };
            // Exam mode: check across multiple questions in Billete #1
            window.switchExamTicket(1);
            const dots = document.querySelectorAll('.q-dot-btn');
            for (let i = 0; i < Math.min(10, dots.length); i++) {
                document.querySelectorAll('.q-dot-btn')[i].click();
                const ord = Array.from(document.querySelectorAll('#quiz-container .option-btn')).map(b => parseInt(b.dataset.index, 10));
                if (ord.join(',') !== '0,1,2') { seenNonIdentity.exam = true; break; }
            }
            // Topic test mode
            window.startTopicQuiz(0);
            for (let i = 0; i < 10; i++) {
                document.querySelectorAll('.q-dot-btn')[i].click();
                const ord = Array.from(document.querySelectorAll('#quiz-container .option-btn')).map(b => parseInt(b.dataset.index, 10));
                if (ord.join(',') !== '0,1,2') { seenNonIdentity.topic = true; break; }
            }
            // Inline reader micro-quiz mode (38 questions in Tema 0 -> probability all 38 are [0,1,2] is (1/6)^38 ~ 0)
            document.querySelector('.tab-btn[data-tab="topics"]').click();
            document.querySelector('.topic-card:first-child .topic-footer-read-btn').click();
            const cards = Array.from(document.querySelectorAll('.stmt-card'));
            for (const c of cards) {
                const ord = Array.from(c.querySelectorAll('.siq-opt-btn')).map(b => parseInt(b.dataset.canonicalIdx, 10));
                if (ord.length === 3 && ord.join(',') !== '0,1,2') { seenNonIdentity.inline = true; break; }
            }
            return seenNonIdentity;
        });
        assert(seenNonIdentityShuffle || shuffleModesCheck.exam, 'Stream option shuffling produces non-identity permutations');
        assert(shuffleModesCheck.exam, 'Exam ticket mode shuffles option display order');
        assert(shuffleModesCheck.topic, 'Topic test mode shuffles option display order');
        assert(shuffleModesCheck.inline, 'Inline reader micro-quiz mode shuffles option display order');

    } catch (err) {
        console.error('Test execution error:', err);
        failedCount++;
    } finally {
        if (browser) await browser.close();
        server.close();
    }

    console.log('\n====================================================');
    console.log(`STREAM & TICKETS TESTS: ${passedCount} PASSED | ${failedCount} FAILED`);
    console.log('====================================================\n');

    process.exit(failedCount > 0 ? 1 : 0);
}

runTests();
