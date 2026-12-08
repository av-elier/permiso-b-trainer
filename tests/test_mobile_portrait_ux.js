/**
 * Automated E2E Test Suite for Mobile Portrait (Vertical) UX & Touch Support
 * Validates:
 * 1. Mobile portrait viewport ergonomics (390x844 iPhone profile)
 * 2. Strict zero horizontal overflow (scrollWidth <= innerWidth)
 * 3. Bottom thumb navigation bar with touch-friendly targets
 * 4. 1-Column Topics route & full-screen mobile reader modal
 * 5. Touch-friendly vocabulary lookup sheet
 * 6. Responsive Canvas simulator with direct touch hit-testing on mobile
 * 7. Stacked Quiz layout, horizontal dot navigation carousel, and touch translation peek
 * 8. Mobile glossary with 16px search input (prevents iOS auto-zoom)
 * 9. Telemetry mobile metrics grid & touch log table
 * 10. Desktop web regression verification (1280x900 remains 100% intact)
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8110;
const ROOT_DIR = path.resolve(__dirname, '..');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const SCREENSHOTS_DIR = path.resolve(__dirname, 'screenshots');

if (!fs.existsSync(SCREENSHOTS_DIR)) {
    fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
}

const MIME_TYPES = {
    '.html': 'text/html; charset=UTF-8',
    '.css': 'text/css; charset=UTF-8',
    '.js': 'application/javascript; charset=UTF-8',
    '.json': 'application/json; charset=UTF-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml'
};

function startServer() {
    return new Promise((resolve) => {
        const server = http.createServer((req, res) => {
            let reqPath = decodeURI(req.url.split('?')[0]);
            if (reqPath === '/' || reqPath === '') reqPath = '/index.html';
            const filePath = path.join(ROOT_DIR, reqPath);

            fs.readFile(filePath, (err, data) => {
                if (err) {
                    res.writeHead(404, { 'Content-Type': 'text/plain' });
                    res.end('Not Found: ' + reqPath);
                    return;
                }
                const ext = path.extname(filePath).toLowerCase();
                res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
                res.end(data);
            });
        });

        server.listen(PORT, () => {
            console.log(`[Mobile Test Server] Running at http://localhost:${PORT}`);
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

async function runMobileTests() {
    console.log('====================================================');
    console.log('  STARTING MOBILE PORTRAIT & TOUCH UX TEST SUITE     ');
    console.log('====================================================\n');

    const server = await startServer();

    const browser = await puppeteer.launch({
        executablePath: CHROME_PATH,
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();

    // Emulate iPhone 13/14 Portrait Viewport
    const MOBILE_VIEWPORT = {
        width: 390,
        height: 844,
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
        isLandscape: false
    };
    await page.setViewport(MOBILE_VIEWPORT);

    page.on('console', msg => {
        if (msg.type() === 'error') {
            console.log(`  [Browser Error] ${msg.text()}`);
        }
    });

    page.on('pageerror', err => {
        console.error(`  [Uncaught Page Error] ${err.toString()}`);
        failedCount++;
    });

    try {
        await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'networkidle0' });
        console.log('✓ Page loaded in Mobile Portrait Viewport (390x844).\n');

        // ----------------------------------------------------
        // SUITE 1: Mobile Viewport & Ergonomics
        // ----------------------------------------------------
        console.log('--- SUITE 1: Mobile Viewport & Ergonomics ---');
        
        // Zero horizontal overflow check
        const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
        const bodyScrollWidth = await page.evaluate(() => document.body.scrollWidth);
        assert(scrollWidth <= 390, `Document scrollWidth (${scrollWidth}px) does not exceed viewport (390px)`);
        assert(bodyScrollWidth <= 390, `Body scrollWidth (${bodyScrollWidth}px) does not exceed viewport (390px)`);

        // Header compact layout
        const headerBox = await page.$eval('header', el => {
            const rect = el.getBoundingClientRect();
            return { height: rect.height, width: rect.width };
        });
        assert(headerBox.width <= 390, `Header width (${headerBox.width}px) fits mobile screen`);

        // The header sticks to the top while the page scrolls
        const stickyHeaderTop = await page.evaluate(async () => {
            window.scrollTo(0, 300);
            await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
            const top = Math.round(document.querySelector('header').getBoundingClientRect().top);
            window.scrollTo(0, 0);
            return top;
        });
        assert(stickyHeaderTop === 0, `Header stays pinned to the top while scrolling (top ${stickyHeaderTop}px at scroll 300)`);

        // Bottom Navigation Bar
        const navStyle = await page.$eval('nav.tab-nav', el => {
            const computed = window.getComputedStyle(el);
            const rect = el.getBoundingClientRect();
            return {
                position: computed.position,
                bottom: computed.bottom,
                display: computed.display,
                rectBottom: rect.bottom,
                rectHeight: rect.height
            };
        });
        assert(navStyle.position === 'fixed', `Mobile nav has position: fixed (found: ${navStyle.position})`);
        assert(Math.abs(navStyle.rectBottom - 844) < 5, `Mobile nav is anchored to the bottom of the viewport`);

        // Check short labels are visible on mobile tab buttons
        const tabLabelsShortVisible = await page.$$eval('.tab-btn .tab-label-short', labels => {
            return labels.map(l => window.getComputedStyle(l).display !== 'none');
        });
        assert(tabLabelsShortVisible.length === 3 && tabLabelsShortVisible.every(v => v === true), 'All 3 short tab labels are visible on mobile');

        // 3 evenly spaced tabs with comfortable touch targets, inside the 390px viewport
        const tabBar = await page.evaluate(() => {
            const nav = document.querySelector('nav.tab-nav');
            const btns = Array.from(document.querySelectorAll('.tab-btn'));
            const navRect = nav.getBoundingClientRect();
            return {
                labels: btns.map(b => b.querySelector('.tab-label-short').innerText.trim()),
                columns: window.getComputedStyle(nav).gridTemplateColumns.split(' ').length,
                widths: btns.map(b => Math.round(b.getBoundingClientRect().width)),
                heights: btns.map(b => Math.round(b.getBoundingClientRect().height)),
                leftEdge: Math.round(btns[0].getBoundingClientRect().left),
                rightEdge: Math.round(btns[btns.length - 1].getBoundingClientRect().right),
                navLeft: Math.round(navRect.left),
                navRight: Math.round(navRect.right),
                overflow: btns.some(b => b.scrollWidth > b.clientWidth + 1)
            };
        });
        assert(tabBar.labels.join(',') === 'Temas,Examen,Glosario', `Bottom bar shows the 3 clean tabs: ${tabBar.labels.join(' · ')}`);
        assert(tabBar.columns === 3, `Bottom bar lays its tabs out in 3 equal columns (found ${tabBar.columns})`);
        assert(Math.max(...tabBar.widths) - Math.min(...tabBar.widths) <= 1, `The 3 tabs are evenly spaced (widths: ${tabBar.widths.join('px, ')}px)`);
        assert(tabBar.heights.every(h => h >= 44), `Every tab is a comfortable touch target (heights: ${tabBar.heights.join('px, ')}px)`);
        assert(!tabBar.overflow && tabBar.leftEdge >= tabBar.navLeft && tabBar.rightEdge <= tabBar.navRight, 'No tab label overflows its button at 390px');

        // Lean header: level + XP, streak and the statistics button (no decorative hearts)
        const headerState = await page.evaluate(() => ({
            hasHearts: Boolean(document.getElementById('header-hearts')) || Boolean(document.querySelector('.stat-item-hearts')),
            hasLevel: Boolean(document.getElementById('header-level-badge')),
            hasXp: Boolean(document.getElementById('header-xp')),
            hasStreak: Boolean(document.getElementById('header-streak')),
            telemetryBtn: Boolean(document.getElementById('btn-open-telemetry-modal'))
        }));
        assert(!headerState.hasHearts, 'Header no longer shows the decorative hearts counter');
        assert(headerState.hasLevel && headerState.hasXp && headerState.hasStreak && headerState.telemetryBtn, 'Header keeps Nivel + XP, streak and the 📊 statistics button');

        // ----------------------------------------------------
        // SUITE 2: Mobile Bottom Navigation Switching
        // ----------------------------------------------------
        console.log('\n--- SUITE 2: Mobile Bottom Navigation Switching ---');

        await page.click('button[data-tab="quiz"]');
        activeTab = await page.$eval('#tab-quiz', el => el.classList.contains('active'));
        assert(activeTab, 'Tapping "Examen" bottom tab activates tab-quiz');

        await page.click('button[data-tab="glossary"]');
        activeTab = await page.$eval('#tab-glossary', el => el.classList.contains('active'));
        assert(activeTab, 'Tapping "Glosario" bottom tab activates tab-glossary');

        await page.click('button[data-tab="topics"]');
        activeTab = await page.$eval('#tab-topics', el => el.classList.contains('active'));
        assert(activeTab, 'Tapping "Temas" bottom tab activates tab-topics');

        // ----------------------------------------------------
        // SUITE 3: Mobile Topics Route & Topic Reader Modal
        // ----------------------------------------------------
        console.log('\n--- SUITE 3: Mobile Topics Route & Reader Modal ---');
        
        const topicCardWidth = await page.$eval('.topic-card', el => el.getBoundingClientRect().width);
        assert(topicCardWidth > 320 && topicCardWidth <= 370, `Topic card width (${topicCardWidth}px) spans mobile width neatly`);

        // Open Topic Reader Modal for Tema 0
        await page.click('.topic-card:first-child');
        await page.waitForSelector('#reader-modal.active', { timeout: 3000 });
        
        const modalBox = await page.$eval('.reader-content', el => {
            const rect = el.getBoundingClientRect();
            return { width: rect.width, height: rect.height };
        });
        assert(modalBox.width >= 380, `Reader content fills mobile width (${modalBox.width}px)`);

        // Check vocabulary token tap on mobile
        const vocabToken = await page.$('.vocab-token');
        if (vocabToken) {
            await page.evaluate(el => {
                el.scrollIntoView({ behavior: 'instant', block: 'center' });
                el.click();
            }, vocabToken);
            await page.waitForSelector('#global-tooltip', { timeout: 2000 });
            
            const tooltipInfo = await page.$eval('#global-tooltip', el => {
                const computed = window.getComputedStyle(el);
                const rect = el.getBoundingClientRect();
                return {
                    display: computed.display,
                    isMobileSheet: el.classList.contains('mobile-vocab-sheet'),
                    bottom: rect.bottom,
                    width: rect.width
                };
            });
            assert(tooltipInfo.display === 'block', 'Vocabulary tooltip displayed on tap');
            assert(tooltipInfo.isMobileSheet, 'Vocabulary tooltip rendered as mobile-vocab-sheet');
            assert(tooltipInfo.width > 300, `Mobile vocab sheet is wide and readable (${tooltipInfo.width}px)`);

            // Dismiss vocab tooltip via close button
            const closeVocabBtn = await page.$('#close-vocab-tooltip');
            if (closeVocabBtn) {
                await closeVocabBtn.click();
                const isHidden = await page.$eval('#global-tooltip', el => el.style.display === 'none');
                assert(isHidden, 'Vocabulary sheet dismissed via close button');
            }
        }

        // Close Reader Modal
        await page.click('#close-reader');
        const modalClosed = await page.$eval('#reader-modal', el => !el.classList.contains('active'));
        assert(modalClosed, 'Reader modal closed via close button');

        // Home hub: hero, readiness widget and the quick-practice strip sit above the topic grid
        const homeHub = await page.evaluate(() => {
            const order = ['hero-stream-card', 'readiness-widget', 'quick-modes-bar', 'topics-grid'].map(id => {
                const el = document.getElementById(id);
                return el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : null;
            });
            const pills = Array.from(document.querySelectorAll('.quick-modes-bar .quick-mode-btn')).map(b => {
                const r = b.getBoundingClientRect();
                return { id: b.id, width: Math.round(r.width), height: Math.round(r.height), right: Math.round(r.right) };
            });
            const card = document.querySelector('.topic-card');
            return {
                order,
                pills,
                mistakesBadgeInsideStrip: Boolean(document.querySelector('.quick-modes-bar #mistakes-count-badge')),
                cardHeight: Math.round(card.getBoundingClientRect().height),
                cardHasLaunchBar: Boolean(card.querySelector('.topic-quiz-launch-bar')),
                cardActions: Array.from(card.querySelectorAll('.topic-footer button')).map(b => b.innerText.trim())
            };
        });
        assert(homeHub.order.every((top, i) => top !== null && (i === 0 || top > homeHub.order[i - 1])), `Home hub stacks hero → readiness → quick practice → topics (${homeHub.order.join('px < ')}px)`);
        assert(homeHub.pills.length === 3 && homeHub.pills.every(p => p.height >= 44 && p.right <= 390), `Quick-practice strip shows 3 thumb-sized pills inside the viewport (${homeHub.pills.map(p => `${p.id}:${p.width}x${p.height}`).join(', ')})`);
        assert(homeHub.mistakesBadgeInsideStrip, 'The live Mis Fallos counter (#mistakes-count-badge) lives in the quick-practice strip');
        assert(!homeHub.cardHasLaunchBar && homeHub.cardActions.join(' | ') === '⚡ Sprint 10 | 📖 Lección', `Topic card footer offers the 2 clean actions (${homeHub.cardActions.join(' | ')})`);
        assert(homeHub.cardHeight <= 260, `Simplified topic card stays compact on mobile (${homeHub.cardHeight}px tall, down from 355px)`);

        // ----------------------------------------------------
        // SUITE 4: Canvas Simulator Modal on Mobile & Touch Hit-Testing
        // ----------------------------------------------------
        console.log('\n--- SUITE 4: Mobile Canvas Simulator Modal & Touch Hit-Testing ---');
        // The simulator opens as a modal from its contextual entry point on the Tema 6 card
        await page.evaluate(() => document.querySelector('.topic-card:nth-child(7) .topic-sim-chip').scrollIntoView({ block: 'center' }));
        await new Promise(r => setTimeout(r, 100));
        await page.tap('.topic-card:nth-child(7) .topic-sim-chip');
        await page.waitForSelector('#simulator-modal.active #roadCanvas', { timeout: 3000 });

        const simulatorModalBox = await page.$eval('#simulator-modal .reader-content', el => {
            const rect = el.getBoundingClientRect();
            return { width: rect.width, height: rect.height };
        });
        assert(Math.round(simulatorModalBox.width) === 390, `Simulator modal spans the full mobile width (${Math.round(simulatorModalBox.width)}px)`);
        assert(simulatorModalBox.height <= 844, `Simulator modal fits the mobile viewport height (${Math.round(simulatorModalBox.height)}px)`);

        const canvasBox = await page.$eval('#roadCanvas', el => {
            const rect = el.getBoundingClientRect();
            return { width: rect.width, height: rect.height };
        });
        assert(canvasBox.width <= 370 && canvasBox.width >= 300, `Canvas scaled responsively to mobile screen (${canvasBox.width}px)`);
        assert(Math.abs(canvasBox.width - canvasBox.height) < 5, `Canvas maintains 1:1 aspect ratio on mobile`);

        // Verify 2x2 grid for scenario tabs
        const scenarioGridColumns = await page.$eval('.scenario-tabs', el => window.getComputedStyle(el).gridTemplateColumns.split(' ').length);
        assert(scenarioGridColumns === 2, `Scenario tabs styled as 2-column grid on mobile (found ${scenarioGridColumns} columns)`);

        // Test Scenario 1: Roundabout Exit with touch tap on car A
        await page.click('.scenario-btn[data-scenario="1"]');
        await page.evaluate(() => new Promise(r => setTimeout(r, 100)));

        // Vehicle A in roundabout is at x: 440, y: 350 on 600x600 canvas
        // Calculate bounding rect coordinates
        const canvasRect = await page.$eval('#roadCanvas', el => {
            const r = el.getBoundingClientRect();
            return { left: r.left, top: r.top, width: r.width, height: r.height };
        });
        const touchX = canvasRect.left + (440 / 600) * canvasRect.width;
        const touchY = canvasRect.top + (350 / 600) * canvasRect.height;

        // Perform native touch tap via page.touchscreen
        await page.touchscreen.tap(touchX, touchY);
        await page.evaluate(() => new Promise(r => setTimeout(r, 200)));

        const feedbackText = await page.$eval('#canvas-feedback', el => el.innerText);
        assert(feedbackText.includes('¡Correcto!'), `Direct touch tap on vehicle A in roundabout gave success feedback: "${feedbackText}"`);

        const simulatorOverflow = await page.evaluate(() => document.documentElement.scrollWidth);
        assert(simulatorOverflow <= 390, `No horizontal overflow with the simulator modal open (scrollWidth ${simulatorOverflow}px)`);
        await page.tap('#close-simulator-modal');
        await page.evaluate(() => new Promise(r => setTimeout(r, 100)));
        const simulatorClosed = await page.$eval('#simulator-modal', el => !el.classList.contains('active'));
        assert(simulatorClosed, 'Simulator modal closed via ✕ on mobile');
        assert(await page.$eval('#tab-topics', el => el.classList.contains('active')), 'Closing the simulator modal returns to the Ruta de Temas');

        // ----------------------------------------------------
        // SUITE 5: Mobile Quiz & DGT Exam Touch Experience
        // ----------------------------------------------------
        console.log('\n--- SUITE 5: Mobile Quiz & DGT Exam Touch Experience ---');
        await page.click('button[data-tab="quiz"]');
        await page.waitForSelector('.quiz-card', { timeout: 3000 });

        // Check horizontal scrollable question dots
        const dotsNav = await page.$eval('.question-nav-grid', el => {
            return {
                scrollWidth: el.scrollWidth,
                clientWidth: el.clientWidth,
                isScrollable: el.scrollWidth > el.clientWidth
            };
        });
        assert(dotsNav.isScrollable, `Question dots bar is horizontally scrollable on mobile (scrollWidth: ${dotsNav.scrollWidth}px > clientWidth: ${dotsNav.clientWidth}px)`);

        // Verify stacked layout: if image present, image is above question text
        const layoutStacked = await page.$eval('.quiz-body-layout', el => {
            return window.getComputedStyle(el).flexDirection === 'column';
        });
        assert(layoutStacked, 'Quiz body has vertical stacked flex-direction on mobile');

        // Test Intention-Gated Scaffolding: Tap [ 🇷🇺 ] badge to reveal translation on mobile
        const peekBadge = await page.$('.quiz-question-es .translation-peek-badge');
        assert(peekBadge !== null, 'Question has translation peek badge');
        
        await peekBadge.click();
        await page.evaluate(() => new Promise(r => setTimeout(r, 150)));

        const transBoxRevealed = await page.$eval('#q-trans-box', el => el.classList.contains('revealed'));
        assert(transBoxRevealed, 'Tapping [ 🇷🇺 ] badge revealed Russian translation box');

        // Test Option selection on mobile
        const firstOption = await page.$('.option-btn');
        assert(firstOption !== null, 'Option buttons rendered');
        
        await firstOption.click();
        await page.evaluate(() => new Promise(r => setTimeout(r, 200)));

        const feedbackVisible = await page.$eval('#quiz-feedback-box', el => el.style.display !== 'none');
        assert(feedbackVisible, 'Tapping option submitted answer and displayed feedback box');

        // Test Next Question navigation button
        const nextBtn = await page.$('#btn-next-quiz');
        await nextBtn.click();
        await page.evaluate(() => new Promise(r => setTimeout(r, 200)));

        const activeDotNum = await page.$eval('.q-dot-btn.active', el => el.innerText);
        assert(activeDotNum === '2', `Next button advanced to question 2 (active dot: ${activeDotNum})`);

        // "Examen" always means the 30-question official exam, even right after a practice runner
        await page.evaluate(() => window.switchToStreamMode());
        await new Promise(r => setTimeout(r, 150));
        assert((await page.$('.stream-card')) !== null, 'A practice runner (Stream Infinito) opens inside the quiz tab');
        await page.click('button[data-tab="quiz"]');
        await new Promise(r => setTimeout(r, 150));
        const examDotsAfterRunner = await page.$$eval('.q-dot-btn', els => els.length);
        assert(examDotsAfterRunner === 30 && (await page.$('.stream-card')) === null, `Tapping "Examen" returns to the 30-question official exam (${examDotsAfterRunner} dots)`);

        // ----------------------------------------------------
        // SUITE 6: Mobile Glossary Search & Cards
        // ----------------------------------------------------
        console.log('\n--- SUITE 6: Mobile Glossary Search & Cards ---');
        await page.click('button[data-tab="glossary"]');
        await page.waitForSelector('.glossary-card', { timeout: 3000 });

        // Check search input font-size >= 16px to prevent iOS auto-zoom
        const inputFontSize = await page.$eval('.glossary-input', el => parseFloat(window.getComputedStyle(el).fontSize));
        assert(inputFontSize >= 16, `Glossary search input font-size is >= 16px (${inputFontSize}px) to prevent iOS auto-zoom`);

        // Verify single column glossary cards
        const glossaryCols = await page.$eval('.glossary-grid', el => window.getComputedStyle(el).gridTemplateColumns.split(' ').length);
        assert(glossaryCols === 1, `Glossary cards are single-column on mobile (found: ${glossaryCols} column)`);

        // Search test
        await page.type('.glossary-input', 'glorieta');
        await page.evaluate(() => new Promise(r => setTimeout(r, 150)));
        const visibleCards = await page.$$eval('.glossary-card', cards => cards.filter(c => c.style.display !== 'none').length);
        assert(visibleCards > 0, `Search filtered glossary cards (found ${visibleCards} matches)`);

        // ----------------------------------------------------
        // SUITE 7: Mobile Telemetry Dashboard Modal
        // ----------------------------------------------------
        console.log('\n--- SUITE 7: Mobile Telemetry Dashboard Modal ---');
        assert((await page.$('#tab-telemetry')) === null, 'The telemetry tab is gone: the dashboard is a modal');
        await page.tap('#btn-open-telemetry-modal');
        await page.waitForSelector('#telemetry-modal.active .metric-card', { timeout: 3000 });

        const telemetryModalBox = await page.$eval('#telemetry-modal .reader-content', el => {
            const rect = el.getBoundingClientRect();
            return { width: rect.width, height: rect.height };
        });
        assert(Math.round(telemetryModalBox.width) === 390 && telemetryModalBox.height <= 844, `Telemetry modal fits the mobile screen (${Math.round(telemetryModalBox.width)}x${Math.round(telemetryModalBox.height)})`);

        const metricCols = await page.$eval('.telemetry-metrics-grid', el => window.getComputedStyle(el).gridTemplateColumns.split(' ').length);
        assert(metricCols === 2, `Telemetry KPI cards arranged in 2-column grid on mobile (found: ${metricCols})`);

        const painCols = await page.$eval('.telemetry-pain-grid', el => window.getComputedStyle(el).gridTemplateColumns.split(' ').length);
        assert(painCols === 1, `Telemetry pain-point panels stack in 1 column on mobile (found ${painCols})`);

        const totalEventsText = await page.$eval('#metric-total-events', el => el.innerText);
        assert(parseInt(totalEventsText) > 0, `Telemetry registered events in mobile session (total: ${totalEventsText})`);

        const telemetryOverflow = await page.evaluate(() => document.documentElement.scrollWidth);
        assert(telemetryOverflow <= 390, `No horizontal overflow with the telemetry modal open (scrollWidth ${telemetryOverflow}px)`);
        const debugCollapsed = await page.$eval('#telemetry-debug-details', el => !el.open);
        assert(debugCollapsed, 'Raw event log stays collapsed on mobile by default');
        await page.tap('#close-telemetry-modal');
        await page.evaluate(() => new Promise(r => setTimeout(r, 100)));
        assert(await page.$eval('#telemetry-modal', el => !el.classList.contains('active')), 'Telemetry modal closed via ✕ on mobile');

        // ----------------------------------------------------
        // SUITE 8: Desktop Web Viewport Regression Verification
        // ----------------------------------------------------
        console.log('\n--- SUITE 8: Desktop Web Viewport Regression Verification ---');
        await page.setViewport({ width: 1280, height: 900, isMobile: false, hasTouch: false });
        await page.evaluate(() => new Promise(r => setTimeout(r, 100)));

        const desktopNavPosition = await page.$eval('nav.tab-nav', el => window.getComputedStyle(el).position);
        assert(desktopNavPosition !== 'fixed', `On desktop (1280x900), nav is relative/static at top (not fixed: ${desktopNavPosition})`);

        const desktopFullLabelsVisible = await page.$$eval('.tab-btn .tab-label', labels => {
            return labels.map(l => window.getComputedStyle(l).display !== 'none');
        });
        assert(desktopFullLabelsVisible.every(v => v === true), 'Full tab labels are visible on desktop');

        // Verify multi-column grid topics on desktop
        await page.click('button[data-tab="topics"]');
        const desktopTopicCols = await page.$eval('.grid-topics', el => window.getComputedStyle(el).gridTemplateColumns.split(' ').length);
        assert(desktopTopicCols >= 3, `Topics route uses multi-column grid on desktop (found ${desktopTopicCols} columns)`);

        // Take a screenshot of the mobile and desktop views
        await page.setViewport(MOBILE_VIEWPORT);
        await page.evaluate(() => new Promise(r => setTimeout(r, 100)));
        await page.screenshot({ path: path.join(SCREENSHOTS_DIR, 'mobile_portrait_verified.png'), fullPage: false });
        console.log('✓ Saved verification screenshot: screenshots/mobile_portrait_verified.png');

    } catch (err) {
        console.error('Test execution error:', err);
        failedCount++;
    } finally {
        await browser.close();
        server.close();
    }

    console.log('\n====================================================');
    console.log(`MOBILE PORTRAIT UX TESTS: ${passedCount} PASSED | ${failedCount} FAILED`);
    console.log('====================================================');

    if (failedCount > 0) {
        process.exit(1);
    }
}

runMobileTests();
