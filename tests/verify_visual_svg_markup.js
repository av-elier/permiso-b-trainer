/**
 * verify_visual_svg_markup.js
 * Markup gate for the offline DGT sign / road-diagram visuals embedded in the quiz bank. It checks
 * the SVG markup only; whether a scene is drawn correctly is covered by
 * verify_visual_scene_geometry.js (scene rules) and by the mandatory visual review (AGENTS.md).
 * 1. Coverage: >= 38 questions carry a visual (>= 25 in Tema 9, >= 6 in Tema 6, >= 6 in Tema 4).
 * 2. Every `img` is an offline SVG data URI that decodes to a well-formed <svg> document
 *    with zero external URLs, zero Cyrillic text and only allow-listed authentic pictogram text.
 * 3. `window.DGT_DATA` in data.js matches data/tema_X_quiz.json and knowledge_base_complete.json
 *    1:1 on `img` for every question of every topic.
 * 4. Browser (file://): every visual renders in the real quiz UI with complete === true and
 *    naturalWidth > 0, at desktop width and at 390px without horizontal overflow.
 *
 * Regenerate visuals with: node scripts/add_dgt_visual_signs.js && node scripts/sync_all_topics.js
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { pathToFileURL } = require('url');

console.log('====================================================');
console.log('  VERIFYING VISUAL SVG MARKUP (DATA URIs, NO GEOMETRY CHECK)');
console.log('====================================================\n');

const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const KB_PATH = path.join(DATA_DIR, 'knowledge_base_complete.json');
const DATA_JS_PATH = path.join(ROOT_DIR, 'data.js');

const MIN_TOTAL = 38;
const MIN_PER_TOPIC = { 9: 25, 6: 6, 4: 6 };
// The only text allowed inside a visual: authentic pictogram content of the DGT sign itself.
const ALLOWED_TEXT = new Set(['STOP', '50', '5,5 t', '4 km', '1-15', 'BUS']);
const SVG_NS_DECL = /xmlns=(?:'http:\/\/www\.w3\.org\/2000\/svg'|\"http:\/\/www\.w3\.org\/2000\/svg\")/g;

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

// ---------------------------------------------------------------- decode & validate

function decodeDataUri(uri) {
    const m = /^data:image\/svg\+xml(?:;[^,]*)?,(.+)$/s.exec(uri);
    if (!m) return null;
    try {
        return m[0].includes(';base64') ? Buffer.from(m[1], 'base64').toString('utf8') : decodeURIComponent(m[1]);
    } catch (e) {
        return null;
    }
}

// Tolerant XML well-formedness check: balanced tags (LIFO), no stray angle brackets outside tags.
function isWellFormedXml(svg) {
    const tagRe = /<(\/?)([a-zA-Z][\w:.-]*)((?:\s+[a-zA-Z_:][\w:.-]*(?:=(?:'[^']*'|"[^"]*"))?)*)\s*(\/?)>/g;
    const stack = [];
    let match;
    let consumed = 0;
    while ((match = tagRe.exec(svg)) !== null) {
        consumed += match[0].length;
        const [, closing, name, , selfClosing] = match;
        if (closing) {
            if (stack.pop() !== name) return false;
        } else if (!selfClosing) {
            stack.push(name);
        }
    }
    if (stack.length !== 0) return false;
    const textOutsideTags = svg.replace(tagRe, '');
    return !/[<>]/.test(textOutsideTags);
}

function validateVisual(uri, id, errors) {
    const fail = (reason) => errors.push(`${id}: ${reason}`);
    if (typeof uri !== 'string' || !uri.startsWith('data:image/svg+xml')) return fail('img is not an SVG data URI');
    const svg = decodeDataUri(uri);
    if (svg === null) return fail('data URI does not decode');
    if (!/^<svg[\s>]/.test(svg) || !/<\/svg>$/.test(svg)) return fail('decoded payload is not a single <svg>...</svg> document');
    if (!isWellFormedXml(svg)) return fail('SVG markup is not well-formed');
    if (!/\sviewBox='[^']+'/.test(svg) || !/\swidth='\d+'/.test(svg) || !/\sheight='\d+'/.test(svg)) return fail('SVG root lacks viewBox/width/height');
    if (!SVG_NS_DECL.test(svg)) return fail('SVG root lacks the SVG namespace declaration');
    const withoutNs = svg.replace(SVG_NS_DECL, '');
    if (/https?:\/\//i.test(withoutNs) || /\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(withoutNs)) return fail('contains an external URL');
    if (/\bhref=|<script\b|<image\b|<foreignObject\b|url\(|@import|<iframe\b/i.test(svg)) return fail('references an external resource or script');
    if (/[\u0400-\u04ff]/.test(svg)) return fail('contains Cyrillic (Russian) text');
    const texts = [...svg.matchAll(/<text\b[^>]*>([^<]*)<\/text>/g)].map((m) => m[1].trim());
    texts.forEach((t) => { if (!ALLOWED_TEXT.has(t)) fail(`contains non pictogram text label "${t}"`); });
}

// ---------------------------------------------------------------- 1-3. static gates

const kb = JSON.parse(fs.readFileSync(KB_PATH, 'utf-8'));
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(DATA_JS_PATH, 'utf-8'), sandbox);
const dgtData = sandbox.window.DGT_DATA;

const counts = {};
const errors = [];
let total = 0;
let syncMismatches = 0;
let maxBytes = 0;

for (let t = 0; t <= 13; t++) {
    const src = JSON.parse(fs.readFileSync(path.join(DATA_DIR, `tema_${t}_quiz.json`), 'utf-8'));
    const kbTop = kb[`tema_${t}_quiz`];
    const kbTopic = (kb.topics.find((item) => item.id === t) || {}).quiz_bank;
    const jsTop = dgtData[`tema_${t}_quiz`];
    const jsTopic = (dgtData.topics.find((item) => item.id === t) || {}).quiz_bank;
    const banks = [kbTop, kbTopic, jsTop, jsTopic];

    counts[t] = 0;
    src.forEach((q, i) => {
        if (q.img) {
            counts[t]++;
            total++;
            maxBytes = Math.max(maxBytes, q.img.length);
            validateVisual(q.img, q.id, errors);
        }
        banks.forEach((bank) => {
            if (!bank || !bank[i] || bank[i].id !== q.id || (bank[i].img || null) !== (q.img || null)) syncMismatches++;
        });
    });
}

console.log('--- Coverage ---');
const perTopic = Object.entries(MIN_PER_TOPIC).map(([t, min]) => `Tema ${t}: ${counts[t]}/${min}`);
console.log(`  Visuals per topic: Tema 9 = ${counts[9]}, Tema 6 = ${counts[6]}, Tema 4 = ${counts[4]}, others = ${total - counts[9] - counts[6] - counts[4]}`);
assert(total >= MIN_TOTAL, `at least ${MIN_TOTAL} questions carry a visual (found ${total})`);
Object.entries(MIN_PER_TOPIC).forEach(([t, min]) => {
    assert(counts[t] >= min, `Tema ${t} has at least ${min} visuals (found ${counts[t]})`);
});

console.log('\n--- Offline SVG integrity ---');
assert(errors.length === 0, `every img is a valid offline SVG data URI (errors=${errors.length})`);
errors.slice(0, 10).forEach((e) => console.error(`      ${e}`));
assert(total > 0 && maxBytes <= 4096, `every data URI stays lightweight, <= 4 KB (largest ${maxBytes} bytes)`);

console.log('\n--- Bundle Synchrony (img) ---');
assert(syncMismatches === 0, `data.js and knowledge_base_complete.json match tema_X_quiz.json 1:1 on img across all 14 topics (mismatches=${syncMismatches})`);

// ---------------------------------------------------------------- 4. browser check under file://

function findChrome() {
    const candidates = [
        process.env.CHROME_PATH,
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        path.join(process.env.LOCALAPPDATA || '', 'Google', 'Chrome', 'Application', 'chrome.exe'),
        '/usr/bin/google-chrome',
        '/usr/bin/chromium',
        '/usr/bin/chromium-browser',
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
    ].filter(Boolean);
    return candidates.find((p) => fs.existsSync(p)) || null;
}

// Question index -> img for every topic, straight from the source of truth.
function visualIndexByTopic() {
    const map = {};
    for (const t of Object.keys(MIN_PER_TOPIC)) {
        map[t] = JSON.parse(fs.readFileSync(path.join(DATA_DIR, `tema_${t}_quiz.json`), 'utf-8'))
            .map((q, i) => (q.img ? { index: i, img: q.img } : null))
            .filter(Boolean);
    }
    return map;
}

async function runBrowserCheck() {
    console.log('\n--- Browser rendering under file:// ---');
    const chromePath = findChrome();
    if (!chromePath) {
        assert(false, 'Google Chrome not found; set CHROME_PATH to run the mandatory file:// rendering check.');
        return;
    }
    let puppeteer;
    try {
        puppeteer = require('puppeteer-core');
    } catch (e) {
        assert(false, 'puppeteer-core is not installed (run npm install) — cannot verify file:// rendering.');
        return;
    }

    let browser = null;
    try {
        browser = await puppeteer.launch({ executablePath: chromePath, headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
        let page = await browser.newPage();
        await page.setViewport({ width: 1280, height: 900 });
        await page.goto(pathToFileURL(path.join(ROOT_DIR, 'index.html')).href, { waitUntil: 'domcontentloaded' });
        await page.waitForFunction(() => typeof window.startTopicQuiz === 'function' && !!document.querySelector('.tab-content.active'), { timeout: 10000 });
        const isFileProtocol = await page.evaluate(() => location.protocol === 'file:');
        assert(isFileProtocol, 'app loaded from file:// (no HTTP server)');

        const visuals = visualIndexByTopic();
        const expectedTotal = Object.values(visuals).reduce((sum, list) => sum + list.length, 0);
        let rendered = 0;
        let mismatches = 0;

        for (const t of Object.keys(visuals)) {
            await page.evaluate((topicId) => window.startTopicQuiz(topicId), Number(t));
            await page.waitForSelector('.q-dot-btn', { timeout: 5000 });
            for (const { index, img } of visuals[t]) {
                const result = await page.evaluate(async (i) => {
                    const dot = document.querySelector(`.q-dot-btn[data-goto-index="${i}"]`);
                    if (!dot) return { ok: false, reason: 'missing navigation dot' };
                    dot.click();
                    const el = document.querySelector('.quiz-img-container img');
                    if (!el) return { ok: false, reason: 'no <img> rendered' };
                    try { await el.decode(); } catch (e) { /* reported through complete/naturalWidth */ }
                    return { ok: true, src: el.getAttribute('src'), complete: el.complete, naturalWidth: el.naturalWidth };
                }, index);
                if (!result.ok) { mismatches++; console.error(`      Tema ${t} question ${index + 1}: ${result.reason}`); continue; }
                if (result.src !== img) { mismatches++; console.error(`      Tema ${t} question ${index + 1}: rendered src differs from data/tema_${t}_quiz.json`); continue; }
                if (result.complete !== true || !(result.naturalWidth > 0)) { mismatches++; console.error(`      Tema ${t} question ${index + 1}: image did not decode (complete=${result.complete}, naturalWidth=${result.naturalWidth})`); continue; }
                if (!result.src.startsWith('data:image/svg+xml')) { mismatches++; console.error(`      Tema ${t} question ${index + 1}: src is not an SVG data URI`); continue; }
                rendered++;
            }
        }
        assert(expectedTotal > 0 && rendered === expectedTotal && mismatches === 0,
            `all ${expectedTotal} visuals render in the quiz UI under file:// with complete === true and naturalWidth > 0 (rendered ${rendered}, mismatches ${mismatches})`);

        // Layout: every Tema 9 visual must fit its card without horizontal overflow, on desktop and on a 390px phone.
        // The phone session uses a page whose viewport is set before the app loads (as on a real device):
        // switching the mobile emulation of a live page recreates its JS context and reloads the app.
        const overflowIssues = async () => {
            const issues = [];
            await page.evaluate(() => window.startTopicQuiz(9));
            await page.waitForSelector('.q-dot-btn', { timeout: 5000 });
            for (const { index } of visuals[9]) {
                const issue = await page.evaluate(async (i) => {
                    const dot = document.querySelector(`.q-dot-btn[data-goto-index="${i}"]`);
                    if (!dot) return 'missing navigation dot';
                    dot.click();
                    const el = document.querySelector('.quiz-img-container img');
                    if (!el) return 'no <img> rendered';
                    try { await el.decode(); } catch (e) { /* reported through the size check */ }
                    const box = el.parentElement.getBoundingClientRect();
                    const img = el.getBoundingClientRect();
                    const vw = document.documentElement.clientWidth;
                    const fits = box.left >= -1 && box.right <= vw + 1 && img.width > 0 && img.height > 0 && img.right <= box.right + 1 && img.left >= box.left - 1;
                    return fits ? null : `container ${Math.round(box.left)}..${Math.round(box.right)}px, image ${Math.round(img.width)}x${Math.round(img.height)}px, viewport ${vw}px`;
                }, index);
                if (issue) issues.push(`question ${index + 1}: ${issue}`);
            }
            return issues;
        };

        const desktopIssues = await overflowIssues();
        assert(desktopIssues.length === 0, `all ${visuals[9].length} Tema 9 visuals fit their card at 1280px desktop width (issues ${desktopIssues.length})`);
        desktopIssues.slice(0, 5).forEach((i) => console.error(`      ${i}`));
        await page.close();

        const phone = await browser.newPage();
        await phone.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
        await phone.goto(pathToFileURL(path.join(ROOT_DIR, 'index.html')).href, { waitUntil: 'domcontentloaded' });
        await phone.waitForFunction(() => typeof window.startTopicQuiz === 'function', { timeout: 10000 });
        const phoneWidth = await phone.evaluate(() => document.documentElement.clientWidth);
        assert(phoneWidth === 390, `phone session viewport is 390px wide (got ${phoneWidth}px)`);
        page = phone;
        const phoneIssues = await overflowIssues();
        assert(phoneIssues.length === 0, `all ${visuals[9].length} Tema 9 visuals fit their card at 390px mobile width without horizontal overflow (issues ${phoneIssues.length})`);
        phoneIssues.slice(0, 5).forEach((i) => console.error(`      ${i}`));
    } catch (err) {
        console.error('  Browser check error:', err.message);
        failedCount++;
    } finally {
        if (browser) await browser.close();
    }
}

(async () => {
    await runBrowserCheck();

    console.log('\n====================================================');
    console.log(`VISUAL SIGNS: ${passedCount} PASSED | ${failedCount} FAILED`);
    console.log('====================================================\n');
    process.exit(failedCount > 0 ? 1 : 0);
})();
