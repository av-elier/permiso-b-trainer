const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const crypto = require('crypto');

const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const STATIC_ASSETS = [
    'app.css',
    'app.js',
    'canvas_simulator.js',
    'telemetry.js',
    'data.js',
    'favicon.ico',
    'favicon.svg'
];

console.log('🚀 Starting production build for DGT Permiso B Gamified...');

// 1. Verify existence of all required source assets
console.log('🔍 Verifying source assets...');
for (const file of ['index.html', ...STATIC_ASSETS]) {
    const filePath = path.join(ROOT_DIR, file);
    if (!fs.existsSync(filePath)) {
        console.error(`❌ Missing required file: ${file}`);
        process.exit(1);
    }
}
console.log('✓ All source assets verified.');

// 2. Prepare dist directory
if (fs.existsSync(DIST_DIR)) {
    fs.rmSync(DIST_DIR, { recursive: true, force: true });
}
fs.mkdirSync(DIST_DIR, { recursive: true });

// 3. Process static assets and calculate content hashes
const manifest = {
    buildTime: new Date().toISOString(),
    version: require('../package.json').version || '1.0.0',
    files: {}
};

console.log('\n📦 Copying and pre-compressing assets:');
console.log('----------------------------------------------------------------------');
console.log(
    'File'.padEnd(24) +
    'Original Size'.padEnd(16) +
    'Gzipped Size'.padEnd(16) +
    'Savings'
);
console.log('----------------------------------------------------------------------');

let totalRaw = 0;
let totalGz = 0;

const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

// Process static assets first
for (const file of STATIC_ASSETS) {
    const srcPath = path.join(ROOT_DIR, file);
    const destPath = path.join(DIST_DIR, file);
    const destGzPath = path.join(DIST_DIR, `${file}.gz`);

    const content = fs.readFileSync(srcPath);
    const rawSize = content.length;
    totalRaw += rawSize;

    fs.writeFileSync(destPath, content);

    const gzipped = zlib.gzipSync(content, { level: 9 });
    const gzSize = gzipped.length;
    totalGz += gzSize;
    fs.writeFileSync(destGzPath, gzipped);

    const hash = crypto.createHash('sha256').update(content).digest('hex').slice(0, 10);
    const savings = ((1 - gzSize / rawSize) * 100).toFixed(1) + '%';

    manifest.files[file] = {
        rawBytes: rawSize,
        gzipBytes: gzSize,
        hash: hash
    };

    console.log(
        file.padEnd(24) +
        formatSize(rawSize).padEnd(16) +
        formatSize(gzSize).padEnd(16) +
        savings
    );
}

// 4. Process index.html and inject dynamic content hashes to guarantee 100% cache-busting
let htmlContent = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');

for (const file of STATIC_ASSETS) {
    const hash = manifest.files[file].hash;
    const regex = new RegExp(`(href|src)="${file.replace('.', '\\.')}(?:\\?[^"]*)?"`, 'g');
    htmlContent = htmlContent.replace(regex, `$1="${file}?h=${hash}"`);
}

const htmlDestPath = path.join(DIST_DIR, 'index.html');
const htmlGzDestPath = path.join(DIST_DIR, 'index.html.gz');
const htmlRawBuffer = Buffer.from(htmlContent, 'utf8');
const htmlRawSize = htmlRawBuffer.length;
totalRaw += htmlRawSize;

fs.writeFileSync(htmlDestPath, htmlRawBuffer);

const htmlGzipped = zlib.gzipSync(htmlRawBuffer, { level: 9 });
const htmlGzSize = htmlGzipped.length;
totalGz += htmlGzSize;
fs.writeFileSync(htmlGzDestPath, htmlGzipped);

const htmlHash = crypto.createHash('sha256').update(htmlRawBuffer).digest('hex').slice(0, 10);
const htmlSavings = ((1 - htmlGzSize / htmlRawSize) * 100).toFixed(1) + '%';

manifest.files['index.html'] = {
    rawBytes: htmlRawSize,
    gzipBytes: htmlGzSize,
    hash: htmlHash
};

console.log(
    'index.html'.padEnd(24) +
    formatSize(htmlRawSize).padEnd(16) +
    formatSize(htmlGzSize).padEnd(16) +
    htmlSavings
);

console.log('----------------------------------------------------------------------');
console.log(
    'TOTAL'.padEnd(24) +
    `${(totalRaw / (1024 * 1024)).toFixed(2)} MB`.padEnd(16) +
    `${(totalGz / (1024 * 1024)).toFixed(2)} MB`.padEnd(16) +
    `${((1 - totalGz / totalRaw) * 100).toFixed(1)}% compression ratio`
);
console.log('----------------------------------------------------------------------');

// 5. Save build metadata
const manifestPath = path.join(DIST_DIR, 'build-info.json');
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf-8');

console.log(`\n✅ Production build completed successfully in: ${DIST_DIR}`);
