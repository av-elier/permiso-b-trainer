const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const PORT = 8122;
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

    return new Promise((resolve) => {
        const server = http.createServer((req, res) => {
            let reqPath = decodeURI(req.url.split('?')[0]);
            if (reqPath === '/') reqPath = '/index.html';
            const filePath = path.join(ROOT_DIR, reqPath);

            if (fs.existsSync(filePath)) {
                const ext = path.extname(filePath).toLowerCase();
                const contentType = mimeTypes[ext] || 'application/octet-stream';
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(fs.readFileSync(filePath));
            } else {
                res.writeHead(404);
                res.end('Not found');
            }
        });

        server.listen(PORT, () => {
            console.log(`[Gamification Test Server] running at http://localhost:${PORT}`);
            resolve(server);
        });
    });
}

async function runGamificationE2ETest() {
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

        console.log(`Navigating to http://localhost:${PORT}/index.html ...`);
        await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'domcontentloaded' });

        // Clean slate in localStorage for clean initial verification
        await page.evaluate(() => {
            localStorage.removeItem('dgt_user_profile_v1');
            location.reload();
        });
        await page.waitForNavigation({ waitUntil: 'domcontentloaded' });

        // 1. Initial Profile Verification
        console.log('1. Checking Initial Header Profile Stats...');
        await page.waitForSelector('#header-level-badge', { timeout: 3000 });
        const initBadge = await page.$eval('#header-level-badge', el => el.innerText.trim());
        const initTitle = await page.$eval('#header-level-title', el => el.innerText.trim());
        const initXp = await page.$eval('#header-xp', el => el.innerText.trim());
        const initBarWidth = await page.$eval('#header-xp-bar-fill', el => el.style.width);

        console.log(`  Initial stats: ${initBadge} | ${initTitle} | ${initXp} | Progress: ${initBarWidth}`);
        if (initBadge !== 'Nivel 1') throw new Error(`Expected 'Nivel 1', got '${initBadge}'`);
        if (!initTitle.includes('Novato')) throw new Error(`Expected title with 'Novato', got '${initTitle}'`);
        if (initXp !== '120 XP') throw new Error(`Expected '120 XP', got '${initXp}'`);
        if (initBarWidth !== '80%') throw new Error(`Expected 80% progress bar (120/150), got '${initBarWidth}'`);
        console.log('  ✓ Initial level, XP and progress bar verified!');

        // 1b. Lean header: Nivel + XP, streak and the statistics button, without decorative hearts
        const leanHeader = await page.evaluate(() => {
            const telemetryBtn = document.getElementById('btn-open-telemetry-modal');
            return {
                hearts: Boolean(document.getElementById('header-hearts')) || Boolean(document.querySelector('.stat-item-hearts')),
                level: document.getElementById('header-level-badge').innerText.trim(),
                xp: document.getElementById('header-xp').innerText.trim(),
                streak: document.getElementById('header-streak').innerText.trim(),
                telemetryBtn: Boolean(telemetryBtn),
                telemetryBtnInHeader: telemetryBtn ? telemetryBtn.closest('header') !== null : false
            };
        });
        if (leanHeader.hearts) throw new Error('Header must not show the decorative hearts counter anymore');
        if (leanHeader.level !== 'Nivel 1' || leanHeader.xp !== '120 XP' || !leanHeader.streak.includes('días')) {
            throw new Error(`Header level, XP or streak is broken: ${JSON.stringify(leanHeader)}`);
        }
        if (!leanHeader.telemetryBtn || !leanHeader.telemetryBtnInHeader) throw new Error('Header must carry the 📊 statistics button (#btn-open-telemetry-modal)');
        console.log('  ✓ Lean header verified: no hearts, level + XP + streak intact, 📊 button present.');

        // 2. Open Reader and answer 6 micro-quizzes to hit 150 XP and trigger Level Up!
        console.log('2. Earning XP via Inline Topic Micro-Quizzes to trigger Level-Up...');
        // Open Tema 0 reader
        const cardReadBtn = await page.$('.topic-card:first-child .topic-footer-read-btn');
        if (!cardReadBtn) throw new Error('Could not find read button for Tema 0');
        await cardReadBtn.click();
        await page.waitForSelector('#reader-modal.active', { timeout: 4000 });

        // Answer 6 inline quizzes
        const stmtCards = await page.$$('.stmt-card');
        console.log(`  Found ${stmtCards.length} statement cards in Tema 0 reader`);

        const delay = ms => new Promise(r => setTimeout(r, ms));
        for (let i = 0; i < 6; i++) {
            const card = stmtCards[i];
            const toggle = await card.$('.siq-toggle-btn');
            await toggle.click();
            await delay(100);

            const optButtons = await card.$$('.siq-opt-btn');
            const correctOptIdx = await card.$eval('.siq-opt-btn', btn => parseInt(btn.dataset.correctIdx, 10));
            await optButtons[correctOptIdx].click();
            await delay(150);
        }

        // 3. Verify Level-Up Celebration Modal
        console.log('3. Checking Level-Up Celebration Modal...');
        await page.waitForSelector('#level-up-modal.active', { timeout: 3000 });
        const modalBadge = await page.$eval('#level-up-badge', el => el.innerText.trim());
        const modalTitle = await page.$eval('#level-up-title', el => el.innerText.trim());
        const modalXp = await page.$eval('#level-up-xp', el => el.innerText.trim());

        console.log(`  Celebration: ${modalBadge} | ${modalTitle} | Total: ${modalXp}`);
        if (modalBadge !== 'NIVEL 2') throw new Error(`Expected 'NIVEL 2', got '${modalBadge}'`);
        if (modalTitle !== 'Alumno Práctico') throw new Error(`Expected 'Alumno Práctico', got '${modalTitle}'`);
        if (modalXp !== '150 XP') throw new Error(`Expected '150 XP', got '${modalXp}'`);
        console.log('  ✓ Level-Up modal activated with correct badges and titles!');

        // Close celebration modal
        const closeCelebrationBtn = await page.$('#btn-close-level-up');
        await closeCelebrationBtn.click();
        await page.waitForSelector('#level-up-modal:not(.active)', { timeout: 2000 });
        console.log('  ✓ Celebration modal dismissed smoothly');

        // Check header stats after level up
        const lvl2Badge = await page.$eval('#header-level-badge', el => el.innerText.trim());
        const lvl2Title = await page.$eval('#header-level-title', el => el.innerText.trim());
        const lvl2Xp = await page.$eval('#header-xp', el => el.innerText.trim());
        const lvl2BarWidth = await page.$eval('#header-xp-bar-fill', el => el.style.width);

        console.log(`  Updated header: ${lvl2Badge} | ${lvl2Title} | ${lvl2Xp} | Bar: ${lvl2BarWidth}`);
        if (lvl2Badge !== 'Nivel 2') throw new Error(`Expected 'Nivel 2', got '${lvl2Badge}'`);
        if (!lvl2Title.includes('Alumno Práctico')) throw new Error(`Expected 'Alumno Práctico' in title, got '${lvl2Title}'`);
        if (lvl2Xp !== '150 XP') throw new Error(`Expected '150 XP', got '${lvl2Xp}'`);
        if (lvl2BarWidth !== '0%') throw new Error(`Expected 0% at exact start of Level 2 (150/350), got '${lvl2BarWidth}'`);
        console.log('  ✓ Header stats accurately updated to Level 2!');

        // 4. Persistence Test Across Full Browser Refresh
        console.log('4. Testing Persistence Across Page Reload...');
        await page.reload({ waitUntil: 'domcontentloaded' });

        await page.waitForSelector('#header-level-badge', { timeout: 3000 });
        const reloadedBadge = await page.$eval('#header-level-badge', el => el.innerText.trim());
        const reloadedTitle = await page.$eval('#header-level-title', el => el.innerText.trim());
        const reloadedXp = await page.$eval('#header-xp', el => el.innerText.trim());
        const reloadedBarWidth = await page.$eval('#header-xp-bar-fill', el => el.style.width);

        console.log(`  Reloaded stats: ${reloadedBadge} | ${reloadedTitle} | ${reloadedXp} | Bar: ${reloadedBarWidth}`);
        if (reloadedBadge !== 'Nivel 2') throw new Error(`Expected 'Nivel 2' after reload, got '${reloadedBadge}'`);
        if (!reloadedTitle.includes('Alumno Práctico')) throw new Error(`Expected 'Alumno Práctico' after reload, got '${reloadedTitle}'`);
        if (reloadedXp !== '150 XP') throw new Error(`Expected '150 XP' after reload, got '${reloadedXp}'`);

        const persistedStorage = await page.evaluate(() => {
            return JSON.parse(localStorage.getItem('dgt_user_profile_v1'));
        });
        console.log('  Persisted profile in localStorage:', JSON.stringify(persistedStorage));
        if (!persistedStorage || persistedStorage.xp !== 150) {
            throw new Error(`localStorage profile does not contain xp: 150! Found: ${JSON.stringify(persistedStorage)}`);
        }
        if (!Array.isArray(persistedStorage.awardedInlineQuizIds) || persistedStorage.awardedInlineQuizIds.length !== 6) {
            throw new Error(`Expected 6 awarded inline quiz IDs, got ${persistedStorage.awardedInlineQuizIds.length}`);
        }
        console.log('  ✓ Full persistence confirmed: Level 2, 150 XP, and 6 awarded quiz IDs preserved perfectly across reloads!');

        console.log('\n======================================================');
        console.log('🎉 ALL GAMIFICATION & PERSISTENCE TESTS PASSED!');
        console.log('======================================================\n');
    } finally {
        if (browser) await browser.close();
        server.close();
    }
}

runGamificationE2ETest().catch(err => {
    console.error('❌ Gamification test failed:', err);
    process.exit(1);
});
