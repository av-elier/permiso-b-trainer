/**
 * Sync script for Tema 5:
 * Loads tema_5_linguistic_rules.json and tema_5_quiz.json,
 * updates knowledge_base_complete.json and data.js.
 */

const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');
const kbPath = path.join(dataDir, 'knowledge_base_complete.json');
const dataJsPath = path.join(__dirname, '..', 'data.js');

const tema5Rules = JSON.parse(fs.readFileSync(path.join(dataDir, 'tema_5_linguistic_rules.json'), 'utf-8'));
const tema5Quiz = JSON.parse(fs.readFileSync(path.join(dataDir, 'tema_5_quiz.json'), 'utf-8'));

// Load KB
const kb = JSON.parse(fs.readFileSync(kbPath, 'utf-8'));

// Add root-level keys
kb.tema_5_linguistic_rules = tema5Rules;
kb.tema_5_quiz = tema5Quiz;

// Attach to topic 5
const topic5 = kb.topics.find(t => t.id === 5);
if (topic5) {
    topic5.quiz_bank = tema5Quiz;
    topic5.quiz_bank_count = tema5Quiz.length;
    topic5.linguistic_rules = tema5Rules;
    topic5.linguistic_rules_count = tema5Rules.length;
}

// Write back to knowledge_base_complete.json
fs.writeFileSync(kbPath, JSON.stringify(kb, null, 2), 'utf-8');
console.log(`Updated knowledge_base_complete.json with Tema 5 rules (${tema5Rules.length}) and quiz (${tema5Quiz.length})`);

// Write data.js for offline standalone execution (window.DGT_DATA)
const dataJsContent = `window.DGT_DATA = ${JSON.stringify(kb)};\n`;
fs.writeFileSync(dataJsPath, dataJsContent, 'utf-8');
console.log(`Updated data.js (size: ${(dataJsContent.length / 1024).toFixed(1)} KB)`);
