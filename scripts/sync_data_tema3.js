/**
 * Sync script for Tema 3:
 * Loads tema_3_linguistic_rules.json and tema_3_quiz.json,
 * updates knowledge_base_complete.json and data.js.
 */

const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');
const kbPath = path.join(dataDir, 'knowledge_base_complete.json');
const dataJsPath = path.join(__dirname, '..', 'data.js');

const tema3Rules = JSON.parse(fs.readFileSync(path.join(dataDir, 'tema_3_linguistic_rules.json'), 'utf-8'));
const tema3Quiz = JSON.parse(fs.readFileSync(path.join(dataDir, 'tema_3_quiz.json'), 'utf-8'));

// Load KB
const kb = JSON.parse(fs.readFileSync(kbPath, 'utf-8'));

// Add root-level keys
kb.tema_3_linguistic_rules = tema3Rules;
kb.tema_3_quiz = tema3Quiz;

// Attach to topic 3
const topic3 = kb.topics.find(t => t.id === 3);
if (topic3) {
    topic3.quiz_bank = tema3Quiz;
    topic3.linguistic_rules = tema3Rules;
}

// Write back to knowledge_base_complete.json
fs.writeFileSync(kbPath, JSON.stringify(kb, null, 2), 'utf-8');
console.log('Updated knowledge_base_complete.json with Tema 3 rules and quiz');

// Write data.js for offline standalone execution (window.DGT_DATA)
const dataJsContent = `window.DGT_DATA = ${JSON.stringify(kb)};\n`;
fs.writeFileSync(dataJsPath, dataJsContent, 'utf-8');
console.log(`Updated data.js (size: ${(dataJsContent.length / 1024).toFixed(1)} KB)`);
