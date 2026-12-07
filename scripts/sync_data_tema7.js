const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const KB_PATH = path.join(ROOT_DIR, 'data', 'knowledge_base_complete.json');
const TEMA7_RULES_PATH = path.join(ROOT_DIR, 'data', 'tema_7_linguistic_rules.json');
const TEMA7_QUIZ_PATH = path.join(ROOT_DIR, 'data', 'tema_7_quiz.json');
const DATA_JS_PATH = path.join(ROOT_DIR, 'data.js');

console.log('Loading knowledge base and Tema 7 data...');
const kb = JSON.parse(fs.readFileSync(KB_PATH, 'utf-8'));
const tema7Rules = JSON.parse(fs.readFileSync(TEMA7_RULES_PATH, 'utf-8'));
const tema7Quiz = JSON.parse(fs.readFileSync(TEMA7_QUIZ_PATH, 'utf-8'));

// 1. Assign top-level keys
kb.tema_7_linguistic_rules = tema7Rules;
kb.tema_7_quiz = tema7Quiz;

// 2. Assign to topic 7 in topics array
const topic7 = kb.topics.find(t => t.id === 7);
if (!topic7) {
    console.error('Topic 7 not found in kb.topics!');
    process.exit(1);
}

topic7.linguistic_rules = tema7Rules;
topic7.linguistic_rules_count = tema7Rules.length;
topic7.quiz_bank = tema7Quiz;
topic7.quiz_bank_count = tema7Quiz.length;

console.log(`Topic 7 updated: ${topic7.linguistic_rules_count} rules, ${topic7.quiz_bank_count} quiz questions.`);

// 3. Save knowledge_base_complete.json
fs.writeFileSync(KB_PATH, JSON.stringify(kb, null, 2), 'utf-8');
console.log(`Saved ${KB_PATH} (${(fs.statSync(KB_PATH).size / 1024).toFixed(1)} KB)`);

// 4. Update data.js
const dataJsContent = `window.DGT_DATA = ${JSON.stringify(kb)};\n`;
fs.writeFileSync(DATA_JS_PATH, dataJsContent, 'utf-8');
console.log(`Saved ${DATA_JS_PATH} (${(fs.statSync(DATA_JS_PATH).size / 1024).toFixed(1)} KB)`);
console.log('Knowledge base & data.js synchronization completed successfully.');
