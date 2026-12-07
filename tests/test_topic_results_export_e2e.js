/**
 * E2E: raw results-by-topic export in the telemetry modal (opened from the 📊 header button).
 *
 * Phase A drives the real UI (exam ticket, stream, topic test, inline reader quiz, translation peek)
 *          and checks that the downloaded JSON reflects every answer with its recorded mode.
 * Phase B loads a synthetic log in the legacy format (quiz_answer without "mode") and checks the
 *          inference of modes, exam attempts, first attempts and peek linkage.
 * Phase C checks the empty state after a telemetry reset.
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8127;
const ROOT_DIR = path.resolve(__dirname, '..');
const TELEMETRY_KEY = 'dgt_user_telemetry_v2';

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
        '.png': 'image/png'
    };

    return new Promise((resolve) => {
        const server = http.createServer((req, res) => {
            let reqPath = decodeURI(req.url.split('?')[0]);
            if (reqPath === '/') reqPath = '/index.html';
            const filePath = path.join(ROOT_DIR, reqPath);

            if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
                const ext = path.extname(filePath).toLowerCase();
                res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
                res.end(fs.readFileSync(filePath));
            } else {
                res.writeHead(404);
                res.end('Not found');
            }
        });

        server.listen(PORT, () => {
            console.log(`[Topic Results Test Server] running at http://localhost:${PORT}`);
            resolve(server);
        });
    });
}

const delay = ms => new Promise(r => setTimeout(r, ms));

// Moves the mouse off the content so a re-rendered card cannot leave it hovering a peek badge.
async function parkMouse(page) {
    await page.mouse.move(0, 0);
    await delay(150);
}

function check(condition, message) {
    if (!condition) throw new Error(message);
    console.log(`  OK: ${message}`);
}

function otherIndex(correctIndex) {
    return (correctIndex + 1) % 3;
}

async function readCurrentStatementId(page) {
    const text = await page.$eval('#quiz-container .statement-badge', el => el.innerText);
    const match = text.match(/T\d{2}_S\d{2}/);
    if (!match) throw new Error(`No statement id in badge text: "${text}"`);
    return match[0];
}

async function lookupQuestion(page, statementId) {
    const info = await page.evaluate((stmtId) => {
        for (let t = 0; t <= 13; t++) {
            const q = (window.DGT_DATA[`tema_${t}_quiz`] || []).find(x => x.statement_id === stmtId);
            if (q) return { id: q.id, topic_id: t, correct_index: q.correct_index };
        }
        return null;
    }, statementId);
    if (!info) throw new Error(`Question ${statementId} not found in the bank`);
    return info;
}

async function answerExamOrTopicQuestion(page, optionIndex) {
    await page.click(`#quiz-container .option-btn[data-index="${optionIndex}"]`);
    await delay(250);
}

async function answerStreamQuestion(page, optionIndex) {
    await page.click(`#quiz-container .option-btn[data-stream-idx="${optionIndex}"]`);
    await delay(250);
}

// The results-by-topic dashboard lives in the telemetry modal, reached from the 📊 header button.
async function openMetricsModal(page) {
    await page.click('#btn-open-telemetry-modal');
    await page.waitForSelector('#telemetry-modal.active', { timeout: 3000 });
    await delay(300);
}

async function exportTopicResults(page) {
    const downloadCount = await page.evaluate(() => window.__downloads.length);
    await page.click('#btn-export-topic-results');
    await delay(300);
    return page.evaluate(async (index) => {
        const entry = window.__downloads[index];
        if (!entry) return null;
        const blob = window.__blobsByUrl[entry.url];
        return { name: entry.name, json: JSON.parse(await blob.text()) };
    }, downloadCount);
}

function findTopic(report, topicId) {
    return report.topics.find(t => t.topic_id === topicId);
}

async function runTopicResultsTest() {
    const server = await startStaticServer();
    let browser = null;

    try {
        browser = await puppeteer.launch({
            executablePath: getChromePath(),
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1280,900']
        });

        const page = await browser.newPage();
        await page.setViewport({ width: 1280, height: 900 });

        // Capture file downloads instead of writing them to disk.
        await page.evaluateOnNewDocument(() => {
            window.__downloads = [];
            window.__blobsByUrl = {};
            const originalCreateObjectURL = URL.createObjectURL;
            URL.createObjectURL = function (blob) {
                const url = originalCreateObjectURL.call(URL, blob);
                window.__blobsByUrl[url] = blob;
                return url;
            };
            const originalClick = HTMLAnchorElement.prototype.click;
            HTMLAnchorElement.prototype.click = function () {
                if (this.hasAttribute('download')) {
                    window.__downloads.push({ name: this.download, url: this.href });
                    return;
                }
                return originalClick.apply(this, arguments);
            };
        });

        const pageErrors = [];
        page.on('pageerror', err => pageErrors.push(String(err)));

        console.log(`Navigating to http://localhost:${PORT}/index.html ...`);
        await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'domcontentloaded' });
        await page.evaluate(() => {
            localStorage.clear();
            location.reload();
        });
        await page.waitForNavigation({ waitUntil: 'domcontentloaded' });
        await page.waitForSelector('#header-level-badge', { timeout: 5000 });

        // ----------------------------------------------------
        // PHASE A: real UI, current event format
        // ----------------------------------------------------
        console.log('\n--- PHASE A: answers through the real UI ---');
        await page.click('.tab-btn[data-tab="quiz"]');
        await delay(300);

        // Exam ticket #1: peek the translation of question 1, answer it wrong, answer question 2 right.
        const examQ1 = await readCurrentStatementId(page);
        const examQ1Info = await lookupQuestion(page, examQ1);
        const peekBadge = await page.$('#quiz-container .quiz-question-es .translation-peek-badge');
        check(peekBadge !== null, 'Exam question shows a translation peek badge');
        await peekBadge.hover();
        await delay(350);
        await page.mouse.move(0, 0);
        await delay(250);
        await answerExamOrTopicQuestion(page, otherIndex(examQ1Info.correct_index));

        await page.click('#btn-next-quiz');
        await parkMouse(page);
        const examQ2 = await readCurrentStatementId(page);
        const examQ2Info = await lookupQuestion(page, examQ2);
        await answerExamOrTopicQuestion(page, examQ2Info.correct_index);

        // Stream: answer the served question wrong (Stream launches from the Home quick-practice strip).
        await page.click('.tab-btn[data-tab="topics"]');
        await delay(200);
        await page.click('#btn-quick-stream');
        await parkMouse(page);
        const streamQ = await readCurrentStatementId(page);
        const streamQInfo = await lookupQuestion(page, streamQ);
        await answerStreamQuestion(page, otherIndex(streamQInfo.correct_index));

        // Topic test for Tema 5: answer right.
        await page.evaluate(() => window.startTopicQuiz(5));
        await parkMouse(page);
        const topicQ = await readCurrentStatementId(page);
        const topicQInfo = await lookupQuestion(page, topicQ);
        await answerExamOrTopicQuestion(page, topicQInfo.correct_index);
        check(topicQInfo.topic_id === 5, `Topic test serves a Tema 5 question (${topicQ})`);

        // Inline micro-quiz inside the Tema 0 reader: answer right.
        await page.click('.tab-btn[data-tab="topics"]');
        await delay(300);
        const readBtn = await page.$('.topic-card:first-child .topic-footer-read-btn');
        if (!readBtn) throw new Error('Could not find the read button for Tema 0');
        await readBtn.click();
        await page.waitForSelector('#reader-modal.active', { timeout: 4000 });
        const stmtCards = await page.$$('.stmt-card');
        const inlineCard = stmtCards[0];
        await (await inlineCard.$('.siq-toggle-btn')).click();
        await delay(150);
        const inlineCorrectIdx = await inlineCard.$eval('.siq-opt-btn', btn => parseInt(btn.dataset.correctIdx, 10));
        const inlineQuizId = await inlineCard.$eval('.siq-opt-btn', btn => btn.dataset.quizId);
        const inlineButtons = await inlineCard.$$('.siq-opt-btn');
        await inlineButtons[inlineCorrectIdx].click();
        await delay(300);

        const levelUpActive = await page.$eval('#level-up-modal', el => el.classList.contains('active'));
        if (levelUpActive) {
            await page.click('#btn-close-level-up');
            await delay(200);
        }
        await page.click('#close-reader');
        await delay(200);

        // New quiz_answer events carry the mode, the question topic and the ticket.
        const rawQuizAnswers = await page.evaluate(() => window.telemetry.logs.events.filter(e => e.eventType === 'quiz_answer'));
        check(rawQuizAnswers.length === 3, `Logged 3 quiz_answer events (found ${rawQuizAnswers.length})`);
        check(rawQuizAnswers.every(e => e.payload.mode === 'exam' || e.payload.mode === 'topic_test'), 'Every quiz_answer carries a mode');
        check(rawQuizAnswers.every(e => Number.isInteger(e.payload.topic_id)), 'Every quiz_answer carries the topic of its question');
        check(rawQuizAnswers.filter(e => e.payload.mode === 'exam').every(e => e.payload.ticket_id === 1), 'Exam answers carry ticket_id 1');

        await openMetricsModal(page);
        check((await page.$('#tab-telemetry')) === null, 'The old telemetry tab is gone: the dashboard opens as #telemetry-modal');
        check(await page.$eval('#telemetry-debug-details', el => !el.open), 'Raw event log is collapsed by default in the telemetry modal');
        const tableRows = await page.$$('#topic-results-table-body tr');
        check(tableRows.length === 14, `Telemetry modal lists 14 topic rows (found ${tableRows.length})`);
        check(await page.$eval('#topic-results-table-body', el => el.closest('#telemetry-modal') !== null && el.closest('#telemetry-debug-details') === null), 'Per-topic results table sits in the modal body, outside the collapsed debug log');

        const exported = await exportTopicResults(page);
        check(exported !== null, 'Export button produced a file download');
        check(/^dgt_topic_results_\d{4}-\d{2}-\d{2}_\d{4}\.json$/.test(exported.name), `File is named dgt_topic_results_<date>_<time>.json (${exported.name})`);
        const reportA = exported.json;

        check(reportA.export_meta.format === 'dgt_topic_results_v1', 'Export declares format dgt_topic_results_v1');
        check(reportA.topics.length === 14 && reportA.topics.every(t => t.questions.length === 38), 'Every topic lists its 38 bank questions');
        check(reportA.answers.length === 5, `Answers log has 5 rows (found ${reportA.answers.length})`);

        const byModeA = {};
        reportA.answers.forEach(a => { byModeA[a.mode] = (byModeA[a.mode] || 0) + 1; });
        check(byModeA.exam === 2 && byModeA.topic_test === 1 && byModeA.stream === 1 && byModeA.topic_reader_inline === 1,
            `Modes counted: exam 2, topic_test 1, stream 1, topic_reader_inline 1 (${JSON.stringify(byModeA)})`);

        const peekedAnswer = reportA.answers.find(a => a.question_id === examQ1Info.id);
        check(peekedAnswer.translation_peeks_before_answer === 1, 'Answer to the peeked question records 1 peek before it');
        check(reportA.answers.filter(a => a.question_id !== examQ1Info.id).every(a => a.translation_peeks_before_answer === 0), 'Other answers record 0 peeks before them');
        check(peekedAnswer.is_correct === false, 'Wrong exam answer is exported as incorrect');

        const topicAnswerA = reportA.answers.find(a => a.mode === 'topic_test');
        check(topicAnswerA.topic_id === 5 && topicAnswerA.topic_test_attempt === 1, 'Topic test answer is attached to Tema 5 and to attempt 1');

        check(reportA.answers.every(a => a.is_first_attempt === true), 'All 5 answers are first attempts');

        check(reportA.exam_attempts.length === 1, `One exam attempt reconstructed (found ${reportA.exam_attempts.length})`);
        const examAttemptA = reportA.exam_attempts[0];
        check(examAttemptA.ticket_id === 1 && examAttemptA.answered === 2 && examAttemptA.correct === 1 && examAttemptA.errors === 1,
            `Exam attempt: ticket 1, answered 2, correct 1, errors 1 (${JSON.stringify(examAttemptA)})`);
        check(examAttemptA.completed === false && examAttemptA.passed === false && examAttemptA.mode_source === 'recorded',
            'Exam attempt is incomplete, not passed and based on recorded modes');

        // The stream serves a random question, so its wrong answer may also be counted under Tema 5.
        const topic5A = findTopic(reportA, 5);
        const topic5Answers = reportA.answers.filter(a => a.topic_id === 5);
        const topic5Correct = topic5Answers.filter(a => a.is_correct).length;
        check(topic5A.all_answers.answers === topic5Answers.length && topic5A.all_answers.correct === topic5Correct,
            `Tema 5 totals match its recorded answers (${topic5Answers.length} answer(s), ${topic5Correct} correct)`);
        check(topic5A.by_mode.topic_test.answers === 1, 'Tema 5 by_mode counts the answer as topic_test');
        const topic5Row = topic5A.questions.find(q => q.question_id === topicQInfo.id);
        check(topic5Row.answers === 1 && topic5Row.first_attempt_correct === true && topic5Row.last_outcome === 'correct',
            'Tema 5 question row: answered once, first attempt correct');
        const topic5Unseen = topic5A.questions.length - new Set(topic5Answers.map(a => a.question_id)).size;
        check(topic5A.questions.filter(q => q.answers === 0).length === topic5Unseen,
            `The other ${topic5Unseen} Tema 5 questions are listed as unseen`);

        check(reportA.totals.all_answers.answers === 5 && reportA.totals.questions_seen === 5, 'Totals: 5 answers, 5 questions seen');
        check(Array.isArray(reportA.stream_engine.question_stats), 'Stream engine snapshot is included');
        check(reportA.stream_engine.question_stats.length === 5, `Stream snapshot has 5 answered questions (found ${reportA.stream_engine.question_stats.length})`);

        // ----------------------------------------------------
        // PHASE B: legacy log without "mode"
        // ----------------------------------------------------
        console.log('\n--- PHASE B: legacy log without mode field ---');
        const ids = await page.evaluate(() => {
            const d = window.DGT_DATA;
            const pick = (topicId, count) => (d[`tema_${topicId}_quiz`] || []).slice(0, count).map(q => ({ id: q.id, statement_id: q.statement_id }));
            return { t2: pick(2, 12), t7: pick(7, 3), t9: pick(9, 2) };
        });

        const baseTime = Date.now() - 3 * 24 * 60 * 60 * 1000;
        const legacyEvents = [];
        const pushEvent = (eventType, payload) => {
            const index = legacyEvents.length;
            legacyEvents.push({
                id: `evt_legacy_${index}`,
                sessionId: 'sess_legacy',
                timestamp: new Date(baseTime + index * 60000).toISOString(),
                timeSinceSessionStartMs: index * 60000,
                eventType: eventType,
                payload: payload
            });
        };
        const pushLegacyAnswer = (question, isCorrect, temaId) => pushEvent('quiz_answer', {
            question_id: question.id,
            statement_id: question.statement_id,
            tema_id: temaId,
            user_pick: isCorrect ? 0 : 1,
            correct_index: 0,
            is_correct: isCorrect,
            trap_id: null
        });

        pushEvent('session_start', {});
        pushEvent('exam_ticket_generated', { ticket_id: 1, total_questions: 30 });
        pushLegacyAnswer(ids.t7[0], true, null);
        pushLegacyAnswer(ids.t7[1], false, null);
        pushLegacyAnswer(ids.t9[0], true, null);
        pushLegacyAnswer(ids.t7[0], true, null); // same ticket answered again: a retake
        pushEvent('topic_quiz_started', { topic_id: 2, total_questions: 38 });
        ids.t2.slice(0, 12).forEach((q, k) => pushLegacyAnswer(q, k % 2 === 0, 2));
        pushEvent('stream_mode_started', { total_studied: 0 });
        pushEvent('stream_answer', { question_id: ids.t2[0].id, statement_id: ids.t2[0].statement_id, topic_id: 2, user_pick: 1, correct_index: 0, is_correct: false });
        pushEvent('stream_answer', { question_id: ids.t9[1].id, statement_id: ids.t9[1].statement_id, topic_id: 9, user_pick: 0, correct_index: 0, is_correct: true });
        pushEvent('translation_peek', { question_id: ids.t9[1].id, target: 'question', dwell_ms: 400 });
        pushEvent('statement_quiz_answered', { statement_id: ids.t9[1].statement_id, quiz_id: ids.t9[1].id, is_correct: true, source: 'topic_reader_inline' });

        await page.evaluate((key, events) => {
            const logs = JSON.parse(localStorage.getItem(key));
            logs.events = events;
            logs.stats = JSON.parse(JSON.stringify(window.telemetry.getInitialStats()));
            localStorage.setItem(key, JSON.stringify(logs));
        }, TELEMETRY_KEY, legacyEvents);
        await page.reload({ waitUntil: 'domcontentloaded' });
        await page.waitForSelector('#header-level-badge', { timeout: 5000 });

        await openMetricsModal(page);
        const exportedB = await exportTopicResults(page);
        const reportB = exportedB.json;

        check(reportB.answers.length === 19, `Legacy log yields 19 answers (found ${reportB.answers.length})`);
        const inferredModes = {};
        reportB.answers.forEach(a => { inferredModes[a.mode] = (inferredModes[a.mode] || 0) + 1; });
        check(inferredModes.exam === 4 && inferredModes.topic_test === 12 && inferredModes.stream === 2 && inferredModes.topic_reader_inline === 1,
            `Legacy modes inferred: exam 4, topic_test 12, stream 2, topic_reader_inline 1 (${JSON.stringify(inferredModes)})`);
        check(reportB.answers.filter(a => a.event_type === 'quiz_answer').every(a => a.mode_source === 'inferred'), 'Legacy quiz_answer rows are marked as inferred');

        check(reportB.exam_attempts.length === 2, `Retake splits the ticket into 2 exam attempts (found ${reportB.exam_attempts.length})`);
        const [examAttemptB1, examAttemptB2] = reportB.exam_attempts;
        check(examAttemptB1.answered === 3 && examAttemptB1.correct === 2 && examAttemptB1.errors === 1, 'First exam attempt: answered 3, correct 2');
        check(examAttemptB2.answered === 1 && examAttemptB2.correct === 1, 'Retake attempt: answered 1, correct 1');
        check(reportB.answers.filter(a => a.mode === 'exam').map(a => a.exam_attempt).join(',') === '1,1,1,2', 'Exam answers point to their attempt');

        check(reportB.topic_test_attempts.length === 1, 'One topic test attempt reconstructed');
        const topicAttemptB = reportB.topic_test_attempts[0];
        check(topicAttemptB.topic_ids.join(',') === '2' && topicAttemptB.answered === 12 && topicAttemptB.correct === 6,
            `Topic test attempt: Tema 2, answered 12, correct 6 (${JSON.stringify(topicAttemptB)})`);
        check(topicAttemptB.passed === false && topicAttemptB.total_questions === 38, 'Topic test with 6/38 correct is not passed');

        const repeated = reportB.answers.find(a => a.event_type === 'stream_answer' && a.question_id === ids.t2[0].id);
        check(repeated.is_first_attempt === false, 'Repeated answer to a seen question is not a first attempt');
        check(reportB.answers.filter(a => a.is_first_attempt).length === 16, '16 of 19 legacy answers are first attempts');

        const inlineAnswerB = reportB.answers.find(a => a.event_type === 'statement_quiz_answered');
        check(inlineAnswerB.translation_peeks_before_answer === 1, 'Peek logged before an inline answer is linked to it');

        const topic2B = findTopic(reportB, 2);
        check(topic2B.all_answers.answers === 13 && topic2B.all_answers.correct === 6 && topic2B.all_answers.accuracy_pct === 46.2,
            `Tema 2 lifetime: 6/13 = 46.2% (${JSON.stringify(topic2B.all_answers)})`);
        check(topic2B.first_attempts.answers === 12 && topic2B.first_attempts.correct === 6, 'Tema 2 first attempts: 6/12');
        check(topic2B.last_10_answers.answers === 10 && topic2B.last_10_answers.correct === 4,
            `Tema 2 last 10 answers: 4/10 (${JSON.stringify(topic2B.last_10_answers)})`);
        check(topic2B.last_7_days.all_answers.answers === 13, 'Answers logged 3 days ago fall into the 7-day window');
        check(topic2B.by_mode.stream.answers === 1 && topic2B.by_mode.topic_test.answers === 12, 'Tema 2 by_mode: stream 1, topic_test 12');
        check(topic2B.questions_seen === 12 && topic2B.coverage_pct === 31.6, 'Tema 2 seen 12 of 38 questions (31.6%)');

        const unseenB = topic2B.questions.find(q => q.answers === 0);
        check(unseenB.first_attempt_correct === null && unseenB.first_answer_at === null && unseenB.last_outcome === null, 'Unseen questions export null outcome fields');

        check(reportB.totals.questions_seen === 16 && reportB.totals.unassigned_answers === 0, 'Totals: 16 distinct questions seen, no unassigned answers');

        const topic2RowText = await page.evaluate(() => {
            const row = Array.from(document.querySelectorAll('#topic-results-table-body tr')).find(tr => tr.cells[0].textContent.startsWith('2:'));
            return Array.from(row.cells).map(td => td.textContent.trim());
        });
        check(topic2RowText[1] === '12/38' && topic2RowText[2].includes('6/13') && topic2RowText[4].includes('4/10'),
            `Tema 2 table row shows 12/38 seen, 6/13 overall, 4/10 recent (${topic2RowText.slice(1, 5).join(' | ')})`);

        // ----------------------------------------------------
        // PHASE C: empty state
        // ----------------------------------------------------
        console.log('\n--- PHASE C: empty state after reset ---');
        // Leave the dashboard, reset the log from the page and come back to the modal
        await page.click('#close-telemetry-modal');
        await delay(200);
        await page.evaluate(() => {
            window.telemetry.reset();
            document.querySelector('.tab-btn[data-tab="topics"]').click();
        });
        await delay(200);
        await openMetricsModal(page);
        const emptyRowText = await page.$eval('#topic-results-table-body', el => el.innerText.trim());
        check(emptyRowText === 'Ответов пока не записано.', `Empty state row is shown ("${emptyRowText}")`);

        const reportC = (await exportTopicResults(page)).json;
        check(reportC.answers.length === 0 && reportC.exam_attempts.length === 0 && reportC.topic_test_attempts.length === 0, 'Export after reset has no answers or attempts');
        check(reportC.totals.all_answers.answers === 0 && reportC.totals.all_answers.accuracy_pct === null, 'Totals after reset are zero with null accuracy');
        check(reportC.topics.length === 14 && reportC.topics.every(t => t.questions_seen === 0 && t.questions.length === 38), 'Topics after reset list all bank questions as unseen');

        check(pageErrors.length === 0, `No page errors during the run (${pageErrors.join(' | ')})`);

        console.log('\n======================================================');
        console.log('ALL TOPIC RESULTS EXPORT TESTS PASSED');
        console.log('======================================================\n');
    } finally {
        if (browser) await browser.close();
        server.close();
    }
}

runTopicResultsTest().catch(err => {
    console.error('Topic results export test failed:', err);
    process.exit(1);
});
