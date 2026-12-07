const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const KB_PATH = path.join(ROOT_DIR, 'data', 'knowledge_base_complete.json');
const TEMA6_RULES_PATH = path.join(ROOT_DIR, 'data', 'tema_6_linguistic_rules.json');
const TEMA6_QUIZ_PATH = path.join(ROOT_DIR, 'data', 'tema_6_quiz.json');
const DATA_JS_PATH = path.join(ROOT_DIR, 'data.js');

console.log('Loading knowledge base and Tema 6 data...');
const kb = JSON.parse(fs.readFileSync(KB_PATH, 'utf-8'));
const tema6Rules = JSON.parse(fs.readFileSync(TEMA6_RULES_PATH, 'utf-8'));
const tema6Quiz = JSON.parse(fs.readFileSync(TEMA6_QUIZ_PATH, 'utf-8'));

// 1. Assign top-level keys
kb.tema_6_linguistic_rules = tema6Rules;
kb.tema_6_quiz = tema6Quiz;

// 2. Assign to topic 6 in topics array
const topic6 = kb.topics.find(t => t.id === 6);
if (!topic6) {
    console.error('Topic 6 not found in kb.topics!');
    process.exit(1);
}

topic6.linguistic_rules = tema6Rules;
topic6.linguistic_rules_count = tema6Rules.length;
topic6.quiz_bank = tema6Quiz;
topic6.quiz_bank_count = tema6Quiz.length;

console.log(`Topic 6 updated: ${topic6.linguistic_rules_count} rules, ${topic6.quiz_bank_count} quiz questions.`);

// 3. Save knowledge_base_complete.json
fs.writeFileSync(KB_PATH, JSON.stringify(kb, null, 2), 'utf-8');
console.log(`Saved ${KB_PATH} (${(fs.statSync(KB_PATH).size / 1024).toFixed(1)} KB)`);

// 4. Update data.js
const dataJsContent = `window.DGT_DATA = ${JSON.stringify(kb)};\n`;
fs.writeFileSync(DATA_JS_PATH, dataJsContent, 'utf-8');
console.log(`Saved ${DATA_JS_PATH} (${(fs.statSync(DATA_JS_PATH).size / 1024).toFixed(1)} KB)`);
console.log('Knowledge base & data.js synchronization completed successfully.');
