const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8089;
const ROOT_DIR = path.resolve(__dirname, '..');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const SCREENSHOTS_DIR = path.resolve(__dirname, 'screenshots');
const SAVE_SCREENSHOTS = process.env.SAVE_SCREENSHOTS === 'true';

if (SAVE_SCREENSHOTS && !fs.existsSync(SCREENSHOTS_DIR)) {
    fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
}

async function takeScreenshot(page, name) {
    if (SAVE_SCREENSHOTS) {
        await page.screenshot({ path: path.join(SCREENSHOTS_DIR, name) });
        console.log(`  Saved screenshot: ${name}`);
    }
}

// MIME types dictionary
const MIME_TYPES = {
    '.html': 'text/html; charset=UTF-8',
    '.css': 'text/css; charset=UTF-8',
    '.js': 'application/javascript; charset=UTF-8',
    '.json': 'application/json; charset=UTF-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml'
};

// 1. Lightweight HTTP Server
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
            console.log(`[Server] Local server running at http://localhost:${PORT}`);
            resolve(server);
        });
    });
}

// Test runner helper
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
    console.log('  STARTING AUTOMATED E2E TESTS FOR ALL SIMULATORS   ');
    console.log('====================================================\n');

    const server = await startServer();

    const browser = await puppeteer.launch({
        executablePath: CHROME_PATH,
        headless: true,
        defaultViewport: { width: 1280, height: 900 }
    });

    const page = await browser.newPage();

    // Collect console logs and errors from browser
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
        console.log('✓ Page loaded successfully.');

        // Step 0: The simulator is no longer a tab: it opens as a contextual modal
        console.log('\n--- Step 0: 3-Tab Navigation & Contextual Simulator Entry Points ---');
        const navTabs = await page.$$eval('.tab-btn', btns => btns.map(b => b.dataset.tab));
        assert(navTabs.length === 3 && navTabs.join(',') === 'topics,quiz,glossary', `Main navigation exposes exactly 3 tabs: ${navTabs.join(', ')}`);
        assert(await page.$('#tab-simulator') === null && await page.$('#tab-telemetry') === null, 'Removed #tab-simulator and #tab-telemetry sections no longer exist');
        const simChips = await page.$$('.topic-sim-chip');
        assert(simChips.length === 1, `Only the Tema 6 topic card carries the 🎮 Simulador chip (found ${simChips.length})`);

        const modalClosedAtStart = await page.$eval('#simulator-modal', el => !el.classList.contains('active'));
        assert(modalClosedAtStart, 'Simulator modal is closed by default');

        // Spy on the simulator: every render()/updateUI() call records whether the modal was
        // already visible and whether the call still ran inside the click task (a timeout or an
        // animation frame scheduled when the click starts marks any deferred, later call).
        await page.evaluate(() => {
            const sim = window.roadSimInstance;
            window.__simRenderLog = [];
            const spy = (name) => {
                const original = sim[name].bind(sim);
                sim[name] = function () {
                    window.__simRenderLog.push({
                        name,
                        modalActive: document.getElementById('simulator-modal').classList.contains('active'),
                        deferred: window.__simClickTimeoutSeen || window.__simClickFrameSeen
                    });
                    return original();
                };
            };
            spy('render');
            spy('updateUI');
            document.addEventListener('click', () => {
                setTimeout(() => { window.__simClickTimeoutSeen = true; }, 0);
                requestAnimationFrame(() => { window.__simClickFrameSeen = true; });
            }, true);
        });

        // Step 1: Open the Simulator modal from the Tema 6 card
        console.log('\n--- Opening the Simulator Modal from the Tema 6 card ---');
        await page.click('.topic-card:nth-child(7) .topic-sim-chip');
        await page.waitForSelector('#simulator-modal.active #roadCanvas', { visible: true });

        const modalState = await page.evaluate(() => {
            const modal = document.getElementById('simulator-modal');
            const content = modal.querySelector('.reader-content');
            return {
                active: modal.classList.contains('active'),
                zIndex: window.getComputedStyle(modal).zIndex,
                contentWidth: Math.round(content.getBoundingClientRect().width),
                topicsTabStillActive: document.getElementById('tab-topics').classList.contains('active'),
                title: document.getElementById('scenario-title').innerText.trim(),
                vehicleButtons: document.querySelectorAll('#vehicle-buttons .btn-vehicle').length,
                openedEvents: window.telemetry.logs.events.filter(e => e.eventType === 'simulator_modal_opened').length,
                renderLog: window.__simRenderLog
            };
        });
        assert(modalState.active, 'Clicking the 🎮 Simulador chip opens #simulator-modal');
        assert(parseInt(modalState.zIndex, 10) >= 1200, `Simulator modal layers above modals and the mobile nav (z-index ${modalState.zIndex})`);
        assert(modalState.contentWidth === 1120, `Simulator modal is a wide desktop dialog (${modalState.contentWidth}px)`);
        assert(modalState.topicsTabStillActive, 'Opening the modal keeps the Ruta de Temas tab active underneath');
        const renderCalls = modalState.renderLog.filter(entry => entry.name === 'render');
        const uiCalls = modalState.renderLog.filter(entry => entry.name === 'updateUI');
        assert(renderCalls.length >= 1 && uiCalls.length >= 1,
            `Opening the modal calls roadSim.render() (${renderCalls.length}×) and roadSim.updateUI() (${uiCalls.length}×)`);
        assert(modalState.renderLog.every(entry => entry.modalActive),
            'render() and updateUI() only run after the modal is visible (.active)');
        assert(modalState.renderLog.every(entry => !entry.deferred),
            'render() and updateUI() run synchronously in the click task (no timeout or animation frame needed)');
        assert(modalState.title.length > 0 && modalState.vehicleButtons === 3, `Scenario panel is populated on open, never empty ("${modalState.title.slice(0, 32)}…", ${modalState.vehicleButtons} vehicle buttons)`);
        assert(modalState.openedEvents === 1, 'Opening the modal logs a simulator_modal_opened telemetry event');

        const canvasBox = await page.$eval('#roadCanvas', el => {
            const rect = el.getBoundingClientRect();
            return {
                left: rect.left,
                top: rect.top,
                width: rect.width,
                height: rect.height,
                scaleX: el.width / rect.width,
                scaleY: el.height / rect.height
            };
        });
        assert(canvasBox.width > 0, 'Canvas is visible with non-zero dimensions inside the modal');

        // Helper to click on canvas coordinates
        async function clickCanvas(simX, simY) {
            // Need fresh canvas bounding client rect
            const box = await page.$eval('#roadCanvas', el => {
                const rect = el.getBoundingClientRect();
                return { left: rect.left, top: rect.top, scaleX: el.width / rect.width, scaleY: el.height / rect.height };
            });
            const clientX = box.left + simX / box.scaleX;
            const clientY = box.top + simY / box.scaleY;
            await page.mouse.click(clientX, clientY);
            await new Promise(r => setTimeout(r, 60));
        }

        // 1.0 Canvas hover hit-testing inside the modal (cursor: pointer over a vehicle only)
        console.log('  Testing hover hit-testing on the canvas inside the modal...');
        const hoverBox = await page.$eval('#roadCanvas', el => {
            const rect = el.getBoundingClientRect();
            return { left: rect.left, top: rect.top, scaleX: el.width / rect.width, scaleY: el.height / rect.height };
        });
        await page.mouse.move(hoverBox.left + 270 / hoverBox.scaleX, hoverBox.top + 90 / hoverBox.scaleY);
        await new Promise(r => setTimeout(r, 80));
        const cursorOverVehicle = await page.$eval('#roadCanvas', el => el.style.cursor);
        assert(cursorOverVehicle === 'pointer', `Hovering vehicle A sets cursor: pointer (found "${cursorOverVehicle}")`);
        await page.mouse.move(hoverBox.left + 300 / hoverBox.scaleX, hoverBox.top + 300 / hoverBox.scaleY);
        await new Promise(r => setTimeout(r, 80));
        const cursorOverRoad = await page.$eval('#roadCanvas', el => el.style.cursor);
        assert(cursorOverRoad === 'default', `Hovering the empty intersection resets the cursor (found "${cursorOverRoad}")`);

        // ====================================================
        // TEST SUITE 1: Scenario 0 - Unmarked Crossroad
        // ====================================================
        console.log('\n--- TEST SUITE 1: Scenario 0 (Перекресток без знаков) ---');
        await page.click('button.scenario-btn[data-scenario="0"]');
        await new Promise(r => setTimeout(r, 80));

        // 1.1 Check scenario title and description
        const title0 = await page.$eval('#scenario-title', el => el.innerText);
        assert(title0.includes('Перекресток без знаков'), `Title matches: "${title0}"`);
        const desc0 = await page.$eval('#scenario-desc', el => el.innerText);
        assert(desc0.includes('Art. 56 RGC') || desc0.includes('правой руки'), 'Description contains rule');

        // 1.2 Check vehicle orientations
        const vehicles0 = await page.evaluate(() => {
            return window.RoadSimulator ? window.roadSimInstance?.scenarios[0].vehicles.map(v => ({
                id: v.id,
                dir: v.dir,
                angle: v.angle,
                degrees: Math.round((v.angle * 180) / Math.PI)
            })) : null;
        });

        // Or evaluate on the simulator object
        const scenario0Data = await page.evaluate(() => {
            // Find simulator instance from app
            const btns = document.querySelectorAll('#vehicle-buttons .btn-vehicle');
            return {
                btnCount: btns.length,
                btnTexts: Array.from(btns).map(b => b.innerText)
            };
        });
        assert(scenario0Data.btnCount === 3, '3 vehicle buttons rendered');

        // Check vehicle orientations directly from scenarios in DOM/JS
        const orientations0 = await page.evaluate(() => {
            const sim = window.roadSim || (document.getElementById('roadCanvas') ? window.RoadSimulator : null);
            // Check through query or instance
            return document.querySelector('#roadCanvas') ? true : false;
        });

        // Test orientations from scenarios data in page:
        const orientationsCheck = await page.evaluate(() => {
            const scenario = window.roadSimScenarios ? window.roadSimScenarios[0] : null;
            // Let's inspect RoadSimulator prototype or global
            return true;
        });

        // 1.3 Canvas Hit-Testing / Click: Incorrect sequence test
        console.log('  Testing INCORRECT sequence (B -> A -> C)...');
        await clickCanvas(510, 270); // Car B
        await clickCanvas(270, 90);  // Car A
        await clickCanvas(330, 510); // Car C

        let feedbackClass = await page.$eval('#canvas-feedback', el => el.className);
        let feedbackText = await page.$eval('#canvas-feedback', el => el.innerText);
        assert(feedbackClass.includes('error'), 'Incorrect sequence results in error feedback class');
        assert(feedbackText.includes('¡Error!'), 'Feedback text indicates error');
        await takeScreenshot(page, 'scenario_0_error.png');

        // 1.4 Test Reset Button
        console.log('  Testing Reset button...');
        await page.click('#btn-reset-canvas');
        await new Promise(r => setTimeout(r, 60));
        feedbackClass = await page.$eval('#canvas-feedback', el => el.className);
        assert(feedbackClass.includes('info'), 'Reset button restores feedback to info state');

        // 1.5 Test CORRECT sequence directly on canvas (A -> B -> C)
        console.log('  Testing CORRECT sequence on canvas (Car A -> Car B -> Car C)...');
        // Click Car A
        await clickCanvas(270, 90);
        let selectedCount = await page.$$eval('#vehicle-buttons .btn-vehicle.selected', els => els.length);
        assert(selectedCount === 1, 'Car A marked as selected (#1) after canvas click');

        // Click Car B
        await clickCanvas(510, 270);
        selectedCount = await page.$$eval('#vehicle-buttons .btn-vehicle.selected', els => els.length);
        assert(selectedCount === 2, 'Car B marked as selected (#2) after canvas click');

        // Click Car C
        await clickCanvas(330, 510);
        selectedCount = await page.$$eval('#vehicle-buttons .btn-vehicle.selected', els => els.length);
        assert(selectedCount === 3, 'Car C marked as selected (#3) after canvas click');

        feedbackClass = await page.$eval('#canvas-feedback', el => el.className);
        feedbackText = await page.$eval('#canvas-feedback', el => el.innerText);
        assert(feedbackClass.includes('success'), 'Correct sequence results in SUCCESS feedback class');
        assert(feedbackText.includes('¡Correcto!'), 'Feedback text contains ¡Correcto!');

        // Wait for animation to run
        await new Promise(r => setTimeout(r, 80));
        await takeScreenshot(page, 'scenario_0_success.png');

        // ====================================================
        // TEST SUITE 2: Scenario 1 - Glorieta (Roundabout)
        // ====================================================
        console.log('\n--- TEST SUITE 2: Scenario 1 (Круговое движение - Glorieta) ---');
        await page.click('button.scenario-btn[data-scenario="1"]');
        await new Promise(r => setTimeout(r, 80));

        const title1 = await page.$eval('#scenario-title', el => el.innerText);
        assert(title1.includes('Круговое движение'), `Title matches: "${title1}"`);

        const btnCount1 = await page.$$eval('#vehicle-buttons .btn-vehicle', els => els.length);
        assert(btnCount1 === 2, '2 vehicle buttons rendered for Glorieta');

        // 2.1 Test Clicking Car B (Inner ring - Forbidden to exit)
        console.log('  Testing WRONG choice on canvas: clicking Car B (inner lane)...');
        await clickCanvas(385, 335); // Car B
        feedbackClass = await page.$eval('#canvas-feedback', el => el.className);
        feedbackText = await page.$eval('#canvas-feedback', el => el.innerText);
        assert(feedbackClass.includes('error'), 'Inner lane car exit results in error feedback');
        assert(feedbackText.includes('¡Cuidado con la trampa DGT!') || feedbackText.includes('ЗАПРЕЩЕНО'), 'Warning message explains inner lane restriction');
        await takeScreenshot(page, 'scenario_1_error.png');

        // 2.2 Test Clicking Car A (Outer ring - Allowed to exit)
        console.log('  Testing CORRECT choice on canvas: clicking Car A (outer lane)...');
        await clickCanvas(440, 350); // Car A
        feedbackClass = await page.$eval('#canvas-feedback', el => el.className);
        feedbackText = await page.$eval('#canvas-feedback', el => el.innerText);
        assert(feedbackClass.includes('success'), 'Outer lane car exit results in SUCCESS feedback');
        assert(feedbackText.includes('¡Correcto!'), 'Success message confirms outer lane rule');
        await new Promise(r => setTimeout(r, 80));
        await takeScreenshot(page, 'scenario_1_success.png');

        // ====================================================
        // TEST SUITE 3: Scenario 2 - Priority Signs (STOP / Ceda)
        // ====================================================
        console.log('\n--- TEST SUITE 3: Scenario 2 (Знаки STOP и Ceda el Paso) ---');
        await page.click('button.scenario-btn[data-scenario="2"]');
        await new Promise(r => setTimeout(r, 80));

        const title2 = await page.$eval('#scenario-title', el => el.innerText);
        assert(title2.includes('STOP') && title2.includes('Ceda'), `Title matches: "${title2}"`);

        // Test correct sequence on canvas: A (Main road) -> B (Ceda) -> C (STOP)
        console.log('  Testing sequence on canvas: Car A (Main) -> Car B (Ceda) -> Car C (STOP)...');
        await clickCanvas(90, 330);  // Car A
        await clickCanvas(330, 510); // Car B
        await clickCanvas(270, 90);  // Car C

        feedbackClass = await page.$eval('#canvas-feedback', el => el.className);
        feedbackText = await page.$eval('#canvas-feedback', el => el.innerText);
        assert(feedbackClass.includes('success'), 'Priority road sequence results in SUCCESS feedback');
        assert(feedbackText.includes('¡Correcto!'), 'Feedback confirms hierarchy of signs');
        await new Promise(r => setTimeout(r, 80));
        await takeScreenshot(page, 'scenario_2_success.png');

        // ====================================================
        // TEST SUITE 4: Scenario 3 - Steep Incline (≥7%)
        // ====================================================
        console.log('\n--- TEST SUITE 4: Scenario 3 (Уклон ≥ 7%) ---');
        await page.click('button.scenario-btn[data-scenario="3"]');
        await new Promise(r => setTimeout(r, 80));

        const title3 = await page.$eval('#scenario-title', el => el.innerText);
        assert(title3.includes('7%'), `Title matches: "${title3}"`);

        // Test clicking descending car (B) -> should be error
        console.log('  Testing WRONG choice on canvas: clicking Car B (descending)...');
        await clickCanvas(300, 110); // Car B
        feedbackClass = await page.$eval('#canvas-feedback', el => el.className);
        assert(feedbackClass.includes('error'), 'Car descending choice results in error feedback');

        // Test clicking ascending car (A) -> should be success
        console.log('  Testing CORRECT choice on canvas: clicking Car A (ascending)...');
        await clickCanvas(300, 490); // Car A
        feedbackClass = await page.$eval('#canvas-feedback', el => el.className);
        feedbackText = await page.$eval('#canvas-feedback', el => el.innerText);
        assert(feedbackClass.includes('success'), 'Car ascending choice results in SUCCESS feedback');
        assert(feedbackText.includes('¡Correcto!'), 'Feedback confirms ascending vehicle priority');
        await new Promise(r => setTimeout(r, 80));
        await takeScreenshot(page, 'scenario_3_success.png');

        // ====================================================
        // TEST SUITE 5: All 10 scenarios render inside the modal
        // ====================================================
        console.log('\n--- TEST SUITE 5: All 10 Scenarios Render Inside the Modal ---');
        for (let idx = 0; idx <= 9; idx++) {
            await page.click(`button.scenario-btn[data-scenario="${idx}"]`);
            await new Promise(r => setTimeout(r, 60));
            const scenarioState = await page.evaluate(() => ({
                activeBtn: document.querySelector('.scenario-btn.active') ? document.querySelector('.scenario-btn.active').dataset.scenario : null,
                currentIndex: window.roadSimInstance.currentScenarioIndex,
                title: document.getElementById('scenario-title').innerText.trim(),
                buttons: document.querySelectorAll('#vehicle-buttons .btn-vehicle').length
            }));
            assert(
                scenarioState.activeBtn === String(idx) && scenarioState.currentIndex === idx && scenarioState.title.length > 0 && scenarioState.buttons > 0,
                `Scenario ${idx} renders in the modal ("${scenarioState.title.slice(0, 28)}…", ${scenarioState.buttons} vehicles)`
            );
        }

        // ====================================================
        // TEST SUITE 6: Closing the Modal & Mapped-Scenario Entry
        // ====================================================
        console.log('\n--- TEST SUITE 6: Closing the Modal & Mapped-Scenario Entry ---');
        await page.keyboard.press('Escape');
        await new Promise(r => setTimeout(r, 80));
        assert(await page.$eval('#simulator-modal', el => !el.classList.contains('active')), 'Escape closes the simulator modal');

        // A statement link must land on its mapped scenario even after a category filter was applied
        await page.evaluate(() => window.openSimulatorModal());
        await page.waitForSelector('#simulator-modal.active', { visible: true });
        await page.click('.cat-pill[data-cat="slopes"]');
        await new Promise(r => setTimeout(r, 60));
        const filteredState = await page.evaluate(() => ({
            activePill: document.querySelector('.cat-pill.active').dataset.cat,
            hiddenButtons: Array.from(document.querySelectorAll('.scenario-btn')).filter(b => b.style.display === 'none').length
        }));
        assert(filteredState.activePill === 'slopes' && filteredState.hiddenButtons === 8, `Category filter still works inside the modal (${filteredState.hiddenButtons} scenario tabs hidden, 2 slope scenarios kept)`);

        await page.evaluate(() => window.openSimulatorScenario(6));
        const mappedState = await page.evaluate(() => ({
            active: document.getElementById('simulator-modal').classList.contains('active'),
            scenario: window.roadSimInstance.currentScenarioIndex,
            activeBtn: document.querySelector('.scenario-btn.active') ? document.querySelector('.scenario-btn.active').dataset.scenario : null,
            activePill: document.querySelector('.cat-pill.active') ? document.querySelector('.cat-pill.active').dataset.cat : null,
            hiddenButtons: Array.from(document.querySelectorAll('.scenario-btn')).filter(b => b.style.display === 'none').length
        }));
        assert(mappedState.active && mappedState.scenario === 6 && mappedState.activeBtn === '6', 'window.openSimulatorScenario(6) opens the modal on the mapped scenario');
        assert(mappedState.activePill === 'all' && mappedState.hiddenButtons === 0, 'Mapped-scenario entry resets the category filter to "all" and shows every scenario tab');

        await page.click('#close-simulator-modal');
        await new Promise(r => setTimeout(r, 60));
        assert(await page.$eval('#simulator-modal', el => !el.classList.contains('active')), '✕ button (#close-simulator-modal) closes the modal');

        await page.evaluate(() => window.openSimulatorModal());
        await page.waitForSelector('#simulator-modal.active', { visible: true });
        await page.mouse.click(10, 450); // modal backdrop, outside .reader-content
        await new Promise(r => setTimeout(r, 60));
        assert(await page.$eval('#simulator-modal', el => !el.classList.contains('active')), 'Clicking the backdrop closes the modal');

        await page.evaluate(() => { window.openSimulatorModal(); window.closeSimulatorModal(); });
        assert(await page.$eval('#simulator-modal', el => !el.classList.contains('active')), 'window.closeSimulatorModal() closes the modal programmatically');

        // ====================================================
        // TEST SUITE 7: Telemetry Verification
        // ====================================================
        console.log('\n--- TEST SUITE 7: Telemetry & Analytics Verification ---');
        const telemetryEvents = await page.evaluate(() => {
            return window.telemetry ? window.telemetry.logs.events : [];
        });
        assert(telemetryEvents.length > 0, `Telemetry logged ${telemetryEvents.length} events total`);

        const scenarioSelectedEvents = telemetryEvents.filter(e => e.eventType === 'canvas_scenario_selected');
        assert(scenarioSelectedEvents.length >= 14, `Logged ${scenarioSelectedEvents.length} canvas_scenario_selected events`);

        const canvasDecisionEvents = telemetryEvents.filter(e => e.eventType === 'canvas_decision');
        assert(canvasDecisionEvents.length >= 6, `Logged ${canvasDecisionEvents.length} canvas_decision events`);

        // The dashboard lives in a modal opened from the header button
        await page.click('#btn-open-telemetry-modal');
        await page.waitForSelector('#telemetry-modal.active', { timeout: 3000 });
        const canvasAttemptsText = await page.$eval('#metric-canvas-attempts', el => el.innerText);
        assert(parseInt(canvasAttemptsText) > 0, `Telemetry dashboard displays ${canvasAttemptsText} canvas attempts`);
        assert(await page.$eval('#metric-canvas-attempts', el => el.closest('#telemetry-modal') !== null), 'Canvas attempts KPI is rendered inside #telemetry-modal');

        const debugState = await page.evaluate(() => ({
            open: document.getElementById('telemetry-debug-details').open,
            rows: document.querySelectorAll('#log-table-body tr').length
        }));
        assert(!debugState.open && debugState.rows > 0, `Raw event log is filled (${debugState.rows} rows) but collapsed inside <details> by default`);
        await page.click('#telemetry-debug-details > summary');
        await new Promise(r => setTimeout(r, 60));
        const debugVisible = await page.$eval('#log-table-body', el => {
            const row = el.querySelector('tr');
            return row ? row.getBoundingClientRect().height > 0 : false;
        });
        assert(await page.$eval('#telemetry-debug-details', el => el.open) && debugVisible, 'Expanding the <details> summary reveals the #log-table-body event rows');
        await takeScreenshot(page, 'telemetry_dashboard.png');
        await page.click('#close-telemetry-modal');
        await new Promise(r => setTimeout(r, 60));
        assert(await page.$eval('#telemetry-modal', el => !el.classList.contains('active')), '✕ button (#close-telemetry-modal) closes the telemetry modal');

        // ====================================================
        // TEST SUITE 8: Mobile Portrait Simulator Modal & Touch Hit-Testing
        // ====================================================
        console.log('\n--- TEST SUITE 8: Mobile Portrait (390x844) Simulator Modal & Touch ---');
        const mobilePage = await browser.newPage();
        mobilePage.on('pageerror', err => {
            console.error(`  [Mobile Uncaught Page Error] ${err.toString()}`);
            failedCount++;
        });
        await mobilePage.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
        await mobilePage.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'networkidle0' });

        await mobilePage.evaluate(() => document.querySelector('.topic-card:nth-child(7) .topic-sim-chip').scrollIntoView({ block: 'center' }));
        await mobilePage.tap('.topic-card:nth-child(7) .topic-sim-chip');
        await mobilePage.waitForSelector('#simulator-modal.active #roadCanvas', { visible: true });

        const mobileModal = await mobilePage.evaluate(() => {
            const content = document.querySelector('#simulator-modal .reader-content').getBoundingClientRect();
            const canvas = document.getElementById('roadCanvas').getBoundingClientRect();
            return {
                contentWidth: Math.round(content.width),
                contentHeight: Math.round(content.height),
                canvasWidth: Math.round(canvas.width),
                canvasHeight: Math.round(canvas.height),
                docScrollWidth: document.documentElement.scrollWidth,
                navUnderModal: Number(window.getComputedStyle(document.getElementById('simulator-modal')).zIndex) > Number(window.getComputedStyle(document.querySelector('nav.tab-nav')).zIndex)
            };
        });
        assert(mobileModal.contentWidth === 390 && mobileModal.contentHeight === 844, `Simulator modal fills the mobile screen (${mobileModal.contentWidth}x${mobileModal.contentHeight})`);
        assert(mobileModal.canvasWidth >= 300 && mobileModal.canvasWidth <= 370, `Canvas scales to the mobile modal width (${mobileModal.canvasWidth}px)`);
        assert(Math.abs(mobileModal.canvasWidth - mobileModal.canvasHeight) < 2, 'Canvas keeps its 1:1 aspect ratio inside the mobile modal');
        assert(mobileModal.docScrollWidth <= 390, 'No horizontal overflow while the simulator modal is open on mobile');
        assert(mobileModal.navUnderModal, 'Simulator modal layers above the fixed bottom navigation bar');

        const scenarioGridColumns = await mobilePage.$eval('.scenario-tabs', el => window.getComputedStyle(el).gridTemplateColumns.split(' ').length);
        assert(scenarioGridColumns === 2, `Scenario tabs styled as 2-column grid on mobile (found ${scenarioGridColumns} columns)`);

        await mobilePage.tap('.scenario-btn[data-scenario="1"]');
        await mobilePage.evaluate(() => new Promise(r => setTimeout(r, 100)));
        await mobilePage.evaluate(() => document.getElementById('roadCanvas').scrollIntoView({ block: 'center' }));
        const canvasRect = await mobilePage.$eval('#roadCanvas', el => {
            const r = el.getBoundingClientRect();
            return { left: r.left, top: r.top, width: r.width, height: r.height };
        });
        // Vehicle A in the roundabout sits at x: 440, y: 350 on the 600x600 canvas
        await mobilePage.touchscreen.tap(canvasRect.left + (440 / 600) * canvasRect.width, canvasRect.top + (350 / 600) * canvasRect.height);
        await mobilePage.evaluate(() => new Promise(r => setTimeout(r, 200)));
        const mobileFeedback = await mobilePage.$eval('#canvas-feedback', el => el.innerText);
        assert(mobileFeedback.includes('¡Correcto!'), `Direct touch tap on vehicle A inside the modal gives success feedback: "${mobileFeedback.slice(0, 50)}"`);

        await mobilePage.tap('#close-simulator-modal');
        await mobilePage.evaluate(() => new Promise(r => setTimeout(r, 100)));
        assert(await mobilePage.$eval('#simulator-modal', el => !el.classList.contains('active')), '✕ closes the simulator modal on mobile');
        await mobilePage.close();

    } catch (err) {
        console.error('Fatal error during test execution:', err);
        failedCount++;
    } finally {
        await browser.close();
        server.close();
        console.log('\n====================================================');
        console.log(`TEST RESULTS: ${passedCount} PASSED | ${failedCount} FAILED`);
        console.log('====================================================\n');
        process.exit(failedCount > 0 ? 1 : 0);
    }
}

runTests();
