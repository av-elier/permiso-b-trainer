const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const KB_PATH = path.join(ROOT_DIR, 'data', 'knowledge_base_complete.json');
const TEMA10_RULES_PATH = path.join(ROOT_DIR, 'data', 'tema_10_linguistic_rules.json');
const TEMA10_QUIZ_PATH = path.join(ROOT_DIR, 'data', 'tema_10_quiz.json');
const DATA_JS_PATH = path.join(ROOT_DIR, 'data.js');

console.log('Loading knowledge base and Tema 10 data...');
const kb = JSON.parse(fs.readFileSync(KB_PATH, 'utf-8'));
const tema10Rules = JSON.parse(fs.readFileSync(TEMA10_RULES_PATH, 'utf-8'));
const tema10Quiz = JSON.parse(fs.readFileSync(TEMA10_QUIZ_PATH, 'utf-8'));

// 1. Assign top-level keys
kb.tema_10_linguistic_rules = tema10Rules;
kb.tema_10_quiz = tema10Quiz;

// 2. Assign to topic 10 in topics array
const topic10 = kb.topics.find(t => t.id === 10);
if (!topic10) {
    console.error('Topic 10 not found in kb.topics!');
    process.exit(1);
}

topic10.linguistic_rules = tema10Rules;
topic10.linguistic_rules_count = tema10Rules.length;
topic10.quiz_bank = tema10Quiz;
topic10.quiz_bank_count = tema10Quiz.length;

console.log(`Topic 10 updated: ${topic10.linguistic_rules_count} rules, ${topic10.quiz_bank_count} quiz questions.`);

// 3. Save knowledge_base_complete.json
fs.writeFileSync(KB_PATH, JSON.stringify(kb, null, 2), 'utf-8');
console.log(`Saved ${KB_PATH} (${(fs.statSync(KB_PATH).size / 1024).toFixed(1)} KB)`);

// 4. Update data.js
const dataJsContent = `window.DGT_DATA = ${JSON.stringify(kb)};\n`;
fs.writeFileSync(DATA_JS_PATH, dataJsContent, 'utf-8');
console.log(`Saved ${DATA_JS_PATH} (${(fs.statSync(DATA_JS_PATH).size / 1024).toFixed(1)} KB)`);
console.log('Knowledge base & data.js synchronization for Tema 10 completed successfully.');
