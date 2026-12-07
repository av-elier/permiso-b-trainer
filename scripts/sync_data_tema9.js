const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const KB_PATH = path.join(ROOT_DIR, 'data', 'knowledge_base_complete.json');
const TEMA9_RULES_PATH = path.join(ROOT_DIR, 'data', 'tema_9_linguistic_rules.json');
const TEMA9_QUIZ_PATH = path.join(ROOT_DIR, 'data', 'tema_9_quiz.json');
const DATA_JS_PATH = path.join(ROOT_DIR, 'data.js');

console.log('Loading knowledge base and Tema 9 data...');
const kb = JSON.parse(fs.readFileSync(KB_PATH, 'utf-8'));
const tema9Rules = JSON.parse(fs.readFileSync(TEMA9_RULES_PATH, 'utf-8'));
const tema9Quiz = JSON.parse(fs.readFileSync(TEMA9_QUIZ_PATH, 'utf-8'));

// 1. Assign top-level keys
kb.tema_9_linguistic_rules = tema9Rules;
kb.tema_9_quiz = tema9Quiz;

// 2. Assign to topic 9 in topics array
const topic9 = kb.topics.find(t => t.id === 9);
if (!topic9) {
    console.error('Topic 9 not found in kb.topics!');
    process.exit(1);
}

topic9.linguistic_rules = tema9Rules;
topic9.linguistic_rules_count = tema9Rules.length;
topic9.quiz_bank = tema9Quiz;
topic9.quiz_bank_count = tema9Quiz.length;

console.log(`Topic 9 updated: ${topic9.linguistic_rules_count} rules, ${topic9.quiz_bank_count} quiz questions.`);

// 3. Save knowledge_base_complete.json
fs.writeFileSync(KB_PATH, JSON.stringify(kb, null, 2), 'utf-8');
console.log(`Saved ${KB_PATH} (${(fs.statSync(KB_PATH).size / 1024).toFixed(1)} KB)`);

// 4. Update data.js
const dataJsContent = `window.DGT_DATA = ${JSON.stringify(kb)};\n`;
fs.writeFileSync(DATA_JS_PATH, dataJsContent, 'utf-8');
console.log(`Saved ${DATA_JS_PATH} (${(fs.statSync(DATA_JS_PATH).size / 1024).toFixed(1)} KB)`);
console.log('Knowledge base & data.js synchronization for Tema 9 completed successfully.');
