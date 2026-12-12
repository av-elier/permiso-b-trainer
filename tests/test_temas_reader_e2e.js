/**
 * test_temas_reader_e2e.js
 * End-to-End browser verification for the new Temas Reader Engine:
 * 1. Dominio Progress Bar & Live Header
 * 2. Radar de Trampas with Jump-to-Article
 * 3. Sticky Deontic Filter Chips & View Mode (Normal ⇄ Rayos X)
 * 4. Intention-Gated Scaffolding (Russian translations strictly hidden by default)
 * 5. Inline Micro-Quiz with +5 XP first-time reward & StreamEngine attribution
 * 6. Mistake handling: auto-reveals Rayos X layer
 * 7. Tema 6: contextual banner that opens the Canvas Simulator modal above the lesson
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8119;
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
            const contentType = mimeTypes[ext] || 'application/octet-stream';
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(data);
        });
    });

    return new Promise((resolve) => {
        server.listen(PORT, () => {
            resolve(server);
        });
    });
}

async function runTests() {
    console.log('🚀 Starting E2E browser tests for New Temas Reader Engine...');
    const server = await startStaticServer();
    const chromePath = getChromePath();

    const browser = await puppeteer.launch({
        executablePath: chromePath,
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1280,900']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', err => console.error('PAGE ERROR:', err));

    try {
        console.log(`🌐 Navigating to http://localhost:${PORT}/index.html ...`);
        await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'domcontentloaded' });

        // 1. Check Main Topics Grid Mastery Bar & Golden Rule Russian Peek
        console.log('1. Checking Main Topics Grid UI...');
        await page.waitForSelector('#topics-grid .topic-card', { timeout: 6000 });
        const topicCardsCount = await page.$$eval('#topics-grid .topic-card', cards => cards.length);
        if (topicCardsCount !== 14) throw new Error(`Expected 14 topic cards, got ${topicCardsCount}`);
        console.log(`  ✓ Found all 14 topic cards on main route.`);

        // Verify Russian translation of golden rule is hidden by default
        const grPeekBoxVisible = await page.$eval('.topic-card .translation-peek-box', el => el.classList.contains('revealed'));
        if (grPeekBoxVisible) throw new Error('Golden rule translation peek box must NOT be revealed by default!');
        console.log('  ✓ Intention-gated scaffolding on main cards verified: Russian translation strictly hidden by default.');

        // 2. Open Topic Reader for Tema 2
        console.log('2. Opening Reader for Tema 2...');
        const cardReadBtn = await page.$('.topic-card:nth-child(3) .topic-footer-read-btn');
        if (!cardReadBtn) throw new Error('Could not find read button for Tema 2');
        await cardReadBtn.click();

        await page.waitForSelector('#reader-modal.active', { timeout: 4000 });
        console.log('  ✓ Topic Reader modal opened successfully.');

        // Check Dominio Progress Bar in Reader
        await page.waitForSelector('#reader-dominio-summary', { timeout: 3000 });
        const dominioText = await page.$eval('#reader-dominio-summary .rdc-title', el => el.innerText);
        console.log(`  ✓ Dominio Header rendered: "${dominioText.trim()}"`);
        if ((await page.$('#reader-sim-banner')) !== null) throw new Error('The simulator banner belongs to Tema 6 only and must not render in the Tema 2 lesson');

        // 3. Radar de Trampas Verification
        console.log('3. Checking Radar de Trampas...');
        await page.waitForSelector('.radar-trampas-card', { timeout: 3000 });
        const radarItemsCount = await page.$$eval('.radar-trap-item', items => items.length);
        if (radarItemsCount < 3) throw new Error(`Expected at least 3 radar trap items, found ${radarItemsCount}`);
        console.log(`  ✓ Radar de Trampas rendered with ${radarItemsCount} critical exam traps.`);

        // Desktop Layout Metrics Verification (Prevent squished text regression)
        const desktopLayoutMetrics = await page.evaluate(() => {
            const trapItem = document.querySelector('.radar-trap-item');
            const mainRow = document.querySelector('.radar-trap-item .rti-main-row');
            const rtiText = document.querySelector('.radar-trap-item .rti-text');
            const rtiLeft = document.querySelector('.radar-trap-item .rti-left');
            const readerBody = document.querySelector('.reader-body');
            return {
                itemWidth: trapItem ? trapItem.offsetWidth : 0,
                textWidth: rtiText ? rtiText.offsetWidth : 0,
                leftWidth: rtiLeft ? rtiLeft.offsetWidth : 0,
                bodyScrollWidth: readerBody ? readerBody.scrollWidth : 0,
                bodyClientWidth: readerBody ? readerBody.clientWidth : 0
            };
        });

        if (desktopLayoutMetrics.itemWidth < 500) {
            throw new Error(`Radar trap item width too narrow: ${desktopLayoutMetrics.itemWidth}px`);
        }
        if (desktopLayoutMetrics.textWidth < 300) {
            throw new Error(`Radar trap question text squished! Width: ${desktopLayoutMetrics.textWidth}px`);
        }
        if (desktopLayoutMetrics.bodyScrollWidth > desktopLayoutMetrics.bodyClientWidth) {
            throw new Error(`Horizontal scrollbar detected on reader-body: scrollWidth (${desktopLayoutMetrics.bodyScrollWidth}) > clientWidth (${desktopLayoutMetrics.bodyClientWidth})`);
        }
        console.log(`  ✓ Desktop layout verified: item width ${desktopLayoutMetrics.itemWidth}px, question text width ${desktopLayoutMetrics.textWidth}px (no squishing), no horizontal scroll.`);

        // Verify radar peek box hidden by default
        const radarPeekVisible = await page.$eval('.radar-trap-item .translation-peek-box', el => el.classList.contains('revealed'));
        if (radarPeekVisible) throw new Error('Radar trap translation peek box must NOT be revealed by default!');
        console.log('  ✓ Radar trap warnings strictly hidden behind Russian peek badge by default.');

        // Test Peek Box alignment on hover (must be below main row, not beside it)
        const radarBadge = await page.$('.radar-trap-item .translation-peek-badge');
        await radarBadge.hover();
        await new Promise(r => setTimeout(r, 300));

        const peekAlignment = await page.evaluate(() => {
            const mainRow = document.querySelector('.radar-trap-item .rti-main-row');
            const peekBox = document.querySelector('.radar-trap-item .translation-peek-box.revealed');
            if (!mainRow || !peekBox) return { valid: false };
            const mainRect = mainRow.getBoundingClientRect();
            const peekRect = peekBox.getBoundingClientRect();
            return {
                valid: true,
                isBelow: peekRect.top >= (mainRect.bottom - 4),
                peekWidthRatio: peekRect.width / mainRect.width
            };
        });

        if (!peekAlignment.valid || !peekAlignment.isBelow) {
            throw new Error(`Peek box not vertically stacked below main row! Alignment: ${JSON.stringify(peekAlignment)}`);
        }
        console.log(`  ✓ Revealed peek box is properly stacked full-width below the radar row (width ratio: ${peekAlignment.peekWidthRatio.toFixed(2)}).`);

        // Move mouse away to reset peek
        await page.mouse.move(0, 0);
        await new Promise(r => setTimeout(r, 200));

        // 4. Sticky Toolbar & Deontic Filter Chips
        console.log('4. Testing Deontic Filter Chips...');
        await page.waitForSelector('.reader-sticky-toolbar', { timeout: 3000 });
        const filterChips = await page.$$eval('.reader-filter-chip', chips => chips.map(c => c.innerText.trim()));
        console.log('  ✓ Available filter chips:', filterChips.join(' | '));

        const totalCardsBeforeFilter = await page.$$eval('.stmt-card', cards => cards.filter(c => c.style.display !== 'none').length);
        if (totalCardsBeforeFilter !== 38) throw new Error(`Expected 38 statement cards for Tema 2, got ${totalCardsBeforeFilter}`);
        console.log(`  ✓ Exactly 38 statement cards rendered in Tema 2.`);

        // Verify 1:1 Russian translation highlighting (only deontic <mark> markers, zero dead .ru-vocab-token spans)
        const ruHighlightStats = await page.$$eval('.stmt-card', cards => {
            let withMark = 0;
            let withVocab = 0;
            cards.forEach(c => {
                const trans = c.querySelector('.stmt-trans-content');
                if (trans) {
                    if (trans.querySelector('mark.marker-highlight')) withMark++;
                    if (trans.querySelector('span.ru-vocab-token')) withVocab++;
                }
            });
            return { total: cards.length, withMark, withVocab };
        });
        if (ruHighlightStats.withMark !== 38 || ruHighlightStats.withVocab !== 0) {
            throw new Error(`Expected all 38 cards to have Russian deontic marker highlights and 0 .ru-vocab-token spans, got ${JSON.stringify(ruHighlightStats)}`);
        }
        console.log(`  ✓ 1:1 Russian translation highlighting verified across all 38 cards (deontic marks: ${ruHighlightStats.withMark}/38, dead vocab spans: ${ruHighlightStats.withVocab}).`);

        // Verify the Spanish original is highlighted just the same: every modal marker listed in the Rayos X
        // anatomy of a card ("Marcadores modales") must light up in that card's source text
        const esUnlit = await page.$$eval('.stmt-card', cards => cards.flatMap(c => {
            const lit = Array.from(c.querySelectorAll('.stmt-source-text mark.marker-highlight')).map(m => m.textContent.toLowerCase());
            const markerItems = Array.from(c.querySelectorAll('.xray-item')).filter(i => {
                const label = i.querySelector('.xray-label');
                return label && label.textContent.includes('Marcadores modales');
            });
            const markers = markerItems.flatMap(i => Array.from(i.querySelectorAll('.xray-val strong')).map(s => s.textContent.toLowerCase()));
            const unlit = markers.filter(m => !lit.includes(m));
            return unlit.length > 0 || lit.length === 0 ? [{ id: c.dataset.stmtId, unlit, lit: lit.length }] : [];
        }));
        if (esUnlit.length > 0) {
            throw new Error(`Spanish modal markers must light up in the source text of every card, got ${JSON.stringify(esUnlit)}`);
        }
        console.log(`  ✓ Spanish source highlighting verified across all 38 cards: every modal marker lights up.`);

        // Click Prohibiciones filter
        const prohibBtn = await page.$('.reader-filter-chip.chip-prohibicion');
        if (!prohibBtn) throw new Error('Prohibiciones filter chip not found');
        await prohibBtn.click();

        const visibleAfterProhib = await page.$$eval('.stmt-card', cards => cards.filter(c => c.style.display !== 'none').length);
        const nonProhibVisible = await page.$$eval('.stmt-card', cards => cards.filter(c => c.style.display !== 'none' && c.dataset.cls !== 'prohibicion').length);
        if (nonProhibVisible > 0) throw new Error('Non-prohibition card visible after prohibition filter applied!');
        console.log(`  ✓ Prohibiciones filter verified: filtered from 38 down to ${visibleAfterProhib} prohibitions.`);

        // Click Todos filter to reset
        const todosBtn = await page.$('.reader-filter-chip[data-filter-val="all"]');
        await todosBtn.click();
        const visibleAfterReset = await page.$$eval('.stmt-card', cards => cards.filter(c => c.style.display !== 'none').length);
        if (visibleAfterReset !== 38) throw new Error(`Expected 38 visible cards after resetting filter, got ${visibleAfterReset}`);
        console.log('  ✓ Filter reset successfully back to all 38 cards.');

        // 5. Rayos X View Mode Toggle
        console.log('5. Testing Rayos X View Mode Toggle...');
        const xrayToggleBtn = await page.$('.rvt-btn.rvt-xray');
        if (!xrayToggleBtn) throw new Error('Rayos X toggle button not found');
        await xrayToggleBtn.click();

        // Check if all cards have visible xray layer
        const visibleXrayLayers = await page.$$eval('.stmt-xray-layer.visible', layers => layers.length);
        if (visibleXrayLayers < 38) throw new Error(`Expected all 38 Rayos X layers visible, got ${visibleXrayLayers}`);
        console.log(`  ✓ Global Rayos X mode toggled: all ${visibleXrayLayers} statement cards reveal anatomy layer!`);

        // Check an anatomy field
        const firstXrayItem = await page.$eval('#stmt-T02_S01 .xray-item:first-child', el => el.innerText.trim());
        console.log(`  ✓ Anatomy field sample: "${firstXrayItem.replace(/\n/g, ' ')}"`);

        // Switch back to Normal mode
        const normalToggleBtn = await page.$('.rvt-btn[data-view="normal"]');
        await normalToggleBtn.click();
        const hiddenXrayLayers = await page.$$eval('.stmt-xray-layer.visible', layers => layers.length);
        if (hiddenXrayLayers !== 0) throw new Error('Rayos X layers must be hidden when switching back to normal mode');
        console.log('  ✓ Normal mode restored: Rayos X layers cleanly collapsed.');

        // Test single card Rayos X button
        const cardXrayBtn = await page.$('#stmt-T02_S01 .btn-stmt-xray-toggle');
        await cardXrayBtn.click();
        const cardXrayVisible = await page.$eval('#stmt-T02_S01 .stmt-xray-layer', el => el.classList.contains('visible'));
        if (!cardXrayVisible) throw new Error('Single card Rayos X toggle failed to reveal anatomy layer');
        console.log('  ✓ Individual card 🔬 Rayos X button works independently.');

        // 6. Test Inline Micro-Quiz with +5 XP
        console.log('6. Testing Inline Micro-Quiz & +5 XP reward...');
        const initialXp = await page.$eval('#header-xp', el => parseInt(el.innerText, 10));
        console.log(`  Initial XP: ${initialXp}`);

        // Open inline quiz on first statement
        const siqToggle = await page.$('#stmt-T02_S01 .siq-toggle-btn');
        if (!siqToggle) throw new Error('Inline quiz toggle button not found on first statement');
        await siqToggle.click();

        await page.waitForSelector('#stmt-T02_S01 .siq-body.expanded', { timeout: 3000 });
        console.log('  ✓ Inline micro-quiz accordion expanded.');

        // Answer correctly
        const actualCorrectIdx = await page.$eval('#stmt-T02_S01 .siq-opt-btn:first-child', btn => parseInt(btn.dataset.correctIdx, 10));
        const actualCorrectBtn = await page.$(`#stmt-T02_S01 .siq-opt-btn[data-opt-idx="${actualCorrectIdx}"]`);
        await actualCorrectBtn.click();

        await page.waitForSelector('#stmt-T02_S01 .siq-feedback.correct', { timeout: 3000 });
        const feedbackText = await page.$eval('#stmt-T02_S01 .siq-feedback.correct', el => el.innerText);
        console.log(`  ✓ Correct answer submitted! Feedback: "${feedbackText.split('\n')[0]}"`);

        // Check XP update
        const updatedXp = await page.$eval('#header-xp', el => parseInt(el.innerText, 10));
        console.log(`  Updated XP: ${updatedXp}`);
        if (updatedXp !== initialXp + 5) {
            throw new Error(`Expected XP to increase by 5 (from ${initialXp} to ${initialXp + 5}), got ${updatedXp}`);
        }
        console.log('  ✓ PASS: +5 XP awarded on first correct inline answer!');

        // Check StreamEngine storage attribution
        const streamStorage = await page.evaluate(() => {
            const raw = localStorage.getItem('dgt_stream_state_v1');
            return raw ? JSON.parse(raw) : null;
        });
        if (!streamStorage || !streamStorage.questionStats) throw new Error('Missing stream storage stats!');
        const answeredQId = await page.$eval('#stmt-T02_S01 .siq-opt-btn:first-child', btn => btn.dataset.quizId);
        const qStat = streamStorage.questionStats[answeredQId];
        if (!qStat) throw new Error(`questionStats does not contain entry for ${answeredQId}`);
        if (qStat.lastSource !== 'topic_reader_inline') {
            throw new Error(`Expected lastSource to be 'topic_reader_inline', got '${qStat.lastSource}'`);
        }
        console.log(`  ✓ PASS: Answer recorded in StreamEngine with distinctive source: '${qStat.lastSource}'.`);

        // 7. Test Mistake Auto-Expansion of Rayos X
        console.log('7. Testing Mistake Handling & Rayos X Auto-Expansion...');
        const secondSiqToggle = await page.$('#stmt-T02_S02 .siq-toggle-btn');
        await secondSiqToggle.click();
        await page.waitForSelector('#stmt-T02_S02 .siq-body.expanded', { timeout: 3000 });

        const secondCorrectIdx = await page.$eval('#stmt-T02_S02 .siq-opt-btn:first-child', btn => parseInt(btn.dataset.correctIdx, 10));
        const wrongIdx = (secondCorrectIdx + 1) % 3;
        const wrongBtn = await page.$(`#stmt-T02_S02 .siq-opt-btn[data-opt-idx="${wrongIdx}"]`);
        await wrongBtn.click();

        await page.waitForSelector('#stmt-T02_S02 .siq-feedback.wrong', { timeout: 3000 });
        const secondCardXrayVisible = await page.$eval('#stmt-T02_S02 .stmt-xray-layer', el => el.classList.contains('visible'));
        if (!secondCardXrayVisible) {
            throw new Error('On wrong answer, Rayos X layer must be automatically expanded!');
        }
        console.log('  ✓ PASS: On wrong answer, Rayos X layer automatically opened to show rule anatomy and trap warning!');

        // 8. Test Radar Jump-to-Article
        console.log('8. Testing Radar Jump Button...');
        const jumpBtn = await page.$('.radar-trap-item:first-child .btn-rti-jump');
        const targetStmtId = await page.$eval('.radar-trap-item:first-child .btn-rti-jump', btn => btn.dataset.targetStmt);
        await jumpBtn.click();
        await page.waitForFunction((id) => {
            const el = document.getElementById(`stmt-${id}`);
            return el && el.classList.contains('highlight-flash');
        }, {}, targetStmtId);
        console.log(`  ✓ Jump button scrolled to and highlighted statement ${targetStmtId}.`);

        // Close Reader Modal
        console.log('9. Closing Reader Modal & Checking Main Topics Grid Update...');
        const closeBtn = await page.$('#close-reader');
        await closeBtn.click();
        await page.waitForFunction(() => !document.getElementById('reader-modal').classList.contains('active'));
        console.log('  ✓ Reader modal closed.');

        // Verify Tema 2 card on main grid reflects the answered questions
        const tema2FallosChip = await page.$('.topic-card:nth-child(3) .tcm-fallos-chip');
        if (!tema2FallosChip) throw new Error('Expected ⚠️ fallos chip on Tema 2 card after submitting wrong answer');
        const fallosText = await page.evaluate(el => el.innerText, tema2FallosChip);
        console.log(`  ✓ Tema 2 card updated on main grid with mistake badge: "${fallosText}"`);

        // 10. Tema 6: the contextual banner opens the Canvas Simulator above the lesson
        console.log('10. Checking the Tema 6 simulator banner...');
        const tema6ReadBtn = await page.$('.topic-card:nth-child(7) .topic-footer-read-btn');
        if (!tema6ReadBtn) throw new Error('Could not find read button for Tema 6');
        await tema6ReadBtn.click();
        await page.waitForSelector('#reader-modal.active', { timeout: 4000 });
        await page.waitForSelector('#reader-sim-banner', { timeout: 3000 });

        const simBanner = await page.$eval('#reader-sim-banner', el => ({
            title: el.querySelector('strong').innerText.trim(),
            text: el.querySelector('.rsb-text span').innerText.trim(),
            belowProgress: el.getBoundingClientRect().top >= document.getElementById('reader-dominio-summary').getBoundingClientRect().bottom,
            openBtn: el.querySelector('#btn-reader-open-simulator').innerText.trim()
        }));
        if (!simBanner.title.includes('Laboratorio Interactivo de Prioridad (10 escenarios)')) throw new Error(`Unexpected simulator banner title: "${simBanner.title}"`);
        if (!/intersecciones, glorietas, pendientes y vehículos de urgencia/.test(simBanner.text)) throw new Error(`Simulator banner subtitle must explain the canvas practice in Spanish: "${simBanner.text}"`);
        if (!simBanner.belowProgress) throw new Error('Simulator banner must sit right under the Dominio progress strip');
        console.log(`  ✓ PASS: Tema 6 lesson shows the banner "${simBanner.title}" right under the progress strip.`);

        await page.click('#btn-reader-open-simulator');
        await page.waitForSelector('#simulator-modal.active', { timeout: 3000 });
        const stackedModals = await page.evaluate(() => ({
            readerStillOpen: document.getElementById('reader-modal').classList.contains('active'),
            simulatorZ: parseInt(window.getComputedStyle(document.getElementById('simulator-modal')).zIndex, 10),
            readerZ: parseInt(window.getComputedStyle(document.getElementById('reader-modal')).zIndex, 10),
            scenario: window.roadSimInstance.currentScenarioIndex,
            activeScenarioBtn: document.querySelector('.scenario-btn.active') ? document.querySelector('.scenario-btn.active').dataset.scenario : null,
            vehicleButtons: document.querySelectorAll('#vehicle-buttons .btn-vehicle').length
        }));
        if (!stackedModals.readerStillOpen || !(stackedModals.simulatorZ > stackedModals.readerZ)) throw new Error('Simulator modal must layer above the open lesson');
        if (stackedModals.scenario !== 0 || stackedModals.activeScenarioBtn !== '0' || stackedModals.vehicleButtons === 0) {
            throw new Error(`Banner must open the simulator on scenario 0 with its vehicle panel (got ${JSON.stringify(stackedModals)})`);
        }
        console.log('  ✓ PASS: banner button opens #simulator-modal on scenario 0, layered above the lesson.');

        await page.keyboard.press('Escape');
        await page.waitForFunction(() => !document.getElementById('simulator-modal').classList.contains('active'));
        if (!(await page.$eval('#reader-modal', el => el.classList.contains('active')))) throw new Error('Escape must close only the simulator modal and keep the lesson open');
        console.log('  ✓ PASS: Escape closes the simulator modal and returns to the Tema 6 lesson.');

        // Close the Tema 6 lesson
        await page.click('#close-reader');
        await page.waitForFunction(() => !document.getElementById('reader-modal').classList.contains('active'));

        console.log('\n======================================================');
        console.log('🎉 ALL 10 E2E BROWSER TESTS PASSED FLAWLESSLY!');
        console.log('======================================================\n');

    } finally {
        await browser.close();
        server.close();
    }
}

runTests().catch(err => {
    console.error('❌ E2E Test Failed:', err);
    process.exit(1);
});
