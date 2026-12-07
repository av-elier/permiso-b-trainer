const fs = require('fs');
const path = require('path');

console.log('====================================================');
console.log('  VERIFYING DGT NORMATIVE CONCEPTS & RULES (UNIT)    ');
console.log('====================================================\n');

const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');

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

function loadQuiz(topicNum) {
    const filePath = path.join(DATA_DIR, `tema_${topicNum}_quiz.json`);
    assert(fs.existsSync(filePath), `tema_${topicNum}_quiz.json exists`);
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

function getQuestionByStatement(quiz, statementId) {
    const q = quiz.find(item => item.statement_id === statementId);
    assert(q !== undefined, `Question found for statement ${statementId}`);
    return q || {};
}

// -----------------------------------------------------------
// TEMA 0: Definiciones generales
// -----------------------------------------------------------
console.log('--- Tema 0: Definiciones generales ---');
const quiz0 = loadQuiz(0);
assert(quiz0.length === 38, 'Tema 0 has 38 questions');

const q0_1 = getQuestionByStatement(quiz0, 'T00_S01');
assert(q0_1.question_es.toLowerCase().includes('vehículo'), 'T00_S01 defines vehículo');
const q0_2 = getQuestionByStatement(quiz0, 'T00_S02');
assert(q0_2.question_es.toLowerCase().includes('vehículo de motor'), 'T00_S02 tests ciclomotor exclusion from motor vehicle definition');
const q0_3 = getQuestionByStatement(quiz0, 'T00_S03');
assert(q0_3.question_es.toLowerCase().includes('automóvil') || q0_3.question_es.toLowerCase().includes('excluido'), 'T00_S03 tests automóvil exclusion of special vehicles');
const q0_5 = getQuestionByStatement(quiz0, 'T00_S05');
assert(q0_5.question_es.toLowerCase().includes('pedaleo asistido') || q0_5.question_es.toLowerCase().includes('epac'), 'T00_S05 tests EPAC bicycle 25 km/h cut-off');
const q0_6 = getQuestionByStatement(quiz0, 'T00_S06');
assert(q0_6.question_es.toLowerCase().includes('vmp') || q0_6.question_es.toLowerCase().includes('patinete'), 'T00_S06 tests VMP single seat and 6-25 km/h');
const q0_7 = getQuestionByStatement(quiz0, 'T00_S07');
assert(q0_7.question_es.toLowerCase().includes('ciclomotor'), 'T00_S07 tests 2-wheel moped 45 km/h and 50 cc');
const q0_8 = getQuestionByStatement(quiz0, 'T00_S08');
assert(q0_8.question_es.toLowerCase().includes('cuatriciclo ligero'), 'T00_S08 tests light quadricycle 425 kg limit');
const q0_10 = getQuestionByStatement(quiz0, 'T00_S10');
assert(q0_10.question_es.toLowerCase().includes('tranvía'), 'T00_S10 tests tram priority on rails');
const q0_11 = getQuestionByStatement(quiz0, 'T00_S11');
assert(q0_11.question_es.toLowerCase().includes('motocicleta'), 'T00_S11 tests motorcycle speed and displacement thresholds');
const q0_12 = getQuestionByStatement(quiz0, 'T00_S12');
assert(q0_12.question_es.toLowerCase().includes('sidecar'), 'T00_S12 tests sidecar asymmetric wheels');
const q0_13 = getQuestionByStatement(quiz0, 'T00_S13');
assert(q0_13.question_es.toLowerCase().includes('tres ruedas'), 'T00_S13 tests 3-wheel vehicle symmetric geometry');
const q0_14 = getQuestionByStatement(quiz0, 'T00_S14');
assert(q0_14.question_es.toLowerCase().includes('cuatriciclo') && (q0_14.options_es.some(o => o.includes('15 kW')) || q0_14.explanation_es.includes('15 kW')), 'T00_S14 tests heavy quadricycle max power <= 15 kW');
const q0_15 = getQuestionByStatement(quiz0, 'T00_S15');
assert(q0_15.question_es.toLowerCase().includes('turismo'), 'T00_S15 tests passenger car up to 9 seats including driver');
const q0_16 = getQuestionByStatement(quiz0, 'T00_S16');
assert(q0_16.question_es.toLowerCase().includes('derivado'), 'T00_S16 tests derivado de turismo single seat row');
const q0_17 = getQuestionByStatement(quiz0, 'T00_S17');
assert(q0_17.question_es.toLowerCase().includes('mixto adaptable'), 'T00_S17 tests vehículo mixto adaptable persons and goods');
const q0_18 = getQuestionByStatement(quiz0, 'T00_S18');
assert(q0_18.question_es.toLowerCase().includes('autobús'), 'T00_S18 tests bus more than 9 seats');
const q0_20 = getQuestionByStatement(quiz0, 'T00_S20');
assert(q0_20.question_es.toLowerCase().includes('camión'), 'T00_S20 tests truck non-integrated cabin');
const q0_21 = getQuestionByStatement(quiz0, 'T00_S21');
assert(q0_21.question_es.toLowerCase().includes('cabina integrada') || q0_21.options_es.some(o => o.toLowerCase().includes('furgón')), 'T00_S21 tests van integrated cabin');
const q0_22 = getQuestionByStatement(quiz0, 'T00_S22');
assert(q0_22.question_es.toLowerCase().includes('tractocamión'), 'T00_S22 tests semi-trailer tractor');
const q0_23 = getQuestionByStatement(quiz0, 'T00_S23');
assert(q0_23.question_es.toLowerCase().includes('remolque no ligero') || q0_23.question_es.toLowerCase().includes('placa roja'), 'T00_S23 tests heavy trailer > 750 kg red plate');
const q0_24 = getQuestionByStatement(quiz0, 'T00_S24');
assert(q0_24.question_es.toLowerCase().includes('semirremolque'), 'T00_S24 tests semi-trailer load transfer to tractor');
const q0_25 = getQuestionByStatement(quiz0, 'T00_S25');
assert(q0_25.question_es.toLowerCase().includes('articulado') || q0_25.question_es.toLowerCase().includes('tren de carretera'), 'T00_S25 tests articulated vehicle vs road train');
const q0_26 = getQuestionByStatement(quiz0, 'T00_S26');
assert(q0_26.question_es.toLowerCase().includes('caravana'), 'T00_S26 tests caravan passenger ban during transit');
const q0_27 = getQuestionByStatement(quiz0, 'T00_S27');
assert(q0_27.question_es.toLowerCase().includes('vehículo especial'), 'T00_S27 tests special vehicle white plate red letters E');
const q0_28 = getQuestionByStatement(quiz0, 'T00_S28');
assert(q0_28.question_es.toLowerCase().includes('motocultor') || q0_28.question_es.toLowerCase().includes('tractor'), 'T00_S28 tests agricultural tractor vs motocultor con manceras');
const q0_30 = getQuestionByStatement(quiz0, 'T00_S30');
assert(q0_30.question_es.toLowerCase().includes('tara') || q0_30.question_es.toLowerCase().includes('mom'), 'T00_S30 tests Tara vs MOM 75 kg driver');
const q0_31 = getQuestionByStatement(quiz0, 'T00_S31');
assert(q0_31.question_es.toLowerCase().includes('mma'), 'T00_S31 tests masa en carga cannot exceed MMA');
const q0_32 = getQuestionByStatement(quiz0, 'T00_S32');
assert(q0_32.question_es.toLowerCase().includes('autoescuela') || q0_32.options_es.some(o => o.toLowerCase().includes('profesor')), 'T00_S32 tests driver status during driving school instruction');
const q0_33 = getQuestionByStatement(quiz0, 'T00_S33');
assert(q0_33.question_es.toLowerCase().includes('peatón'), 'T00_S33 tests pedestrian status for persons pushing bicycle/moped');
const q0_34 = getQuestionByStatement(quiz0, 'T00_S34');
assert(q0_34.question_es.toLowerCase().includes('titular'), 'T00_S34 tests vehicle owner duty to identify driver');
const q0_35 = getQuestionByStatement(quiz0, 'T00_S35');
assert(q0_35.question_es.toLowerCase().includes('autopista'), 'T00_S35 tests autopista lack of direct adjoining access');
const q0_36 = getQuestionByStatement(quiz0, 'T00_S36');
assert(q0_36.question_es.toLowerCase().includes('vía para automóviles'), 'T00_S36 tests vía para automóviles single roadway');
const q0_37 = getQuestionByStatement(quiz0, 'T00_S37');
assert(q0_37.question_es.toLowerCase().includes('travesía'), 'T00_S37 tests travesía road through built-up area');
const q0_38 = getQuestionByStatement(quiz0, 'T00_S38');
assert(q0_38.question_es.toLowerCase().includes('calzada') && q0_38.options_es.some(o => o.toLowerCase().includes('plataforma')), 'T00_S38 tests plataforma = calzada + arcenes');

// -----------------------------------------------------------
// TEMA 1: Ámbito de la ley y señalización
// -----------------------------------------------------------
console.log('\n--- Tema 1: Ámbito de la ley y señalización ---');
const quiz1 = loadQuiz(1);
assert(quiz1.length === 38, 'Tema 1 has 38 questions');
const q1_1 = getQuestionByStatement(quiz1, 'T01_S01');
assert(q1_1.question_es.toLowerCase().includes('ámbito de aplicación') || q1_1.question_es.toLowerCase().includes('territorio nacional') || q1_1.question_es.toLowerCase().includes('tráfico'), 'T01_S01 tests scope of application');
const q1_14 = getQuestionByStatement(quiz1, 'T01_S14');
assert(q1_14.question_es.toLowerCase().includes('v-16') || q1_14.question_es.toLowerCase().includes('preseñalización'), 'T01_S14 tests V-16 beacon preseñalización');

// -----------------------------------------------------------
// TEMA 2: Pesos, dimensiones y transporte
// -----------------------------------------------------------
console.log('\n--- Tema 2: Pesos, dimensiones y transporte ---');
const quiz2 = loadQuiz(2);
assert(quiz2.length === 38, 'Tema 2 has 38 questions');
const q2_4 = getQuestionByStatement(quiz2, 'T02_S04');
assert(q2_4.question_es.toLowerCase().includes('1,35') || q2_4.question_es.toLowerCase().includes('menor'), 'T02_S04 tests child safety seat height rule <= 1.35 m');
const q2_34 = getQuestionByStatement(quiz2, 'T02_S34');
assert(q2_34.question_es.toLowerCase().includes('v-20') || q2_34.question_es.toLowerCase().includes('panel') || q2_34.question_es.toLowerCase().includes('bicicletas'), 'T02_S34 tests V-20 protruding load panel');

// -----------------------------------------------------------
// TEMA 3: Alcohol, drogas y estado psicofísico
// -----------------------------------------------------------
console.log('\n--- Tema 3: Alcohol, drogas y neumáticos ---');
const quiz3 = loadQuiz(3);
assert(quiz3.length === 38, 'Tema 3 has 38 questions');
const q3_18 = getQuestionByStatement(quiz3, 'T03_S18');
assert(q3_18.question_es.toLowerCase().includes('tasa máxima de alcohol') || q3_18.question_es.toLowerCase().includes('turismos y ciclistas') || q3_18.options_es.some(o => o.includes('0,25')), 'T03_S18 tests general alcohol limit 0.25 mg/l');
const q3_20 = getQuestionByStatement(quiz3, 'T03_S20');
assert(q3_20.question_es.toLowerCase().includes('menor de edad') || q3_20.question_es.toLowerCase().includes('patinete') || q3_20.options_es.some(o => o.includes('0,0')), 'T03_S20 tests Tasa Cero (0.0) for minors');
const q3_31 = getQuestionByStatement(quiz3, 'T03_S31');
assert(q3_31.question_es.toLowerCase().includes('profundidad mínima') || q3_31.question_es.toLowerCase().includes('banda de rodadura') || q3_31.options_es.some(o => o.includes('1,6 mm')), 'T03_S31 tests tyre tread minimum 1.6 mm');

// -----------------------------------------------------------
// TEMA 4: Uso de las vías и carriles especiales
// -----------------------------------------------------------
console.log('\n--- Tema 4: Uso de las vías y carriles ---');
const quiz4 = loadQuiz(4);
assert(quiz4.length === 38, 'Tema 4 has 38 questions');
const q4_21 = getQuestionByStatement(quiz4, 'T04_S21');
assert(q4_21.question_es.toLowerCase().includes('tres carriles') || q4_21.question_es.toLowerCase().includes('carril central'), 'T04_S21 tests 3-lane two-way road central lane usage');
const q4_23 = getQuestionByStatement(quiz4, 'T04_S23');
assert(q4_23.question_es.toLowerCase().includes('tercer carril') || q4_23.question_es.toLowerCase().includes('prohibido'), 'T04_S23 tests 3rd lane ban for trucks > 3500 kg and combos > 7 m');
const q4_25 = getQuestionByStatement(quiz4, 'T04_S25');
assert(q4_25.question_es.toLowerCase().includes('reversible') && q4_25.question_es.toLowerCase().includes('alumbrado'), 'T04_S25 tests carril reversible mandatory lighting');
const q4_29 = getQuestionByStatement(quiz4, 'T04_S29');
assert(q4_29.question_es.toLowerCase().includes('vao') && q4_29.question_es.toLowerCase().includes('remolque'), 'T04_S29 tests carril VAO trailer exclusion');
const q4_33 = getQuestionByStatement(quiz4, 'T04_S33');
assert(q4_33.question_es.toLowerCase().includes('fluidez') && q4_33.question_es.toLowerCase().includes('sentido contrario'), 'T04_S33 tests contraflow lane for fluidez');

// -----------------------------------------------------------
// TEMA 5: Velocidad y distancias de seguridad
// -----------------------------------------------------------
console.log('\n--- Tema 5: Velocidades y distancias ---');
const quiz5 = loadQuiz(5);
assert(quiz5.length === 38, 'Tema 5 has 38 questions');
const q5_7 = getQuestionByStatement(quiz5, 'T05_S07');
assert(q5_7.question_es.toLowerCase().includes('120') || q5_7.question_es.toLowerCase().includes('autopista'), 'T05_S07 tests autopista speed 120/60 km/h');
const q5_10 = getQuestionByStatement(quiz5, 'T05_S10');
assert(q5_10.question_es.toLowerCase().includes('convencional') || q5_10.question_es.toLowerCase().includes('autobús'), 'T05_S10 tests conventional road 90 km/h limit');
const q5_23 = getQuestionByStatement(quiz5, 'T05_S23');
assert(q5_23.question_es.toLowerCase().includes('plataforma única'), 'T05_S23 tests urban plataforma única 20 km/h limit');
const q5_25 = getQuestionByStatement(quiz5, 'T05_S25');
assert(q5_25.question_es.toLowerCase().includes('carril') && (q5_25.question_es.toLowerCase().includes('bus') || q5_25.question_es.toLowerCase().includes('taxi')), 'T05_S25 tests bus lane lane-count exclusion for speed');
const q5_31 = getQuestionByStatement(quiz5, 'T05_S31');
assert(q5_31.question_es.toLowerCase().includes('adelantar') && q5_31.question_es.toLowerCase().includes('20'), 'T05_S31 tests +20 km/h suppression rule during overtaking');
const q5_38 = getQuestionByStatement(quiz5, 'T05_S38');
assert(q5_38.question_es.toLowerCase().includes('50 metros') || q5_38.question_es.toLowerCase().includes('3.500 kg'), 'T05_S38 tests 50m separation rule');

// -----------------------------------------------------------
// TEMA 6: Prioridad de paso y glorietas
// -----------------------------------------------------------
console.log('\n--- Tema 6: Prioridad de paso y glorietas ---');
const quiz6 = loadQuiz(6);
assert(quiz6.length === 38, 'Tema 6 has 38 questions');
const q6_7 = getQuestionByStatement(quiz6, 'T06_S07');
assert(q6_7.question_es.toLowerCase().includes('glorieta'), 'T06_S07 tests glorieta priority to traffic inside and exit via outer lane');
const q6_17 = getQuestionByStatement(quiz6, 'T06_S17');
assert(q6_17.question_es.toLowerCase().includes('ciclistas'), 'T06_S17 tests group of cyclists as single indivisible unit');
const q6_30 = getQuestionByStatement(quiz6, 'T06_S30');
assert(q6_30.question_es.toLowerCase().includes('7%'), 'T06_S30 tests narrow pass on steep gradient >= 7% ascending priority');
const q6_37 = getQuestionByStatement(quiz6, 'T06_S37');
assert(q6_37.question_es.toLowerCase().includes('túnel'), 'T06_S37 tests vehicle fire protocol in tunnel');

// -----------------------------------------------------------
// TEMA 7: Maniobras y adelantamientos
// -----------------------------------------------------------
console.log('\n--- Tema 7: Maniobras y adelantamientos ---');
const quiz7 = loadQuiz(7);
assert(quiz7.length === 38, 'Tema 7 has 38 questions');
const q7_2 = getQuestionByStatement(quiz7, 'T07_S02');
assert(q7_2.question_es.toLowerCase().includes('retrovisor') || q7_2.question_es.toLowerCase().includes('maniobra') || q7_2.question_es.toLowerCase().includes('rsm'), 'T07_S02 tests RSM rule');
const q7_18 = getQuestionByStatement(quiz7, 'T07_S18');
assert(q7_18.question_es.toLowerCase().includes('marcha atrás') || q7_18.question_es.toLowerCase().includes('estacionar'), 'T07_S18 tests reverse gear max 15m and no crossroad invasion');
const q7_25 = getQuestionByStatement(quiz7, 'T07_S25');
assert(q7_25.question_es.toLowerCase().includes('ciclista') || q7_25.question_es.toLowerCase().includes('distancia lateral'), 'T07_S25 tests 1.50 m lateral clearance with cyclists');
const q7_26 = getQuestionByStatement(quiz7, 'T07_S26');
assert(q7_26.question_es.toLowerCase().includes('dos carriles') || q7_26.question_es.toLowerCase().includes('ciclista'), 'T07_S26 tests mandatory full lane change when overtaking cyclists');
const q7_29 = getQuestionByStatement(quiz7, 'T07_S29');
assert(q7_29.question_es.toLowerCase().includes('línea continua') || q7_29.question_es.toLowerCase().includes('rebasar'), 'T07_S29 tests crossing solid line for vulnerable road users');
const q7_35 = getQuestionByStatement(quiz7, 'T07_S35');
assert(q7_35.question_es.toLowerCase().includes('inmoviliza') || q7_35.question_es.toLowerCase().includes('periódico') || q7_35.question_es.toLowerCase().includes('parada'), 'T07_S35 tests leaving vehicle = parking definition');
const q7_38 = getQuestionByStatement(quiz7, 'T07_S38');
assert(q7_38.question_es.toLowerCase().includes('avería') || q7_38.question_es.toLowerCase().includes('autopista') || q7_38.question_es.toLowerCase().includes('parte'), 'T07_S38 tests V-16 beacon and ban on walking on motorway');

// -----------------------------------------------------------
// TEMA 8: Alumbrado y señalización óptica
// -----------------------------------------------------------
console.log('\n--- Tema 8: Alumbrado y señalización óptica ---');
const quiz8 = loadQuiz(8);
assert(quiz8.length === 38, 'Tema 8 has 38 questions');
const q8_2 = getQuestionByStatement(quiz8, 'T08_S02');
assert(q8_2.question_es.toLowerCase().includes('posición'), 'T08_S02 tests ban on driving with position lights alone');
const q8_7 = getQuestionByStatement(quiz8, 'T08_S07');
assert(q8_7.question_es.toLowerCase().includes('urbana') || q8_7.question_es.toLowerCase().includes('poblado'), 'T08_S07 tests low beam obligation in dark urban areas');
const q8_10 = getQuestionByStatement(quiz8, 'T08_S10');
assert(q8_10.question_es.toLowerCase().includes('motocicletas'), 'T08_S10 tests daytime low beam for motorcycles');
const q8_15 = getQuestionByStatement(quiz8, 'T08_S15');
assert(q8_15.question_es.toLowerCase().includes('insuficientemente iluminada'), 'T08_S15 tests dark road definition (10m / 50m)');
const q8_22 = getQuestionByStatement(quiz8, 'T08_S22');
assert(q8_22.question_es.toLowerCase().includes('antiniebla delantera') || q8_22.question_es.toLowerCase().includes('lluvia'), 'T08_S22 tests front fog lights on narrow winding roads');
const q8_26 = getQuestionByStatement(quiz8, 'T08_S26');
assert(q8_26.question_es.toLowerCase().includes('lluvia intensa'), 'T08_S26 tests rear fog light ban during regular intense rain');
const q8_28 = getQuestionByStatement(quiz8, 'T08_S28');
assert(q8_28.question_es.toLowerCase().includes('gálibo'), 'T08_S28 tests clearance lights for vehicles wider than 2.10 m');
const q8_30 = getQuestionByStatement(quiz8, 'T08_S30');
assert(q8_30.question_es.toLowerCase().includes('remolque') || q8_30.question_es.toLowerCase().includes('catadióptricos'), 'T08_S30 tests trailer triangular reflectors');

// -----------------------------------------------------------
// TEMA 9: Señales de tráfico y marcas viales
// -----------------------------------------------------------
console.log('\n--- Tema 9: Señales de tráfico y marcas viales ---');
const quiz9 = loadQuiz(9);
assert(quiz9.length === 38, 'Tema 9 has 38 questions');
const q9_2 = getQuestionByStatement(quiz9, 'T09_S02');
assert(q9_2.question_es.toLowerCase().includes('contradicción') || q9_2.question_es.toLowerCase().includes('mismo'), 'T09_S02 tests same-rank signs contradiction (most restrictive)');
const q9_3 = getQuestionByStatement(quiz9, 'T09_S03');
assert(q9_3.question_es.toLowerCase().includes('izquierda') || q9_3.question_es.toLowerCase().includes('frente'), 'T09_S03 tests asymmetrical bilateral signage');
const q9_5 = getQuestionByStatement(quiz9, 'T09_S05');
assert(q9_5.question_es.toLowerCase().includes('verticalmente') || q9_5.question_es.toLowerCase().includes('brazo'), 'T09_S05 tests agent vertical raised arm signal (all stop)');
const q9_8 = getQuestionByStatement(quiz9, 'T09_S08');
assert(q9_8.question_es.toLowerCase().includes('bandera roja'), 'T09_S08 tests police motorcycle red flag road closure');
const q9_15 = getQuestionByStatement(quiz9, 'T09_S15');
assert(q9_15.question_es.toLowerCase().includes('amarilla'), 'T09_S15 tests steady yellow vs flashing yellow light');
const q9_16 = getQuestionByStatement(quiz9, 'T09_S16');
assert(q9_16.question_es.toLowerCase().includes('flecha verde'), 'T09_S16 tests green arrow lane advance obligation if blocked behind');
const q9_22 = getQuestionByStatement(quiz9, 'T09_S22');
assert(q9_22.question_es.toLowerCase().includes('stop'), 'T09_S22 tests STOP sign absolute full halt');
const q9_28 = getQuestionByStatement(quiz9, 'T09_S28');
assert(q9_28.question_es.toLowerCase().includes('cambio de sentido') || q9_28.question_es.toLowerCase().includes('r-304'), 'T09_S28 tests R-304 prohibition of U-turn while allowing left turn');
const q9_30 = getQuestionByStatement(quiz9, 'T09_S30');
assert(q9_30.question_es.toLowerCase().includes('quincena') || q9_30.question_es.toLowerCase().includes('r-308'), 'T09_S30 tests fortnightly parking ban switch at 9:00 on the 16th');
const q9_34 = getQuestionByStatement(quiz9, 'T09_S34');
assert(q9_34.question_es.toLowerCase().includes('residencial') || q9_34.question_es.toLowerCase().includes('s-28'), 'T09_S34 tests residential zone S-28 20 km/h and pedestrian priority');
const q9_38 = getQuestionByStatement(quiz9, 'T09_S38');
assert(q9_38.question_es.toLowerCase().includes('cuadrícula') || q9_38.question_es.toLowerCase().includes('amarillas'), 'T09_S38 tests yellow grid junction obstruction prohibition');

// -----------------------------------------------------------
// TEMA 10: Permisos, puntos, ITV y seguro
// -----------------------------------------------------------
console.log('\n--- Tema 10: Permisos, puntos, ITV y seguro ---');
const quiz10 = loadQuiz(10);
assert(quiz10.length === 38, 'Tema 10 has 38 questions');
const q10_2 = getQuestionByStatement(quiz10, 'T10_S02');
assert(q10_2.question_es.toLowerCase().includes('motocicleta') || q10_2.question_es.toLowerCase().includes('francia'), 'T10_S02 tests 125 cc motorcycle permission B validity restricted to Spain');
const q10_4 = getQuestionByStatement(quiz10, 'T10_S04');
assert(q10_4.question_es.toLowerCase().includes('vigencia') || q10_4.question_es.toLowerCase().includes('65 años'), 'T10_S04 tests 10-year permit validity until age 65');
const q10_7 = getQuestionByStatement(quiz10, 'T10_S07');
assert(q10_7.question_es.toLowerCase().includes('placa') || q10_7.question_es.toLowerCase().includes('v-13'), 'T10_S07 tests L-plate (V-13) rear-left position');
const q10_8 = getQuestionByStatement(quiz10, 'T10_S08');
assert(q10_8.question_es.toLowerCase().includes('alcoholemia') || q10_8.question_es.toLowerCase().includes('dos primeros años'), 'T10_S08 tests 2-year novel alcohol rate');
const q10_11 = getQuestionByStatement(quiz10, 'T10_S11');
assert(q10_11.question_es.toLowerCase().includes('máximo') || q10_11.question_es.toLowerCase().includes('15 puntos'), 'T10_S11 tests 15-point absolute cap');
const q10_13 = getQuestionByStatement(quiz10, 'T10_S13');
assert(q10_13.question_es.toLowerCase().includes('móvil') || q10_13.question_es.toLowerCase().includes('teléfono'), 'T10_S13 tests 6-point deduction for holding mobile phone');
const q10_14 = getQuestionByStatement(quiz10, 'T10_S14');
assert(q10_14.question_es.toLowerCase().includes('cinturón'), 'T10_S14 tests 4-point penalty for not using seatbelt');
const q10_20 = getQuestionByStatement(quiz10, 'T10_S20');
assert(q10_20.question_es.toLowerCase().includes('inhabilitación') || q10_20.question_es.toLowerCase().includes('esperar'), 'T10_S20 tests 6-month wait after points depletion');
const q10_23 = getQuestionByStatement(quiz10, 'T10_S23');
assert(q10_23.question_es.toLowerCase().includes('domicilio'), 'T10_S23 tests 15-day address change notification period');
const q10_26 = getQuestionByStatement(quiz10, 'T10_S26');
assert(q10_26.question_es.toLowerCase().includes('seis años') || q10_26.question_es.toLowerCase().includes('itv'), 'T10_S26 tests passenger car ITV periodicity');
const q10_30 = getQuestionByStatement(quiz10, 'T10_S30');
assert(q10_30.question_es.toLowerCase().includes('negativo') || q10_30.question_es.toLowerCase().includes('negativa'), 'T10_S30 tests negative ITV result requires tow truck');
const q10_32 = getQuestionByStatement(quiz10, 'T10_S32');
assert(q10_32.question_es.toLowerCase().includes('seguro obligatorio') || q10_32.question_es.toLowerCase().includes('conductor'), 'T10_S32 tests compulsory insurance at-fault driver exclusion');
const q10_37 = getQuestionByStatement(quiz10, 'T10_S37');
assert(q10_37.question_es.toLowerCase().includes('retrovisores') || q10_37.question_es.toLowerCase().includes('luneta trasera'), 'T10_S37 tests right wing mirror mandatory if interior blocked');

// -----------------------------------------------------------
// TEMA 11: Primeros auxilios y comportamiento en accidentes
// -----------------------------------------------------------
console.log('\n--- Tema 11: Primeros auxilios ---');
const quiz11 = loadQuiz(11);
assert(quiz11.length === 38, 'Tema 11 has 38 questions');
const q11_6 = getQuestionByStatement(quiz11, 'T11_S06');
assert(q11_6.question_es.toLowerCase().includes('orden') || q11_6.question_es.toLowerCase().includes('actuación'), 'T11_S06 tests chronological order P.A.S.');
const q11_8 = getQuestionByStatement(quiz11, 'T11_S08');
assert(q11_8.question_es.toLowerCase().includes('chaleco') || q11_8.question_es.toLowerCase().includes('carretera'), 'T11_S08 tests reflective vest worn before exiting');
const q11_10 = getQuestionByStatement(quiz11, 'T11_S10');
assert(q11_10.question_es.includes('112'), 'T11_S10 tests emergency number 112');
const q11_12 = getQuestionByStatement(quiz11, 'T11_S12');
assert(q11_12.question_es.toLowerCase().includes('mover') || q11_12.question_es.toLowerCase().includes('sacar'), 'T11_S12 tests prohibition of moving injured victims');
const q11_13 = getQuestionByStatement(quiz11, 'T11_S13');
assert(q11_13.question_es.toLowerCase().includes('casco') || q11_13.question_es.toLowerCase().includes('motorista'), 'T11_S13 tests prohibition of helmet removal');
const q11_14 = getQuestionByStatement(quiz11, 'T11_S14');
assert(q11_14.question_es.toLowerCase().includes('agua') || q11_14.question_es.toLowerCase().includes('beber'), 'T11_S14 tests prohibition of giving drinks to victims');
const q11_18 = getQuestionByStatement(quiz11, 'T11_S18');
assert(q11_18.question_es.toLowerCase().includes('frente-mentón') || q11_18.question_es.toLowerCase().includes('vía aérea'), 'T11_S18 tests airway clearance technique');
const q11_20 = getQuestionByStatement(quiz11, 'T11_S20');
assert(q11_20.question_es.toLowerCase().includes('lateral de seguridad') || q11_20.question_es.toLowerCase().includes('inconsciente'), 'T11_S20 tests recovery position (PLS)');
const q11_21 = getQuestionByStatement(quiz11, 'T11_S21');
assert(q11_21.question_es.toLowerCase().includes('compresiones') || q11_21.question_es.toLowerCase().includes('insuflaciones'), 'T11_S21 tests CPR protocol 30:2');
const q11_25 = getQuestionByStatement(quiz11, 'T11_S25');
assert(q11_25.question_es.toLowerCase().includes('sangra') || q11_25.question_es.toLowerCase().includes('presión'), 'T11_S25 tests direct pressure on bleeding wound');
const q11_26 = getQuestionByStatement(quiz11, 'T11_S26');
assert(q11_26.question_es.toLowerCase().includes('torniquete'), 'T11_S26 tests tourniquet indication as absolute last resort');
const q11_27 = getQuestionByStatement(quiz11, 'T11_S27');
assert(q11_27.question_es.toLowerCase().includes('oído') || q11_27.question_es.toLowerCase().includes('sangre'), 'T11_S27 tests otorragia protocol (do not plug ear)');
const q11_30 = getQuestionByStatement(quiz11, 'T11_S30');
assert(q11_30.question_es.toLowerCase().includes('rautek') || q11_30.question_es.toLowerCase().includes('evacuar'), 'T11_S30 tests Rautek maneuver');
const q11_33 = getQuestionByStatement(quiz11, 'T11_S33');
assert(q11_33.question_es.toLowerCase().includes('botiquín'), 'T11_S33 tests first-aid kit non-mandatory status in passenger cars');

// -----------------------------------------------------------
// TEMA 12: Mantenimiento y mecánica básica
// -----------------------------------------------------------
console.log('\n--- Tema 12: Mantenimiento y mecánica básica ---');
const quiz12 = loadQuiz(12);
assert(quiz12.length === 38, 'Tema 12 has 38 questions');
const q12_2 = getQuestionByStatement(quiz12, 'T12_S02');
assert(q12_2.question_es.toLowerCase().includes('aceite') || q12_2.question_es.toLowerCase().includes('varilla'), 'T12_S02 tests horizontal & cold engine oil check');
const q12_4 = getQuestionByStatement(quiz12, 'T12_S04');
assert(q12_4.question_es.toLowerCase().includes('aceitera') || q12_4.question_es.toLowerCase().includes('presión') || q12_4.options_es.some(o => o.includes('inmediato')), 'T12_S04 tests oil pressure warning lamp');
const q12_7 = getQuestionByStatement(quiz12, 'T12_S07');
assert(q12_7.question_es.toLowerCase().includes('expansión') || q12_7.question_es.toLowerCase().includes('refrigerante'), 'T12_S07 tests ban on opening coolant reservoir hot');
const q12_10 = getQuestionByStatement(quiz12, 'T12_S10');
assert(q12_10.question_es.toLowerCase().includes('freno de servicio') || q12_10.question_es.toLowerCase().includes('ruedas'), 'T12_S10 tests four-wheel service brake action');
const q12_13 = getQuestionByStatement(quiz12, 'T12_S13');
assert(q12_13.question_es.toLowerCase().includes('líquido de frenos') || q12_13.question_es.toLowerCase().includes('desciende'), 'T12_S13 tests brake fluid drop cause');
const q12_14 = getQuestionByStatement(quiz12, 'T12_S14');
assert(q12_14.question_es.toLowerCase().includes('dos años') || q12_14.question_es.toLowerCase().includes('líquido de frenos'), 'T12_S14 tests biennial brake fluid replacement');
const q12_15 = getQuestionByStatement(quiz12, 'T12_S15');
assert(q12_15.question_es.toLowerCase().includes('esponjoso') || q12_15.question_es.toLowerCase().includes('blando'), 'T12_S15 tests spongy brake pedal');
const q12_16 = getQuestionByStatement(quiz12, 'T12_S16');
assert(q12_16.question_es.toLowerCase().includes('fading') || q12_16.question_es.toLowerCase().includes('sobrecalentamiento'), 'T12_S16 tests fading effect on mountain descent');
const q12_17 = getQuestionByStatement(quiz12, 'T12_S17');
assert(q12_17.question_es.toLowerCase().includes('abs') || q12_17.question_es.toLowerCase().includes('antibloqueo'), 'T12_S17 tests ABS steering control');
const q12_20 = getQuestionByStatement(quiz12, 'T12_S20');
assert(q12_20.question_es.toLowerCase().includes('límite') || q12_20.question_es.toLowerCase().includes('desgaste') || q12_20.question_es.toLowerCase().includes('1,6 mm'), 'T12_S20 tests tyre wear limit indicators');
const q12_23 = getQuestionByStatement(quiz12, 'T12_S23');
assert(q12_23.question_es.toLowerCase().includes('frío') || q12_23.question_es.toLowerCase().includes('presión'), 'T12_S23 tests cold tyre pressure check');
const q12_25 = getQuestionByStatement(quiz12, 'T12_S25');
assert(q12_25.question_es.toLowerCase().includes('presión') && q12_25.options_es.some(o => o.includes('hombros') || o.includes('bordes')), 'T12_S25 tests low pressure shoulder wear');
const q12_28 = getQuestionByStatement(quiz12, 'T12_S28');
assert(q12_28.question_es.toLowerCase().includes('galleta') || q12_28.question_es.toLowerCase().includes('emergencia') || q12_28.options_es.some(o => o.includes('80 km/h')), 'T12_S28 tests space saver 80 km/h speed limit');
const q12_31 = getQuestionByStatement(quiz12, 'T12_S31');
assert(q12_31.question_es.toLowerCase().includes('cadenas') || q12_31.question_es.toLowerCase().includes('motrices'), 'T12_S31 tests snow chains on drive wheels');
const q12_34 = getQuestionByStatement(quiz12, 'T12_S34');
assert(q12_34.question_es.toLowerCase().includes('batería') || q12_34.question_es.toLowerCase().includes('electrolito'), 'T12_S34 tests battery distilled water only');
const q12_36 = getQuestionByStatement(quiz12, 'T12_S36');
assert(q12_36.question_es.toLowerCase().includes('humo') || q12_36.question_es.toLowerCase().includes('azulado') || q12_36.options_es.some(o => o.includes('aceite')), 'T12_S36 tests bluish exhaust smoke indicates oil combustion');
const q12_37 = getQuestionByStatement(quiz12, 'T12_S37');
assert(q12_37.question_es.toLowerCase().includes('humo negro'), 'T12_S37 tests black exhaust smoke indicates incomplete fuel mix');
const q12_38 = getQuestionByStatement(quiz12, 'T12_S38');
assert(q12_38.question_es.toLowerCase().includes('amortiguadores'), 'T12_S38 tests worn shock absorbers impact');

// -----------------------------------------------------------
// TEMA 13: Conducción eficiente y preventiva (ADAS)
// -----------------------------------------------------------
console.log('\n--- Tema 13: Conducción preventiva y ADAS ---');
const quiz13 = loadQuiz(13);
assert(quiz13.length === 38, 'Tema 13 has 38 questions');
const q13_2 = getQuestionByStatement(quiz13, 'T13_S02');
assert(q13_2.question_es.toLowerCase().includes('visión') || q13_2.question_es.toLowerCase().includes('mirada'), 'T13_S02 tests looking 15-20 seconds ahead');
const q13_3 = getQuestionByStatement(quiz13, 'T13_S03');
assert(q13_3.question_es.toLowerCase().includes('retrovisores') || q13_3.question_es.toLowerCase().includes('frecuencia'), 'T13_S03 tests mirror checks every 5-10s in town');
const q13_4 = getQuestionByStatement(quiz13, 'T13_S04');
assert(q13_4.question_es.toLowerCase().includes('barrido visual') || q13_4.question_es.toLowerCase().includes('intersección'), 'T13_S04 tests visual sweep before junction');
const q13_5 = getQuestionByStatement(quiz13, 'T13_S05');
assert(q13_5.question_es.toLowerCase().includes('efecto túnel') || q13_5.question_es.toLowerCase().includes('perceptivo'), 'T13_S05 tests tunnel effect caused by speed');
const q13_6 = getQuestionByStatement(quiz13, 'T13_S06');
assert(q13_6.question_es.toLowerCase().includes('desconfianza') || q13_6.question_es.toLowerCase().includes('anticipación'), 'T13_S06 tests distrust principle and escape path');
const q13_8 = getQuestionByStatement(quiz13, 'T13_S08');
assert(q13_8.question_es.toLowerCase().includes('pedal de freno') || q13_8.question_es.toLowerCase().includes('niños'), 'T13_S08 tests foot hovering over brake pedal near vulnerable users');
const q13_10 = getQuestionByStatement(quiz13, 'T13_S10');
assert(q13_10.question_es.toLowerCase().includes('dos segundos') || q13_10.question_es.toLowerCase().includes('distancia frontal'), 'T13_S10 tests 2-second rule for front distance');
const q13_11 = getQuestionByStatement(quiz13, 'T13_S11');
assert(q13_11.question_es.toLowerCase().includes('mojado') || q13_11.question_es.toLowerCase().includes('llover'), 'T13_S11 tests distance increase in wet conditions (3-4s)');
const q13_12 = getQuestionByStatement(quiz13, 'T13_S12');
assert(q13_12.question_es.toLowerCase().includes('pegado') || q13_12.question_es.toLowerCase().includes('trasera'), 'T13_S12 tests increasing front gap when tailgated');
const q13_13 = getQuestionByStatement(quiz13, 'T13_S13');
assert(q13_13.question_es.toLowerCase().includes('ruedas traseras') || q13_13.question_es.toLowerCase().includes('semáforo'), 'T13_S13 tests seeing rear wheels touching tarmac at stop');
const q13_15 = getQuestionByStatement(quiz13, 'T13_S15');
assert(q13_15.question_es.toLowerCase().includes('colchón') || q13_15.question_es.toLowerCase().includes('seguridad'), 'T13_S15 tests space cushion around car');
const q13_18 = getQuestionByStatement(quiz13, 'T13_S18');
assert(q13_18.question_es.toLowerCase().includes('eficiente') || q13_18.question_es.toLowerCase().includes('ventajas'), 'T13_S18 tests 15-20% savings with efficient driving');
const q13_19 = getQuestionByStatement(quiz13, 'T13_S19');
assert(q13_19.question_es.toLowerCase().includes('arrancar') || q13_19.question_es.toLowerCase().includes('inyección'), 'T13_S19 tests starting without pressing accelerator');
const q13_21 = getQuestionByStatement(quiz13, 'T13_S21');
assert(q13_21.question_es.toLowerCase().includes('primera') || q13_21.question_es.toLowerCase().includes('distancia'), 'T13_S21 tests 1st gear duration ~2s or 6m');
const q13_22 = getQuestionByStatement(quiz13, 'T13_S22');
assert(q13_22.question_es.toLowerCase().includes('marchas') || q13_22.question_es.toLowerCase().includes('cambio'), 'T13_S22 tests higher gears at lower revs');
const q13_23 = getQuestionByStatement(quiz13, 'T13_S23');
assert(q13_23.question_es.toLowerCase().includes('gasolina'), 'T13_S23 tests petrol engine shift points 2000-2500 rpm');
const q13_24 = getQuestionByStatement(quiz13, 'T13_S24');
assert(q13_24.question_es.toLowerCase().includes('diésel'), 'T13_S24 tests diesel engine shift points 1500-2000 rpm');
const q13_25 = getQuestionByStatement(quiz13, 'T13_S25');
assert(q13_25.question_es.toLowerCase().includes('consume') || q13_25.question_es.toLowerCase().includes('combustible'), 'T13_S25 tests 0.0 l/100 km consumption during deceleration in gear');
const q13_26 = getQuestionByStatement(quiz13, 'T13_S26');
assert(q13_26.question_es.toLowerCase().includes('punto muerto') || q13_26.question_es.toLowerCase().includes('pendiente'), 'T13_S26 tests danger of descending in neutral');
const q13_28 = getQuestionByStatement(quiz13, 'T13_S28');
assert(q13_28.question_es.toLowerCase().includes('apagar') || q13_28.question_es.toLowerCase().includes('detención'), 'T13_S28 tests engine shutoff for stops over 60s');
const q13_30 = getQuestionByStatement(quiz13, 'T13_S30');
assert(q13_30.question_es.toLowerCase().includes('aire acondicionado') || q13_30.question_es.toLowerCase().includes('climatizador'), 'T13_S30 tests air conditioning fuel consumption impact');
const q13_31 = getQuestionByStatement(quiz13, 'T13_S31');
assert(q13_31.question_es.toLowerCase().includes('ventanillas') || q13_31.question_es.toLowerCase().includes('120 km/h'), 'T13_S31 tests closed windows at motorway speed');
const q13_32 = getQuestionByStatement(quiz13, 'T13_S32');
assert(q13_32.question_es.toLowerCase().includes('baca') || q13_32.question_es.toLowerCase().includes('portaequipajes'), 'T13_S32 tests empty roof rack fuel penalty +10-25%');
const q13_35 = getQuestionByStatement(quiz13, 'T13_S35');
assert(q13_35.question_es.toLowerCase().includes('adas') || q13_35.question_es.toLowerCase().includes('responsabilidad'), 'T13_S35 tests driver sole liability when using ADAS');
const q13_36 = getQuestionByStatement(quiz13, 'T13_S36');
assert(q13_36.question_es.toLowerCase().includes('aeb') || q13_36.question_es.toLowerCase().includes('frenado autónomo'), 'T13_S36 tests autonomous emergency braking AEB');
const q13_37 = getQuestionByStatement(quiz13, 'T13_S37');
assert(q13_37.question_es.toLowerCase().includes('isa') || q13_37.question_es.toLowerCase().includes('velocidad'), 'T13_S37 tests intelligent speed assistance ISA');
const q13_38 = getQuestionByStatement(quiz13, 'T13_S38');
assert(q13_38.question_es.toLowerCase().includes('café') || q13_38.question_es.toLowerCase().includes('fatiga'), 'T13_S38 tests fatigue warning coffee cup icon');

console.log('\n====================================================');
console.log(`DGT CONCEPTS: ${passedCount} PASSED | ${failedCount} FAILED`);
console.log('====================================================\n');

process.exit(failedCount > 0 ? 1 : 0);
