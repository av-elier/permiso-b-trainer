/**
 * Telemetry KPIs, idle session rotation and statement-to-simulator mappings.
 *
 * A. Regression on the real-log shape (40 quiz_answer + 87 stream_answer + peeks spread across
 *    all modes): the Spanish Independence Index is computed per question, stream errors reach
 *    topErrorTopics, and legacy persisted stats are rebuilt from the event log on load.
 * B. Inline reader answers are tracked apart from cold answers.
 * C. A gap longer than 30 minutes rotates the session and logs session_start(idle_timeout).
 * D. STATEMENT_TO_SIM_MAP only references existing rules and valid, topically matching scenarios.
 * E. priorityTopics of the exam ticket includes Tema 5 and Tema 6.
 * F. Browser: the dashboard opens as #telemetry-modal with the raw log collapsed in <details>,
 *    and the 🎮 simulator links of Tema 6 / Tema 7 questions open #simulator-modal on the
 *    mapped scenario (also offline, from file://).
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT_DIR = path.resolve(__dirname, '..');
const STORAGE_KEY = 'dgt_user_telemetry_v2';
const IDLE_TIMEOUT_MS = 30 * 60 * 1000;

let passed = 0;
let failed = 0;

function check(cond, msg) {
    if (cond) {
        passed++;
        console.log(`  ✓ ${msg}`);
    } else {
        failed++;
        console.log(`  ✗ FAIL: ${msg}`);
    }
}

// ---------------------------------------------------------------------------
// Browser harness: real telemetry.js, in-memory localStorage, controllable clock
// ---------------------------------------------------------------------------
function createBrowserHarness(seedLogs) {
    const store = {};
    if (seedLogs) store[STORAGE_KEY] = JSON.stringify(seedLogs);

    let now = 1700000000000;
    const RealDate = Date;
    class FakeDate extends RealDate {
        constructor(...args) {
            if (args.length === 0) super(now);
            else super(...args);
        }
        static now() { return now; }
    }

    const sandbox = {
        localStorage: {
            getItem: k => (k in store ? store[k] : null),
            setItem: (k, v) => { store[k] = String(v); },
            removeItem: k => { delete store[k]; }
        },
        navigator: { userAgent: 'node-test' },
        Date: FakeDate,
        console,
        Blob: class {},
        URL: { createObjectURL: () => '', revokeObjectURL: () => {} },
        document: {
            createElement: () => ({}),
            body: { appendChild: () => {}, removeChild: () => {} }
        }
    };
    sandbox.window = sandbox;
    vm.createContext(sandbox);
    vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, 'telemetry.js'), 'utf8'), sandbox, { filename: 'telemetry.js' });

    return {
        now: () => now,
        telemetry: sandbox.telemetry,
        advance: ms => { now += ms; },
        store
    };
}

function peek(questionId, atMs) {
    return {
        id: 'evt_peek_' + questionId + '_' + atMs,
        sessionId: 'sess_real',
        timestamp: new Date(atMs).toISOString(),
        eventType: 'translation_peek',
        payload: { question_id: questionId, target: 'question', dwell_ms: 800 }
    };
}

function coldAnswer(type, n, isCorrect, atMs, extra) {
    return {
        id: 'evt_' + type + '_' + n,
        sessionId: 'sess_real',
        timestamp: new Date(atMs).toISOString(),
        eventType: type,
        payload: Object.assign({
            question_id: (type === 'quiz_answer' ? 'Q' : 'S') + n,
            topic_id: n % 10,
            user_pick: isCorrect ? 0 : 1,
            correct_index: 0,
            is_correct: isCorrect
        }, extra || {})
    };
}

/** Mirrors the production log: 40 quiz_answer, 87 stream_answer (17 wrong), peeks on 89 questions. */
function buildRealShapeEvents() {
    const base = 1700000000000;
    const events = [];
    const quizIds = [];
    const streamIds = [];
    let t = base;
    let streamErrors = 0;

    for (let i = 0; i < 40; i++) {
        const ev = coldAnswer('quiz_answer', i, i % 5 !== 0, t);
        events.push(ev);
        quizIds.push(ev.payload.question_id);
        t += 15000;
    }
    for (let i = 0; i < 87; i++) {
        const isCorrect = i % 5 !== 1; // 17 stream errors
        if (!isCorrect) streamErrors++;
        const ev = coldAnswer('stream_answer', i, isCorrect, t);
        events.push(ev);
        streamIds.push(ev.payload.question_id);
        t += 15000;
    }

    // 89 peeked questions spread across modes, all recorded before a later replay of the answers.
    const peekedIds = quizIds.slice(0, 9).concat(streamIds.slice(0, 35)).concat(
        Array.from({ length: 45 }, (_, i) => 'INLINE_S' + i) // open-book peeks: no cold answer
    );
    peekedIds.forEach((qid, i) => events.push(peek(qid, t + i * 100)));

    quizIds.forEach((qid, i) => events.push(coldAnswer('quiz_answer', i, true, t + 60000 + i * 1000, { mode: 'exam' })));
    streamIds.forEach((qid, i) => events.push(coldAnswer('stream_answer', i, true, t + 120000 + i * 1000)));

    return { events, streamErrors, peekedCold: 9 + 35, coldReplayAnswers: quizIds.length + streamIds.length };
}

