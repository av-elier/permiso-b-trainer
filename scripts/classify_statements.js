/**
 * classify_statements.js
 * Enriches all 532 linguistic statements across 14 temas with:
 * 1. Normalized deontic_class: 'prohibicion' | 'obligacion' | 'excepcion' | 'definicion' | 'dato' | 'sancion'
 * 2. Proper section_title_es & section_title_ru for temas 0, 12, and 13
 * 3. Syncs data/tema_X_linguistic_rules.json, data/knowledge_base_complete.json, and data.js
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const KB_PATH = path.join(DATA_DIR, 'knowledge_base_complete.json');
const DATA_JS_PATH = path.join(ROOT_DIR, 'data.js');

const SECTION_TITLES = {
  0: {
    1: { es: "1. Conceptos básicos y personas", ru: "1. Базовые понятия и участники движения" },
    2: { es: "2. Vehículos sin motor y VMP", ru: "2. Безмоторные ТС и микромобильность" },
    3: { es: "3. Vehículos de dos y tres ruedas", ru: "3. Двух- и трехколесные транспортные средства" },
    4: { es: "4. Automóviles de transporte de personas", ru: "4. Легковые автомобили и пассажирский транспорт" },
    5: { es: "5. Vehículos de transporte de mercancías", ru: "5. Грузовые автомобили и автопоезда" },
    6: { es: "6. Vehículos especiales", ru: "6. Специальные транспортные средства" },
    7: { es: "7. Masas, dimensiones y distintivos ambientales", ru: "7. Массы, габариты и экологические маркировки" },
    8: { es: "8. Clasificación de las vías y sus partes", ru: "8. Классификация дорог и их элементы" }
  },
  12: {
    1: { es: "1. Sistema de lubricación y niveles de aceite", ru: "1. Система смазки и проверка уровня масла" },
    2: { es: "2. Sistema de refrigeración del motor", ru: "2. Система охлаждения двигателя" },
    3: { es: "3. Sistema de frenos: componentes y mantenimiento", ru: "3. Тормозная система: узлы и обслуживание" },
    4: { es: "4. Anomalías en la frenada y sistema ABS", ru: "4. Неисправности тормозов и система ABS" },
    5: { es: "5. Neumáticos: dibujo, desgaste y homologación", ru: "5. Шины: глубина рисунка, износ и допуски" },
    6: { es: "6. Presión de inflado y mantenimiento de neumáticos", ru: "6. Давление в шинах и правила ухода" },
    7: { es: "7. Rueda de repuesto y dotación obligatoria", ru: "7. Запасное колесо и обязательный комплект" },
    8: { es: "8. Emergencias con neumáticos: reventón y cadenas", ru: "8. ЧП с шинами: прокол, разрыв и цепи" },
    9: { es: "9. Sistema eléctrico y batería", ru: "9. Электрооборудование и аккумулятор" },
    10: { es: "10. Diagnosis de humos de escape y amortiguadores", ru: "10. Диагностика выхлопных газов и амортизаторы" }
  },
  13: {
    1: { es: "1. Principios de la conducción preventiva", ru: "1. Принципы защитного (превентивного) вождения" },
    2: { es: "2. Gestión del espacio y anticipación", ru: "2. Управление пространством и прогнозирование" },
    3: { es: "3. Distancia de seguridad frontal", ru: "3. Безопасная фронтальная дистанция" },
    4: { es: "4. Distancia de detención y parada técnica", ru: "4. Дистанция остановки и тормозной путь" },
    5: { es: "5. Conducción eficiente: fundamentos y arranque", ru: "5. Эко-вождение: основы и запуск двигателя" },
    6: { es: "6. Selección de marchas y aceleración eficiente", ru: "6. Выбор передач и плавный разгон" },
    7: { es: "7. Técnicas de desaceleración y frenado motor", ru: "7. Техника замедления и торможение двигателем" },
    8: { es: "8. Climatización y consumo energético", ru: "8. Климат-контроль и расход энергии" },
    9: { es: "9. Aerodinámica, ventanillas y bacas de techo", ru: "9. Аэродинамика, окна и верхний багажник" },
    10: { es: "10. Sistemas avanzados de asistencia ADAS", ru: "10. Системы помощи водителю ADAS" }
  }
};

const OVERRIDES = {
  // Tema 2
  'T02_S19': 'excepcion',
  'T02_S20': 'definicion',
  'T02_S21': 'dato',
  'T02_S22': 'dato',
  'T02_S23': 'dato',
  'T02_S33': 'definicion',
  'T02_S38': 'excepcion',
  // Tema 6
  'T06_S07': 'obligacion',
  'T06_S11': 'obligacion',
  'T06_S17': 'obligacion',
  // Tema 7
  'T07_S21': 'excepcion',
  // Tema 8
  'T08_S25': 'obligacion',
  // Tema 9
  'T09_S11': 'definicion',
  'T09_S17': 'obligacion',
  'T09_S18': 'obligacion',
  'T09_S21': 'obligacion',
  // Tema 10
  'T10_S10': 'dato',
  'T10_S11': 'dato',
  'T10_S16': 'excepcion',
  'T10_S17': 'dato',
  'T10_S18': 'dato',
  'T10_S26': 'dato',
  'T10_S27': 'dato',
  'T10_S37': 'obligacion',
  'T10_S38': 'obligacion',
  // Tema 11
  'T11_S02': 'obligacion',
  'T11_S18': 'obligacion',
  'T11_S22': 'obligacion',
  // Tema 12
  'T12_S12': 'definicion',
  'T12_S26': 'dato',
  'T12_S29': 'dato',
  'T12_S38': 'dato',
  // Tema 13
  'T13_S22': 'dato',
  'T13_S23': 'dato',
  'T13_S24': 'dato',
  'T13_S30': 'dato'
};

const RULES = [
  ['sancion', /SANCI|SANCT|PENAL|CRIMINAL|TIPIFIC|INFRAC|MULTA|PUNTOS|DELITO|RESPONSABILIDAD|IMPUTAB|COERCIVE/i],
  ['prohibicion', /PROHIB|VETO|INTERDIC|NO SE PERMITE|NO PODR|IMPOSIBILIDAD|RESTRICTIV/i],
  ['excepcion', /EXCEP|EXENCI|PERMIS|HABILIT|FACULTA|DISPENSA|SALVEDAD|TOLERANCIA|AUTORIZ|POTESTAD|POSIBILIDAD|OPTIONAL|VOLUNTARY|EXCLUSI/i],
  ['dato', /DATO|CIFRA|L[IÍ]MITE|ESTAD|F[IÍ]SIC|CIN[EÉ]TIC|DIN[AÁ]MIC|RIESGO|FACTOR|MULTIPLICAD|PSICO|FARMAC|M[EÉ]TRIC|TEMPORAL|CRONOBIOL|CEILING|LIMIT|THRESHOLD|NUMERICAL|STATISTIC|ASSESSMENT|PHENOMENON|FORMULA|DEGRADATION|ATTRIBUTION|SAFETY|PROTOCOL|RECOMMEND|RECOMEND|PAR[AÁ]METR|DIRECTRIZ/i],
  ['obligacion', /OBLIGA|MANDATO|DEBER|PRESCRIP|PRECEPTIV|IMPERAT|ORDEN|PREFERENCIA|PRIORIDAD|VINCUL|REQUISITO|CRITERIO DE M|INELUDIBLE|DIRECTIVE|STANDARD|TAXATIV/i],
  ['definicion', /DEFINI|CLASIFIC|CONCEPT|ESTATUTO|PRINCIPIO|CRITERIO|R[EÉ]GIMEN|REGIME|APPLICAB|[AÁ]MBITO|ESTRUCTUR|ASIMILACI|DIFERENCIACI|EQUIPARACI|SCOPE|DELEGATION|RIGHT/i]
];

function classifyDeontic(stmt) {
  if (OVERRIDES[stmt.id]) return OVERRIDES[stmt.id];
  const m = (stmt.linguistic_breakdown && stmt.linguistic_breakdown.deontic_modality) || '';
  const hit = RULES.find(([, re]) => re.test(m));
  if (hit) return hit[0];
  return 'definicion';
}

console.log('Classifying statements across 14 temas...');

const kb = JSON.parse(fs.readFileSync(KB_PATH, 'utf8'));
const counts = {};

for (let t = 0; t <= 13; t++) {
  const filePath = path.join(DATA_DIR, `tema_${t}_linguistic_rules.json`);
  const statements = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  statements.forEach(stmt => {
    const cls = classifyDeontic(stmt);
    stmt.deontic_class = cls;
    if (stmt.linguistic_breakdown) {
      stmt.linguistic_breakdown.deontic_class = cls;
    }
    counts[cls] = (counts[cls] || 0) + 1;

    // Check section titles
    if (!stmt.section_title_es && SECTION_TITLES[t] && SECTION_TITLES[t][stmt.section_num]) {
      stmt.section_title_es = SECTION_TITLES[t][stmt.section_num].es;
      stmt.section_title_ru = SECTION_TITLES[t][stmt.section_num].ru;
    }
  });

  fs.writeFileSync(filePath, JSON.stringify(statements, null, 2), 'utf8');

  // Update in knowledge_base_complete.json
  const topicObj = kb.topics.find(top => top.id === t);
  if (topicObj) {
    topicObj.linguistic_rules = statements;
  }
  kb[`tema_${t}_linguistic_rules`] = statements;
}

fs.writeFileSync(KB_PATH, JSON.stringify(kb, null, 2), 'utf8');
console.log('✓ Updated data/tema_X_linguistic_rules.json and knowledge_base_complete.json');
console.log('Counts by class:', counts);

// Update data.js
const dataJsContent = `window.DGT_DATA = ${JSON.stringify(kb)};\n`;
fs.writeFileSync(DATA_JS_PATH, dataJsContent, 'utf8');
console.log('✓ Updated data.js bundle synchronously!');
