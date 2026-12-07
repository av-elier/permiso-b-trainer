/**
 * verify_quiz_bank_quality.js
 * Quality-gate audit across all 532 DGT quiz questions (Tema 0..13) and data.js:
 * 1. Schema integrity: 3 non-empty options_es & options_ru, valid correct_index (0..2), explicit boolean is_trap
 * 2. Eliminates length-based guessing: longestIsCorrect <= 42%, avgCorrectToWrongLenRatio <= 1.15
 * 3. Balanced answer keys: each correct_index (0, 1, 2) within 28%..38% globally
 * 4. Authentic DGT trap coverage: 60..100 tagged traps total, >= 3 traps per topic
 * 5. Full 1:1 synchrony between data/tema_X_quiz.json, knowledge_base_complete.json, and data.js (window.DGT_DATA)
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('====================================================');
console.log('  VERIFYING DGT QUIZ BANK QUALITY & BIAS GATES      ');
console.log('====================================================\n');

const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const KB_PATH = path.join(DATA_DIR, 'knowledge_base_complete.json');
const DATA_JS_PATH = path.join(ROOT_DIR, 'data.js');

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

// Load window.DGT_DATA from data.js
const dataJsRaw = fs.readFileSync(DATA_JS_PATH, 'utf-8');
const sandbox = { window: {} };
vm.runInNewContext(dataJsRaw, sandbox);
const dgtData = sandbox.window.DGT_DATA;
assert(dgtData && Array.isArray(dgtData.topics) && dgtData.topics.length === 14, 'data.js exposes window.DGT_DATA with 14 topics');

const kb = JSON.parse(fs.readFileSync(KB_PATH, 'utf-8'));

function evaluateBank(label, topicBanks) {
  let total = 0;
  let schemaErrors = 0;
  let longestIsCorrect = 0;
  let shortestIsCorrect = 0;
  let sumCorrectLen = 0;
  let sumWrongLen = 0;
  let wrongCount = 0;
  let sumPerQRatio = 0;
  const idxCounts = [0, 0, 0];
  let totalTraps = 0;
  let minTrapsPerTopic = Infinity;
  const lowTrapTopics = [];

  for (let t = 0; t <= 13; t++) {
    const qs = topicBanks[t];
    if (!Array.isArray(qs) || qs.length !== 38) {
      schemaErrors++;
      continue;
    }
    let topicTraps = 0;
    for (const q of qs) {
      total++;
      const validEs = Array.isArray(q.options_es) && q.options_es.length === 3 && q.options_es.every(o => typeof o === 'string' && o.trim().length > 0);
      const validRu = Array.isArray(q.options_ru) && q.options_ru.length === 3 && q.options_ru.every(o => typeof o === 'string' && o.trim().length > 0);
      const validIdx = typeof q.correct_index === 'number' && Number.isInteger(q.correct_index) && q.correct_index >= 0 && q.correct_index <= 2;
      const validTrap = typeof q.is_trap === 'boolean';

      if (!validEs || !validRu || !validIdx || !validTrap) {
        schemaErrors++;
        continue;
      }

      const lens = q.options_es.map(o => o.length);
      const cLen = lens[q.correct_index];
      const maxLen = Math.max(...lens);
      const minLen = Math.min(...lens);

      if (cLen === maxLen) longestIsCorrect++;
      if (cLen === minLen) shortestIsCorrect++;
      idxCounts[q.correct_index]++;
      sumCorrectLen += cLen;

      let qWrongSum = 0;
      lens.forEach((l, i) => {
        if (i !== q.correct_index) {
          sumWrongLen += l;
          wrongCount++;
          qWrongSum += l;
        }
      });
      sumPerQRatio += cLen / (qWrongSum / 2);

      if (q.is_trap === true) {
        totalTraps++;
        topicTraps++;
      }
    }
    if (topicTraps < minTrapsPerTopic) minTrapsPerTopic = topicTraps;
    if (topicTraps < 3) lowTrapTopics.push(`Tema ${t} (${topicTraps})`);
  }

  const longestPct = (100 * longestIsCorrect) / total;
  const shortestPct = (100 * shortestIsCorrect) / total;
  const globalRatio = (sumCorrectLen / total) / (sumWrongLen / wrongCount);
  const perQRatio = sumPerQRatio / total;
  const idxPcts = idxCounts.map(c => (100 * c) / total);

  console.log(`\n--- ${label} (${total} questions) ---`);
  assert(total === 532, `${label}: total question count is 532 (found ${total})`);
  assert(schemaErrors === 0, `${label}: zero schema errors across 532 questions (errors=${schemaErrors})`);
  assert(longestPct <= 42.0, `${label}: longestIsCorrect <= 42% (actual: ${longestIsCorrect}/${total} = ${longestPct.toFixed(1)}%)`);
  assert(shortestPct >= 20.0, `${label}: shortestIsCorrect >= 20% (actual: ${shortestIsCorrect}/${total} = ${shortestPct.toFixed(1)}%)`);
  assert(globalRatio >= 0.90 && globalRatio <= 1.15, `${label}: global correct/wrong length ratio within 0.90..1.15 (actual: ${globalRatio.toFixed(2)})`);
  assert(perQRatio >= 0.90 && perQRatio <= 1.15, `${label}: mean per-question length ratio within 0.90..1.15 (actual: ${perQRatio.toFixed(2)})`);
  assert(
    idxPcts.every(p => p >= 28.0 && p <= 38.0),
    `${label}: correct_index distribution each in 28%..38% (A=${idxCounts[0]} [${idxPcts[0].toFixed(1)}%], B=${idxCounts[1]} [${idxPcts[1].toFixed(1)}%], C=${idxCounts[2]} [${idxPcts[2].toFixed(1)}%])`
  );
  assert(totalTraps >= 60 && totalTraps <= 100, `${label}: is_trap===true count within 60..100 (actual: ${totalTraps})`);
  assert(lowTrapTopics.length === 0, `${label}: every topic has >= 3 traps (min=${minTrapsPerTopic}, violations=${lowTrapTopics.join(', ') || 'none'})`);
}

// 1. Evaluate source JSON files
const jsonBanks = [];
for (let t = 0; t <= 13; t++) {
  jsonBanks.push(JSON.parse(fs.readFileSync(path.join(DATA_DIR, `tema_${t}_quiz.json`), 'utf-8')));
}
evaluateBank('Source tema_0..13_quiz.json', jsonBanks);

// 2. Evaluate data.js top-level tema_X_quiz AND topics[].quiz_bank
const dataJsTopBanks = [];
const dataJsTopicBanks = [];
for (let t = 0; t <= 13; t++) {
  dataJsTopBanks.push(dgtData[`tema_${t}_quiz`]);
  const topic = dgtData.topics.find(item => item.id === t);
  dataJsTopicBanks.push(topic ? topic.quiz_bank : null);
}
evaluateBank('data.js window.DGT_DATA.tema_X_quiz', dataJsTopBanks);
evaluateBank('data.js window.DGT_DATA.topics[].quiz_bank', dataJsTopicBanks);

// 3. Verify strict 1:1 sync between tema_X_quiz.json, knowledge_base_complete.json, and data.js
console.log('\n--- Bundle Synchrony Verification ---');
let syncMismatches = 0;
for (let t = 0; t <= 13; t++) {
  const src = JSON.stringify(jsonBanks[t]);
  const kbTop = JSON.stringify(kb[`tema_${t}_quiz`]);
  const kbTopic = JSON.stringify((kb.topics.find(item => item.id === t) || {}).quiz_bank);
  const jsTop = JSON.stringify(dataJsTopBanks[t]);
  const jsTopic = JSON.stringify(dataJsTopicBanks[t]);
  if (src !== kbTop || src !== kbTopic || src !== jsTop || src !== jsTopic) {
    console.error(`  ✗ Sync mismatch detected in Tema ${t}`);
    syncMismatches++;
  }
}
assert(syncMismatches === 0, `All 14 topics are 100% synchronized across tema_X_quiz.json, knowledge_base_complete.json, and data.js (mismatches=${syncMismatches})`);

console.log('\n====================================================');
console.log(`QUIZ BANK QUALITY GATES: ${passedCount} PASSED | ${failedCount} FAILED`);
console.log('====================================================\n');

process.exit(failedCount > 0 ? 1 : 0);
