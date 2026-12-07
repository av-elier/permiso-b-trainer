const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const KB_PATH = path.join(ROOT_DIR, 'data', 'knowledge_base_complete.json');
const TEMA4_RULES_PATH = path.join(ROOT_DIR, 'data', 'tema_4_linguistic_rules.json');
const TEMA4_QUIZ_PATH = path.join(ROOT_DIR, 'data', 'tema_4_quiz.json');
const DATA_JS_PATH = path.join(ROOT_DIR, 'data.js');

console.log('Loading knowledge base and Tema 4 data...');
const kb = JSON.parse(fs.readFileSync(KB_PATH, 'utf-8'));
const tema4Rules = JSON.parse(fs.readFileSync(TEMA4_RULES_PATH, 'utf-8'));
const tema4Quiz = JSON.parse(fs.readFileSync(TEMA4_QUIZ_PATH, 'utf-8'));

// 1. Assign top-level keys
kb.tema_4_linguistic_rules = tema4Rules;
kb.tema_4_quiz = tema4Quiz;

// 2. Assign to topic 4 in topics array
const topic4 = kb.topics.find(t => t.id === 4);
if (!topic4) {
    console.error('Topic 4 not found in kb.topics!');
    process.exit(1);
}

topic4.linguistic_rules = tema4Rules;
topic4.linguistic_rules_count = tema4Rules.length;
topic4.quiz_bank = tema4Quiz;
topic4.quiz_bank_count = tema4Quiz.length;

console.log(`Topic 4 updated: ${topic4.linguistic_rules_count} rules, ${topic4.quiz_bank_count} quiz questions.`);

// 3. Save knowledge_base_complete.json
fs.writeFileSync(KB_PATH, JSON.stringify(kb, null, 2), 'utf-8');
console.log(`Saved ${KB_PATH} (${(fs.statSync(KB_PATH).size / 1024).toFixed(1)} KB)`);

// 4. Update data.js
const dataJsContent = `window.DGT_DATA = ${JSON.stringify(kb)};\n`;
fs.writeFileSync(DATA_JS_PATH, dataJsContent, 'utf-8');
console.log(`Saved ${DATA_JS_PATH} (${(fs.statSync(DATA_JS_PATH).size / 1024).toFixed(1)} KB)`);
console.log('Knowledge base & data.js synchronization completed successfully.');