// What the previous telemetry.js version persisted for the same log.
function buildLegacyStats(events) {
    const stats = {
        totalEvents: events.length,
        vocabularyTaps: {},
        translationPeeks: {},
        questionsWithPeeks: {},
        topicErrors: {},
        topicSuccesses: {},
        trapsTriggered: {},
        quizAttempts: 0,
        quizCorrect: 0,
        canvasAttempts: 0,
        canvasErrors: 0,
        timeSpentSeconds: 0
    };
    for (const ev of events) {
        const p = ev.payload;
        if (ev.eventType === 'translation_peek') {
            stats.translationPeeks[p.question_id] = { count: 1, totalDwellMs: 800, targets: {} };
        } else if (ev.eventType === 'quiz_answer') {
            stats.quizAttempts++;
            if (p.is_correct) stats.quizCorrect++;
        }
    }
    return stats;
}

async function run() {
    console.log('\n=== A. Telemetry KPIs on the real-log shape ===');
    {
        const { events, streamErrors, peekedCold, coldReplayAnswers } = buildRealShapeEvents();
        const legacy = createBrowserHarness({ sessions: [], events, stats: buildLegacyStats(events) }).telemetry;

        // First pass: no peeks yet. Replay: every peeked cold question is answered once more.
        const coldAnswers = 40 + 87 + coldReplayAnswers;
        const expectedIndependent = coldAnswers - peekedCold;
        const expectedIndex = Math.round((expectedIndependent / coldAnswers) * 100);
        const firstPassErrors = events.filter(e => e.eventType !== 'translation_peek' && !e.payload.is_correct).length;

        const summary = legacy.getSummary();
        console.log(`  Spanish Independence Index: ${summary.spanishIndependenceIndex}% (expected ${expectedIndex}%), ` +
            `attempts=${summary.quizAttempts}, accuracy=${summary.quizAccuracy}%`);

        check(summary.quizAttempts === coldAnswers, `quizAttempts counts quiz_answer + stream_answer (${coldAnswers}, got ${summary.quizAttempts})`);
        check(summary.spanishIndependenceIndex === expectedIndex,
            `spanishIndependenceIndex matches the per-question chronological count (${expectedIndex}%, got ${summary.spanishIndependenceIndex}%)`);
        check(summary.spanishIndependenceIndex > 0, 'spanishIndependenceIndex does not bottom out at 0%');
        check(streamErrors === 18 && summary.topErrorTopics.reduce((sum, [, n]) => sum + n, 0) === firstPassErrors,
            `topErrorTopics includes stream_answer errors (${streamErrors} of ${firstPassErrors}; got ${summary.topErrorTopics.reduce((s, [, n]) => s + n, 0)})`);
        check(summary.topErrorTopics.length > 0 && summary.topErrorTopics.every(([tId]) => /^\d+$/.test(String(tId))),
            'Error topics are keyed by numeric topic_id, not "unknown"');

        const stats = legacy.logs.stats;
        check(stats.inlineAttempts === 0 && summary.inlineAttempts === 0, 'No inline answers in this log');
        // +1 for the session_start written by the constructor after the rebuild.
        check(stats.totalEvents === events.length + 1, `Rebuilt stats count every event (${events.length} + 1, got ${stats.totalEvents})`);

        // Peeks recorded after an answer must not retroactively mark that answer as dependent.
        const h = createBrowserHarness();
        h.telemetry.logEvent('stream_answer', { question_id: 'Q1', topic_id: 6, is_correct: true });
        h.telemetry.logEvent('translation_peek', { question_id: 'Q1', target: 'explanation', dwell_ms: 500 });
        check(h.telemetry.getSummary().spanishIndependenceIndex === 100, 'A peek after the answer does not reduce the index');

        const g = createBrowserHarness();
        g.telemetry.logEvent('translation_peek', { question_id: 'general', dwell_ms: 500 });
        g.telemetry.logEvent('quiz_answer', { question_id: 'Q2', topic_id: 6, tema_id: 6, is_correct: true, mode: 'topic_test' });
        g.telemetry.logEvent('quiz_answer', { question_id: 'Q3', tema_id: 7, is_correct: true, mode: 'topic_test' });
        g.telemetry.logEvent('stream_answer', { question_id: 'Q4', topic_id: 9, is_correct: false });
        const gs = g.telemetry.getSummary();
        check(gs.spanishIndependenceIndex === 100, 'Unattributable peeks ("general") do not reduce the index');
        check(gs.examIndependenceIndex === 100, 'examIndependenceIndex is exposed');
        check(gs.topErrorTopics.length === 1 && String(gs.topErrorTopics[0][0]) === '9', 'stream_answer errors are attributed to topic_id');
        check(g.telemetry.logs.stats.topicSuccesses[6] === 1 && g.telemetry.logs.stats.topicSuccesses[7] === 1,
            'tema_id is used when topic_id is absent, without double counting');
    }

    console.log('\n=== B. Inline reader answers are tracked separately ===');
    {
        const { telemetry } = createBrowserHarness();
        telemetry.logEvent('statement_quiz_answered', { statement_id: 'T06_S04', quiz_id: 'q1', topic_id: 6, user_pick: 0, correct_index: 0, is_correct: true });
        telemetry.logEvent('statement_quiz_answered', { statement_id: 'T06_S05', quiz_id: 'q2', topic_id: 6, user_pick: 1, correct_index: 0, is_correct: false });
        telemetry.logEvent('quiz_answer', { question_id: 'q3', topic_id: 6, is_correct: false, mode: 'exam' });
        const s = telemetry.getSummary();
        check(s.inlineAttempts === 2 && s.inlineCorrect === 1, `Inline answers tracked apart (${s.inlineAttempts}/${s.inlineCorrect})`);
        check(s.quizAttempts === 1 && s.quizAccuracy === 0, 'Open-book 50% does not mask the cold-test accuracy (0%)');
        check(s.topErrorTopics.length === 1 && s.topErrorTopics[0][1] === 1, 'Inline errors do not inflate cold error counts');
        check(s.spanishIndependenceIndex === 100, 'Inline answers are excluded from the independence index');

        // Legacy logs without mode: exam context is inferred from exam_ticket_generated.
        const l = createBrowserHarness();
        l.telemetry.logEvent('exam_ticket_generated', { ticket_id: 1, total_questions: 30 });
        l.telemetry.logEvent('translation_peek', { question_id: 'qx', dwell_ms: 400 });
        l.telemetry.logEvent('quiz_answer', { question_id: 'qx', tema_id: 6, is_correct: true });
        l.telemetry.logEvent('quiz_answer', { question_id: 'qy', tema_id: 6, is_correct: true });
        l.telemetry.logEvent('topic_quiz_started', { topic_id: 2 });
        l.telemetry.logEvent('translation_peek', { question_id: 'qz', dwell_ms: 400 });
        l.telemetry.logEvent('quiz_answer', { question_id: 'qz', tema_id: 2, is_correct: true });
        const ls = l.telemetry.getSummary();
        check(ls.examIndependenceIndex === 50 && ls.spanishIndependenceIndex === 33,
            `Legacy exam context inferred (exam 50%, overall 33%; got ${ls.examIndependenceIndex}% / ${ls.spanishIndependenceIndex}%)`);
    }

    console.log('\n=== C. 30-minute idle session rotation ===');
    {
        const { telemetry, advance, store, now } = createBrowserHarness();
        const firstSession = telemetry.currentSessionId;
        const firstStart = telemetry.sessionStartTime;

        advance(29 * 60 * 1000);
        const warm = telemetry.logEvent('tab_switched', { tab: 'quiz' });
        check(warm.sessionId === firstSession, 'Activity within 30 minutes stays in the same session');

        advance(IDLE_TIMEOUT_MS + 1000);
        const rotated = telemetry.logEvent('quiz_answer', { question_id: 'q1', topic_id: 5, is_correct: true });
        const events = telemetry.logs.events;
        const startEvents = events.filter(e => e.eventType === 'session_start');

        check(rotated.sessionId !== firstSession, 'Idle gap over 30 minutes rotates session_id');
        check(rotated.sessionId === telemetry.currentSessionId && rotated.sessionId === 'sess_' + now(),
            'Rotated session_id is derived from the current time');
        check(telemetry.sessionStartTime > firstStart, 'sessionStartTime resets on rotation');
        check(startEvents.length === 2 && startEvents[1].payload.reason === 'idle_timeout' && startEvents[1].sessionId === rotated.sessionId,
            'A fresh session_start event with reason "idle_timeout" is logged');
        check(events[events.indexOf(startEvents[1]) + 1] === rotated, 'session_start(idle_timeout) precedes the triggering event');
        check(rotated.timeSinceSessionStartMs === 0, 'timeSinceSessionStartMs restarts from 0 after rotation');
        check(telemetry.getSummary().sessionDurationSeconds === 0, 'Session duration restarts after rotation');
        check(JSON.parse(store[STORAGE_KEY]).events.length === events.length, 'Rotated session is persisted');

        advance(10 * 60 * 1000);
        check(telemetry.logEvent('tab_switched', { tab: 'metrics' }).sessionId === rotated.sessionId,
            'Activity after rotation continues the new session');
        check(events.filter(e => e.eventType === 'session_start').length === 2, 'No extra session_start without an idle gap');
    }

    console.log('\n=== D. STATEMENT_TO_SIM_MAP ===');
    {
        const appSrc = fs.readFileSync(path.join(ROOT_DIR, 'app.js'), 'utf8');
        const mapMatch = appSrc.match(/const STATEMENT_TO_SIM_MAP = (\{[\s\S]*?\n    \});/);
        check(!!mapMatch, 'STATEMENT_TO_SIM_MAP is declared in app.js');
        const map = vm.runInNewContext('(' + mapMatch[1] + ')');

        // Scenario list straight from canvas_simulator.js (constructor DOM init stubbed out).
        const simSandbox = { window: {}, document: { getElementById: () => ({ getContext: () => ({}) }) }, console };
        simSandbox.window.roadSimInstance = null;
        vm.createContext(simSandbox);
        vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, 'canvas_simulator.js'), 'utf8'), simSandbox, { filename: 'canvas_simulator.js' });
        simSandbox.window.RoadSimulator.prototype.init = function () {};
        const scenarios = new simSandbox.window.RoadSimulator('c').scenarios;
        const scenarioById = {};
        scenarios.forEach((s, i) => { scenarioById[s.id] = i; });

        const rulesById = {};
        for (let t = 0; t <= 13; t++) {
            JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data', `tema_${t}_linguistic_rules.json`), 'utf8'))
                .forEach(s => { rulesById[s.id] = s; });
        }

        // Each scenario must be matched only by rules whose normative text describes that situation.
        const scenarioTextPattern = {
            cross_unmarked: /por su derecha|prioridad de (paso )?(a|para) (los vehículos que vengan por )?la derecha/i,
            priority_signs: /STOP|Ceda el Paso|vía con prioridad|señal de calzada con prioridad/i,
            steep_slope: /pendiente/i,
            unpaved_road: /sin pavimentar/i,
            parking_exit: /incorporarse/i,
            emergency_vehicle: /urgencia|prioritario/i,
            tram_priority: /raíles/i,
            level_bottleneck: /estrechamiento/i,
            roundabout_entry: /glorietas/i
        };
        const tema6 = new Set(JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data', 'tema_6_linguistic_rules.json'), 'utf8')).map(s => s.id));

        const entries = Object.entries(map);
        check(entries.length > 0, 'Map is not empty');
        check(entries.every(([id]) => id in rulesById), 'Every key exists in a data/tema_*_linguistic_rules.json');
        check(entries.every(([, idx]) => Number.isInteger(idx) && idx >= 0 && idx < scenarios.length),
            `Every value is a valid scenario index (0..${scenarios.length - 1})`);
        check(scenarios.length === 10, `Simulator exposes 10 scenarios (found ${scenarios.length})`);
        check(!entries.some(([id]) => /^T05_/.test(id)), 'No Tema 5 (Velocidad) rule is mapped');
        check(!entries.some(([id]) => /^T02_/.test(id)), 'No Tema 2 (seguridad vial) rule is mapped');
        // Tema 6 sections: 2 unmarked crossings, 3 signposted crossings, 6 priority vehicles,
        // 8 narrowings, 9 steep slopes. Agents, pedestrians, cyclists, roadworks and tunnels stay out.
        const prioritySections = new Set([2, 3, 6, 8, 9]);
        const offSection = entries.filter(([id]) => /^T06_/.test(id) && !prioritySections.has(Number(rulesById[id].section_num)));
        check(offSection.length === 0, `Unrelated Tema 6 rules (agents, pedestrians, cyclists, tunnels...) are not mapped (${offSection.map(([id]) => id).join(', ') || 'none'})`);
        check(entries.some(([id]) => tema6.has(id)), 'Priority scenarios are anchored in Tema 6');

        const mismatches = entries.filter(([id, idx]) => {
            const scenario = scenarios[idx];
            return !scenarioTextPattern[scenario.id] || !scenarioTextPattern[scenario.id].test(rulesById[id].source_text_es);
        });
        check(mismatches.length === 0, `Each rule text matches its scenario (${mismatches.length} mismatches${mismatches.length ? ': ' + mismatches.map(([id, i]) => `${id}->${scenarios[i].id}`).join(', ') : ''})`);

        const covered = new Set(Object.values(map));
        check(covered.has(scenarioById.tram_priority), 'Tram scenario is mapped to a raíles rule');
        check(covered.has(scenarioById.roundabout_entry), 'Roundabout entry is mapped to the ring-priority rule');
        check(covered.has(scenarioById.emergency_vehicle), 'Emergency scenario is mapped to a vehículo prioritario rule');
        check(covered.has(scenarioById.steep_slope), 'Steep slope scenario is mapped to the gran pendiente rule');
        check(covered.has(scenarioById.unpaved_road), 'Unpaved road scenario is mapped to the vía pavimentada rule');
        check(covered.has(scenarioById.level_bottleneck), 'Level bottleneck is mapped to an estrechamiento rule');
        check(covered.has(scenarioById.priority_signs), 'STOP / Ceda el paso scenario is mapped');
        check(covered.has(scenarioById.cross_unmarked), 'Unmarked intersection is mapped to the right-of-way rule');
        check(covered.has(scenarioById.parking_exit), 'Parking exit is mapped to an incorporation rule');

        const quizStatementIds = new Set();
        for (let t = 0; t <= 13; t++) {
            JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data', `tema_${t}_quiz.json`), 'utf8'))
                .forEach(q => quizStatementIds.add(q.statement_id));
        }
        check(entries.every(([id]) => quizStatementIds.has(id)), 'Every mapped statement has a quiz that can show the link');

        // The stream feedback must render the same simulator link as the topic/exam quiz.
        const streamStart = appSrc.indexOf('function renderStreamQuiz(');
        const streamEnd = appSrc.indexOf('function renderQuiz()', streamStart);
        const streamSrc = appSrc.slice(streamStart, streamEnd);
        check(/renderSimulatorLinkHtml\(q\.statement_id\)/.test(streamSrc), 'Stream feedback renders the simulator link');
        check(/Simular esta situación en el Laboratorio de Prioridad/.test(appSrc.match(/function renderSimulatorLinkHtml[\s\S]*?\n    }/)[0]),
            'Simulator link keeps the "Laboratorio de Prioridad" label');
    }

    console.log('\n=== E. Exam ticket priorityTopics ===');
    {
        const appSrc = fs.readFileSync(path.join(ROOT_DIR, 'app.js'), 'utf8');
        const ticketSrc = appSrc.slice(appSrc.indexOf('function generateExamTicket('), appSrc.indexOf('class StreamEngine'));
        const match = ticketSrc.match(/const priorityTopics = \[([^\]]*)\]/);
        const topics = match ? match[1].split(',').map(s => Number(s.trim())) : [];
        check(match !== null, 'priorityTopics is declared inside generateExamTicket');
        check(topics.includes(5), 'priorityTopics includes Tema 5 (Velocidad)');
        check(topics.includes(6), 'priorityTopics includes Tema 6 (Intersecciones y glorietas)');
        check(topics.includes(7) && topics.includes(9) && topics.includes(3), 'priorityTopics keeps maneuvers, road signs and road safety/alcohol');
        check(!topics.includes(4) && !topics.includes(2), 'Priority sampling no longer targets Tema 4 and Tema 2');
    }

    console.log('\n=== F. Browser: telemetry modal, collapsed debug log & simulator links ===');
    {
        const http = require('http');
        const puppeteer = require('puppeteer-core');
        const { pathToFileURL } = require('url');
        const BROWSER_PORT = 8134;
        const MIME = {
            '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
            '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
            '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml'
        };
        const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

        const server = await new Promise((resolve) => {
            const s = http.createServer((req, res) => {
                let reqPath = decodeURI(req.url.split('?')[0]);
                if (reqPath === '/' || reqPath === '') reqPath = '/index.html';
                fs.readFile(path.join(ROOT_DIR, reqPath), (err, data) => {
                    if (err) { res.writeHead(404); res.end('Not found'); return; }
                    res.writeHead(200, { 'Content-Type': MIME[path.extname(reqPath).toLowerCase()] || 'application/octet-stream' });
                    res.end(data);
                });
            });
            s.listen(BROWSER_PORT, () => resolve(s));
        });

        const chromeCandidates = [
            'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
            'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
            path.join(process.env.LOCALAPPDATA || '', 'Google', 'Chrome', 'Application', 'chrome.exe')
        ];
        const executablePath = chromeCandidates.find(p => fs.existsSync(p));
        const browser = await puppeteer.launch({
            executablePath,
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        const page = await browser.newPage();
        await page.setViewport({ width: 1280, height: 900 });
        const pageErrors = [];
        page.on('pageerror', err => pageErrors.push(String(err)));

        try {
            await page.goto(`http://localhost:${BROWSER_PORT}/index.html`, { waitUntil: 'domcontentloaded' });
            await delay(350);

            // F1. The dashboard is a modal opened from the header button
            await page.click('#btn-open-telemetry-modal');
            await page.waitForSelector('#telemetry-modal.active', { timeout: 3000 });
            const dashboard = await page.evaluate(() => {
                const ids = ['metric-total-events', 'metric-accuracy', 'metric-independence', 'metric-peeks-count', 'metric-canvas-attempts',
                    'metric-duration', 'top-queried-words', 'top-error-topics', 'topic-results-table-body', 'topic-results-recent-answers-label',
                    'topic-results-recent-days-label', 'btn-export-topic-results', 'btn-export-telemetry', 'btn-reset-telemetry', 'log-table-body'];
                return {
                    telemetryTabGone: document.getElementById('tab-telemetry') === null,
                    allIdsInsideModal: ids.every(id => {
                        const el = document.getElementById(id);
                        return el !== null && el.closest('#telemetry-modal') !== null;
                    }),
                    logInsideDetails: document.getElementById('log-table-body').closest('#telemetry-debug-details') !== null,
                    tableOutsideDetails: document.getElementById('topic-results-table-body').closest('#telemetry-debug-details') === null,
                    debugOpen: document.getElementById('telemetry-debug-details').open,
                    logRows: document.querySelectorAll('#log-table-body tr').length,
                    totalEvents: parseInt(document.getElementById('metric-total-events').innerText, 10)
                };
            });
            check(dashboard.telemetryTabGone && dashboard.allIdsInsideModal, 'Every telemetry dashboard ID is preserved inside #telemetry-modal (the tab is gone)');
            check(dashboard.logInsideDetails && dashboard.tableOutsideDetails, 'The raw event log sits inside the collapsed <details>, apart from the per-topic results table');
            check(!dashboard.debugOpen && dashboard.logRows > 0 && dashboard.totalEvents > 0,
                `Raw event log is collapsed by default while its rows are filled (${dashboard.logRows} rows)`);
            await page.click('#telemetry-debug-details > summary');
            const expanded = await page.$eval('#telemetry-debug-details', details => details.open && details.querySelector('#log-table-body tr') !== null);
            check(expanded, 'Expanding the <details> summary reveals the #log-table-body event rows');
            await page.keyboard.press('Escape');
            await delay(100);
            check(await page.$eval('#telemetry-modal', el => !el.classList.contains('active')), 'Escape closes the telemetry modal');

            // F2. Simulator links on Tema 6 and Tema 7 questions open the modal on the mapped scenario
            const appSource = fs.readFileSync(path.join(ROOT_DIR, 'app.js'), 'utf8');
            const statementMap = vm.runInNewContext('(' + appSource.match(/const STATEMENT_TO_SIM_MAP = (\{[\s\S]*?\n    \});/)[1] + ')');
            for (const statementId of ['T06_S20', 'T07_S05']) {
                const expectedScenario = statementMap[statementId];
                const target = await page.evaluate((stmtId) => {
                    for (let t = 0; t <= 13; t++) {
                        const bank = window.DGT_DATA[`tema_${t}_quiz`] || [];
                        const index = bank.findIndex(q => q.statement_id === stmtId);
                        if (index >= 0) return { topicId: t, index };
                    }
                    return null;
                }, statementId);
                check(target !== null, `${statementId}: question found in the quiz bank (Tema ${target ? target.topicId : '?'})`);

                await page.evaluate(topicId => window.startTopicQuiz(topicId), target.topicId);
                await delay(150);
                await page.click(`#quiz-container .q-dot-btn[data-goto-index="${target.index}"]`);
                await delay(120);
                check((await page.$('#quiz-container .btn-sim-link')) === null, `${statementId}: simulator link stays hidden until the question is answered`);
                await page.click('#quiz-container .option-btn');
                await delay(200);
                const simLink = await page.$('#quiz-container .btn-sim-link');
                check(simLink !== null, `${statementId}: answered question shows its 🎮 simulator link`);
                const linkLabel = await page.evaluate(el => el.innerText.trim(), simLink);
                check(/Simular esta situación en el Laboratorio de Prioridad/.test(linkLabel), `${statementId}: link keeps its "Laboratorio de Prioridad" label`);

                await simLink.click();
                await page.waitForSelector('#simulator-modal.active', { timeout: 3000 });
                const opened = await page.evaluate((scenarioIdx) => ({
                    scenario: window.roadSimInstance.currentScenarioIndex,
                    scenarioId: window.roadSimInstance.scenarios[scenarioIdx].id,
                    activeScenarioBtn: document.querySelector('.scenario-btn.active') ? document.querySelector('.scenario-btn.active').dataset.scenario : null,
                    activePill: document.querySelector('.cat-pill.active') ? document.querySelector('.cat-pill.active').dataset.cat : null,
                    vehicleButtons: document.querySelectorAll('#vehicle-buttons .btn-vehicle').length,
                    selectedEvents: window.telemetry.logs.events.filter(e => e.eventType === 'canvas_scenario_selected').map(e => e.payload.scenario_id),
                    modalRequests: window.telemetry.logs.events.filter(e => e.eventType === 'simulator_modal_opened').map(e => e.payload.requested_scenario)
                }), expectedScenario);
                check(opened.scenario === expectedScenario && opened.activeScenarioBtn === String(expectedScenario) && opened.activePill === 'all' && opened.vehicleButtons > 0,
                    `${statementId}: link opens #simulator-modal on the mapped scenario ${expectedScenario} with its vehicle panel`);
                check(opened.selectedEvents.includes(opened.scenarioId) && opened.modalRequests.includes(expectedScenario),
                    `${statementId}: canvas_scenario_selected and simulator_modal_opened telemetry are logged`);
                await page.click('#vehicle-buttons .btn-vehicle');
                await delay(100);
                check(await page.evaluate(() => window.telemetry.logs.events.some(e => e.eventType === 'canvas_decision')),
                    `${statementId}: canvas_decision telemetry is still logged from inside the modal`);
                await page.keyboard.press('Escape');
                await delay(100);
            }

            // F3. Canvas decisions reach the dashboard KPIs
            await page.click('#btn-open-telemetry-modal');
            await page.waitForSelector('#telemetry-modal.active', { timeout: 3000 });
            const canvasAttempts = await page.$eval('#metric-canvas-attempts', el => parseInt(el.innerText, 10));
            check(canvasAttempts >= 2, `Telemetry modal reports the simulator attempts made in the modal (${canvasAttempts})`);
            await page.click('#close-telemetry-modal');
            await delay(100);

            check(pageErrors.length === 0, `No uncaught page errors in the browser run (${pageErrors.join(' | ') || 'none'})`);
        } finally {
            await browser.close();
            server.close();
        }

        // F4. Offline autonomy: both modals open straight from file://
        const offlineBrowser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
        try {
            const offlinePage = await offlineBrowser.newPage();
            await offlinePage.setViewport({ width: 1280, height: 900 });
            const offlineErrors = [];
            offlinePage.on('pageerror', err => offlineErrors.push(String(err)));
            await offlinePage.goto(pathToFileURL(path.join(ROOT_DIR, 'index.html')).href, { waitUntil: 'domcontentloaded' });
            await delay(350);
            await offlinePage.click('#btn-open-telemetry-modal');
            check(await offlinePage.$eval('#telemetry-modal', el => el.classList.contains('active')), 'Telemetry modal opens offline from file://');
            await offlinePage.evaluate(() => window.closeTelemetryModal());
            await offlinePage.evaluate(() => document.querySelector('.topic-sim-chip').scrollIntoView({ block: 'center' }));
            await offlinePage.click('.topic-sim-chip');
            await offlinePage.waitForSelector('#simulator-modal.active', { timeout: 3000 });
            const offlineSimulator = await offlinePage.evaluate(() => ({
                canvasWidth: Math.round(document.getElementById('roadCanvas').getBoundingClientRect().width),
                vehicleButtons: document.querySelectorAll('#vehicle-buttons .btn-vehicle').length
            }));
            check(offlineSimulator.canvasWidth > 0 && offlineSimulator.vehicleButtons > 0, 'Simulator modal renders its canvas and vehicle panel offline from file://');
            check(offlineErrors.length === 0, `No uncaught page errors offline (${offlineErrors.join(' | ') || 'none'})`);
        } finally {
            await offlineBrowser.close();
        }
    }

    console.log(`\n${failed === 0 ? '✔' : '✘'} Telemetry & mappings: ${passed} passed, ${failed} failed`);
    if (failed > 0) process.exit(1);
}

run().catch(err => {
    console.error(err);
    process.exit(1);
});
