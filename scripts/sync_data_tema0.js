const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const KB_PATH = path.join(ROOT_DIR, 'data', 'knowledge_base_complete.json');
const TEMA0_RULES_PATH = path.join(ROOT_DIR, 'data', 'tema_0_linguistic_rules.json');
const TEMA0_QUIZ_PATH = path.join(ROOT_DIR, 'data', 'tema_0_quiz.json');
const DATA_JS_PATH = path.join(ROOT_DIR, 'data.js');

console.log('Loading knowledge base and Tema 0 data...');
const kb = JSON.parse(fs.readFileSync(KB_PATH, 'utf-8'));
const tema0Rules = JSON.parse(fs.readFileSync(TEMA0_RULES_PATH, 'utf-8'));
const tema0Quiz = JSON.parse(fs.readFileSync(TEMA0_QUIZ_PATH, 'utf-8'));

// 1. Assign top-level keys
kb.tema_0_linguistic_rules = tema0Rules;
kb.tema_0_quiz = tema0Quiz;

// 2. Assign to topic 0 in topics array
const topic0 = kb.topics.find(t => t.id === 0);
if (!topic0) {
    console.error('Topic 0 not found in kb.topics!');
    process.exit(1);
}

topic0.linguistic_rules = tema0Rules;
topic0.linguistic_rules_count = tema0Rules.length;
topic0.quiz_bank = tema0Quiz;
topic0.quiz_bank_count = tema0Quiz.length;

console.log(`Topic 0 updated: ${topic0.linguistic_rules_count} rules, ${topic0.quiz_bank_count} quiz questions.`);

// 3. Save knowledge_base_complete.json
fs.writeFileSync(KB_PATH, JSON.stringify(kb, null, 2), 'utf-8');
console.log(`Saved ${KB_PATH} (${(fs.statSync(KB_PATH).size / 1024).toFixed(1)} KB)`);

// 4. Update data.js
const dataJsContent = `window.DGT_DATA = ${JSON.stringify(kb)};\n`;
fs.writeFileSync(DATA_JS_PATH, dataJsContent, 'utf-8');
console.log(`Saved ${DATA_JS_PATH} (${(fs.statSync(DATA_JS_PATH).size / 1024).toFixed(1)} KB)`);
console.log('Knowledge base & data.js synchronization for Tema 0 completed successfully.');
