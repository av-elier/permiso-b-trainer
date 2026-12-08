/**
 * E2E Verification Test Suite for «Misión de Hoy · 10 preguntas» and the 3-Axis
 * Readiness Widget («Preparación Real DGT»).
 *
 * Suites:
 * 1. Fresh learner: hero composition preview and honest "no data" readiness axes
 * 2. Mission composition built from StreamEngine queues (errors, lagging topics,
 *    no-translation challenges, balanced backfill) with no duplicated questions
 * 3. Readiness widget mirrors streamEngine.getCleanReadinessStats() exactly
 * 4. Mission runner: progress, slot tags, locked [ 🇷🇺 ] peeks on challenge cards,
 *    Mission Complete card, once-per-day +50 XP bonus and localStorage persistence
 * 5. Mobile portrait (390x844): zero horizontal overflow
 * 6. Offline file:// autonomy
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8125;
const ROOT_DIR = path.resolve(__dirname, '..');
const MOBILE_VIEWPORT = { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true, isLandscape: false };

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

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml'
};

function startStaticServer() {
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
            res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
            res.end(data);
        });
    });
    return new Promise((resolve) => {
        server.listen(PORT, () => {
            console.log(`[Daily Mission Test Server] running at http://localhost:${PORT}`);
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

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

// Shared in-page helpers installed on every load (question lookup by id, modal dismiss).
const PAGE_HELPERS = () => {
    window.__questionById = null;
    window.__findQuestion = (id) => {
        if (!window.__questionById) {
            window.__questionById = {};
            for (let t = 0; t <= 13; t++) {
                (window.DGT_DATA[`tema_${t}_quiz`] || []).forEach(q => { window.__questionById[q.id] = q; });
            }
        }
        return window.__questionById[id] || null;
    };
    window.__dismissLevelUp = () => {
        const modal = document.getElementById('level-up-modal');
        if (modal && modal.classList.contains('active')) {
            document.getElementById('btn-close-level-up').click();
        }
    };
};

async function loadApp(page, url = `http://localhost:${PORT}/index.html`) {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.evaluate(PAGE_HELPERS);
    await sleep(350);
}

async function readWidget(page) {
    return page.evaluate(() => {
        const widget = document.getElementById('readiness-widget');
        const axis = (key) => {
            const el = widget.querySelector(`.rw-axis[data-axis="${key}"]`);
            return {
                valueText: el.querySelector('.rw-axis-value').innerText.trim(),
                dataValue: el.dataset.value,
                target: parseInt(el.dataset.target, 10),
                atTarget: el.classList.contains('at-target'),
                fillWidth: el.querySelector('.rw-bar-fill').style.width,
                markerLeft: el.querySelector('.rw-bar-target').style.left,
                detail: el.querySelector('.rw-axis-foot span:first-child').innerText.trim()
            };
        };
        return {
            coverage: axis('coverage'),
            accuracy: axis('accuracy'),
            independence: axis('independence'),
            summary: document.getElementById('readiness-axes-summary').innerText.trim(),
            axisCount: widget.querySelectorAll('.rw-axis').length
        };
    });
}

async function runMissionViaUi(page, { wrongAtPosition = -1, expectChallengeLock = true } = {}) {
    await page.evaluate(PAGE_HELPERS);
    const seenSlots = [];
    const challengeLocksVerified = [];
    for (let i = 0; i < 10; i++) {
        const cardInfo = await page.evaluate(() => {
            const card = document.getElementById('mission-question-card');
            const tag = document.getElementById('mission-slot-tag');
            return {
                questionId: card.dataset.questionId,
                slot: card.dataset.slot,
                peekLocked: card.dataset.peekLocked,
                badgeCount: card.querySelectorAll('.translation-peek-badge').length,
                hasLockChip: Boolean(card.querySelector('.mission-peek-lock')),
                slotTag: tag.innerText.trim(),
                title: document.getElementById('mission-title').innerText.trim(),
                progressWidth: document.getElementById('mission-progress-fill').style.width
            };
        });
        seenSlots.push(cardInfo.slot);

        if (expectChallengeLock && cardInfo.slot === 'challenge') {
            const lockedBeforeAnswer = cardInfo.peekLocked === 'true' && cardInfo.badgeCount === 0 && cardInfo.hasLockChip;
            challengeLocksVerified.push(lockedBeforeAnswer);
        } else if (expectChallengeLock) {
            challengeLocksVerified.push(cardInfo.badgeCount > 0 && cardInfo.peekLocked === 'false');
        }

        const q = await page.evaluate((id) => {
            const found = window.__findQuestion(id);
            return found ? { correct_index: found.correct_index, hasRu: Boolean(found.question_ru), hasExplanationRu: Boolean(found.explanation_ru) } : null;
        }, cardInfo.questionId);
        if (!q) throw new Error(`Question ${cardInfo.questionId} not found in DGT_DATA`);

        const wrongOption = [0, 1, 2].find(idx => idx !== q.correct_index);
        const pick = (i === wrongAtPosition) ? wrongOption : q.correct_index;
        // Bring the option into a comfortable reading position first: on mobile the fixed
        // bottom navigation bar covers the very bottom edge of the viewport.
        const optionSelector = `#mission-question-card .option-btn[data-mission-idx="${pick}"]`;
        await page.evaluate((selector) => document.querySelector(selector).scrollIntoView({ block: 'center' }), optionSelector);
        await sleep(60);
        await page.click(optionSelector);
        await sleep(120);

        if (expectChallengeLock && cardInfo.slot === 'challenge') {
            const afterAnswer = await page.evaluate(() => ({
                badgeCount: document.querySelectorAll('#mission-question-card .translation-peek-badge').length,
                feedbackVisible: getComputedStyle(document.getElementById('quiz-feedback-box')).display !== 'none'
            }));
            challengeLocksVerified.push(afterAnswer.badgeCount >= 4 && afterAnswer.feedbackVisible);
        }

        await page.evaluate(() => window.__dismissLevelUp());
        await page.evaluate(() => document.getElementById('btn-mission-next').scrollIntoView({ block: 'center' }));
        await page.click('#btn-mission-next');
        await sleep(120);
    }
    return { seenSlots, challengeLocksVerified };
}

async function runTests() {
    console.log('====================================================');
    console.log('  TEST SUITE: DAILY MISSION & 3-AXIS READINESS       ');
    console.log('====================================================\n');

    const server = await startStaticServer();
    let browser = null;

    try {
        browser = await puppeteer.launch({
            executablePath: getChromePath(),
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        const page = await browser.newPage();
        page.on('pageerror', (err) => {
            console.error(`  [Uncaught Page Error] ${err.toString()}`);
            failedCount++;
        });
        await page.setViewport({ width: 1280, height: 900 });
        await loadApp(page);

        // ----------------------------------------------------
        // SUITE 1: Fresh learner — hero preview & honest readiness
        // ----------------------------------------------------
        console.log('--- SUITE 1: Fresh learner hero & readiness ---');
        const freshState = await page.evaluate(() => {
            window.streamEngine.resetProgress();
            localStorage.removeItem('dgt_daily_mission_v1');
            return { totalAnswered: window.streamEngine.state.stats.totalAnswered };
        });
        assert(freshState.totalAnswered === 0, 'Fresh learner starts with an empty StreamEngine state');

        const hero = await page.evaluate(() => ({
            card: Boolean(document.getElementById('hero-stream-card')),
            title: document.getElementById('hero-mission-title').innerText.trim(),
            missionBtn: Boolean(document.getElementById('btn-launch-daily-mission')),
            streamBtn: Boolean(document.getElementById('btn-launch-stream-hero')),
            chips: Array.from(document.querySelectorAll('#mission-breakdown .mb-chip')).map(c => ({ slot: c.dataset.missionSlot, text: c.innerText.trim() }))
        }));
        assert(hero.card && hero.title.includes('Misión de Hoy · 10 preguntas'), `Hero title announces the daily mission: "${hero.title}"`);
        assert(hero.missionBtn && hero.streamBtn, 'Hero keeps both the mission CTA (#btn-launch-daily-mission) and the classic Stream button (#btn-launch-stream-hero)');
        assert(hero.chips.find(c => c.slot === 'challenge') && hero.chips.find(c => c.slot === 'challenge').text.endsWith('2')
            && !hero.chips.find(c => c.slot === 'error'), `Fresh hero breakdown shows 2 no-translation challenges and no error slots (${hero.chips.map(c => c.text).join(' · ')})`);
        assert(hero.chips.filter(c => c.slot === 'lagging' || c.slot === 'fresh').reduce((sum, c) => sum + parseInt(c.text.trim().split(/\s+/).pop(), 10), 0) === 8,
            'Fresh hero breakdown backfills to 8 unseen questions');

        const freshWidget = await readWidget(page);
        assert(freshWidget.axisCount === 3, 'Readiness widget renders exactly 3 axes');
        assert(freshWidget.coverage.valueText === '0%' && freshWidget.coverage.detail === '0 / 532 preguntas vistas', `Cold coverage reads 0% for a fresh learner (${freshWidget.coverage.detail})`);
        assert(freshWidget.accuracy.valueText === '—' && freshWidget.independence.valueText === '—', 'Cold accuracy and Spanish independence show "—" when there are no cold answers');
        assert(freshWidget.coverage.target === 85 && freshWidget.accuracy.target === 90 && freshWidget.independence.target === 85, 'Axis targets are 85% coverage, 90% accuracy, 85% independence');
        assert(freshWidget.coverage.markerLeft === '85%' && freshWidget.accuracy.markerLeft === '90%' && freshWidget.independence.markerLeft === '85%', 'Target markers are positioned on each axis bar');
        assert(freshWidget.summary === '0 / 3 ejes en objetivo' && !freshWidget.coverage.atTarget, 'No axis is reported "at target" for a fresh learner (no false ready verdict)');

        // ----------------------------------------------------
        // SUITE 2: Mission composition from StreamEngine queues
        // ----------------------------------------------------
        console.log('\n--- SUITE 2: Mission composition (errors, lagging topics, challenges, backfill) ---');
        const composition = await page.evaluate(() => {
            const engine = window.streamEngine;
            const fresh = window.dailyMission.buildComposition();
            const freshAllUnseen = fresh.slots.every(s => {
                const st = engine.state.questionStats[s.questionId];
                return !st || st.coldSeenCount === 0;
            });

            // Seed: 5 failed questions (3 due), 1 peeked-correct clean review, 6 clean answers
            engine.resetProgress();
            const twoHoursAgo = Date.now() - 2 * 3600 * 1000;
            const pickFromTopic = (topicId, n) => engine.allQuestions.filter(q => q.topic_id === topicId).slice(0, n);
            const failed = [1, 4, 7, 10, 13].map(t => pickFromTopic(t, 1)[0]);
            failed.forEach(q => engine.recordAnswer(q.id, false, { source: 'stream', now: twoHoursAgo }));
            const peeked = pickFromTopic(2, 1)[0];
            engine.recordAnswer(peeked.id, true, { source: 'stream', usedPeek: true, now: twoHoursAgo + 1000 });
            const cleanFillers = [];
            for (let t = 0; t <= 13 && cleanFillers.length < 6; t++) {
                const q = engine.allQuestions.find(x => x.topic_id === t && !engine.state.questionStats[x.id]);
                if (q) cleanFillers.push(q);
            }
            cleanFillers.forEach((q, i) => engine.recordAnswer(q.id, true, { source: 'stream', now: twoHoursAgo + 2000 + i }));
            engine.state.recentQuestionIds = [];
            engine.saveState();

            const seeded = window.dailyMission.buildComposition();
            const statOf = (id) => engine.state.questionStats[id] || null;
            return {
                fresh: { size: fresh.size, counts: fresh.counts, unique: new Set(fresh.slots.map(s => s.questionId)).size,
                    distinctTopics: new Set(fresh.slots.map(s => s.topicId)).size,
                    allUnseen: freshAllUnseen },
                seeded: {
                    size: seeded.size,
                    counts: seeded.counts,
                    unique: new Set(seeded.slots.map(s => s.questionId)).size,
                    slots: seeded.slots.map(s => ({ slot: s.slot, origin: s.origin || null, questionId: s.questionId, topicId: s.topicId })),
                    failedIds: failed.map(q => q.id),
                    peekedId: peeked.id,
                    peekedDue: engine.getDueCleanReviews({ dueOnly: true }).some(r => r.questionId === peeked.id),
                    laggingIds: engine.getLaggingTopics(0.25).map(t => t.topicId),
                    cleanFillerIds: cleanFillers.map(q => q.id)
                }
            };
        });

        assert(composition.fresh.size === 10 && composition.fresh.unique === 10, 'Fresh learner mission has exactly 10 distinct questions');
        assert(composition.fresh.counts.error === 0 && composition.fresh.counts.challenge === 2 && composition.fresh.counts.lagging + composition.fresh.counts.fresh === 8,
            `Fresh learner mission = 8 balanced unseen + 2 challenges (counts: ${JSON.stringify(composition.fresh.counts)})`);
        assert(composition.fresh.distinctTopics >= 6, `Fresh mission spreads unseen questions across topics (${composition.fresh.distinctTopics} distinct topics)`);
        assert(composition.fresh.allUnseen, 'Fresh mission only contains never-seen questions');

        const seeded = composition.seeded;
        assert(seeded.size === 10 && seeded.unique === 10, 'Seeded mission has exactly 10 distinct questions');
        assert(seeded.counts.error === 3, `Mission prioritises up to 3 pending errors (got ${seeded.counts.error})`);
        const errorSlotIds = seeded.slots.filter(s => s.slot === 'error').map(s => s.questionId);
        assert(errorSlotIds.length === 3 && errorSlotIds.every(id => seeded.failedIds.includes(id)), 'Error slots are the learner\'s pending failed questions');
        assert(seeded.slots[0].slot === 'error' && seeded.slots[1].slot === 'error', 'Error slots lead the mission order');
        assert(seeded.counts.challenge === 2, `Mission contains exactly 2 no-translation challenge slots (got ${seeded.counts.challenge})`);
        assert(seeded.peekedDue && seeded.slots.some(s => s.slot === 'challenge' && s.origin === 'clean_review' && s.questionId === seeded.peekedId),
            'A due clean review (answered earlier with a peek) is served as a challenge slot');
        const laggingSlots = seeded.slots.filter(s => s.slot === 'lagging');
        assert(laggingSlots.every(s => seeded.laggingIds.includes(s.topicId)), 'Lagging slots only come from topics under 25% cold coverage');
        assert(seeded.counts.lagging === 5 && seeded.counts.error + seeded.counts.lagging + seeded.counts.fresh + seeded.counts.challenge === 10,
            `Lagging-topic slots fill up to 5 and backfill completes the mission to 10 (counts: ${JSON.stringify(seeded.counts)})`);
        const nonReviewNonError = seeded.slots.filter(s => s.slot !== 'error' && !(s.slot === 'challenge' && s.origin === 'clean_review'));
        const nonReviewAreUnseen = await page.evaluate((ids) => ids.every(id => {
            const s = window.streamEngine.state.questionStats[id];
            return !s || s.coldSeenCount === 0;
        }), nonReviewNonError.map(s => s.questionId));
        assert(nonReviewAreUnseen, 'All non-error, non-review slots are never-seen questions');
        assert(!seeded.slots.some(s => seeded.cleanFillerIds.includes(s.questionId)), 'Recently answered clean questions are not re-served in the mission');

        // ----------------------------------------------------
        // SUITE 3: Readiness widget mirrors getCleanReadinessStats()
        // ----------------------------------------------------
        console.log('\n--- SUITE 3: Readiness widget accuracy vs streamEngine ---');
        await loadApp(page);
        const expected = await page.evaluate(() => window.streamEngine.getCleanReadinessStats());
        const widget = await readWidget(page);
        assert(widget.coverage.valueText === `${expected.coldCoveragePercent}%` && widget.coverage.detail === `${expected.coldSeenCount} / ${expected.totalBank} preguntas vistas`,
            `Coverage axis matches engine: ${expected.coldSeenCount}/${expected.totalBank} = ${expected.coldCoveragePercent}%`);
        assert(widget.accuracy.valueText === `${expected.coldAccuracyPercent}%` && widget.accuracy.dataValue === String(expected.coldAccuracyPercent),
            `Accuracy axis matches engine coldAccuracyPercent (${expected.coldAccuracyPercent}%)`);
        assert(widget.independence.valueText === `${expected.spanishIndependencePercent}%`, `Independence axis matches engine spanishIndependencePercent (${expected.spanishIndependencePercent}%)`);
        // Precision and autonomy only count as "on target" once there are >= 30 cold answers
        const sampleReady = expected.coldTotalAnswers >= 30;
        const expectedAtTarget = [
            expected.coldCoveragePercent >= 85,
            sampleReady && expected.coldAccuracyPercent >= 90,
            sampleReady && expected.spanishIndependencePercent >= 85
        ].filter(Boolean).length;
        assert(widget.summary === `${expectedAtTarget} / 3 ejes en objetivo` && widget.accuracy.atTarget === (sampleReady && expected.coldAccuracyPercent >= 90)
            && widget.independence.atTarget === (sampleReady && expected.spanishIndependencePercent >= 85),
            `"Ejes en objetivo" counter matches the engine axis by axis (${widget.summary})`);
        const lowSample = await page.evaluate(() => ({
            independenceAtTarget: document.getElementById('readiness-axis-independence').classList.contains('at-target'),
            lowSampleClass: document.getElementById('readiness-axis-independence').classList.contains('low-sample'),
            detail: document.querySelector('#readiness-axis-independence .rw-axis-foot span:first-child').innerText.trim()
        }));
        assert(expected.coldTotalAnswers < 30 && expected.spanishIndependencePercent >= 85 && !lowSample.independenceAtTarget && lowSample.lowSampleClass && lowSample.detail.includes('muestra inicial'),
            `A high autonomy % on a tiny sample is shown but NOT reported as on target ("${lowSample.detail}")`);

        const strongState = await page.evaluate(() => {
            const engine = window.streamEngine;
            engine.resetProgress();
            const base = Date.now() - 3600 * 1000;
            const majority = engine.allQuestions.slice(0, 460);
            majority.forEach((q, i) => engine.recordAnswer(q.id, i % 20 !== 0, { source: 'stream', now: base + i }));
            return engine.getCleanReadinessStats();
        });
        await loadApp(page);
        const strongWidget = await readWidget(page);
        assert(strongState.coldCoveragePercent >= 85 && strongWidget.coverage.atTarget && strongWidget.coverage.fillWidth === `${strongState.coldCoveragePercent}%`,
            `Coverage axis switches to "at target" styling at >= 85% (${strongState.coldCoveragePercent}%)`);
        assert(strongWidget.accuracy.atTarget && strongWidget.independence.atTarget && strongWidget.summary === '3 / 3 ejes en objetivo',
            `All 3 axes report at target for a strong learner (accuracy ${strongState.coldAccuracyPercent}%, independence ${strongState.spanishIndependencePercent}%)`);

        // ----------------------------------------------------
        // SUITE 4: Mission runner end-to-end
        // ----------------------------------------------------
        console.log('\n--- SUITE 4: Mission runner, Mission Complete & daily bonus ---');
        await page.evaluate(() => {
            const engine = window.streamEngine;
            engine.resetProgress();
            const twoHoursAgo = Date.now() - 2 * 3600 * 1000;
            const failed = [engine.allQuestions.find(q => q.topic_id === 3), engine.allQuestions.find(q => q.topic_id === 9)];
            failed.forEach(q => engine.recordAnswer(q.id, false, { source: 'stream', now: twoHoursAgo }));
            engine.state.recentQuestionIds = [];
            engine.saveState();
            localStorage.removeItem('dgt_daily_mission_v1');
            return failed.map(q => q.id);
        });
        const failedForMission = await loadApp(page).then(() => page.evaluate(() => [3, 9].map(t => window.streamEngine.getPendingFailedQuestions({ topicId: t }).map(e => e.questionId)).flat()));
        assert(failedForMission.length === 2, 'Two pending errors survive the reload and are visible to the engine');

        const streamBtnWorks = await page.evaluate(() => {
            document.getElementById('btn-launch-stream-hero').click();
            const runner = document.querySelector('#quiz-container .practice-runner-bar');
            return document.querySelector('.tab-content.active').id === 'tab-quiz' && runner !== null && runner.dataset.runnerMode === 'stream';
        });
        assert(streamBtnWorks, 'Secondary hero button still opens classic Stream Infinito');
        await page.evaluate(() => document.querySelector('.tab-btn[data-tab="topics"]').click());
        await sleep(150);

        const before = await page.evaluate(() => ({
            xp: parseInt(document.getElementById('header-xp').innerText, 10),
            answered: window.streamEngine.state.stats.totalAnswered,
            tabButtons: document.querySelectorAll('.tab-btn').length,
            submodeButtons: document.querySelectorAll('.submode-btn').length,
            quickModes: document.querySelectorAll('.quick-modes-bar .quick-mode-btn').length
        }));

        await page.click('#btn-launch-daily-mission');
        await sleep(250);
        const runnerStart = await page.evaluate(() => ({
            tab: document.querySelector('.tab-content.active').id,
            title: document.getElementById('mission-title').innerText.trim(),
            slotTag: document.getElementById('mission-slot-tag').innerText.trim(),
            firstQuestion: document.getElementById('mission-question-card').dataset.questionId
        }));
        assert(runnerStart.tab === 'tab-quiz' && runnerStart.title === 'Misión de Hoy · Pregunta 1 / 10', `Mission CTA opens the runner with "Misión de Hoy · Pregunta 1 / 10" ("${runnerStart.title}")`);
        assert(runnerStart.slotTag === '⚠️ Tu fallo' && failedForMission.includes(runnerStart.firstQuestion), 'First runner question is a pending error tagged "⚠️ Tu fallo"');
        assert(before.tabButtons === 3 && before.submodeButtons === 0, 'Main navigation has exactly 3 tabs and the quiz tab no longer carries a submode bar');
        assert(before.quickModes === 3, `.quick-modes-bar exposes the 3 quick-practice pills (Stream, Mis Fallos, Cifras; found ${before.quickModes})`);

        const missionRunner = await page.evaluate(() => {
            const bar = document.querySelector('#quiz-container .practice-runner-bar');
            return bar ? { mode: bar.dataset.runnerMode, title: bar.querySelector('.practice-runner-title').innerText.trim() } : null;
        });
        assert(missionRunner && missionRunner.mode === 'mission' && missionRunner.title.includes('Misión de Hoy'), `Mission runs behind the compact practice runner bar ("${missionRunner ? missionRunner.title : 'missing'}")`);

        const run = await runMissionViaUi(page, { wrongAtPosition: 4 });
        assert(run.seenSlots.filter(s => s === 'error').length === 2, `Both pending errors are served in the mission (slots: ${run.seenSlots.join(', ')})`);
        assert(run.seenSlots.filter(s => s === 'challenge').length === 2, 'Runner serves 2 challenge slots');
        assert(run.challengeLocksVerified.every(Boolean), 'Challenge cards lock every [ 🇷🇺 ] peek before answering and reveal explanation + peeks after');

        const complete = await page.evaluate(() => {
            const card = document.getElementById('mission-complete-card');
            return {
                exists: Boolean(card),
                score: card ? card.dataset.score : null,
                total: card ? card.dataset.total : null,
                clean: card ? card.dataset.clean : null,
                bonus: document.getElementById('mission-bonus').innerText.trim(),
                recapRows: document.querySelectorAll('.mission-recap .mr-row').length,
                continueBtn: Boolean(document.getElementById('btn-mission-continue-stream')),
                backBtn: Boolean(document.getElementById('btn-mission-back-topics')),
                dayKey: new Date().toISOString().slice(0, 10)
            };
        });
        assert(complete.exists && complete.score === '9' && complete.total === '10', `Mission Complete card shows the score ${complete.score}/${complete.total}`);
        assert(complete.clean === '10' && complete.recapRows === 10, 'Mission Complete card reports clean answers and a 10-row recap');
        assert(complete.bonus === '+50 XP', `Mission Complete card shows the +50 XP daily bonus ("${complete.bonus}")`);
        assert(complete.continueBtn && complete.backBtn, 'Mission Complete card offers "Seguir en Stream Infinito" and "Volver a Temas"');

        const after = await page.evaluate((dayKey) => ({
            xp: parseInt(document.getElementById('header-xp').innerText, 10),
            answered: window.streamEngine.state.stats.totalAnswered,
            log: JSON.parse(localStorage.getItem('dgt_daily_mission_v1') || 'null'),
            dayKey,
            completedEvents: window.telemetry.logs.events.filter(e => e.eventType === 'daily_mission_completed').length,
            missionAnswers: window.telemetry.logs.events.filter(e => e.eventType === 'stream_answer' && e.payload.context === 'daily_mission').length
        }), complete.dayKey);
        const xpGain = after.xp - before.xp;
        assert(after.answered === before.answered + 10, `All 10 mission answers are recorded in streamEngine (${before.answered} -> ${after.answered})`);
        assert(xpGain === 9 * 30 + 50, `XP gain = 9 clean answers (+30 each) + one +50 mission bonus (got +${xpGain})`);
        assert(after.log && after.log.days && after.log.days[after.dayKey] && after.log.days[after.dayKey].missionsCompleted === 1 && after.log.days[after.dayKey].bonusXp === 50,
            'Completion and the daily bonus persist in localStorage "dgt_daily_mission_v1" under today\'s YYYY-MM-DD key');
        assert(after.completedEvents === 1 && after.missionAnswers === 10, 'Telemetry logs 10 mission answers and 1 daily_mission_completed event');

        await page.click('#btn-mission-back-topics');
        await sleep(200);
        const doneHero = await page.evaluate(() => ({
            tab: document.querySelector('.tab-content.active').id,
            title: document.getElementById('hero-mission-title').innerText.trim(),
            cta: document.getElementById('btn-launch-daily-mission').innerText.trim()
        }));
        assert(doneHero.tab === 'tab-topics' && doneHero.title === '✅ Misión de hoy completada', `"Volver a Temas" returns to the hero showing "${doneHero.title}"`);
        assert(doneHero.cta.includes('Misión extra'), `Completed hero offers an extra mission ("${doneHero.cta}")`);

        // Extra mission: answers count, bonus is NOT awarded twice on the same day
        const extraBefore = await page.evaluate(() => ({ xp: parseInt(document.getElementById('header-xp').innerText, 10) }));
        await page.click('#btn-launch-daily-mission');
        await sleep(250);
        await runMissionViaUi(page, { expectChallengeLock: false });
        const extra = await page.evaluate((dayKey) => ({
            xp: parseInt(document.getElementById('header-xp').innerText, 10),
            bonus: document.getElementById('mission-bonus').innerText.trim(),
            record: JSON.parse(localStorage.getItem('dgt_daily_mission_v1')).days[dayKey]
        }), complete.dayKey);
        assert(extra.xp - extraBefore.xp === 10 * 30, `Extra mission awards answer XP only, no second daily bonus (+${extra.xp - extraBefore.xp})`);
        assert(extra.record.missionsCompleted === 2 && extra.record.bonusXp === 50 && extra.bonus === 'Ya conseguido',
            `Second mission same day keeps a single +50 bonus in localStorage ("${extra.bonus}")`);

        await page.click('#btn-mission-continue-stream');
        await sleep(250);
        const streamAfter = await page.evaluate(() => {
            const runner = document.querySelector('#quiz-container .practice-runner-bar');
            return {
                runnerMode: runner ? runner.dataset.runnerMode : null,
                card: Boolean(document.querySelector('.stream-card'))
            };
        });
        assert(streamAfter.runnerMode === 'stream' && streamAfter.card, '"Seguir en Stream Infinito" hands over to the classic Stream');

        // ----------------------------------------------------
        // SUITE 5: Mobile portrait (390x844) zero horizontal overflow
        // ----------------------------------------------------
        console.log('\n--- SUITE 5: Mobile portrait layout (390x844) ---');
        await page.setViewport(MOBILE_VIEWPORT);
        await page.evaluate(() => document.querySelector('.tab-btn[data-tab="topics"]').click());
        await sleep(200);
        const mobileTopics = await page.evaluate(() => ({
            docScrollWidth: document.documentElement.scrollWidth,
            bodyScrollWidth: document.body.scrollWidth,
            widgetWidth: document.getElementById('readiness-widget').getBoundingClientRect().width,
            axisColumns: getComputedStyle(document.querySelector('.rw-axes')).gridTemplateColumns.split(' ').length,
            axisWidths: Array.from(document.querySelectorAll('.rw-axis')).map(el => Math.round(el.getBoundingClientRect().width)),
            heroBtnWidths: Array.from(document.querySelectorAll('.mission-hero-actions button')).map(el => Math.round(el.getBoundingClientRect().width))
        }));
        assert(mobileTopics.docScrollWidth <= 390 && mobileTopics.bodyScrollWidth <= 390, `Topics tab has zero horizontal overflow on 390px (scrollWidth ${mobileTopics.docScrollWidth} / ${mobileTopics.bodyScrollWidth})`);
        assert(mobileTopics.widgetWidth <= 390 && mobileTopics.axisColumns === 1 && mobileTopics.axisWidths.every(w => w <= 370),
            `Readiness widget stacks its 3 axes in one column within the viewport (widths: ${mobileTopics.axisWidths.join('px, ')}px)`);
        assert(mobileTopics.heroBtnWidths.every(w => w <= 370), `Hero mission buttons fit the mobile width (${mobileTopics.heroBtnWidths.join('px, ')}px)`);

        await page.evaluate(() => window.dailyMission.start());
        await sleep(250);
        const mobileRunner = await page.evaluate(() => ({
            docScrollWidth: document.documentElement.scrollWidth,
            bodyScrollWidth: document.body.scrollWidth,
            cardWidth: Math.round(document.getElementById('mission-question-card').getBoundingClientRect().width),
            tagWidth: Math.round(document.getElementById('mission-slot-tag').getBoundingClientRect().width)
        }));
        assert(mobileRunner.docScrollWidth <= 390 && mobileRunner.bodyScrollWidth <= 390 && mobileRunner.cardWidth <= 390,
            `Mission runner has zero horizontal overflow on 390px (card ${mobileRunner.cardWidth}px)`);

        // Mobile mission run: the question and its options share one screen with the compact bar
        await page.evaluate(() => window.scrollTo(0, 0));
        await sleep(150);
        const mobileRunStart = await page.evaluate(() => {
            const box = (sel) => document.querySelector(sel).getBoundingClientRect();
            const shown = (sel) => getComputedStyle(document.querySelector(sel)).display !== 'none';
            return {
                headerShown: shown('header'),
                introShown: shown('#tab-quiz > div:first-child'),
                hudShown: shown('.mission-hud'),
                barTitleShown: shown('.practice-runner-title'),
                segments: document.querySelectorAll('.mission-seg').length,
                currentSegments: document.querySelectorAll('.mission-seg.is-current').length,
                cardTop: Math.round(box('#mission-question-card').top),
                lastOptionBottom: Math.round(box('.quiz-options .option-btn:last-child').bottom),
                navVisibility: getComputedStyle(document.querySelector('nav.tab-nav')).visibility
            };
        });
        assert(!mobileRunStart.headerShown && !mobileRunStart.introShown && !mobileRunStart.hudShown && !mobileRunStart.barTitleShown,
            'On mobile a mission question replaces the app header, tab intro, mission HUD and bar title with the compact bar');
        assert(mobileRunStart.segments === 10 && mobileRunStart.currentSegments === 1,
            `Compact bar shows one segment per question with the current one marked (${mobileRunStart.segments} segments, ${mobileRunStart.currentSegments} current)`);
        assert(mobileRunStart.cardTop > 0 && mobileRunStart.cardTop < 110,
            `Question card starts right below the compact bar (top ${mobileRunStart.cardTop}px)`);
        assert(mobileRunStart.lastOptionBottom <= 844,
            `All answer options are visible without scrolling (last option ends at ${mobileRunStart.lastOptionBottom}px of 844px)`);
        assert(mobileRunStart.navVisibility === 'visible', 'Bottom tab bar stays available while the question is unanswered');

        await page.evaluate(PAGE_HELPERS);
        await page.click('#mission-question-card .option-btn');
        await sleep(150);
        await page.evaluate(() => window.__dismissLevelUp());
        const mobileAnswered = await page.evaluate(() => {
            const next = document.getElementById('btn-mission-next').getBoundingClientRect();
            const heights = Array.from(document.querySelectorAll('#mission-question-card .option-btn')).map(el => Math.round(el.getBoundingClientRect().height));
            return {
                nextPosition: getComputedStyle(document.querySelector('#mission-question-card .stream-next-bar')).position,
                nextInsideViewport: next.top >= 0 && next.bottom <= 844,
                navVisibility: getComputedStyle(document.querySelector('nav.tab-nav')).visibility,
                answeredSegments: document.querySelectorAll('.mission-seg.is-correct, .mission-seg.is-wrong').length,
                hitAtNextCentre: (document.elementFromPoint(next.left + next.width / 2, next.top + next.height / 2) || {}).id === 'btn-mission-next',
                shortestOption: Math.min(...heights),
                tallestOption: Math.max(...heights)
            };
        });
        assert(mobileAnswered.nextPosition === 'fixed' && mobileAnswered.nextInsideViewport,
            'Answered: "Siguiente" is pinned inside the viewport without scrolling');
        assert(mobileAnswered.navVisibility === 'hidden', 'Answered: the pinned action takes the place of the bottom tab bar');
        assert(mobileAnswered.hitAtNextCentre, 'Answered: a tap on the centre of "Siguiente" reaches the button, not the hidden tab bar or another layer');
        assert(mobileAnswered.answeredSegments === 1, `Answered: the segment of the answered question is coloured (${mobileAnswered.answeredSegments})`);
        assert(mobileAnswered.tallestOption - mobileAnswered.shortestOption >= 20,
            `Answered: the options that were not picked fold to a single line (${mobileAnswered.shortestOption}px vs ${mobileAnswered.tallestOption}px)`);

        // The explanation makes the page longer than the screen: the bar must stay on top
        const stickyBar = await page.evaluate(async () => {
            window.scrollTo(0, document.documentElement.scrollHeight);
            await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
            const result = {
                scrolled: Math.round(window.scrollY),
                barTop: Math.round(document.querySelector('.practice-runner-bar[data-runner-mode="mission"]').getBoundingClientRect().top)
            };
            window.scrollTo(0, 0);
            return result;
        });
        assert(stickyBar.scrolled > 0 && stickyBar.barTop === 0,
            `Compact bar stays pinned to the top while the explanation scrolls underneath (top ${stickyBar.barTop}px after scrolling ${stickyBar.scrolled}px)`);

        // The first question is already answered above: its step only presses "Siguiente"
        await runMissionViaUi(page, { expectChallengeLock: false });
        const mobileComplete = await page.evaluate(() => ({
            docScrollWidth: document.documentElement.scrollWidth,
            bodyScrollWidth: document.body.scrollWidth,
            cardWidth: Math.round(document.getElementById('mission-complete-card').getBoundingClientRect().width),
            statWidths: Array.from(document.querySelectorAll('.mc-stat')).map(el => Math.round(el.getBoundingClientRect().width)),
            headerShown: getComputedStyle(document.querySelector('header')).display !== 'none',
            navVisibility: getComputedStyle(document.querySelector('nav.tab-nav')).visibility
        }));
        assert(mobileComplete.docScrollWidth <= 390 && mobileComplete.bodyScrollWidth <= 390 && mobileComplete.cardWidth <= 390,
            `Mission Complete card has zero horizontal overflow on 390px (card ${mobileComplete.cardWidth}px)`);
        assert(mobileComplete.headerShown && mobileComplete.navVisibility === 'visible', 'Leaving the questions for the results card brings back the app header and the bottom tab bar');

        // ----------------------------------------------------
        // SUITE 6: Offline file:// autonomy
        // ----------------------------------------------------
        console.log('\n--- SUITE 6: Offline file:// autonomy ---');
        await page.setViewport({ width: 1280, height: 900 });
        await loadApp(page, `file:///${ROOT_DIR.replace(/\\/g, '/')}/index.html`);
        const offline = await page.evaluate(() => ({
            title: document.getElementById('hero-mission-title').innerText.trim(),
            chips: document.querySelectorAll('#mission-breakdown .mb-chip').length,
            axes: document.querySelectorAll('#readiness-widget .rw-axis').length,
            size: window.dailyMission.buildComposition().size
        }));
        assert(offline.title.includes('Misión de Hoy') && offline.chips > 0 && offline.axes === 3 && offline.size === 10,
            'Hero, readiness widget and mission composition all work from file:// without a server');

    } catch (err) {
        console.error('Test execution error:', err);
        failedCount++;
    } finally {
        if (browser) await browser.close();
        server.close();
    }

    console.log('\n====================================================');
    console.log(`DAILY MISSION & READINESS TESTS: ${passedCount} PASSED | ${failedCount} FAILED`);
    console.log('====================================================\n');

    process.exit(failedCount > 0 ? 1 : 0);
}

runTests();
