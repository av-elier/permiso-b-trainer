/**
 * E2E Verification Test Suite for the daily mission runner's continuity features.
 *
 * Suites:
 * 1. Mission size: 10 questions whatever the number of clean reviews waiting
 * 2. The in-progress mission survives a reload: same slots, same question (http:// and file://)
 * 3. The system Back closes what was opened: lesson reader, level-up modal; on a question it pauses the mission
 * 4. The norm behind a question opens in the lesson only after the answer
 * 5. "Para repasar" on the results card and its reading queue in the lesson
 * 6. Phone layout: topic on the card border, opaque progress bar, no keyboard hint; desktop unchanged
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const puppeteer = require('puppeteer-core');

const PORT = 8136;
const ROOT_DIR = path.resolve(__dirname, '..');
const MOBILE_VIEWPORT = { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true, isLandscape: false };
const DESKTOP_VIEWPORT = { width: 1280, height: 800, deviceScaleFactor: 1, isMobile: false, hasTouch: false };
const FILE_URL = pathToFileURL(path.join(ROOT_DIR, 'index.html')).href;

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
            console.log(`[Mission Resume Test Server] running at http://localhost:${PORT}`);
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

async function openPage(browser, url = `http://localhost:${PORT}/index.html`, viewport = MOBILE_VIEWPORT) {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    const pageErrors = [];
    page.on('pageerror', e => pageErrors.push(String(e)));
    await page.setViewport(viewport);
    await loadApp(page, url);
    page.__errors = pageErrors;
    return page;
}

async function loadApp(page, url) {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await sleep(350);
}

async function dismissLevelUp(page) {
    await page.evaluate(() => {
        const modal = document.getElementById('level-up-modal');
        if (modal && modal.classList.contains('active')) {
            document.getElementById('btn-close-level-up').click();
        }
    });
}

const currentQuestionId = (page) => page.$eval('#mission-question-card', el => el.dataset.questionId);
const missionState = (page) => page.evaluate(() => {
    const m = window.dailyMission.getState();
    return m ? { index: m.index, completed: m.completed, ids: m.slots.map(s => s.questionId), answers: m.answers } : null;
});
const storedLog = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('dgt_daily_mission_v1') || 'null'));
const historyDepth = (page) => page.evaluate(() => (history.state && history.state.dgtNav) ? history.state.dgtNav.depth : 0);

async function startMission(page) {
    await page.evaluate(() => document.getElementById('btn-launch-daily-mission').click());
    await page.waitForSelector('#mission-question-card', { timeout: 5000 });
    await sleep(200);
}

// Replaces the slots of the mission in progress with the questions behind the given norms and shows the first
async function forceSlots(page, statements, slot = 'fresh') {
    await page.evaluate((statements, slot) => {
        const engine = window.streamEngine;
        const m = window.dailyMission.getState();
        m.slots = statements.map(stmt => {
            const q = engine.allQuestions.find(x => x.statement_id === stmt);
            return { questionId: q.id, topicId: q.topic_id, slot };
        });
        m.index = 0;
        m.answers = [];
        document.getElementById('btn-launch-daily-mission').click();
    }, statements, slot);
    await page.waitForFunction((id) => {
        const card = document.getElementById('mission-question-card');
        return card && card.dataset.questionId === id;
    }, { timeout: 5000 }, await page.evaluate((stmt) => window.streamEngine.allQuestions.find(x => x.statement_id === stmt).id, statements[0]));
    await sleep(200);
}

async function answerCurrent(page, { wrong = false, peek = false, vocab = false, slowMs = 0, keepLevelUp = false } = {}) {
    if (peek) {
        await page.hover('#mission-question-card .quiz-question-es .translation-peek-badge');
        await sleep(450);
        await page.mouse.move(4, 700);
        await sleep(150);
    }
    if (vocab) {
        await page.click('#mission-question-card .vocab-token');
        await sleep(150);
    }
    if (slowMs > 0) {
        await page.evaluate((ms) => {
            window.__realNow = Date.now;
            Date.now = () => window.__realNow() + ms;
        }, slowMs);
    }
    await page.evaluate((wrong) => {
        const card = document.getElementById('mission-question-card');
        const q = window.streamEngine.questionMap.get(card.dataset.questionId);
        card.querySelectorAll('.option-btn').forEach(btn => {
            if ((parseInt(btn.dataset.missionIdx, 10) === q.correct_index) !== wrong) btn.click();
        });
    }, wrong);
    if (slowMs > 0) {
        await page.evaluate(() => { Date.now = window.__realNow; });
    }
    await page.waitForSelector('#btn-mission-next', { timeout: 5000 });
    if (!keepLevelUp) await dismissLevelUp(page);
}

async function goToNext(page) {
    const previousId = await currentQuestionId(page);
    await page.evaluate(() => document.getElementById('btn-mission-next').click());
    // The next question, or the results card after the last one, takes the place of the current question
    await page.waitForFunction((id) => {
        const card = document.getElementById('mission-question-card');
        return Boolean(document.getElementById('mission-complete-card')) || Boolean(card && card.dataset.questionId !== id);
    }, { timeout: 5000 }, previousId);
    await dismissLevelUp(page);
}

// System Back gesture, then wait until the browser sits on the given layer depth
async function systemBack(page, depth) {
    await page.goBack();
    await page.waitForFunction((d) => (history.state && history.state.dgtNav ? history.state.dgtNav.depth : 0) === d, { timeout: 5000 }, depth);
    await sleep(250);
}

async function openNormFromAnswer(page) {
    const statementId = await page.$eval('#btn-mission-ver-norma', el => el.dataset.statementId);
    await page.click('#btn-mission-ver-norma');
    await page.waitForSelector('#reader-modal.active', { timeout: 5000 });
    // The lesson scrolls the norm into view under its sticky toolbar
    await page.waitForFunction((id) => {
        const card = document.getElementById(`stmt-${id}`);
        const toolbar = document.querySelector('.reader-sticky-toolbar');
        if (!card || !toolbar) return false;
        const top = card.getBoundingClientRect().top;
        return top >= toolbar.getBoundingClientRect().bottom - 2 && top < window.innerHeight - 120;
    }, { timeout: 5000 }, statementId);
}

async function main() {
    const server = await startStaticServer();
    const browser = await puppeteer.launch({ executablePath: getChromePath(), headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
    try {
        // ----------------------------------------------------
        // SUITE 1: Mission size stays at 10
        // ----------------------------------------------------
        console.log('\n--- SUITE 1: Mission size with many clean reviews waiting ---');
        let page = await openPage(browser);
        const cap = await page.evaluate(() => {
            const engine = window.streamEngine;
            const pool = engine.allQuestions.filter(q => !q.img);
            pool.slice(0, 26).forEach(q => engine.recordAnswer(q.id, true, { source: 'stream', usedPeek: true }));
            pool.slice(26, 29).forEach(q => engine.recordAnswer(q.id, false, { source: 'stream' }));
            engine.state.streamAnswerSeq += 1000; // every clean review is due
            engine.state.recentQuestionIds = [];
            const c = window.dailyMission.buildComposition();
            return {
                size: c.size,
                counts: c.counts,
                unique: new Set(c.slots.map(s => s.questionId)).size,
                reviewIds: c.slots.filter(s => s.origin === 'clean_review').map(s => s.questionId),
                dueIds: engine.getDueCleanReviews({ dueOnly: true }).map(r => r.questionId)
            };
        });
        assert(cap.size === 10 && cap.unique === 10, `26 clean reviews and 3 errors still give a mission of 10 distinct questions (got ${cap.size})`);
        assert(cap.counts.error === 3 && cap.counts.challenge === 2, `3 error slots and exactly 2 challenge slots (counts: ${JSON.stringify(cap.counts)})`);
        assert(cap.reviewIds.length === 2 && cap.reviewIds.every(id => cap.dueIds.includes(id)), 'Both challenge slots are due clean reviews');
        const cooled = await page.evaluate(() => {
            const engine = window.streamEngine;
            const dueIds = engine.getDueCleanReviews({ dueOnly: true }).map(r => r.questionId);
            engine.state.recentQuestionIds = dueIds.slice(-engine.ERROR_COOLDOWN_RECENT);
            const c = window.dailyMission.buildComposition();
            const recent = Array.from(engine.state.recentQuestionIds);
            engine.state.recentQuestionIds = [];
            return {
                reviewIds: c.slots.filter(s => s.origin === 'clean_review').map(s => s.questionId),
                recent,
                due: dueIds
            };
        });
        assert(cooled.reviewIds.length === 2 && cooled.reviewIds.every(id => cooled.due.includes(id) && !cooled.recent.includes(id)),
            'The clean reviews answered moments ago (the last 3 answers) are left out for older due ones');
        await page.browserContext().close();

        page = await openPage(browser);
        const fewDue = await page.evaluate(() => {
            const engine = window.streamEngine;
            const pool = engine.allQuestions.filter(q => !q.img).slice(0, 3);
            pool.forEach(q => engine.recordAnswer(q.id, true, { source: 'stream', usedPeek: true }));
            engine.state.streamAnswerSeq += 1000;
            engine.state.recentQuestionIds = pool.map(q => q.id);
            const c = window.dailyMission.buildComposition();
            return {
                due: engine.getDueCleanReviews({ dueOnly: true }).length,
                reviewSlots: c.slots.filter(s => s.origin === 'clean_review').length,
                challenge: c.counts.challenge,
                size: c.size
            };
        });
        assert(fewDue.due === 3 && fewDue.reviewSlots === 0 && fewDue.challenge === 2 && fewDue.size === 10,
            'When every due clean review was answered moments ago, the challenge slots take new questions and the mission still has 10');
        await page.browserContext().close();

        // ----------------------------------------------------
        // SUITE 2: The mission survives a reload
        // ----------------------------------------------------
        console.log('\n--- SUITE 2: Reload resumes the same mission ---');
        page = await openPage(browser);
        await startMission(page);
        let log = await storedLog(page);
        assert(log.version === 2 && log.activeMission && log.activeMission.index === 0, 'Starting a mission saves it in "dgt_daily_mission_v1" (schema 2)');

        await answerCurrent(page);
        await goToNext(page);
        await answerCurrent(page, { wrong: true });
        const answeredId = await currentQuestionId(page);
        await loadApp(page, `http://localhost:${PORT}/index.html`);
        await page.waitForSelector('#mission-question-card', { timeout: 5000 });
        const resumedAnswered = await page.evaluate(() => ({
            next: !!document.getElementById('btn-mission-next'),
            tab: document.querySelector('.tab-content.active').id
        }));
        assert(await currentQuestionId(page) === answeredId && resumedAnswered.next,
            'Reload on an answered question brings that question back in its answered state');
        assert(resumedAnswered.tab === 'tab-quiz', 'After the reload the mission runner is on screen, not the home tab');

        await goToNext(page);
        const beforeReload = await missionState(page);
        await loadApp(page, `http://localhost:${PORT}/index.html`);
        await page.waitForSelector('#mission-question-card', { timeout: 5000 });
        const afterReload = await missionState(page);
        assert(afterReload.index === beforeReload.index && JSON.stringify(afterReload.ids) === JSON.stringify(beforeReload.ids) && afterReload.index === 2,
            `Reload keeps the mission on question ${beforeReload.index + 1} with the same questions`);
        assert((await currentQuestionId(page)) === beforeReload.ids[2], 'The question on screen after the reload is the one that was next');

        const missionEvents = await page.evaluate(() => window.telemetry.logs.events
            .filter(e => e.eventType === 'daily_mission_started' || e.eventType === 'daily_mission_resumed')
            .map(e => ({ type: e.eventType, source: (e.payload || {}).source, index: (e.payload || {}).question_index })));
        const started = missionEvents.filter(e => e.type === 'daily_mission_started');
        const resumed = missionEvents.filter(e => e.type === 'daily_mission_resumed');
        assert(started.length === 1 && resumed.length === 2 && resumed.every(e => e.source === 'history'),
            'Two reloads log two "daily_mission_resumed" (source "history") and no second "daily_mission_started"');
        assert(resumed.length === 2 && resumed[0].index === 1 && resumed[1].index === 2,
            'Each resume records the question the user came back to');

        await systemBack(page, 0);
        const paused = await page.evaluate(() => ({
            tab: document.querySelector('.tab-content.active').id,
            cta: document.getElementById('btn-launch-daily-mission').textContent.trim()
        }));
        assert(paused.tab === 'tab-topics' && paused.cta === 'Continuar misión ➔', 'After the reload one Back pauses the mission and the home tab offers "Continuar misión"');

        for (let i = afterReload.index; i < 10; i++) {
            await answerCurrent(page);
            await goToNext(page);
        }
        await page.waitForSelector('#mission-complete-card', { timeout: 5000 });
        log = await storedLog(page);
        const today = new Date().toISOString().slice(0, 10);
        assert(log.activeMission === null && log.days[today] && log.days[today].missionsCompleted === 1,
            'Completing the mission clears the saved mission and keeps the day record');

        await page.evaluate(() => document.getElementById('btn-launch-daily-mission').click()); // extra mission
        await page.waitForSelector('#mission-question-card', { timeout: 5000 });
        page.once('dialog', (dialog) => dialog.accept());
        await page.evaluate(() => document.getElementById('btn-launch-stream-hero').click());
        await sleep(400);
        await page.evaluate(() => document.getElementById('btn-open-stream-stats').click());
        await page.waitForSelector('#stream-stats-modal.active', { timeout: 3000 });
        await page.evaluate(() => document.getElementById('btn-reset-stream-data').click());
        await sleep(500);
        log = await storedLog(page);
        assert(log.activeMission === null, 'Resetting the Stream progress also drops the saved mission');

        await page.evaluate(() => {
            // What an earlier version of the app stored: a day record, no saved mission, no schema field
            localStorage.setItem('dgt_daily_mission_v1', JSON.stringify({
                days: { '2000-01-01': { missionsCompleted: 1, lastScore: { correct: 7, total: 10 } } }
            }));
        });
        await loadApp(page, `http://localhost:${PORT}/index.html`);
        log = await storedLog(page);
        assert(log.version === 2 && log.activeMission === null && log.days['2000-01-01'] && log.days['2000-01-01'].missionsCompleted === 1,
            'A schema 1 day log is migrated to schema 2 without losing its days');

        await page.evaluate(() => {
            const engine = window.streamEngine;
            const id = engine.allQuestions[3].id;
            const stored = JSON.parse(localStorage.getItem('dgt_daily_mission_v1'));
            stored.activeMission = { day: '2000-01-01', slots: [{ questionId: id, topicId: 3, slot: 'fresh' }], index: 0, answers: [null], completed: false, bonusXp: 0 };
            localStorage.setItem('dgt_daily_mission_v1', JSON.stringify(stored));
        });
        await loadApp(page, `http://localhost:${PORT}/index.html`);
        const stale = await page.evaluate(() => ({
            mission: window.dailyMission.getState(),
            cta: document.getElementById('btn-launch-daily-mission').textContent.trim()
        }));
        assert(stale.mission === null && stale.cta === 'Empezar misión ➔', 'A mission saved on an earlier day is not resumed');
        await page.browserContext().close();

        page = await openPage(browser, FILE_URL);
        await startMission(page);
        await answerCurrent(page);
        await goToNext(page);
        await loadApp(page, FILE_URL);
        await page.waitForSelector('#mission-question-card', { timeout: 5000 });
        assert((await missionState(page)).index === 1 && page.__errors.length === 0,
            `The same resume works from file:// with no page errors (${page.__errors.length})`);
        await page.browserContext().close();

        // ----------------------------------------------------
        // SUITE 3: The system Back closes what was opened
        // ----------------------------------------------------
        console.log('\n--- SUITE 3: System Back closes layers and pauses the mission ---');
        page = await openPage(browser);
        await startMission(page);
        const layer = await page.evaluate(() => history.state && history.state.dgtNav);
        assert(layer && layer.kind === 'mission' && layer.depth === 1, 'Entering the mission adds one history entry');

        // A fresh profile sits 30 XP below level 2, so the first correct answer celebrates a level-up
        await answerCurrent(page, { keepLevelUp: true });
        const levelUp = await page.evaluate(() => ({
            open: document.getElementById('level-up-modal').classList.contains('active'),
            depth: history.state.dgtNav.depth
        }));
        assert(levelUp.open && levelUp.depth === 2, 'The level-up celebration over a question is a history layer too');
        await systemBack(page, 1);
        const afterLevelUpBack = await page.evaluate(() => ({
            open: document.getElementById('level-up-modal').classList.contains('active'),
            question: !!document.getElementById('mission-question-card')
        }));
        assert(!afterLevelUpBack.open && afterLevelUpBack.question, 'Back closes the level-up celebration and keeps the answered question');

        const questionId = await currentQuestionId(page);
        await openNormFromAnswer(page);
        assert((await historyDepth(page)) === 2, 'Opening the norm adds a second history entry');
        await systemBack(page, 1);
        const afterReaderBack = await page.evaluate(() => ({
            reader: document.getElementById('reader-modal').classList.contains('active'),
            question: !!document.getElementById('mission-question-card')
        }));
        assert(!afterReaderBack.reader && afterReaderBack.question && (await currentQuestionId(page)) === questionId,
            'Back closes the lesson and leaves the same mission question on screen');

        await openNormFromAnswer(page);
        const syncClose = await page.evaluate(() => {
            document.getElementById('close-reader').click();
            return document.getElementById('reader-modal').classList.contains('active');
        });
        assert(syncClose === false, 'The close button closes the lesson at once');
        await page.waitForFunction(() => history.state.dgtNav.depth === 1, { timeout: 5000 });
        await systemBack(page, 0);
        const home = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(home === 'tab-topics', 'After closing the lesson with its button a single Back pauses the mission (no dead press)');

        await page.evaluate(() => document.getElementById('btn-launch-daily-mission').click()); // Continuar misión
        await page.waitForSelector('#mission-question-card', { timeout: 5000 });
        await sleep(300);
        const resumeSources = await page.evaluate(() => window.telemetry.logs.events
            .filter(e => e.eventType === 'daily_mission_resumed').map(e => (e.payload || {}).source));
        assert(resumeSources.length === 1 && resumeSources[0] === 'button',
            'Coming back through "Continuar misión" is logged as a resume from the button');
        await page.evaluate(() => document.getElementById('btn-runner-back-topics').click());
        await page.waitForFunction(() => history.state.dgtNav.depth === 0, { timeout: 5000 });
        assert((await page.evaluate(() => document.querySelector('.tab-content.active').id)) === 'tab-topics',
            'The on-screen back arrow leaves the mission and consumes its history entry');

        await startMission(page); // the run is still on its first question, answered
        await openNormFromAnswer(page);
        await loadApp(page, `http://localhost:${PORT}/index.html`);
        await page.waitForSelector('#mission-question-card', { timeout: 5000 });
        const afterReaderReload = await page.evaluate(() => ({
            reader: document.getElementById('reader-modal').classList.contains('active'),
            depth: history.state.dgtNav.depth
        }));
        assert(!afterReaderReload.reader && afterReaderReload.depth === 1 && (await currentQuestionId(page)) === questionId,
            'Reload while the lesson is open returns to the question with the lesson closed');

        await openNormFromAnswer(page);
        await page.keyboard.press('Escape');
        await page.waitForFunction(() => !document.getElementById('reader-modal').classList.contains('active'), { timeout: 3000 });
        assert((await historyDepth(page)) === 1, 'Escape closes the lesson opened from a question');
        await page.browserContext().close();

        // Small phone, long question: the first answer brings the verdict line into view under the level-up
        // window. Closing that window with its button must not send the page back to the top.
        page = await openPage(browser, `http://localhost:${PORT}/index.html`, { ...MOBILE_VIEWPORT, width: 320, height: 568 });
        await startMission(page);
        await page.evaluate(() => {
            const engine = window.streamEngine;
            const mission = window.dailyMission.getState();
            const longest = engine.allQuestions.filter(q => !q.img)
                .sort((a, b) => (b.question_es || '').length - (a.question_es || '').length)[0];
            mission.slots[mission.index] = { questionId: longest.id, topicId: longest.topic_id, slot: 'fresh' };
            mission.answers = [];
            document.getElementById('btn-launch-daily-mission').click();
        });
        await sleep(300);
        await answerCurrent(page, { keepLevelUp: true });
        await page.waitForFunction(() => {
            const bar = document.querySelector('#mission-question-card .stream-next-bar');
            const feedback = document.getElementById('quiz-feedback-box');
            return window.scrollY > 0 && Boolean(bar && feedback) && feedback.getBoundingClientRect().top < bar.getBoundingClientRect().top;
        }, { timeout: 5000 });
        await sleep(400); // the smooth scroll settles
        const beforeClose = await page.evaluate(() => ({
            scrollY: Math.round(window.scrollY),
            verdictTop: Math.round(document.getElementById('quiz-feedback-box').getBoundingClientRect().top),
            barTop: Math.round(document.querySelector('#mission-question-card .stream-next-bar').getBoundingClientRect().top)
        }));
        await page.evaluate(() => document.getElementById('btn-close-level-up').click());
        await sleep(500);
        const afterClose = await page.evaluate(() => Math.round(window.scrollY));
        assert(beforeClose.scrollY > 0 && beforeClose.verdictTop < beforeClose.barTop && afterClose === beforeClose.scrollY,
            `Closing the level-up window keeps the page on the verdict of the answer (scroll ${beforeClose.scrollY}px, kept ${afterClose}px)`);
        await page.browserContext().close();

        // ----------------------------------------------------
        // SUITE 4: The norm opens only after the answer
        // ----------------------------------------------------
        console.log('\n--- SUITE 4: Norm link after the answer ---');
        page = await openPage(browser);
        await startMission(page);
        await forceSlots(page, ['T02_S33']);
        const before = await page.evaluate(() => ({
            link: !!document.getElementById('btn-mission-ver-norma'),
            code: (document.querySelector('#mission-question-card .statement-badge') || {}).textContent
        }));
        assert(before.link === false, 'Before the answer the question offers no way to the norm');
        await answerCurrent(page);
        const after = await page.evaluate(() => (document.getElementById('btn-mission-ver-norma') || {}).textContent || '');
        assert(after.includes('T02_S33'), `After the answer the button names the norm ("${after.trim()}")`);
        await openNormFromAnswer(page);
        const focused = await page.evaluate(() => {
            const card = document.getElementById('stmt-T02_S33');
            const body = document.getElementById('reader-body');
            const toolbar = document.querySelector('.reader-sticky-toolbar');
            const r = card.getBoundingClientRect();
            const tb = toolbar.getBoundingClientRect();
            const topHit = document.elementFromPoint(195, 20);
            const bottomHit = document.elementFromPoint(195, window.innerHeight - 40);
            return {
                visible: r.top >= tb.bottom - 2 && r.top < window.innerHeight - 120,
                realLayout: body.classList.contains('reader-focus-layout'),
                inReader: (el) => Boolean(el && el.closest('#reader-modal')),
                readerZ: parseInt(getComputedStyle(document.getElementById('reader-modal')).zIndex, 10),
                barZ: parseInt(getComputedStyle(document.querySelector('.practice-runner-bar')).zIndex, 10),
                fullTest: !!document.getElementById('btn-reader-quiz'),
                returnLabel: (document.getElementById('btn-reader-return') || {}).textContent || ''
            };
        });
        assert(focused.visible, 'The lesson opens with norm T02_S33 (late in its topic) in view, under the sticky toolbar');
        assert(focused.realLayout && focused.readerZ > focused.barZ, 'The lesson lays out its cards for the scroll and sits above the mission bar');
        const hits = await page.evaluate(() => ({
            top: Boolean(document.elementFromPoint(195, 20).closest('#reader-modal')),
            bottom: Boolean(document.elementFromPoint(195, window.innerHeight - 40).closest('#reader-modal'))
        }));
        assert(hits.top && hits.bottom, 'Taps at the top bar and at the bottom action area reach the lesson, not the mission bar or Next button');
        assert(!focused.fullTest && focused.returnLabel.includes('Volver a la misión'), 'The lesson opened from a question offers the way back and not the full topic test');
        await page.click('#btn-reader-return');
        await page.waitForFunction(() => !document.getElementById('reader-modal').classList.contains('active'), { timeout: 3000 });
        assert(!!(await page.$('#mission-question-card')), '"Volver a la misión" returns to the question');

        await page.evaluate(() => document.querySelector('.topic-footer-read-btn[data-topic-id="5"]').click());
        await page.waitForSelector('#reader-modal.active', { timeout: 3000 });
        const plainLesson = await page.evaluate(() => ({
            fullTest: !!document.getElementById('btn-reader-quiz'),
            context: document.getElementById('reader-context').hidden
        }));
        assert(plainLesson.fullTest && plainLesson.context, 'A lesson opened from the topics grid keeps its full topic test and shows no context bar');
        // A translation peek inside the lesson's own quiz must not mark the question as peeked for a later cold answer
        await page.evaluate(() => {
            document.querySelector('.siq-toggle-btn[data-stmt-id="T05_S03"]').click();
            document.querySelector('#quiz-block-T05_S03 .siq-question-header .translation-peek-badge').scrollIntoView({ block: 'center' });
        });
        await sleep(400);
        await page.hover('#quiz-block-T05_S03 .siq-question-header .translation-peek-badge');
        await sleep(450);
        await page.mouse.move(4, 700);
        await sleep(200);
        await page.click('#close-reader');
        await page.waitForFunction(() => !document.getElementById('reader-modal').classList.contains('active'), { timeout: 3000 });
        await startMission(page);
        await forceSlots(page, ['T05_S03']);
        await answerCurrent(page);
        const coldAnswer = await page.evaluate(() => {
            const a = window.dailyMission.getState().answers[0];
            const ev = window.telemetry.logs.events.filter(e => e.eventType === 'stream_answer').pop();
            return { usedPeek: a.usedPeek, logged: ev.payload.used_peek, responseMs: a.responseMs };
        });
        assert(coldAnswer.usedPeek === false && coldAnswer.logged === false,
            'Reading the translation inside the lesson quiz does not count as a peek on the later mission answer');
        assert(coldAnswer.responseMs > 0, 'The answer records the time spent on the question');
        await page.browserContext().close();

        // ----------------------------------------------------
        // SUITE 5: "Para repasar"
        // ----------------------------------------------------
        console.log('\n--- SUITE 5: Para repasar on the results card ---');
        page = await openPage(browser);
        await startMission(page);
        await forceSlots(page, ['T05_S03', 'T02_S10', 'T07_S12', 'T11_S04']);
        await answerCurrent(page, { wrong: true });
        await goToNext(page);
        await answerCurrent(page, { peek: true });
        await goToNext(page);
        await answerCurrent(page, { slowMs: 75000 });
        await goToNext(page);
        await answerCurrent(page);
        await goToNext(page);
        await page.waitForSelector('#mission-complete-card', { timeout: 5000 });
        const review = await page.evaluate(() => ({
            count: (document.querySelector('.mrv-count') || {}).textContent || '',
            rows: Array.from(document.querySelectorAll('.mrv-item')).map(b => ({
                code: b.querySelector('.mrv-code').textContent,
                topic: b.querySelector('.mrv-topic').textContent,
                reasons: Array.from(b.querySelectorAll('.mrv-reason')).map(r => r.textContent)
            }))
        }));
        assert(review.rows.length === 3 && review.count === '3 normas', `"Para repasar" lists the 3 norms worth another look (${JSON.stringify(review.rows.map(r => r.code))})`);
        assert(review.rows[0].code === 'T05_S03' && review.rows[0].reasons.join() === 'Fallo', 'A wrong answer puts its norm in the list with the reason "Fallo"');
        assert(review.rows[1].code === 'T02_S10' && review.rows[1].reasons.join() === 'Con traducción', 'An answer given after a translation peek is listed as "Con traducción"');
        assert(review.rows[2].code === 'T07_S12' && review.rows[2].reasons.join() === 'Más de 1 min', 'An answer that took over a minute is listed as "Más de 1 min"');

        const reviewLabel = (page, text) => page.waitForFunction((t) => {
            const label = document.querySelector('.reader-context-label');
            return label && label.textContent === t;
        }, { timeout: 5000 }, text);
        await page.evaluate(() => document.querySelector('.mrv-item[data-review-index="2"]').click());
        await page.waitForSelector('#reader-modal.active', { timeout: 3000 });
        await reviewLabel(page, 'Para repasar · 3 / 3');
        const third = await page.evaluate(() => ({
            label: (document.querySelector('.reader-context-label') || {}).textContent || '',
            title: document.getElementById('reader-title').textContent,
            prev: !!document.getElementById('btn-review-prev'),
            next: !!document.getElementById('btn-review-next')
        }));
        assert(third.label === 'Para repasar · 3 / 3' && third.title.startsWith('Tema 7') && third.prev && !third.next,
            'Tapping a row opens the lesson on that norm at its place in the list');
        await page.evaluate(() => document.getElementById('btn-review-prev').click());
        await reviewLabel(page, 'Para repasar · 2 / 3');
        const second = await page.evaluate(() => ({
            label: (document.querySelector('.reader-context-label') || {}).textContent || '',
            title: document.getElementById('reader-title').textContent
        }));
        assert(second.label === 'Para repasar · 2 / 3' && second.title.startsWith('Tema 2'), '"Anterior" moves to the previous norm, even in another topic');
        await page.click('#close-reader');
        await page.waitForFunction(() => !document.getElementById('reader-modal').classList.contains('active'), { timeout: 3000 });
        assert(!!(await page.$('#mission-complete-card')), 'Closing the lesson returns to the results card');

        await page.evaluate(() => document.getElementById('btn-mission-review').click());
        await page.waitForSelector('#reader-modal.active', { timeout: 3000 });
        await reviewLabel(page, 'Para repasar · 1 / 3');
        const depthAtOpen = await historyDepth(page);
        for (let i = 0; i < 2; i++) {
            await page.evaluate(() => document.getElementById('btn-review-next').click());
            await reviewLabel(page, `Para repasar · ${i + 2} / 3`);
        }
        const last = await page.evaluate(() => ({
            label: (document.querySelector('.reader-context-label') || {}).textContent || '',
            done: !!document.getElementById('btn-review-done')
        }));
        assert(last.label === 'Para repasar · 3 / 3' && last.done && (await historyDepth(page)) === depthAtOpen,
            '"Repasar ahora" walks the norms in order without adding history entries');
        await page.evaluate(() => document.getElementById('btn-review-done').click());
        await page.waitForFunction(() => !document.getElementById('reader-modal').classList.contains('active'), { timeout: 3000 });
        await systemBack(page, 0);
        assert((await page.evaluate(() => document.querySelector('.tab-content.active').id)) === 'tab-topics',
            '"Listo" closes the lesson and one Back leaves the finished mission');
        const reviewEvent = await page.evaluate(() => window.telemetry.logs.events.filter(e => e.eventType === 'mission_review_opened').map(e => e.payload));
        assert(reviewEvent.length >= 1 && reviewEvent[0].norms === 3 && reviewEvent[0].reason_counts.wrong === 1 && reviewEvent[0].reason_counts.peek === 1 && reviewEvent[0].reason_counts.slow === 1,
            'Opening the list is logged with the number of norms and the reason counts');
        await page.browserContext().close();

        page = await openPage(browser);
        await startMission(page);
        await forceSlots(page, ['T05_S03', 'T02_S10']);
        await answerCurrent(page);
        await goToNext(page);
        await answerCurrent(page);
        await goToNext(page);
        await page.waitForSelector('#mission-complete-card', { timeout: 5000 });
        const clean = await page.evaluate(() => ({
            text: (document.querySelector('.mrv-empty') || {}).textContent || '',
            rows: document.querySelectorAll('.mrv-item').length,
            start: !!document.getElementById('btn-mission-review')
        }));
        assert(clean.rows === 0 && clean.start === false && clean.text === 'Sin normas pendientes de repasar',
            'A mission without anything to review says so and offers no review button');
        await page.browserContext().close();

        page = await openPage(browser);
        await startMission(page);
        const vocabStmt = await page.evaluate(() => {
            const terms = window.DGT_DATA.glossary.map(g => (g.term_es || '').toLowerCase()).filter(t => t.length > 4);
            const q = window.streamEngine.allQuestions.find(x => !x.img && terms.some(t => x.question_es.toLowerCase().includes(t)));
            return q ? q.statement_id : null;
        });
        await forceSlots(page, [vocabStmt || 'T05_S03']);
        const hasToken = !!(await page.$('#mission-question-card .vocab-token'));
        assert(vocabStmt && hasToken, `A question with a vocabulary word is on screen (${vocabStmt})`);
        if (vocabStmt && hasToken) {
            const sheetShown = () => page.waitForFunction(() => document.getElementById('global-tooltip').style.display === 'block', { timeout: 3000 });
            // The card of the word is a history layer: Back closes it and nothing else
            await page.click('#mission-question-card .vocab-token');
            await sheetShown();
            await sleep(200);
            assert((await historyDepth(page)) === 2, 'Tapping a word opens its card as a history layer');
            await systemBack(page, 1);
            const sheetAfterBack = await page.evaluate(() => document.getElementById('global-tooltip').style.display);
            assert(sheetAfterBack === 'none' && !!(await page.$('#mission-question-card')), 'Back closes the card of the word and stays on the question');
            await page.click('#mission-question-card .vocab-token');
            await sheetShown();
            await sleep(150);
            const sheetClosedAtOnce = await page.evaluate(() => {
                document.getElementById('close-vocab-tooltip').click();
                return document.getElementById('global-tooltip').style.display;
            });
            await page.waitForFunction(() => history.state.dgtNav.depth === 1, { timeout: 3000 });
            assert(sheetClosedAtOnce === 'none', 'The card closes at once with its own button and gives its history entry back');
            await page.click('#mission-question-card .vocab-token');
            await sheetShown();
            await sleep(150);
            await page.keyboard.press('Escape');
            await page.waitForFunction(() => document.getElementById('global-tooltip').style.display === 'none', { timeout: 3000 });
            await page.waitForFunction(() => history.state.dgtNav.depth === 1, { timeout: 3000 });
            assert(true, 'Escape closes the card of the word as well');

            await answerCurrent(page, { vocab: true });
            await goToNext(page);
            await page.waitForSelector('#mission-complete-card', { timeout: 5000 });
            const vocabRow = await page.evaluate(() => Array.from(document.querySelectorAll('.mrv-item')).map(b => Array.from(b.querySelectorAll('.mrv-reason')).map(r => r.textContent).join()));
            assert(vocabRow.length === 1 && vocabRow[0] === 'Vocabulario', 'Looking up a word of the question puts its norm in the list as "Vocabulario"');
        }
        await page.browserContext().close();

        // ----------------------------------------------------
        // SUITE 6: Phone layout and desktop
        // ----------------------------------------------------
        console.log('\n--- SUITE 6: Topic on the card border, opaque bar, desktop ---');
        page = await openPage(browser);
        await startMission(page);
        await forceSlots(page, ['T08_S28']);
        const phone = await page.evaluate(() => {
            const legend = document.querySelector('.mission-topic-legend');
            const bar = document.querySelector('.practice-runner-bar');
            const card = document.getElementById('mission-question-card');
            const last = document.querySelector('.quiz-options .option-btn:last-child');
            return {
                legend: legend.textContent,
                shown: getComputedStyle(legend).display !== 'none',
                lines: Math.round(legend.getBoundingClientRect().height) <= 22,
                cardTop: Math.round(card.getBoundingClientRect().top),
                lastOptionBottom: Math.round(last.getBoundingClientRect().bottom),
                barBg: getComputedStyle(bar).backgroundColor,
                headerShown: getComputedStyle(card.querySelector('.quiz-header')).display !== 'none'
            };
        });
        assert(phone.legend === 'Tema 8 · Alumbrado' && phone.shown && phone.lines, `The topic is on the card border on one line ("${phone.legend}")`);
        assert(!phone.headerShown && phone.cardTop <= 84 && phone.lastOptionBottom <= 844,
            `The badge row stays hidden and the whole question fits the screen (card top ${phone.cardTop}px, last option ${phone.lastOptionBottom}px)`);
        assert(phone.barBg === 'rgb(15, 23, 42)', 'The progress bar is opaque');
        await answerCurrent(page);
        const actionBar = await page.evaluate(() => {
            const norm = document.getElementById('btn-mission-ver-norma');
            const next = document.getElementById('btn-mission-next');
            const r = norm.getBoundingClientRect();
            const n = next.getBoundingClientRect();
            const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
            return {
                inBar: Boolean(norm.closest('.stream-next-bar')),
                hit: Boolean(hit && hit.closest('#btn-mission-ver-norma')),
                oneRow: Math.abs(r.top - n.top) < 2 && Math.round(r.height) === 48 && Math.round(n.height) === 48,
                oneLine: norm.scrollWidth <= norm.clientWidth + 1 && next.scrollWidth <= next.clientWidth + 1,
                nextLabel: next.textContent.replace(/\s+/g, ' ').trim()
            };
        });
        assert(actionBar.inBar && actionBar.hit && actionBar.oneRow && actionBar.oneLine && /^(Siguiente|Resultado) ➔/.test(actionBar.nextLabel),
            `Right after the answer, without scrolling, the norm button sits next to Next in the bottom bar, both 48px tall on one line ("${actionBar.nextLabel}")`);
        const answeredPhone = await page.evaluate(() => ({
            hint: getComputedStyle(document.querySelector('#mission-question-card .stream-key-hint')).display,
            linkHeight: Math.round(document.getElementById('btn-mission-ver-norma').getBoundingClientRect().height)
        }));
        assert(answeredPhone.hint === 'none' && answeredPhone.linkHeight >= 44, 'On a phone the Next button drops the Enter hint and the norm button is at least 44px tall');
        await page.browserContext().close();

        page = await openPage(browser, `http://localhost:${PORT}/index.html`, { ...MOBILE_VIEWPORT, width: 360, height: 740 });
        await startMission(page);
        const trapStmt = await page.evaluate(() => window.streamEngine.allQuestions.find(x => x.is_trap && !x.img).statement_id);
        await forceSlots(page, ['T02_S05', trapStmt]);
        const longTitle = await page.evaluate(() => {
            const legend = document.querySelector('.mission-topic-legend');
            return { text: legend.textContent, cut: legend.scrollWidth > legend.clientWidth, height: Math.round(legend.getBoundingClientRect().height), width: document.documentElement.scrollWidth };
        });
        assert(longTitle.text.startsWith('Tema 2') && longTitle.cut && longTitle.height <= 22 && longTitle.width <= 360,
            'On a 360px screen the longest topic name is cut with an ellipsis on one line and nothing overflows');
        await answerCurrent(page);
        const narrowBar = await page.evaluate(() => {
            const norm = document.getElementById('btn-mission-ver-norma');
            const next = document.getElementById('btn-mission-next');
            return {
                normH: Math.round(norm.getBoundingClientRect().height),
                nextH: Math.round(next.getBoundingClientRect().height),
                fits: norm.scrollWidth <= norm.clientWidth + 1 && next.scrollWidth <= next.clientWidth + 1
            };
        });
        assert(narrowBar.normH === 48 && narrowBar.nextH === 48 && narrowBar.fits,
            'On a 360px screen the norm button and Next still share one 48px line');
        await goToNext(page);
        await page.waitForFunction(() => !!document.querySelector('.mission-topic-legend .mission-trap-mark'), { timeout: 3000 });
        assert(true, 'A trap question keeps its warning mark next to the topic');
        await page.browserContext().close();

        page = await openPage(browser, `http://localhost:${PORT}/index.html`, DESKTOP_VIEWPORT);
        await startMission(page);
        await forceSlots(page, ['T08_S28']);
        const desktop = await page.evaluate(() => ({
            legend: getComputedStyle(document.querySelector('.mission-topic-legend')).display,
            header: getComputedStyle(document.querySelector('#mission-question-card .quiz-header')).display !== 'none',
            badge: !!document.querySelector('#mission-question-card .statement-badge'),
            topic: Array.from(document.querySelectorAll('#mission-question-card .quiz-header span')).some(s => s.textContent.includes('Tema 8: Alumbrado'))
        }));
        assert(desktop.legend === 'none' && desktop.header && desktop.badge && desktop.topic, 'On desktop the full badge row is shown and the border label is not');
        await answerCurrent(page);
        await openNormFromAnswer(page);
        assert(!!(await page.$('#stmt-T08_S28')), 'On desktop the norm button opens the lesson as well');
        await page.browserContext().close();
    } finally {
        await browser.close();
        server.close();
    }

    console.log('\n====================================================');
    console.log(`MISSION RESUME / BACK / REVIEW TESTS: ${passedCount} PASSED | ${failedCount} FAILED`);
    console.log('====================================================\n');
    if (failedCount > 0) process.exit(1);
}

main().catch(async (err) => {
    console.error(err);
    process.exit(1);
});
