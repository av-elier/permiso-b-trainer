/**
 * verify_visual_scene_geometry.js
 * Scene rules for the SVG road diagrams that the markup gate (verify_visual_svg_markup.js)
 * cannot see. Every visual is rebuilt through the generator's scene registry
 * (scripts/add_dgt_visual_signs.js) and checked against:
 * 1. Regime: a plan-view scene with vehicles states its traffic regime.
 * 2. Right-hand traffic: in two-way scenes, vehicles heading right stay below the centre point,
 *    heading left above it, and likewise for the vertical axis.
 * 3. Projection: an elevation scene uses profile vehicles only, a plan-view scene top-down ones.
 * 4. Mounting: every vertical sign and traffic light stands on a pole reaching out beneath it,
 *    and every lane signal hangs from a gantry beam that spans it.
 * 5. Stop line: a plan-view scene with a STOP sign or a red light and an approaching vehicle paints one.
 * 6. Direction cue: a one-way road carries at least one painted lane arrow.
 * 7. Bounds: every vehicle lies inside the 240 x 160 frame.
 * 8. Text and picture agree: a vehicle colour named in the question is present in the scene.
 * 9. The stored `img` is exactly what the generator produces now (no stale bundle).
 *
 * Regenerate visuals with: node scripts/add_dgt_visual_signs.js && node scripts/sync_all_topics.js
 */

const fs = require('fs');
const path = require('path');
const { VISUALS, buildVisual, toDataUri } = require('../scripts/add_dgt_visual_signs');

console.log('====================================================');
console.log('  VERIFYING VISUAL SCENE GEOMETRY (ROAD DIAGRAMS)   ');
console.log('====================================================\n');

const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const TOPICS = [9, 6, 4];
const TOP_DOWN = new Set(['car', 'truck', 'trailer', 'bike', 'tram', 'bus']);
const HALF_LENGTH = { car: 15, truck: 26, trailer: 11, bike: 8, tram: 30, bus: 24, 'side-car': 20 };
const COLOURS = { azul: '#1d4ed8', rojo: '#b91c1c', roja: '#b91c1c', verde: '#16a34a' };
const VEHICLE_NOUN = 'turismos?|coches?|veh[ií]culos?|motocicletas?|motos?|cami[oó]nes|cami[oó]n|furg[oó]nes|furg[oó]n|autobuses|autob[uú]s|bicicletas?';
const COLOUR_ADJ = 'azules|azul|rojos|rojas|rojo|roja|verdes|verde';
const NOUN_THEN_COLOUR = new RegExp(`\\b(?:${VEHICLE_NOUN})\\s+(${COLOUR_ADJ})\\b`, 'i');
const COLOUR_THEN_NOUN = new RegExp(`\\b(${COLOUR_ADJ})\\s+(?:${VEHICLE_NOUN})\\b`, 'i');

const failures = {};
const fail = (rule, id, message) => {
    if (!failures[rule]) failures[rule] = [];
    failures[rule].push(`${id}: ${message}`);
};

