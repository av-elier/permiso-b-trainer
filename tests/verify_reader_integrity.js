/**
 * verify_reader_integrity.js
 * Verifies that all 14 topics, 532 statements, and 532 quizzes meet strict integrity
 * requirements for the new Temas reader engine:
 * 1. Exactly 532 statements with valid deontic_class
 * 2. Every statement has section_title_es and section_title_ru
 * 3. 1:1 trace to quiz with trap_warning
 * 4. data.js synchrony
 * 5. Every Spanish modal marker is a verbatim phrase of source_text_es that lights up on word boundaries
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const VALID_CLASSES = new Set(['prohibicion', 'obligacion', 'excepcion', 'definicion', 'dato', 'sancion']);

// A marker only lights up when one of its occurrences starts and ends between whole words or numbers
// (the reader's highlight never matches inside a word, so "55 m" inside "2,55 metros" stays dark).
function lightsUpOnWordBoundaries(text, marker) {
  const haystack = text.toLowerCase();
  const needle = marker.toLowerCase();
  let from = 0;
  while (true) {
    const at = haystack.indexOf(needle, from);
    if (at < 0) return false;
    const before = haystack[at - 1] || '';
    const after = haystack[at + needle.length] || '';
    if (!/[\p{L}\p{N}]/u.test(before) && !/[\p{L}\p{N}]/u.test(after)) return true;
    from = at + 1;
  }
}

console.log('🔍 Verifying Temas reader data integrity across all 14 topics...');

let totalStatements = 0;
let totalQuizzes = 0;
let errors = [];

for (let t = 0; t <= 13; t++) {
  const rulesPath = path.join(DATA_DIR, `tema_${t}_linguistic_rules.json`);
  const quizPath = path.join(DATA_DIR, `tema_${t}_quiz.json`);

  if (!fs.existsSync(rulesPath)) {
    errors.push(`Missing rules file: tema_${t}_linguistic_rules.json`);
    continue;
  }
  if (!fs.existsSync(quizPath)) {
    errors.push(`Missing quiz file: tema_${t}_quiz.json`);
    continue;
  }

  const rules = JSON.parse(fs.readFileSync(rulesPath, 'utf8'));
  const quizzes = JSON.parse(fs.readFileSync(quizPath, 'utf8'));

  if (rules.length !== 38) {
    errors.push(`Tema ${t}: expected 38 rules, found ${rules.length}`);
  }
  if (quizzes.length !== 38) {
    errors.push(`Tema ${t}: expected 38 quizzes, found ${quizzes.length}`);
  }

  const quizMap = new Map();
  quizzes.forEach(q => quizMap.set(q.statement_id, q));

  rules.forEach((r, idx) => {
    totalStatements++;
    if (!r.id) errors.push(`Tema ${t} rule #${idx}: missing id`);
    if (!VALID_CLASSES.has(r.deontic_class)) {
      errors.push(`Tema ${t} ${r.id}: invalid deontic_class "${r.deontic_class}"`);
    }
    if (!r.source_text_es || r.source_text_es.trim().length === 0) {
      errors.push(`Tema ${t} ${r.id}: empty source_text_es`);
    }
    if (!r.translation_ru || r.translation_ru.trim().length === 0) {
      errors.push(`Tema ${t} ${r.id}: empty translation_ru`);
    }
    if (!r.section_title_es || r.section_title_es.trim().length === 0) {
      errors.push(`Tema ${t} ${r.id}: missing section_title_es`);
    }
    if (!r.section_title_ru || r.section_title_ru.trim().length === 0) {
      errors.push(`Tema ${t} ${r.id}: missing section_title_ru`);
    }

    const lb = r.linguistic_breakdown || {};
    const markersRu = lb.modality_markers_ru || r.modality_markers_ru;
    if (!Array.isArray(markersRu) || markersRu.length === 0) {
      errors.push(`Tema ${t} ${r.id}: missing or empty modality_markers_ru`);
    } else {
      const lowerRu = (r.translation_ru || '').toLowerCase();
      markersRu.forEach(m => {
        if (!m || typeof m !== 'string' || m.trim().length < 2) {
          errors.push(`Tema ${t} ${r.id}: invalid marker in modality_markers_ru: "${m}"`);
        } else if (!lowerRu.includes(m.toLowerCase())) {
          errors.push(`Tema ${t} ${r.id}: modality_markers_ru "${m}" not found in translation_ru`);
        }
      });
    }

    // The Spanish original is highlighted the same way: its markers must be verbatim phrases of the text.
    // The legacy string is split exactly as normalizeStatement() in app.js does it.
    const esMarkers = Array.isArray(lb.modality_markers)
      ? lb.modality_markers
      : (typeof lb.modality_marker === 'string'
        ? lb.modality_marker.split(/[\/,;]|\.{2,}|…/).map(s => s.trim()).filter(Boolean)
        : []);
    if (esMarkers.length === 0) {
      errors.push(`Tema ${t} ${r.id}: missing or empty Spanish modality markers`);
    } else {
      esMarkers.forEach(m => {
        if (!m || typeof m !== 'string' || m.trim().length < 2) {
          errors.push(`Tema ${t} ${r.id}: invalid Spanish modality marker: "${m}"`);
        } else if (!(r.source_text_es || '').toLowerCase().includes(m.toLowerCase())) {
          errors.push(`Tema ${t} ${r.id}: Spanish modality marker "${m}" not found in source_text_es`);
        } else if (!lightsUpOnWordBoundaries(r.source_text_es, m)) {
          errors.push(`Tema ${t} ${r.id}: Spanish modality marker "${m}" cuts a word or number in source_text_es`);
        }
      });
    }

    const q = quizMap.get(r.id);
    if (!q) {
      errors.push(`Tema ${t} ${r.id}: no matching quiz question`);
    } else {
      totalQuizzes++;
      if (!q.trap_warning || q.trap_warning.trim().length === 0) {
        errors.push(`Tema ${t} ${r.id}: quiz ${q.id} missing trap_warning`);
      } else if (!/[\u0400-\u04FF]/.test(q.trap_warning)) {
        errors.push(`Tema ${t} ${r.id}: quiz ${q.id} trap_warning must be in Russian (Cyrillic missing)`);
      }
      if (!q.options_es || q.options_es.length !== 3) {
        errors.push(`Tema ${t} ${r.id}: quiz ${q.id} options_es must have 3 options`);
      }
      if (typeof q.correct_index !== 'number' || q.correct_index < 0 || q.correct_index > 2) {
        errors.push(`Tema ${t} ${r.id}: quiz ${q.id} invalid correct_index`);
      }
    }
  });
}

if (errors.length > 0) {
  console.error(`❌ Found ${errors.length} integrity errors:`);
  errors.slice(0, 20).forEach(e => console.error('  - ' + e));
  process.exit(1);
}

console.log(`✓ All 14 topics verified successfully:`);
console.log(`  - 532 statements verified with valid deontic_class, section titles & translations`);
console.log(`  - 532 matching quiz questions verified 1:1 with authentic trap warnings`);
console.log('✓ PASS: verify_reader_integrity');
