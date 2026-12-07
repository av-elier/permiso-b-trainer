/**
 * Consolidated End-to-End Test for DGT Quiz Engine & All 14 Topics
 * 
 * Testing Pyramid Optimization:
 * Runs in a SINGLE browser session (< 5 seconds) instead of 14 separate Chrome launches (~106 seconds).
 * 
 * Validates:
 * 1. Topic discovery & simplified launch UI (14 compact cards: 📖 Lección + ⚡ Sprint 10, Tema 6 simulator chip)
 * 2. Deep Interactive Quiz flow (38 dots, answering, ¡Correcto!, linguistic box)
 *    launched from the lesson's "Comenzar Test Completo" button
 * 3. Intention-Gated Scaffolding:
 *    - Translation peek on hover with >= 250ms dwell
 *    - Click-to-pin & unpin mechanics
 *    - Strict Russian hiding by default
 * 4. Topic Reader Modal entry point & quiz launch
 * 5. Telemetry logging (topic_quiz_started, quiz_answer, translation_peek)
 * 6. UI Smoke Verification across ALL 14 topics (Tema 0 .. Tema 13) in 1 session
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8095;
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
            console.log(`[Consolidated Quiz E2E Server] running at http://localhost:${PORT}`);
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
    console.log('  STARTING CONSOLIDATED QUIZ E2E TESTS (ALL TOPICS) ');
    console.log('====================================================\n');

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

        page.on('console', msg => {
            if (msg.type() === 'error') {
                console.log(`  [Browser Error] ${msg.text()}`);
            }
        });

        await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'domcontentloaded' });
        await new Promise(r => setTimeout(r, 400));
        console.log('✓ Page loaded.');

        // ----------------------------------------------------
        // SUITE 1: Topic Discovery & Launch UI
        // ----------------------------------------------------
        console.log('\n--- SUITE 1: Topic Discovery & Launch UI ---');
        await page.waitForSelector('.topic-card');
        const cards = await page.$$('.topic-card');
        assert(cards.length === 14, `All 14 topic cards rendered on Topics tab (found: ${cards.length})`);

        const simplifiedCards = await page.evaluate(() => {
            const first = document.querySelector('.topic-card');
            const heights = Array.from(document.querySelectorAll('.topic-card')).map(c => c.getBoundingClientRect().height);
            const simChip = document.querySelector('.topic-sim-chip');
            return {
                launchBars: document.querySelectorAll('.topic-quiz-launch-bar').length,
                footerQuizBtns: document.querySelectorAll('.topic-footer-quiz-btn').length,
                sprintBtns: document.querySelectorAll('.topic-sprint-quick-btn').length,
                readBtns: Array.from(document.querySelectorAll('.topic-footer-read-btn')).map(b => b.innerText.trim()),
                simChips: document.querySelectorAll('.topic-sim-chip').length,
                simChipTopic: simChip ? simChip.closest('.topic-card').querySelector('.topic-title h3').innerText : null,
                revealedPeekBoxes: document.querySelectorAll('.topic-card .translation-peek-box.revealed').length,
                peekBadges: document.querySelectorAll('.topic-card .golden-rule-tag .translation-peek-badge').length,
                footerButtons: first.querySelectorAll('.topic-footer button').length,
                masteryBars: document.querySelectorAll('.topic-card .topic-card-mastery-bar').length,
                avgHeight: Math.round(heights.reduce((a, b) => a + b, 0) / heights.length)
            };
        });
        assert(simplifiedCards.launchBars === 0 && simplifiedCards.footerQuizBtns === 0, 'The duplicate blue launch bar and the third footer test button are gone from every topic card');
        assert(simplifiedCards.sprintBtns === 14 && simplifiedCards.readBtns.length === 14 && simplifiedCards.readBtns.every(t => t === '📖 Lección'), 'All 14 topic cards offer the 2 primary actions: ⚡ Sprint 10 and 📖 Lección');
        assert(simplifiedCards.footerButtons === 2, 'A standard card footer holds only those 2 buttons');
        assert(simplifiedCards.masteryBars === 14 && simplifiedCards.peekBadges === 14, 'Every card keeps its mastery bar and the intention-gated [ 🇷🇺 ] peek of the Regla de Oro');
        assert(simplifiedCards.revealedPeekBoxes === 0, 'Regla de Oro translations stay strictly hidden by default on the simplified cards');
        assert(simplifiedCards.simChips === 1 && /Tema 6:/.test(simplifiedCards.simChipTopic), 'Only the Tema 6 card adds the contextual 🎮 Simulador chip');
        // Before the slim-down the cards averaged 405.6px at 1280x900 (launch bar + 3-button footer)
        assert(simplifiedCards.avgHeight <= 284, `Simplified cards are at least 30% shorter than before (average ${simplifiedCards.avgHeight}px vs 405.6px)`);

        // ----------------------------------------------------
        // SUITE 2: Deep Interactive Quiz Flow (Tema 1)
        // ----------------------------------------------------
        console.log('\n--- SUITE 2: Deep Interactive Quiz Flow ---');
        // The full 38-question test now starts from the lesson: 📖 Lección → "Comenzar Test Completo"
        const readBtnT1 = await page.$('.topic-footer-read-btn[data-topic-id="1"]');
        assert(readBtnT1 !== null, 'Tema 1 card has the 📖 Lección button');
        await readBtnT1.click();
        await page.waitForSelector('#reader-modal.active', { timeout: 3000 });
        await page.click('#btn-reader-quiz');
        await new Promise(r => setTimeout(r, 200));

        const activeTab = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(activeTab === 'tab-quiz', 'Switched to tab-quiz');

        const modeBadgeText = await page.$eval('.qmh-badge', el => el.innerText);
        assert(modeBadgeText.includes('Tema 1'), `Mode header indicates Tema 1: "${modeBadgeText}"`);

        const dots = await page.$$('.q-dot-btn');
        assert(dots.length === 38, `Exactly 38 question navigation dots rendered (found: ${dots.length})`);

        const q1StatementBadge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q1StatementBadge.includes('T01_S01'), `First question has statement badge: "${q1StatementBadge}"`);

        const options = await page.$$('.option-btn');
        assert(options.length === 3, 'Question 1 has 3 options');

        // Answer Question 1 (Canonical option index 1 is correct for T01_S01, regardless of display shuffle)
        const correctOption = await page.$('.option-btn[data-index="1"]');
        assert(correctOption !== null, 'Canonical option index 1 exists after option shuffling');
        await correctOption.click();
        await new Promise(r => setTimeout(r, 150));

        const feedbackVisible = await page.$eval('#quiz-feedback-box', el => el.style.display !== 'none');
        assert(feedbackVisible, 'Feedback box is visible after answering');

        const feedbackText = await page.$eval('#quiz-feedback-box', el => el.innerText);
        assert(feedbackText.includes('¡Correcto!'), 'Feedback indicates ¡Correcto!');

        const linguisticBox = await page.$('.linguistic-focus-box');
        assert(linguisticBox !== null, 'Linguistic and deontic analysis box is displayed');

        const linguisticText = await page.evaluate(el => el.innerText, linguisticBox);
        assert(linguisticText.includes('Análisis Lingüístico') && linguisticText.includes('T01_S01'), 'Linguistic box contains analysis and rule ID');

        // ----------------------------------------------------
        // SUITE 3: Intention-Gated Scaffolding & Peek Translation
        // ----------------------------------------------------
        console.log('\n--- SUITE 3: Intention-Gated Scaffolding & Peek Translation ---');
        const qPeekBtn = await page.$('.quiz-question-es .translation-peek-badge');
        assert(qPeekBtn !== null, 'Question has translation peek badge [ 🇷🇺 ]');

        // Hover over question translation badge with > 250ms dwell
        await qPeekBtn.hover();
        await new Promise(r => setTimeout(r, 300));

        const revealedTrans = await page.$eval('#q-trans-box', el => el.innerText);
        assert(revealedTrans.includes('🇷🇺') && revealedTrans.length > 20, `Hover revealed Russian translation: "${revealedTrans.slice(0, 40)}..."`);

        // Mouseleave hides translation. The box collapses over a 250ms transition that shifts the
        // options upward while it runs, so wait for the collapse to finish before hovering an
        // option badge; otherwise the badge can slide from under the pointer.
        await page.mouse.move(0, 0);
        await page.waitForFunction(() => {
            const box = document.getElementById('q-trans-box');
            return box !== null && !box.classList.contains('revealed') && box.getBoundingClientRect().height === 0;
        }, { timeout: 2000 });

        // Option peek and click-to-pin
        const optPeekBadges = await page.$$('.option-btn .translation-peek-badge');
        assert(optPeekBadges.length === 3, `Found ${optPeekBadges.length} option translation badges`);

        await optPeekBadges[1].hover();
        await new Promise(r => setTimeout(r, 300));

        const optTargetId = await page.evaluate(el => el.dataset.targetId, optPeekBadges[1]);
        const isOptRevealed = await page.$eval(`#${optTargetId}`, el => el.classList.contains('revealed'));
        assert(isOptRevealed, 'Option translation box revealed on hover');

        // Click to Pin
        await optPeekBadges[1].click();
        await new Promise(r => setTimeout(r, 50));
        await page.mouse.move(0, 0);
        await new Promise(r => setTimeout(r, 250));

        const isStillRevealed = await page.$eval(`#${optTargetId}`, el => el.classList.contains('revealed') && el.classList.contains('pinned'));
        assert(isStillRevealed, 'Pinned translation remains open after mouseleave');

        // Click to Unpin
        await optPeekBadges[1].click();
        await page.mouse.move(0, 0);
        await new Promise(r => setTimeout(r, 250));

        const isUnpinned = await page.$eval(`#${optTargetId}`, el => !el.classList.contains('revealed') && !el.classList.contains('pinned'));
        assert(isUnpinned, 'Translation unpinned and hidden after second click');

        // ----------------------------------------------------
        // SUITE 4: Question Navigation via Dots
        // ----------------------------------------------------
        console.log('\n--- SUITE 4: Question Navigation via Dots ---');
        const freshDots = await page.$$('.q-dot-btn');
        await freshDots[13].click(); // 14th dot (T01_S14)
        await new Promise(r => setTimeout(r, 150));

        const q14Badge = await page.$eval('.statement-badge', el => el.innerText);
        assert(q14Badge.includes('T01_S14'), `Navigated to dot 14 (statement: "${q14Badge}")`);

        // ----------------------------------------------------
        // SUITE 5: Topic Reader Modal Integration
        // ----------------------------------------------------
        console.log('\n--- SUITE 5: Topic Reader Modal Integration ---');
        await page.click('.tab-btn[data-tab="topics"]');
        await new Promise(r => setTimeout(r, 200));

        // Click the title of Tema 0 (card body) to open the reader
        await page.evaluate(() => {
            const card = document.querySelector('.topic-card:first-child');
            const title = card.querySelector('.topic-title');
            title.click();
        });
        await new Promise(r => setTimeout(r, 200));

        const readerActive = await page.$eval('#reader-modal', el => el.classList.contains('active'));
        assert(readerActive, 'Topic reader modal opened');

        const readerQuizBtn = await page.$('#btn-reader-quiz');
        assert(readerQuizBtn !== null, 'Reader modal has "Empezar Test" launch button');

        await readerQuizBtn.click();
        await new Promise(r => setTimeout(r, 200));

        const readerClosed = await page.$eval('#reader-modal', el => !el.classList.contains('active'));
        assert(readerClosed, 'Reader modal closed after launching quiz');

        const tabAfterReader = await page.evaluate(() => document.querySelector('.tab-content.active').id);
        assert(tabAfterReader === 'tab-quiz', 'Redirected to Quiz tab from reader modal');

        // ----------------------------------------------------
        // SUITE 6: Telemetry Verification
        // ----------------------------------------------------
        console.log('\n--- SUITE 6: Telemetry Verification ---');
        const telemetryEvents = await page.evaluate(() => (window.telemetry && window.telemetry.logs) ? window.telemetry.logs.events : []);
        const topicQuizStartedEvents = telemetryEvents.filter(e => e.eventType === 'topic_quiz_started');
        const quizAnswerEvents = telemetryEvents.filter(e => e.eventType === 'quiz_answer');
        const peekEvents = telemetryEvents.filter(e => e.eventType === 'translation_peek');

        assert(topicQuizStartedEvents.length >= 2, `Logged ${topicQuizStartedEvents.length} topic_quiz_started events`);
        assert(quizAnswerEvents.length >= 1, `Logged ${quizAnswerEvents.length} quiz_answer events`);
        assert(peekEvents.length >= 1, `Logged ${peekEvents.length} translation_peek events with dwell tracking`);

        // ----------------------------------------------------
        // SUITE 7: In-Session Multi-Topic UI Verification (0..13)
        // ----------------------------------------------------
        console.log('\n--- SUITE 7: Rapid Multi-Topic UI Verification (All 14 Topics) ---');
        for (let topicId = 0; topicId <= 13; topicId++) {
            // Start topic quiz directly in UI
            await page.evaluate(id => {
                if (typeof window.startTopicQuiz === 'function') {
                    window.startTopicQuiz(id);
                }
            }, topicId);
            await new Promise(r => setTimeout(r, 60));

            const badge = await page.$eval('.qmh-badge', el => el.innerText);
            assert(badge.includes(`Tema ${topicId}`), `Tema ${topicId}: header badge indicates Tema ${topicId}`);

            const topicDots = await page.$$eval('.q-dot-btn', els => els.length);
            assert(topicDots === 38, `Tema ${topicId}: rendered exactly 38 navigation dots`);

            const expectedPrefix = topicId < 10 ? `T0${topicId}_S01` : `T${topicId}_S01`;
            const firstStatement = await page.$eval('.statement-badge', el => el.innerText);
            assert(firstStatement.includes(expectedPrefix), `Tema ${topicId}: first question statement is ${expectedPrefix} (found: ${firstStatement})`);
        }

    } catch (err) {
        console.error('Test execution error:', err);
        failedCount++;
    } finally {
        if (browser) await browser.close();
        server.close();
    }

    console.log('\n====================================================');
    console.log(`CONSOLIDATED QUIZ E2E: ${passedCount} PASSED | ${failedCount} FAILED`);
    console.log('====================================================\n');

    process.exit(failedCount > 0 ? 1 : 0);
}

runTests();
