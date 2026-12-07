const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const KB_PATH = path.join(ROOT_DIR, 'data', 'knowledge_base_complete.json');
const TEMA13_RULES_PATH = path.join(ROOT_DIR, 'data', 'tema_13_linguistic_rules.json');
const TEMA13_QUIZ_PATH = path.join(ROOT_DIR, 'data', 'tema_13_quiz.json');
const DATA_JS_PATH = path.join(ROOT_DIR, 'data.js');

console.log('Loading knowledge base and Tema 13 data...');
const kb = JSON.parse(fs.readFileSync(KB_PATH, 'utf-8'));
const tema13Rules = JSON.parse(fs.readFileSync(TEMA13_RULES_PATH, 'utf-8'));
const tema13Quiz = JSON.parse(fs.readFileSync(TEMA13_QUIZ_PATH, 'utf-8'));

// 1. Assign top-level keys
kb.tema_13_linguistic_rules = tema13Rules;
kb.tema_13_quiz = tema13Quiz;

// 2. Assign to topic 13 in topics array
const topic13 = kb.topics.find(t => t.id === 13);
if (!topic13) {
    console.error('Topic 13 not found in kb.topics!');
    process.exit(1);
}

topic13.linguistic_rules = tema13Rules;
topic13.linguistic_rules_count = tema13Rules.length;
topic13.quiz_bank = tema13Quiz;
topic13.quiz_bank_count = tema13Quiz.length;

console.log(`Topic 13 updated: ${topic13.linguistic_rules_count} rules, ${topic13.quiz_bank_count} quiz questions.`);

// 3. Save knowledge_base_complete.json
fs.writeFileSync(KB_PATH, JSON.stringify(kb, null, 2), 'utf-8');
console.log(`Saved ${KB_PATH} (${(fs.statSync(KB_PATH).size / 1024).toFixed(1)} KB)`);

// 4. Update data.js
const dataJsContent = `window.DGT_DATA = ${JSON.stringify(kb)};\n`;
fs.writeFileSync(DATA_JS_PATH, dataJsContent, 'utf-8');
console.log(`Saved ${DATA_JS_PATH} (${(fs.statSync(DATA_JS_PATH).size / 1024).toFixed(1)} KB)`);
console.log('Knowledge base & data.js synchronization for Tema 13 completed successfully.');