function checkScene(id, q) {
    const { svg, scene } = buildVisual(id);
    const vehicles = scene.placed;
    const plan = scene.view !== 'side';
    const topDown = vehicles.filter((v) => TOP_DOWN.has(v.kind));

    if (!plan && topDown.length) fail('projection', id, 'elevation scene contains top-down vehicles');
    if (plan && vehicles.some((v) => v.kind === 'side-car')) fail('projection', id, 'plan-view scene contains a profile vehicle');

    if (plan && topDown.length) {
        if (!scene.regime) {
            fail('regime', id, 'plan-view scene with vehicles declares no traffic regime');
        } else if (scene.regime === 'two-way') {
            if (!scene.center) {
                fail('regime', id, 'two-way scene declares no centre point');
            } else {
                const [cx, cy] = scene.center;
                for (const v of topDown) {
                    // Rail vehicles follow their tracks, which may run along the centre of the road.
                    if (v.kind === 'tram') continue;
                    const rad = (v.deg * Math.PI) / 180;
                    const c = Math.cos(rad);
                    const s = Math.sin(rad);
                    if (Math.abs(c) < 0.35) {
                        const up = s < 0;
                        if (up ? v.x <= cx : v.x >= cx) {
                            fail('right-hand-traffic', id, `${v.kind} at (${v.x}, ${v.y}) heading ${up ? 'up' : 'down'} is on the wrong side of x=${cx}`);
                        }
                    } else if (Math.abs(s) < 0.35) {
                        const right = c > 0;
                        if (right ? v.y <= cy : v.y >= cy) {
                            fail('right-hand-traffic', id, `${v.kind} at (${v.x}, ${v.y}) heading ${right ? 'right' : 'left'} is on the wrong side of y=${cy}`);
                        }
                    }
                }
            }
        }
    }

    for (const sign of scene.signs) {
        if (sign.kind === 'lane-signal') {
            const hung = scene.gantries.some((g) => sign.x >= g.x1 - 1 && sign.x <= g.x2 + 1 && sign.y >= g.y1 - 1 && sign.y <= g.y2 + 1);
            if (!hung) fail('mounting', id, `lane signal at (${sign.x}, ${sign.y}) hangs from no gantry beam`);
            continue;
        }
        const supported = scene.poles.some((p) => Math.abs(p.x - sign.x) <= 3 && p.yTop <= sign.bottom + 6 && p.yBottom >= sign.bottom - 6 && p.yBottom - p.yTop >= 10);
        if (!supported) fail('mounting', id, `${sign.kind} at (${sign.x}, ${sign.y}) stands on no pole`);
    }

    const demandsStop = scene.signs.some((sign) => sign.kind === 'stop' || sign.kind === 'red-light');
    if (plan && demandsStop && topDown.length && !scene.features.includes('stop-line')) {
        fail('stop-line', id, 'STOP sign or red light with an approaching vehicle but no stop line painted');
    }
    if (scene.regime === 'one-way' && !scene.features.includes('lane-arrow')) {
        fail('direction-cue', id, 'one-way road without a painted lane arrow');
    }

    for (const v of vehicles) {
        const half = HALF_LENGTH[v.kind] || 16;
        if (v.x - half < 0 || v.x + half > 240 || v.y - half < 0 || v.y + half > 160) {
            fail('bounds', id, `${v.kind} at (${v.x}, ${v.y}) leaves the 240 x 160 frame`);
        }
    }

    if (q) {
        const text = q.question_es || '';
        const m = NOUN_THEN_COLOUR.exec(text) || COLOUR_THEN_NOUN.exec(text);
        if (m && !vehicles.some((v) => v.color === COLOURS[m[1].toLowerCase()])) {
            fail('text-picture', id, `question names a ${m[1]} vehicle but the scene has none`);
        }
        if (q.img !== toDataUri(svg)) {
            fail('bundle', id, 'stored img differs from the generator output (run scripts/add_dgt_visual_signs.js and scripts/sync_all_topics.js)');
        }
    }
}

let questions = 0;
for (const t of TOPICS) {
    const bank = JSON.parse(fs.readFileSync(path.join(DATA_DIR, `tema_${t}_quiz.json`), 'utf-8'));
    const byId = new Map(bank.map((q) => [q.id, q]));
    for (const id of Object.keys(VISUALS).filter((key) => key.startsWith(`quiz_t${t}_`))) {
        questions++;
        checkScene(id, byId.get(id));
    }
}

const RULES = [
    ['regime', 'every plan-view scene with vehicles declares its traffic regime'],
    ['right-hand-traffic', 'vehicles in two-way scenes keep to the right of the centre point'],
    ['projection', 'each scene uses a single projection for its vehicles'],
    ['mounting', 'every sign, light and lane signal is mounted on a pole or gantry'],
    ['stop-line', 'STOP signs and red lights with an approaching vehicle paint a stop line'],
    ['direction-cue', 'one-way roads carry a painted lane arrow'],
    ['bounds', 'every vehicle lies inside the frame'],
    ['text-picture', 'vehicle colours named in the question exist in the scene'],
    ['bundle', 'stored img matches the generator output for every visual']
];

let failed = 0;
console.log(`Scenes checked: ${questions}\n`);
for (const [rule, title] of RULES) {
    const list = failures[rule] || [];
    if (list.length) {
        failed++;
        console.error(`  ✗ FAIL: ${title} (${list.length} scene(s))`);
        list.slice(0, 8).forEach((line) => console.error(`      ${line}`));
    } else {
        console.log(`  ✓ PASS: ${title}`);
    }
}

console.log('\n====================================================');
console.log(`VISUAL SCENE GEOMETRY: ${RULES.length - failed} PASSED | ${failed} FAILED`);
console.log('====================================================\n');
process.exit(failed > 0 ? 1 : 0);
