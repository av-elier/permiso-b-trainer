const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const KB_PATH = path.join(DATA_DIR, 'knowledge_base_complete.json');
const DATA_JS_PATH = path.join(ROOT_DIR, 'data.js');

console.log('Synchronizing all 14 topics (Tema 0..13) into knowledge_base_complete.json and data.js...');
const kb = JSON.parse(fs.readFileSync(KB_PATH, 'utf-8'));
// Bump whenever quiz options or correct_index change so telemetry exports distinguish bank revisions.
kb.version = '2.0';

let totalRules = 0;
let totalQuestions = 0;
let totalTraps = 0;

for (let t = 0; t <= 13; t++) {
  const rulesPath = path.join(DATA_DIR, `tema_${t}_linguistic_rules.json`);
  const quizPath = path.join(DATA_DIR, `tema_${t}_quiz.json`);

  const rules = JSON.parse(fs.readFileSync(rulesPath, 'utf-8'));
  const quiz = JSON.parse(fs.readFileSync(quizPath, 'utf-8'));

  kb[`tema_${t}_linguistic_rules`] = rules;
  kb[`tema_${t}_quiz`] = quiz;

  const topic = kb.topics.find(item => item.id === t);
  if (!topic) {
    console.error(`Topic ${t} not found in kb.topics!`);
    process.exit(1);
  }

  topic.linguistic_rules = rules;
  topic.linguistic_rules_count = rules.length;
  topic.quiz_bank = quiz;
  topic.quiz_bank_count = quiz.length;

  totalRules += rules.length;
  totalQuestions += quiz.length;
  totalTraps += quiz.filter(q => q.is_trap === true).length;
}

fs.writeFileSync(KB_PATH, JSON.stringify(kb, null, 2), 'utf-8');
console.log(`Saved ${KB_PATH} (${(fs.statSync(KB_PATH).size / 1024).toFixed(1)} KB)`);

const dataJsContent = `window.DGT_DATA = ${JSON.stringify(kb)};\n`;
fs.writeFileSync(DATA_JS_PATH, dataJsContent, 'utf-8');
console.log(`Saved ${DATA_JS_PATH} (${(fs.statSync(DATA_JS_PATH).size / 1024).toFixed(1)} KB)`);
console.log(`Synced 14 topics: ${totalRules} rules, ${totalQuestions} quiz questions, ${totalTraps} tagged DGT traps.`);
