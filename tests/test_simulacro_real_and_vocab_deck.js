/**
 * E2E Test Suite: Simulacro Real DGT, Honest Exam Results & Personal Weak-Words Deck
 *
 * Verifies:
 * 1. Simulacro Real DGT mode toggle, live 30:00 countdown timer, locked 🇷🇺 & vocab tooltips
 * 2. Deferred grading (neutral answered dots, selectable/changeable options, hidden feedback)
 * 3. Submission -> evaluation of all 30 questions, quiz_answer telemetry with exam_variant='simulacro_real',
 *    and post-exam review mode with explanations + unlocked 🇷🇺 badges
 * 4. Timer <5:00 warning class, auto-finish at 00:00 (NO APTO), and clean timer reset on tab/ticket switch
 * 5. Honest Exam Results tiered verdicts:
 *    - APTO PURO (Simulacro Real OR >=85% independent in guided practice)
 *    - APROBADO CON AYUDA 🇷🇺 (passed <=3 errors but <85% independent, with honest note + Simulacro CTA)
 *    - NO APTO (>3 errors)
 * 6. Personal Weak-Words Deck («Mis palabras difíciles») derived from telemetry (>=2 peeks + vocab lookups),
 *    graceful empty state with high-trap preview, Exam Results CTA link, and Spanish-first Flashcard Drill
 * 7. Direct file:// offline autonomy
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const puppeteer = require('puppeteer-core');

const PORT = 8131;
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
            console.log(`[Simulacro & Weak-Words Test Server] running at http://localhost:${PORT}`);
            resolve(server);
        });
    });
}

const delay = ms => new Promise(r => setTimeout(r, ms));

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

async function getCurrentQuestionMeta(page) {
    return page.evaluate(() => {
        const badge = document.querySelector('#quiz-container .statement-badge');
        const match = badge ? badge.innerText.match(/T\d{2}_S\d{2}/) : null;
        if (!match) return null;
        const stmtId = match[0];
        for (let t = 0; t <= 13; t++) {
            const q = (window.DGT_DATA[`tema_${t}_quiz`] || []).find(x => x.statement_id === stmtId);
            if (q) return { id: q.id, statement_id: q.statement_id, correct_index: q.correct_index, topic_id: t };
        }
        return null;
    });
}

async function dismissLevelUpIfOpen(page) {
    const isOpen = await page.$eval('#level-up-modal', el => el.classList.contains('active')).catch(() => false);
    if (isOpen) {
        await page.click('#btn-close-level-up');
        await delay(120);
    }
}

async function performPeekOnQuestion(page, dwellMs = 310) {
    const badge = await page.$('#quiz-container .quiz-question-es .translation-peek-badge');
    if (!badge) throw new Error('Question translation peek badge not found');
    await badge.hover();
    await delay(dwellMs);
    await page.mouse.move(5, 5);
    await delay(80);
}

async function runTests() {
    console.log('===============================================================');
    console.log('  E2E SUITE: SIMULACRO REAL DGT, HONEST RESULTS & WEAK WORDS   ');
    console.log('===============================================================\n');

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
        page.on('pageerror', err => pageErrors.push(err.toString()));

        await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'domcontentloaded' });
        await delay(350);
        await page.evaluate(() => {
            localStorage.clear();
            if (window.telemetry) window.telemetry.reset();
        });
        await page.reload({ waitUntil: 'domcontentloaded' });
        await delay(350);

        // ------------------------------------------------------------
        // SUITE 1: Simulacro Real DGT Toggle, Timer & Locked 🇷🇺
        // ------------------------------------------------------------
        console.log('\n--- SUITE 1: Simulacro Real DGT Toggle, Timer & Locked 🇷🇺 ---');
        await page.click('.tab-btn[data-tab="quiz"]');
        await delay(200);

        // The Examen DGT tab is clean: no submode bar and no duplicated mode buttons
        const cleanExamTab = await page.evaluate(() => ({
            navTabs: document.querySelectorAll('.tab-btn').length,
            submodeBar: document.querySelector('.quiz-submode-nav') !== null,
            submodeButtons: document.querySelectorAll('.submode-btn').length,
            actionsBar: document.querySelector('#quiz-container .qmh-actions') !== null,
            duplicateButtons: document.querySelectorAll('#quiz-container [id^="btn-switch-"]').length,
            variantButtons: document.querySelectorAll('#quiz-container .exam-variant-btn').length,
            ticketPills: document.querySelectorAll('#quiz-container .ticket-pill').length
        }));
        assert(cleanExamTab.navTabs === 3 && !cleanExamTab.submodeBar && cleanExamTab.submodeButtons === 0, 'Examen DGT tab is clean: 3 main tabs and no submode bar');
        assert(!cleanExamTab.actionsBar && cleanExamTab.duplicateButtons === 0, 'General exam header shows no duplicated Stream / Tema buttons');
        assert(cleanExamTab.variantButtons === 2 && cleanExamTab.ticketPills === 6, 'General exam keeps only the Práctica guiada / Simulacro Real toggle and the ticket selector');

        const practiceActive = await page.$eval('#btn-variant-practice', el => el.classList.contains('active'));
        assert(practiceActive, 'General exam defaults to "Práctica guiada (con 🇷🇺)"');

        const practicePeeks = await page.$$('#quiz-container .translation-peek-badge');
        assert(practicePeeks.length >= 4, `Guided practice exposes 🇷🇺 peek badges (found: ${practicePeeks.length})`);

        await page.click('#btn-variant-simulacro');
        await delay(200);

        const simulacroActive = await page.$eval('#btn-variant-simulacro', el => el.classList.contains('active'));
        assert(simulacroActive, 'Simulacro Real DGT toggle button becomes active');

        const lockPillText = await page.$eval('#simulacro-lock-pill', el => el.innerText);
        assert(lockPillText.includes('Sin 🇷🇺'), `Lock pill rendered: "${lockPillText}"`);

        const timerInitial = await page.$eval('#simulacro-timer', el => el.innerText);
        assert(/30:00|29:59/.test(timerInitial), `Simulacro countdown timer initialized at 30:00 (got: "${timerInitial}")`);

        const simulacroPeeksCount = await page.$$eval('#quiz-container .translation-peek-badge', els => els.length);
        assert(simulacroPeeksCount === 0, `Zero 🇷🇺 translation peek badges during active Simulacro (found: ${simulacroPeeksCount})`);

        const simulacroVocabTokens = await page.$$eval('#quiz-container .vocab-token', els => els.length);
        assert(simulacroVocabTokens === 0, `Zero interactive Russian vocab tooltips during active Simulacro (found: ${simulacroVocabTokens})`);

        await delay(1250);
        const timerAfterTick = await page.$eval('#simulacro-timer', el => el.innerText);
        assert(timerAfterTick !== '⏱️ 30:00', `Live countdown timer ticked down (now: "${timerAfterTick}")`);

        // ------------------------------------------------------------
        // SUITE 2: Deferred Grading, Changing Answers & Post-Exam Review
        // ------------------------------------------------------------
        console.log('\n--- SUITE 2: Deferred Grading, Answer Changes & Post-Exam Review ---');
        const q1Meta = await getCurrentQuestionMeta(page);
        const wrongIdx1 = (q1Meta.correct_index + 1) % 3;

        // First pick wrong answer on Q1
        await page.click(`#quiz-container .option-btn[data-index="${wrongIdx1}"]`);
        await delay(150);

        const q1NeutralCheck = await page.evaluate((idx) => {
            const btn = document.querySelector(`#quiz-container .option-btn[data-index="${idx}"]`);
            const dot = document.querySelector('#quiz-container .q-dot-btn[data-goto-index="0"]');
            const fb = document.getElementById('quiz-feedback-box');
            const quizAnsEvents = window.telemetry.logs.events.filter(e => e.eventType === 'quiz_answer');
            return {
                hasSelected: btn.classList.contains('selected'),
                hasCorrectOrWrongOpt: btn.classList.contains('correct') || btn.classList.contains('wrong'),
                dotHasAnswered: dot.classList.contains('answered'),
                dotHasCorrectOrWrong: dot.classList.contains('correct') || dot.classList.contains('wrong'),
                feedbackHidden: fb && fb.style.display === 'none',
                loggedQuizAnswers: quizAnsEvents.length
            };
        }, wrongIdx1);

        assert(q1NeutralCheck.hasSelected && !q1NeutralCheck.hasCorrectOrWrongOpt, 'Selected option styled neutrally (no green/red)');
        assert(q1NeutralCheck.dotHasAnswered && !q1NeutralCheck.dotHasCorrectOrWrong, 'Nav grid dot marked neutrally (.answered) without right/wrong coloring');
        assert(q1NeutralCheck.feedbackHidden, 'Explanation box strictly hidden during active Simulacro');
        assert(q1NeutralCheck.loggedQuizAnswers === 0, 'No quiz_answer telemetry events emitted before exam submission');

        // Change answer on Q1 to the correct option
        await page.click(`#quiz-container .option-btn[data-index="${q1Meta.correct_index}"]`);
        await delay(120);
        const changedSelected = await page.$eval(`#quiz-container .option-btn[data-index="${q1Meta.correct_index}"]`, el => el.classList.contains('selected'));
        assert(changedSelected, 'User can freely change answer on Q1 before submission');

        // Answer remaining 29 questions (all correct except Q30 wrong -> 29/30)
        for (let i = 1; i < 30; i++) {
            await page.click(`#quiz-container .q-dot-btn[data-goto-index="${i}"]`);
            await delay(40);
            const meta = await getCurrentQuestionMeta(page);
            const pick = (i === 29) ? ((meta.correct_index + 1) % 3) : meta.correct_index;
            await page.click(`#quiz-container .option-btn[data-index="${pick}"]`);
            await delay(30);
        }

        const answeredPillText = await page.$eval('#simulacro-answered-count', el => el.innerText);
        assert(answeredPillText.includes('30/30'), `Answered counter shows 30/30: "${answeredPillText}"`);

        // Submit Simulacro Real DGT
        await page.click('#btn-submit-simulacro');
        await delay(250);
        await dismissLevelUpIfOpen(page);

        const simulacroResults = await page.evaluate(() => {
            const banner = document.getElementById('exam-verdict-banner');
            const title = document.getElementById('exam-verdict-title');
            const indep = document.getElementById('result-kpi-independence');
            const timeKpi = document.getElementById('result-kpi-time');
            const ansEvents = window.telemetry.logs.events.filter(e => e.eventType === 'quiz_answer' && e.payload.exam_variant === 'simulacro_real');
            const subEvents = window.telemetry.logs.events.filter(e => e.eventType === 'simulacro_submitted');
            return {
                verdict: banner ? banner.dataset.verdict : null,
                titleText: title ? title.innerText : '',
                indepText: indep ? indep.innerText : '',
                timeText: timeKpi ? timeKpi.innerText : '',
                simulacroAnswerEvents: ansEvents.length,
                submittedEvents: subEvents.length
            };
        });

        assert(simulacroResults.verdict === 'verdict-pure', `Simulacro 29/30 verdict is verdict-pure (got: ${simulacroResults.verdict})`);
        assert(simulacroResults.titleText.includes('APTO PURO'), `Results title shows APTO PURO: "${simulacroResults.titleText}"`);
        assert(simulacroResults.indepText.includes('30/30 (100%)'), `Independence KPI shows 30/30 (100%): "${simulacroResults.indepText}"`);
        assert(/\d{2}:\d{2}\s*\/\s*30:00/.test(simulacroResults.timeText), `Time KPI displays MM:SS / 30:00: "${simulacroResults.timeText}"`);
        assert(simulacroResults.simulacroAnswerEvents === 30, `Logged 30 quiz_answer events with exam_variant="simulacro_real" (got: ${simulacroResults.simulacroAnswerEvents})`);
        assert(simulacroResults.submittedEvents === 1, `Logged simulacro_submitted summary event`);

        // Enter post-exam review mode
        await page.click('#btn-review-exam');
        await delay(200);

        const reviewCheck = await page.evaluate(() => {
            const banner = document.getElementById('simulacro-review-banner');
            const fb = document.getElementById('quiz-feedback-box');
            const peeks = document.querySelectorAll('#quiz-container .translation-peek-badge');
            const correctOpt = document.querySelector('#quiz-container .option-btn.correct');
            const correctDot = document.querySelector('#quiz-container .q-dot-btn.correct');
            const wrongDot = document.querySelector('#quiz-container .q-dot-btn.wrong');
            return {
                hasReviewBanner: !!banner,
                feedbackVisible: fb && fb.style.display !== 'none',
                peeksUnlocked: peeks.length >= 4,
                hasCorrectHighlight: !!correctOpt,
                hasDotsGrading: !!correctDot && !!wrongDot
            };
        });
        assert(reviewCheck.hasReviewBanner, 'Post-exam review banner displayed');
        assert(reviewCheck.feedbackVisible, 'Explanations unlocked in post-exam review mode');
        assert(reviewCheck.peeksUnlocked, '🇷🇺 translation peek badges unlocked in post-exam review mode');
        assert(reviewCheck.hasCorrectHighlight && reviewCheck.hasDotsGrading, 'Right/wrong highlights & nav dots enabled in post-exam review');

        // ------------------------------------------------------------
        // SUITE 3: Timer <5:00 Warning, 00:00 Auto-Finish & Tab Cleanup
        // ------------------------------------------------------------
        console.log('\n--- SUITE 3: Timer Warning (<5:00), Auto-Finish at 00:00 & Cleanup ---');
        await page.evaluate(() => { window.DGT_SIMULACRO_DURATION_SECONDS = 2; });
        await page.click('#btn-variant-simulacro');
        await delay(150);

        const hasWarningClass = await page.$eval('#simulacro-timer', el => el.classList.contains('timer-warning'));
        assert(hasWarningClass, 'Timer applies .timer-warning visual warning style under 5:00');

        await delay(2350);
        const timeoutResults = await page.evaluate(() => {
            const banner = document.getElementById('exam-verdict-banner');
            const title = document.getElementById('exam-verdict-title');
            const subEvents = window.telemetry.logs.events.filter(e => e.eventType === 'simulacro_submitted');
            const lastSub = subEvents[subEvents.length - 1];
            return {
                verdict: banner ? banner.dataset.verdict : null,
                titleText: title ? title.innerText : '',
                timedOutLogged: lastSub && lastSub.payload && lastSub.payload.timed_out === true
            };
        });
        assert(timeoutResults.verdict === 'verdict-failed' && timeoutResults.titleText.includes('NO APTO'), `Auto-finish at 00:00 evaluates exam and shows ❌ NO APTO (got: "${timeoutResults.titleText}")`);
        assert(timeoutResults.timedOutLogged, 'Auto-finish logs timed_out: true in simulacro_submitted');

        // Verify clean timer stop when leaving quiz tab
        await page.click('#btn-restart-exam');
        await delay(150);
        await page.click('.tab-btn[data-tab="topics"]');
        await delay(2400);
        const stayedOnTopics = await page.$eval('#tab-topics', el => el.classList.contains('active'));
        const subCountAfterTabLeave = await page.evaluate(() => window.telemetry.logs.events.filter(e => e.eventType === 'simulacro_submitted').length);
        assert(stayedOnTopics && subCountAfterTabLeave === 2, 'Leaving Quiz tab cleanly clears Simulacro timer (no background auto-submit)');

        await page.evaluate(() => { window.DGT_SIMULACRO_DURATION_SECONDS = 1800; });

        // ------------------------------------------------------------
        // SUITE 4: Honest Exam Results Split (APROBADO CON AYUDA vs APTO PURO)
        // ------------------------------------------------------------
        console.log('\n--- SUITE 4: Honest Exam Results Split (APROBADO CON AYUDA vs APTO PURO) ---');
        await page.click('.tab-btn[data-tab="quiz"]');
        await delay(150);
        await page.click('#btn-variant-practice');
        await delay(150);
        const backToPractice = await page.evaluate(() => ({
            practiceActive: document.getElementById('btn-variant-practice').classList.contains('active'),
            timerGone: document.getElementById('simulacro-timer') === null,
            peeks: document.querySelectorAll('#quiz-container .translation-peek-badge').length
        }));
        assert(backToPractice.practiceActive && backToPractice.timerGone && backToPractice.peeks >= 4, 'Toggling back to Práctica guiada removes the exam timer and restores the 🇷🇺 peek badges');
        await page.click('.ticket-pill[data-ticket-id="2"]');
        await delay(200);

        // Answer 29/30 correctly in Guided Practice, peeking BEFORE answering on 6 questions (20% > 15% -> 80% independent < 85%)
        for (let i = 0; i < 30; i++) {
            await page.click(`#quiz-container .q-dot-btn[data-goto-index="${i}"]`);
            await delay(40);
            if (i < 6) {
                await performPeekOnQuestion(page, 290);
            }
            const meta = await getCurrentQuestionMeta(page);
            const pick = (i === 29) ? ((meta.correct_index + 1) % 3) : meta.correct_index;
            await page.click(`#quiz-container .option-btn[data-index="${pick}"]`);
            await delay(40);
        }

        // Click "Finalizar Test" on question 30
        await page.click('#btn-next-quiz');
        await delay(200);
        await dismissLevelUpIfOpen(page);

        const assistedResults = await page.evaluate(() => {
            const banner = document.getElementById('exam-verdict-banner');
            const title = document.getElementById('exam-verdict-title');
            const note = document.getElementById('exam-honest-note');
            const indep = document.getElementById('result-kpi-independence');
            const ctaSim = document.getElementById('btn-results-try-simulacro');
            const ctaWeak = document.getElementById('btn-results-weak-words');
            return {
                verdict: banner ? banner.dataset.verdict : null,
                titleText: title ? title.innerText : '',
                hasHonestNote: !!note && note.innerText.includes('no existe botón de traducción'),
                indepText: indep ? indep.innerText : '',
                hasSimulacroCta: !!ctaSim,
                hasWeakWordsCta: !!ctaWeak
            };
        });

        assert(assistedResults.verdict === 'verdict-assisted', `Guided practice 29/30 with 6/30 peeks gives verdict-assisted (got: ${assistedResults.verdict})`);
        assert(assistedResults.titleText.includes('APROBADO CON AYUDA'), `Verdict title shows APROBADO CON AYUDA 🇷🇺: "${assistedResults.titleText}"`);
        assert(assistedResults.hasHonestNote, 'Honest note explains real DGT exam has no Russian translation button');
        assert(assistedResults.indepText.includes('24/30 (80%)'), `Independence KPI shows 24/30 (80%): "${assistedResults.indepText}"`);
        assert(assistedResults.hasSimulacroCta, 'Direct CTA to try Simulacro Real DGT is shown');
        assert(assistedResults.hasWeakWordsCta, 'Link CTA to Personal Weak-Words Deck is shown on results screen');

        // Verify clicking #btn-results-weak-words navigates directly to Glossary weak-words filter
        await page.click('#btn-results-weak-words');
        await delay(200);
        const navToWeakOk = await page.evaluate(() => {
            return document.getElementById('tab-glossary').classList.contains('active') &&
                document.getElementById('btn-glossary-filter-weak').classList.contains('active');
        });
        assert(navToWeakOk, 'Exam results weak-words CTA opens Glossary tab with "Mis palabras difíciles" active');

        // Now verify Guided Practice with >=85% independent (only 2/30 peeks = 93%) yields APTO PURO
        await page.click('.tab-btn[data-tab="quiz"]');
        await delay(150);
        await page.click('#btn-variant-practice');
        await delay(120);
        await page.click('.ticket-pill[data-ticket-id="3"]');
        await delay(180);

        for (let i = 0; i < 30; i++) {
            await page.click(`#quiz-container .q-dot-btn[data-goto-index="${i}"]`);
            await delay(30);
            if (i < 2) {
                await performPeekOnQuestion(page, 280);
            }
            const meta = await getCurrentQuestionMeta(page);
            const pick = (i === 29) ? ((meta.correct_index + 1) % 3) : meta.correct_index;
            await page.click(`#quiz-container .option-btn[data-index="${pick}"]`);
            await delay(30);
        }
        await page.click('#btn-next-quiz');
        await delay(200);
        await dismissLevelUpIfOpen(page);

        const purePractice = await page.evaluate(() => ({
            verdict: document.getElementById('exam-verdict-banner')?.dataset.verdict,
            titleText: document.getElementById('exam-verdict-title')?.innerText || '',
            indepText: document.getElementById('result-kpi-independence')?.innerText || ''
        }));
        assert(purePractice.verdict === 'verdict-pure' && purePractice.titleText.includes('APTO PURO'), `Guided practice 29/30 with >=85% independent (93%) earns APTO PURO (got: "${purePractice.titleText}")`);
        assert(purePractice.indepText.includes('28/30 (93%)'), `Independence KPI shows 28/30 (93%): "${purePractice.indepText}"`);

        // ------------------------------------------------------------
        // SUITE 5: Personal Weak-Words Deck & Spanish-First Flashcard Drill
        // ------------------------------------------------------------
        console.log('\n--- SUITE 5: Personal Weak-Words Deck & Flashcard Drill ---');
        // Phase A: Empty state when telemetry is clean
        await page.evaluate(() => { window.telemetry.reset(); });
        await page.click('.tab-btn[data-tab="glossary"]');
        await delay(200);
        await page.click('#btn-glossary-filter-weak');
        await delay(150);

        const emptyStateCheck = await page.evaluate(() => ({
            countText: document.getElementById('weak-words-count')?.innerText,
            hasEmptyBox: !!document.getElementById('weak-words-empty-state'),
            hasPreviewBtn: !!document.getElementById('btn-preview-trap-terms')
        }));
        assert(emptyStateCheck.countText === '0' && emptyStateCheck.hasEmptyBox && emptyStateCheck.hasPreviewBtn, 'Graceful empty state rendered when user has 0 peeks/lookups yet');

        await page.click('#btn-preview-trap-terms');
        await delay(150);
        const previewCardsCount = await page.$$eval('#glossary-grid .weak-word-card', els => els.length);
        assert(previewCardsCount >= 5, `High-trap DGT terms preview displays cards (found: ${previewCardsCount})`);

        // Phase B: Telemetry-derived weak words (question with >=2 peeks + vocabulary_lookup ranking)
        await page.evaluate(() => {
            window.telemetry.reset();
            const qHigh = window.DGT_DATA.tema_1_quiz[0]; // T01_S01
            const qLow = window.DGT_DATA.tema_1_quiz[1];  // T01_S02 (only 1 peek -> excluded)
            // 3 peeks on qHigh
            for (let k = 0; k < 3; k++) {
                window.telemetry.logEvent('translation_peek', { question_id: qHigh.id, target: 'question', dwell_ms: 420 });
            }
            // Only 1 peek on qLow (below >=2 threshold)
            window.telemetry.logEvent('translation_peek', { question_id: qLow.id, target: 'question', dwell_ms: 420 });
            // 5 lookups on "Glorieta" (highest friction -> should rank #1)
            for (let k = 0; k < 5; k++) {
                window.telemetry.logEvent('vocabulary_lookup', { term_id: 'glorieta', term_es: 'Glorieta', translation_ru: 'Кольцевая развязка' });
            }
        });

        // Switch away and back to glossary so renderGlossaryView refreshes
        await page.click('.tab-btn[data-tab="topics"]');
        await delay(100);
        await page.click('.tab-btn[data-tab="glossary"]');
        await delay(200);
        await page.click('#btn-glossary-filter-weak');
        await delay(150);

        const weakDeckCheck = await page.evaluate(() => {
            const countNum = parseInt(document.getElementById('weak-words-count')?.innerText || '0', 10);
            const cards = Array.from(document.querySelectorAll('#glossary-grid .weak-word-card'));
            const terms = cards.map(c => c.dataset.weakTerm);
            const frictions = cards.map(c => parseInt(c.dataset.friction || '0', 10));
            const qHighHints = (window.DGT_DATA.tema_1_quiz[0].vocabulary_hints || []).map(v => v.word.toLowerCase());
            const qLowHints = (window.DGT_DATA.tema_1_quiz[1].vocabulary_hints || []).map(v => v.word.toLowerCase());
            const lowerTerms = terms.map(t => t.toLowerCase());
            const hasQHighHint = qHighHints.some(w => lowerTerms.includes(w));
            const uniqueQLowHints = qLowHints.filter(w => !qHighHints.includes(w));
            const leakedQLow = uniqueQLowHints.some(w => lowerTerms.includes(w));
            const isSortedDesc = frictions.every((v, idx) => idx === 0 || frictions[idx - 1] >= v);
            // Check Russian meaning is hidden by default on weak-word cards
            const firstRevealedBoxes = cards.filter(c => c.querySelector('.translation-peek-box.revealed')).length;
            return {
                countNum,
                firstTerm: terms[0],
                firstFriction: frictions[0],
                hasQHighHint,
                leakedQLow,
                isSortedDesc,
                firstRevealedBoxes
            };
        });

        assert(weakDeckCheck.countNum >= 2, `Weak-words deck populated from telemetry (count: ${weakDeckCheck.countNum})`);
        assert(weakDeckCheck.firstTerm.includes('Glorieta') && weakDeckCheck.firstFriction === 5, `Top friction word ranked #1: ${weakDeckCheck.firstTerm} (${weakDeckCheck.firstFriction})`);
        assert(weakDeckCheck.isSortedDesc, 'Weak-words deck sorted descending by friction count');
        assert(weakDeckCheck.hasQHighHint, 'Vocabulary hints from question with >=2 peeks included in deck');
        assert(!weakDeckCheck.leakedQLow, 'Question with only 1 peek excluded from weak-words deck');
        assert(weakDeckCheck.firstRevealedBoxes === 0, 'Weak-word cards keep Russian translation hidden by default');

        // Phase C: Flashcard Drill («Practicar tarjetas»)
        await page.click('#btn-start-flashcard-drill');
        await delay(200);

        const fcFrontCheck = await page.evaluate(() => {
            const modal = document.getElementById('flashcard-drill-modal');
            const termEl = document.getElementById('fc-term-es');
            const backEl = document.getElementById('fc-answer-back');
            const backDisplay = backEl ? window.getComputedStyle(backEl).display : '';
            return {
                modalOpen: modal && modal.classList.contains('active'),
                term: termEl ? termEl.innerText : '',
                backHiddenByDefault: backDisplay === 'none' && !backEl.classList.contains('revealed')
            };
        });

        assert(fcFrontCheck.modalOpen, 'Flashcard Drill modal opens cleanly');
        assert(fcFrontCheck.term.includes('Glorieta'), `Flashcard front shows highest-friction Spanish term first: "${fcFrontCheck.term}"`);
        assert(fcFrontCheck.backHiddenByDefault, 'Flashcard Russian meaning & trap_warning strictly hidden before intentional reveal');

        // Intentional click reveal
        await page.click('#btn-fc-reveal');
        await delay(150);

        const fcRevealCheck = await page.evaluate(() => {
            const backEl = document.getElementById('fc-answer-back');
            const transRu = document.getElementById('fc-translation-ru');
            const trapEl = document.getElementById('fc-trap-warning');
            return {
                isRevealed: backEl && backEl.classList.contains('revealed') && window.getComputedStyle(backEl).display !== 'none',
                ruText: transRu ? transRu.innerText : '',
                hasTrap: !!trapEl && trapEl.innerText.length > 5
            };
        });
        assert(fcRevealCheck.isRevealed, 'Clicking reveal button displays Russian back face');
        assert(fcRevealCheck.ruText.length > 0 && fcRevealCheck.hasTrap, `Revealed flashcard shows Russian meaning ("${fcRevealCheck.ruText}") & trap_warning`);

        // Test "Repasar" button re-queues card and advances
        await page.click('#btn-fc-review');
        await delay(150);
        const afterReviewTerm = await page.$eval('#fc-term-es', el => el.innerText);
        const backResetHidden = await page.$eval('#fc-answer-back', el => window.getComputedStyle(el).display === 'none');
        assert(afterReviewTerm !== 'Glorieta' && backResetHidden, `Clicking "Repasar" advances to next card ("${afterReviewTerm}") with back face re-hidden`);

        // Test "Lo sé" button increments mastered count
        await page.click('#btn-fc-known');
        await delay(150);
        const knownProgressText = await page.$eval('.flashcard-top-meta', el => el.innerText);
        assert(knownProgressText.includes('Dominadas: 1/'), `Clicking "Lo sé" increments Dominadas counter ("${knownProgressText}")`);

        await page.click('#close-flashcard-drill');
        await delay(120);

        // ------------------------------------------------------------
        // SUITE 6: Offline file:// Autonomy Verification
        // ------------------------------------------------------------
        console.log('\n--- SUITE 6: Offline file:// Autonomy ---');
        const fileUrl = pathToFileURL(path.join(ROOT_DIR, 'index.html')).href;
        await page.goto(fileUrl, { waitUntil: 'domcontentloaded' });
        await delay(300);

        await page.click('.tab-btn[data-tab="quiz"]');
        await delay(150);
        const fileModeToggleOk = await page.$('#btn-variant-simulacro') !== null;
        assert(fileModeToggleOk, 'App works offline via direct file:// URL with Simulacro Real toggle');

        assert(pageErrors.length === 0, `Zero uncaught page errors across entire test run (found: ${pageErrors.length})`);
        if (pageErrors.length > 0) {
            console.error('  Page errors:', pageErrors);
        }

    } catch (err) {
        console.error('FATAL TEST ERROR:', err);
        failedCount++;
    } finally {
        if (browser) await browser.close();
        server.close();
    }

    console.log('\n===============================================================');
    console.log(`SIMULACRO & WEAK-WORDS E2E: ${passedCount} PASSED | ${failedCount} FAILED`);
    console.log('===============================================================');

    if (failedCount > 0) {
        process.exit(1);
    }
}

runTests();
