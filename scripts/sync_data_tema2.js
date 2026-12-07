/**
 * Sync script for Tema 2:
 * Loads tema_2_linguistic_rules.json and tema_2_quiz.json,
 * updates knowledge_base_complete.json and data.js.
 */

const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');
const kbPath = path.join(dataDir, 'knowledge_base_complete.json');
const dataJsPath = path.join(__dirname, '..', 'data.js');

const tema2Rules = JSON.parse(fs.readFileSync(path.join(dataDir, 'tema_2_linguistic_rules.json'), 'utf-8'));
const tema2Quiz = JSON.parse(fs.readFileSync(path.join(dataDir, 'tema_2_quiz.json'), 'utf-8'));

// Load KB
const kb = JSON.parse(fs.readFileSync(kbPath, 'utf-8'));

// Add root-level keys
kb.tema_2_linguistic_rules = tema2Rules;
kb.tema_2_quiz = tema2Quiz;

// Attach to topic 2
const topic2 = kb.topics.find(t => t.id === 2);
if (topic2) {
    topic2.quiz_bank = tema2Quiz;
    topic2.linguistic_rules = tema2Rules;
}

// Write back to knowledge_base_complete.json
fs.writeFileSync(kbPath, JSON.stringify(kb, null, 2), 'utf-8');
console.log('Updated knowledge_base_complete.json with Tema 2 rules and quiz');

// Write data.js for offline standalone execution (window.DGT_DATA)
const dataJsContent = `window.DGT_DATA = ${JSON.stringify(kb)};\n`;
fs.writeFileSync(dataJsPath, dataJsContent, 'utf-8');
console.log(`Updated data.js (size: ${(dataJsContent.length / 1024).toFixed(1)} KB)`);
