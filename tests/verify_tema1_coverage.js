const fs = require('fs');
const path = require('path');

console.log('====================================================');
console.log('  VERIFYING TEMA 1 LINGUISTIC RULES & QUIZ COVERAGE ');
console.log('====================================================\n');

const ROOT_DIR = path.resolve(__dirname, '..');
const RULES_PATH = path.join(ROOT_DIR, 'data', 'tema_1_linguistic_rules.json');
const QUIZ_PATH = path.join(ROOT_DIR, 'data', 'tema_1_quiz.json');
const KB_PATH = path.join(ROOT_DIR, 'data', 'knowledge_base_complete.json');
const DATA_JS_PATH = path.join(ROOT_DIR, 'data.js');

let passedCount = 0;
let failedCount = 0;

function assert(condition, message) {
    if (condition) {
        console.log(`  ✓ PASS: ${message}`);
        passedCount++;
    } else {
        console.error(`  ✗ FAIL: ${message}`);
        failedCount++;
    }
}

// 1. Check Files Existence
assert(fs.existsSync(RULES_PATH), 'tema_1_linguistic_rules.json exists');
assert(fs.existsSync(QUIZ_PATH), 'tema_1_quiz.json exists');
assert(fs.existsSync(KB_PATH), 'knowledge_base_complete.json exists');
assert(fs.existsSync(DATA_JS_PATH), 'data.js exists');

const rules = JSON.parse(fs.readFileSync(RULES_PATH, 'utf-8'));
const quiz = JSON.parse(fs.readFileSync(QUIZ_PATH, 'utf-8'));
const kb = JSON.parse(fs.readFileSync(KB_PATH, 'utf-8'));

// 2. Rules Verification
assert(Array.isArray(rules), 'Rules is an array');
assert(rules.length === 38, `Expected exactly 38 statements, found ${rules.length}`);

const ruleIds = new Set();
const validModalities = new Set([
    'OBLIGATION',
    'PROHIBITION',
    'PERMISSION_EXCEPTION',
    'LEGAL_STATUS / SANCTION',
    'PERMISSION_EXCEPTION / REGULATORY_STANDARD',
    'PERMISSION_EXCEPTION / NON_APPLICABILITY',
    'OBLIGATION & TECHNICAL_SPEC',
    'POWER / SANCTION',
    'PROHIBITION / MANDATORY_CHECK',
    'PROHIBITION WITH SPECIFIC EXCEPTIONS',
    'PROHIBITION WITH STRICT EXCEPTION',
    'PROHIBITION WITH HANDS-FREE EXCEPTION',
    'PERMISSION_EXCEPTION / EXEMPTION',
    'PERMISSION / LEGAL_DEVICE',
    'CONDITIONAL PERMISSION',
    'OBLIGATION / APPLICABILITY'
]);

let allRulesValid = true;
let totalVocabCount = 0;

rules.forEach((r, idx) => {
    ruleIds.add(r.id);
    if (!r.id || !r.id.startsWith('T01_S')) allRulesValid = false;
    if (!r.section_num || r.section_num < 1 || r.section_num > 8) allRulesValid = false;
    if (!r.source_text_es || r.source_text_es.length < 15) allRulesValid = false;
    if (!r.translation_ru || r.translation_ru.length < 15) allRulesValid = false;
    if (!r.linguistic_breakdown || !r.linguistic_breakdown.syntax_pattern) allRulesValid = false;
    if (!r.linguistic_breakdown.deontic_modality) allRulesValid = false;
    if (!Array.isArray(r.key_vocabulary) || r.key_vocabulary.length < 2) allRulesValid = false;
    totalVocabCount += (r.key_vocabulary ? r.key_vocabulary.length : 0);
});

assert(allRulesValid, 'All 38 rules have valid IDs, sections, text, linguistic breakdown and vocabulary');
assert(ruleIds.size === 38, `All rule IDs are unique (${ruleIds.size} unique IDs)`);
assert(totalVocabCount >= 100, `Rich vocabulary extracted: ${totalVocabCount} legal terminology entries`);

// 3. Quiz Verification
assert(Array.isArray(quiz), 'Quiz is an array');
assert(quiz.length >= 38, `Expected at least 38 quiz questions, found ${quiz.length}`);

const coveredStatements = new Set();
let allQuizValid = true;

quiz.forEach((q, idx) => {
    if (!q.id || !q.id.startsWith('quiz_t1_')) allQuizValid = false;
    if (!q.statement_id || !ruleIds.has(q.statement_id)) {
        console.error(`Invalid statement_id '${q.statement_id}' in question ${q.id}`);
        allQuizValid = false;
    } else {
        coveredStatements.add(q.statement_id);
    }
    if (!q.question_es || q.question_es.length < 10) allQuizValid = false;
    if (!q.question_ru || q.question_ru.length < 10) allQuizValid = false;
    if (!Array.isArray(q.options_es) || q.options_es.length !== 3) allQuizValid = false;
    if (!Array.isArray(q.options_ru) || q.options_ru.length !== 3) allQuizValid = false;
    if (typeof q.correct_index !== 'number' || q.correct_index < 0 || q.correct_index > 2) allQuizValid = false;
    if (!q.explanation_es || !q.explanation_ru) allQuizValid = false;
    if (!q.trap_warning) allQuizValid = false;
    if (!q.linguistic_focus) allQuizValid = false;
});

assert(allQuizValid, 'All quiz questions have valid schema (ES/RU texts, 3 options, correct index 0..2, explanations, trap warnings)');

// 4. Statement-to-Quiz 100% Coverage Verification
const missingStatements = [...ruleIds].filter(id => !coveredStatements.has(id));
assert(missingStatements.length === 0, `100% Rule-to-Quiz Coverage achieved: all 38 statements covered (missing: ${missingStatements.join(', ') || 'none'})`);
assert(coveredStatements.size === 38, `Every statement has at least 1 dedicated quiz test (${coveredStatements.size}/38)`);

// 5. Database & data.js Integration
assert(Array.isArray(kb.tema_1_linguistic_rules) && kb.tema_1_linguistic_rules.length === 38, 'knowledge_base_complete.json has tema_1_linguistic_rules (38 items)');
assert(Array.isArray(kb.tema_1_quiz) && kb.tema_1_quiz.length === 38, 'knowledge_base_complete.json has tema_1_quiz (38 items)');

const dataJsContent = fs.readFileSync(DATA_JS_PATH, 'utf-8');
assert(dataJsContent.includes('window.DGT_DATA ='), 'data.js defines window.DGT_DATA');
assert(dataJsContent.includes('tema_1_linguistic_rules'), 'data.js contains tema_1_linguistic_rules');
assert(dataJsContent.includes('tema_1_quiz'), 'data.js contains tema_1_quiz');

console.log(`\n====================================================`);
console.log(`COVERAGE VERIFICATION: ${passedCount} PASSED | ${failedCount} FAILED`);
console.log(`====================================================\n`);

if (failedCount > 0) {
    process.exit(1);
} else {
    process.exit(0);
}
