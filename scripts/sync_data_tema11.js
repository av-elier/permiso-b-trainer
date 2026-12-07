const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const KB_PATH = path.join(ROOT_DIR, 'data', 'knowledge_base_complete.json');
const TEMA11_RULES_PATH = path.join(ROOT_DIR, 'data', 'tema_11_linguistic_rules.json');
const TEMA11_QUIZ_PATH = path.join(ROOT_DIR, 'data', 'tema_11_quiz.json');
const DATA_JS_PATH = path.join(ROOT_DIR, 'data.js');

console.log('Loading knowledge base and Tema 11 data...');
const kb = JSON.parse(fs.readFileSync(KB_PATH, 'utf-8'));
const tema11Rules = JSON.parse(fs.readFileSync(TEMA11_RULES_PATH, 'utf-8'));
const tema11Quiz = JSON.parse(fs.readFileSync(TEMA11_QUIZ_PATH, 'utf-8'));

// 1. Assign top-level keys
kb.tema_11_linguistic_rules = tema11Rules;
kb.tema_11_quiz = tema11Quiz;

// 2. Assign to topic 11 in topics array
const topic11 = kb.topics.find(t => t.id === 11);
if (!topic11) {
    console.error('Topic 11 not found in kb.topics!');
    process.exit(1);
}

topic11.linguistic_rules = tema11Rules;
topic11.linguistic_rules_count = tema11Rules.length;
topic11.quiz_bank = tema11Quiz;
topic11.quiz_bank_count = tema11Quiz.length;

console.log(`Topic 11 updated: ${topic11.linguistic_rules_count} rules, ${topic11.quiz_bank_count} quiz questions.`);

// 3. Save knowledge_base_complete.json
fs.writeFileSync(KB_PATH, JSON.stringify(kb, null, 2), 'utf-8');
console.log(`Saved ${KB_PATH} (${(fs.statSync(KB_PATH).size / 1024).toFixed(1)} KB)`);

// 4. Update data.js
const dataJsContent = `window.DGT_DATA = ${JSON.stringify(kb)};\n`;
fs.writeFileSync(DATA_JS_PATH, dataJsContent, 'utf-8');
console.log(`Saved ${DATA_JS_PATH} (${(fs.statSync(DATA_JS_PATH).size / 1024).toFixed(1)} KB)`);
console.log('Knowledge base & data.js synchronization for Tema 11 completed successfully.');
