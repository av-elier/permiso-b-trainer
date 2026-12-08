/**
 * add_dgt_visual_signs.js
 * Idempotent generator that embeds authentic, 100% offline DGT sign / road-diagram
 * visuals into Tema 9, Tema 6 and Tema 4 quiz questions as `img` data URIs.
 *
 *   node scripts/add_dgt_visual_signs.js      (then run scripts/sync_all_topics.js)
 *
 * Design rules:
 *  - Every visual is a self-contained SVG data URI: no external URLs, nothing to fetch,
 *    no Russian text, and no label that reveals the correct answer.
 *  - Only authentic pictogram content may carry text (STOP, 50, 5,5 t, 4 km, 1-15, BUS).
 *  - Each SVG has its own light backdrop card so it stays crisp on the dark app shell.
 *  - A scene shows the situation before the driver's decision, never its outcome. No vehicle is drawn
 *    where the correct answer puts it (at a stop or give-way line, in a queue, on the hard shoulder,
 *    on the named side of an island) and no series of panels is laid out in approach order.
 *  - `options_es`, `options_ru`, `correct_index` and `is_trap` are never touched.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');

// DGT sign palette
const RED = '#d0202f';
const BLUE = '#0b5aa6';
const YEL = '#f6c700';
const W = '#ffffff';
const K = '#111111';
const ASPH = '#6b7280';
const DARK = '#1f2937';
const GRASS = '#cfe0c3';
const OTHER = '#b91c1c';
const ME = '#1d4ed8';

const f = (n) => Math.round(n * 100) / 100;
const poly = (pts) => pts.map((p) => `${f(p[0])},${f(p[1])}`).join(' ');
const rot = (cx, cy, deg, inner) => `<g transform='rotate(${deg} ${f(cx)} ${f(cy)})'>${inner}</g>`;
const FONT = `font-family='Arial,Helvetica,sans-serif' font-weight='bold' text-anchor='middle'`;

// ---------------------------------------------------------------- scene registry
// While a visual is being built, primitives record what they placed and where. The markup gate
// (tests/verify_visual_svg_markup.js) only sees the SVG string; tests/verify_visual_scene_geometry.js
// reads this registry to enforce the scene rules markup cannot express: right-hand traffic, one
// projection per scene, mounted signs, stop lines and direction cues on one-way roads.
const scene = { view: 'top', regime: null, center: null, placed: [], signs: [], poles: [], gantries: [], features: [] };
const resetScene = () => Object.assign(scene, { view: 'top', regime: null, center: null, placed: [], signs: [], poles: [], gantries: [], features: [] });
const note = (feature) => { scene.features.push(feature); };
const mount = (kind, x, y, bottom) => { scene.signs.push({ kind, x, y, bottom }); };
const place = (kind, x, y, deg, color) => { scene.placed.push({ kind, x, y, deg, color }); };
// Traffic regime of the carriageway the vehicles stand on. 'two-way' takes the centre point that
// right-hand traffic is measured from; a 'reversible' lane has no fixed side.
const traffic = (regime, cx = null, cy = null) => { scene.regime = regime; scene.center = [cx, cy]; };

// ---------------------------------------------------------------- sign primitives

function stopSign(cx, cy, r) {
    mount('stop', cx, cy, cy + r);
    const pts = [];
    for (let i = 0; i < 8; i++) {
        const a = Math.PI / 8 + (i * Math.PI) / 4;
        pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    return (
        `<polygon points='${poly(pts)}' fill='${RED}' stroke='${W}' stroke-width='${f(r * 0.08)}' stroke-linejoin='round'/>` +
        `<text x='${f(cx)}' y='${f(cy + r * 0.27)}' ${FONT} font-size='${f(r * 0.6)}' fill='${W}'>STOP</text>`
    );
}

// Equilateral triangle around its centroid. dir = 1 apex up (danger), -1 apex down (yield).
function triPts(cx, cy, R, dir, k = 1) {
    const a = dir > 0 ? -Math.PI / 2 : Math.PI / 2;
    return [a, a + (2 * Math.PI) / 3, a + (4 * Math.PI) / 3].map((t) => [
        cx + R * k * Math.cos(t),
        cy + R * k * Math.sin(t)
    ]);
}
const tri = (cx, cy, R, dir, fill) => `<polygon points='${poly(triPts(cx, cy, R, dir))}' fill='${fill}'/>`;

// R-1 / P-1 Ceda el paso: inverted triangle, red border, white field (yellow on roadworks).
const yieldSign = (cx, cy, R, field = W) =>
    mount('yield', cx, cy, cy + R) + tri(cx, cy, R, -1, RED) + `<polygon points='${poly(triPts(cx, cy, R, -1, 0.7))}' fill='${field}'/>`;

// P-series danger: upright triangle, red border, white field, black pictogram.
const dangerSign = (cx, cy, R, glyph, field = W) =>
    mount('danger', cx, cy, cy + R / 2) + tri(cx, cy, R, 1, RED) + `<polygon points='${poly(triPts(cx, cy, R, 1, 0.7))}' fill='${field}'/>` + glyph;

// R-3 Calzada con prioridad: yellow diamond with white rim.
const priorityRoadSign = (cx, cy, s) => mount('priority-road', cx, cy, cy + s) +
    `<polygon points='${poly([[cx, cy - s], [cx + s, cy], [cx, cy + s], [cx - s, cy]])}' fill='${YEL}' stroke='${W}' stroke-width='${f(s * 0.18)}' stroke-linejoin='round'/>`;

// R-100..R-500 family: white disc with red rim (rim = 20% of the diameter).
const prohib = (cx, cy, r, glyph) => mount('prohibition', cx, cy, cy + r) +
    `<circle cx='${f(cx)}' cy='${f(cy)}' r='${f(r)}' fill='${RED}'/><circle cx='${f(cx)}' cy='${f(cy)}' r='${f(r * 0.8)}' fill='${W}'/>` + glyph;
// Red bar from top-left to bottom-right.
const slash = (cx, cy, r) =>
    `<rect x='${f(cx - r * 0.8)}' y='${f(cy - r * 0.11)}' width='${f(r * 1.6)}' height='${f(r * 0.22)}' fill='${RED}' transform='rotate(45 ${f(cx)} ${f(cy)})'/>`;

// R-400.. family: blue disc with white pictogram.
const oblig = (cx, cy, r, glyph) => mount('obligation', cx, cy, cy + r) + `<circle cx='${f(cx)}' cy='${f(cy)}' r='${f(r)}' fill='${BLUE}'/>` + glyph;
// S-series indication: blue square with white pictogram.
const indSq = (cx, cy, s, glyph) => mount('indication', cx, cy, cy + s) +
    `<rect x='${f(cx - s)}' y='${f(cy - s)}' width='${f(2 * s)}' height='${f(2 * s)}' rx='2' fill='${BLUE}'/>` + glyph;

// ---------------------------------------------------------------- pictograms

function carGlyph(cx, cy, w, color) {
    const h = w * 0.3;
    const x = cx - w / 2;
    const y = cy - h / 2 + 1;
    return (
        `<path d='M${f(x + w * 0.18)} ${f(y + 0.5)} L${f(x + w * 0.3)} ${f(y - h * 0.75)} H${f(x + w * 0.68)} L${f(x + w * 0.82)} ${f(y + 0.5)} Z' fill='${color}'/>` +
        `<rect x='${f(x)}' y='${f(y)}' width='${f(w)}' height='${f(h)}' rx='${f(h * 0.35)}' fill='${color}'/>` +
        [0.24, 0.76].map((p) => `<circle cx='${f(x + w * p)}' cy='${f(y + h)}' r='${f(h * 0.4)}' fill='${K}' stroke='${W}' stroke-width='0.9'/>`).join('')
    );
}

function bikeGlyph(cx, cy, s, color) {
    const r = s * 0.3;
    const cyw = cy + r * 0.9;
    const sw = f(s * 0.09);
    const wheel = (x) => `<circle cx='${f(x)}' cy='${f(cyw)}' r='${f(r)}' fill='none' stroke='${color}' stroke-width='${sw}'/>`;
    return (
        wheel(cx - r * 1.5) + wheel(cx + r * 1.5) +
        `<path d='M${f(cx - r * 1.5)} ${f(cyw)} L${f(cx - r * 0.3)} ${f(cyw - r * 0.1)} L${f(cx + r * 0.3)} ${f(cyw - r * 1.5)} L${f(cx + r * 1.5)} ${f(cyw)} M${f(cx - r * 0.3)} ${f(cyw - r * 0.1)} L${f(cx + r * 0.6)} ${f(cyw - r * 1.5)} M${f(cx + r * 0.15)} ${f(cyw - r * 1.7)} H${f(cx + r * 0.95)}' fill='none' stroke='${color}' stroke-width='${sw}' stroke-linecap='round' stroke-linejoin='round'/>`
    );
}

function arrowGlyph(cx, cy, len, color, deg) {
    const hw = len * 0.32;
    const sw = len * 0.18;
    return rot(cx, cy, deg,
        `<rect x='${f(cx - len / 2)}' y='${f(cy - sw / 2)}' width='${f(len * 0.64)}' height='${f(sw)}' fill='${color}'/>` +
        `<polygon points='${poly([[cx + len / 2, cy], [cx + len * 0.06, cy - hw], [cx + len * 0.06, cy + hw]])}' fill='${color}'/>`);
}

// P-2 Intersección con prioridad: black saltire.
function crossGlyph(cx, cy, l, w) {
    return (
        rot(cx, cy, 45, `<rect x='${f(cx - l)}' y='${f(cy - w / 2)}' width='${f(2 * l)}' height='${f(w)}' fill='${K}'/>`) +
        rot(cx, cy, -45, `<rect x='${f(cx - l)}' y='${f(cy - w / 2)}' width='${f(2 * l)}' height='${f(w)}' fill='${K}'/>`)
    );
}

// P-13 Curva peligrosa: bent arrow.
function bendArrowGlyph(cx, cy, s) {
    return (
        `<path d='M${f(cx + s * 0.9)} ${f(cy + s)} V${f(cy - s * 0.25)} Q${f(cx + s * 0.9)} ${f(cy - s)} ${f(cx + s * 0.1)} ${f(cy - s)}' fill='none' stroke='${K}' stroke-width='${f(s * 0.5)}'/>` +
        `<polygon points='${poly([[cx - s * 0.75, cy - s], [cx + s * 0.15, cy - s * 0.5], [cx + s * 0.15, cy - s * 1.5]])}' fill='${K}'/>`
    );
}

// R-304 Prohibición de cambio de sentido: black U-turn arrow crossed by red slash.
function uTurnGlyph(cx, cy, s) {
    return (
        `<path d='M${f(cx + s * 0.55)} ${f(cy + s)} V${f(cy - s * 0.2)} A${f(s * 0.55)} ${f(s * 0.55)} 0 0 0 ${f(cx - s * 0.55)} ${f(cy - s * 0.2)} V${f(cy + s * 0.3)}' fill='none' stroke='${K}' stroke-width='${f(s * 0.28)}' stroke-linecap='round'/>` +
        `<polygon points='${poly([[cx - s * 0.95, cy + s * 0.15], [cx - s * 0.15, cy + s * 0.15], [cx - s * 0.55, cy + s * 0.95]])}' fill='${K}'/>`
    );
}

// R-5 Prioridad en sentido contrario en un estrechamiento: the red arrow points in the driver's own
// direction and marks the one that must yield; the black arrow is the oncoming direction with priority.
function narrowGlyph(cx, cy, s) {
    const arrow = (y, deg, color) =>
        rot(cx, cy + y, deg,
            `<rect x='${f(cx - s * 0.5)}' y='${f(cy + y - s * 0.12)}' width='${f(s * 0.62)}' height='${f(s * 0.24)}' fill='${color}'/>` +
            `<polygon points='${poly([[cx + s * 0.5, cy + y], [cx + s * 0.06, cy + y - s * 0.36], [cx + s * 0.06, cy + y + s * 0.36]])}' fill='${color}'/>`);
    return arrow(-s * 0.34, 0, RED) + arrow(s * 0.34, 180, K);
}

// R-500 Fin de prohibiciones: white disc, black rim, black diagonal stripes.
function endProhibitions(cx, cy, r) {
    mount('end-prohibitions', cx, cy, cy + r);
    const ri = r - 3;
    const hw = r * 0.075;
    let out = `<circle cx='${f(cx)}' cy='${f(cy)}' r='${f(r)}' fill='${W}' stroke='${K}' stroke-width='3'/>`;
    [-0.56, -0.19, 0.19, 0.56].forEach((k) => {
        const d = k * ri;
        const half = Math.sqrt(Math.max(0, ri * ri - (Math.abs(d) + hw) ** 2)) - 0.5;
        out += rot(cx, cy, -45, `<rect x='${f(cx - half)}' y='${f(cy + d - hw)}' width='${f(2 * half)}' height='${f(2 * hw)}' fill='${K}'/>`);
    });
    return out;
}

// R-308 Prohibición de estacionamiento: blue field, red rim, red slash, white tick(s) or fortnight label (e.g. '1-15' for R-308c).
function noParking(cx, cy, r, ticks, label) {
    mount('no-parking', cx, cy, cy + r);
    const marking = label
        ? `<text x='${f(cx + r * 0.32)}' y='${f(cy - r * 0.22)}' ${FONT} font-size='${f(r * 0.28)}' fill='${W}'>${label}</text>`
        : Array.from({ length: ticks }, (_, i) => `<rect x='${f(cx - r * 0.5 + i * 7)}' y='${f(cy - r * 0.56)}' width='3.6' height='${f(r * 0.3)}' fill='${W}'/>`).join('');
    return (
        `<circle cx='${f(cx)}' cy='${f(cy)}' r='${f(r)}' fill='${RED}'/>` +
        `<circle cx='${f(cx)}' cy='${f(cy)}' r='${f(r * 0.8)}' fill='${BLUE}'/>` +
        marking +
        slash(cx, cy, r)
    );
}

// ---------------------------------------------------------------- traffic lights

function trafficLight(x, y, lit, r = 6.5, flash = false) {
    const gap = r * 2.35;
    const w = r * 2 + 9;
    const h = gap * 2 + r * 2 + 9;
    mount(lit === 'red' ? 'red-light' : 'traffic-light', x, y, y + h / 2);
    const lamp = (dy, on, color) => `<circle cx='${f(x)}' cy='${f(y + dy)}' r='${r}' fill='${on ? color : '#2b3440'}'/>`;
    let out =
        `<rect x='${f(x - w / 2)}' y='${f(y - h / 2)}' width='${f(w)}' height='${f(h)}' rx='${f(r * 0.8)}' fill='${DARK}' stroke='#4b5563' stroke-width='1'/>` +
        lamp(-gap, lit === 'red', '#e0243a') + lamp(0, lit === 'amber', '#f5a800') + lamp(gap, lit === 'green', '#2bb35a');
    if (flash) out += rays(x, y, r + 2, r + 5.5, '#f5a800', 1.4);
    return out;
}

function rays(cx, cy, r1, r2, color, sw) {
    return [0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
        const t = (a * Math.PI) / 180;
        const c = Math.cos(t), s = Math.sin(t);
        return `<line x1='${f(cx + c * r1)}' y1='${f(cy + s * r1)}' x2='${f(cx + c * r2)}' y2='${f(cy + s * r2)}' stroke='${color}' stroke-width='${sw}' stroke-linecap='round'/>`;
    }).join('');
}

const pole = (x, yTop, yBottom) => {
    scene.poles.push({ x, yTop, yBottom });
    return `<rect x='${f(x - 1.5)}' y='${f(yTop)}' width='3' height='${f(yBottom - yTop)}' fill='#4b5563'/>`;
};

function pedLight(x, y, greenBlink) {
    mount('ped-light', x, y, y + 16);
    const sq = 24;
    const man = (mx, color, walking) =>
        `<circle cx='${f(mx)}' cy='${f(y - 6.5)}' r='2.7' fill='${color}'/>` +
        `<path d='M${f(mx)} ${f(y - 3.2)} V${f(y + 3)}' stroke='${color}' stroke-width='2.6' stroke-linecap='round'/>` +
        (walking
            ? `<path d='M${f(mx)} ${f(y + 3)} L${f(mx - 4)} ${f(y + 9)} M${f(mx)} ${f(y + 3)} L${f(mx + 4.5)} ${f(y + 8.5)} M${f(mx)} ${f(y - 2)} L${f(mx - 4.5)} ${f(y + 2.5)} M${f(mx)} ${f(y - 2)} L${f(mx + 4.5)} ${f(y - 4.5)}' stroke='${color}' stroke-width='2.2' stroke-linecap='round'/>`
            : `<path d='M${f(mx)} ${f(y + 3)} L${f(mx - 2.5)} ${f(y + 9.5)} M${f(mx)} ${f(y + 3)} L${f(mx + 2.5)} ${f(y + 9.5)} M${f(mx)} ${f(y - 2.5)} L${f(mx - 4)} ${f(y + 3)} M${f(mx)} ${f(y - 2.5)} L${f(mx + 4)} ${f(y + 3)}' stroke='${color}' stroke-width='2.2' stroke-linecap='round'/>`);
    return (
        `<rect x='${f(x - sq - 4)}' y='${f(y - sq / 2 - 4)}' width='${f(2 * sq + 8)}' height='${sq + 8}' rx='4' fill='${DARK}' stroke='#4b5563' stroke-width='1'/>` +
        `<rect x='${f(x - sq - 1)}' y='${f(y - sq / 2 - 1)}' width='${sq}' height='${sq}' rx='2' fill='#3a1a1f'/>` +
        `<rect x='${f(x + 1)}' y='${f(y - sq / 2 - 1)}' width='${sq}' height='${sq}' rx='2' fill='#153a26'/>` +
        man(x - sq / 2, '#5a2430', false) + man(x + sq / 2, '#2bb35a', true) +
        (greenBlink ? rays(x + sq / 2, y, 12, 15.5, '#2bb35a', 1.4) : '')
    );
}

// Square lane-control signal: 'down' = green arrow, 'x' = red aspa, 'bar' = white horizontal bar.
function laneSignal(x, y, kind) {
    mount('lane-signal', x, y, y + 13);
    const s = 26;
    let g = '';
    if (kind === 'down') g = arrowGlyph(x, y, 18, '#2bb35a', 90);
    if (kind === 'x') {
        g = rot(x, y, 45, `<rect x='${f(x - 9)}' y='${f(y - 1.8)}' width='18' height='3.6' fill='#e0243a'/>`) +
            rot(x, y, -45, `<rect x='${f(x - 9)}' y='${f(y - 1.8)}' width='18' height='3.6' fill='#e0243a'/>`);
    }
    if (kind === 'bar') g = `<rect x='${f(x - 9)}' y='${f(y - 2.5)}' width='18' height='5' rx='1' fill='${W}'/>`;
    return `<rect x='${f(x - s / 2)}' y='${f(y - s / 2)}' width='${s}' height='${s}' rx='3' fill='#0b0f14' stroke='#3a4351' stroke-width='1'/>` + g;
}

// ---------------------------------------------------------------- agent (front view)

function agent(x, y, pose) {
    const uniform = '#1e3a5f';
    const skin = '#e9b99a';
    const arm = (x1, y1, x2, y2) => `<line x1='${x1}' y1='${y1}' x2='${x2}' y2='${y2}' stroke='${uniform}' stroke-width='5' stroke-linecap='round'/>`;
    const glove = (gx, gy, r = 3.2) => `<circle cx='${gx}' cy='${gy}' r='${r}' fill='${W}' stroke='#94a3b8' stroke-width='0.6'/>`;
    let arms = '';
    if (pose === 'stop') arms = arm(-6, -3, -10, 8) + glove(-10, 9) + arm(6, -4, 10, -38) + glove(10, -41);
    if (pose === 'both') arms = arm(-6, -4, -30, -9) + glove(-32, -9) + arm(6, -4, 30, -9) + glove(32, -9);
    if (pose === 'come') arms = arm(-6, -3, -10, 8) + glove(-10, 9) + arm(6, -4, 24, -14) + glove(26, -15, 4.2);
    if (pose === 'light') arms = arm(-6, -3, -10, 8) + glove(-10, 9) + arm(6, -4, 14, 8) + glove(15, 9);
    const lamp = pose === 'light'
        ? `<path d='M15 9 q7 10 -3 19' stroke='#94a3b8' stroke-width='1' fill='none'/>` +
          `<circle cx='11' cy='29' r='7' fill='#ff2d3a' opacity='0.25'/><circle cx='11' cy='29' r='4' fill='#ff2d3a'/>` +
          rays(11, 29, 8, 12, '#ff6b74', 1.3)
        : '';
    return (
        `<g transform='translate(${x} ${y})'>` +
        `<rect x='-7' y='12' width='5.5' height='13' fill='#152a44'/><rect x='1.5' y='12' width='5.5' height='13' fill='#152a44'/>` +
        arms +
        `<rect x='-8' y='-6' width='16' height='20' rx='3' fill='${uniform}'/>` +
        `<rect x='-8' y='6' width='16' height='2.6' fill='#0b1626'/>` +
        `<circle cy='-13.5' r='5.6' fill='${skin}'/>` +
        `<path d='M-8 -19 h16 l1.5 -3 h-19 z' fill='#0f2038'/><rect x='-9.5' y='-19' width='19' height='3.4' rx='1.6' fill='#0f2038'/>` +
        lamp +
        `</g>`
    );
}

// ---------------------------------------------------------------- top-down road primitives

const roadRect = (x, y, w, h, fill = ASPH) => `<rect x='${f(x)}' y='${f(y)}' width='${f(w)}' height='${f(h)}' fill='${fill}'/>`;
const lineH = (x1, x2, y, dashed = false, color = W, sw = 1.6) =>
    `<line x1='${f(x1)}' y1='${f(y)}' x2='${f(x2)}' y2='${f(y)}' stroke='${color}' stroke-width='${sw}'${dashed ? " stroke-dasharray='9 7'" : ''}/>`;
const lineV = (x, y1, y2, dashed = false, color = W, sw = 1.6) =>
    `<line x1='${f(x)}' y1='${f(y1)}' x2='${f(x)}' y2='${f(y2)}' stroke='${color}' stroke-width='${sw}'${dashed ? " stroke-dasharray='9 7'" : ''}/>`;

// Top-down car heading +x.
function carBody(color) {
    return (
        `<rect x='-15' y='-8' width='30' height='16' rx='4' fill='${color}' stroke='#0f172a' stroke-width='1'/>` +
        `<rect x='3' y='-5.5' width='4.5' height='11' rx='1' fill='#dbeafe'/>` +
        `<rect x='-12' y='-5.5' width='3.5' height='11' rx='1' fill='#bfdbfe'/>` +
        `<rect x='13.2' y='-6.5' width='1.7' height='3.2' rx='0.6' fill='#fde68a'/>` +
        `<rect x='13.2' y='3.3' width='1.7' height='3.2' rx='0.6' fill='#fde68a'/>`
    );
}
const car = (x, y, deg = 0, color = OTHER) => {
    place('car', x, y, deg, color);
    return `<g transform='translate(${f(x)} ${f(y)}) rotate(${deg})'>${carBody(color)}</g>`;
};

function truck(x, y, deg = 0, color = '#f59e0b') {
    place('truck', x, y, deg, color);
    return (
        `<g transform='translate(${f(x)} ${f(y)}) rotate(${deg})'>` +
        `<rect x='-26' y='-9.5' width='36' height='19' rx='2' fill='${color}' stroke='#0f172a' stroke-width='1'/>` +
        `<rect x='10' y='-9' width='13' height='18' rx='3' fill='${color}' stroke='#0f172a' stroke-width='1'/>` +
        `<rect x='18' y='-6.5' width='3' height='13' rx='1' fill='#dbeafe'/></g>`
    );
}
const trailer = (x, y, deg = 0) => {
    place('trailer', x, y, deg, '#94a3b8');
    return `<g transform='translate(${f(x)} ${f(y)}) rotate(${deg})'><rect x='-11' y='-7' width='22' height='14' rx='2' fill='#94a3b8' stroke='#0f172a' stroke-width='1'/><rect x='11' y='-1' width='6' height='2' fill='#334155'/></g>`;
};

const bike = (x, y, deg = 0, k = 1) => {
    place('bike', x, y, deg, K);
    return `<g transform='translate(${f(x)} ${f(y)}) rotate(${deg}) scale(${k})'>` +
    `<circle cx='-5' cy='-2.5' r='2.4' fill='${K}'/><circle cx='-5' cy='2.5' r='2.4' fill='${K}'/><circle cx='5' cy='-2.5' r='2.4' fill='${K}'/><circle cx='5' cy='2.5' r='2.4' fill='${K}'/>` +
    `<rect x='-5' y='-1.4' width='10' height='2.8' rx='1' fill='${K}'/><ellipse cx='-1' rx='3' ry='2.2' fill='#1e3a5f'/><circle cx='2.6' r='1.7' fill='#e9b99a'/></g>`;
};

const tram = (x, y, deg = 0) => {
    place('tram', x, y, deg, '#0e9f9f');
    return `<g transform='translate(${f(x)} ${f(y)}) rotate(${deg})'><rect x='-30' y='-7.5' width='60' height='15' rx='4' fill='#0e9f9f' stroke='#0f172a' stroke-width='1'/><rect x='24' y='-5' width='3' height='10' fill='#dbeafe'/><rect x='-22' y='-5' width='12' height='10' rx='1' fill='#dbeafe' opacity='0.8'/><rect x='-4' y='-5' width='12' height='10' rx='1' fill='#dbeafe' opacity='0.8'/></g>`;
};

// Top-down urban bus heading +x.
const bus = (x, y, deg = 0) => {
    place('bus', x, y, deg, W);
    return `<g transform='translate(${f(x)} ${f(y)}) rotate(${deg})'><rect x='-24' y='-8.5' width='48' height='17' rx='3.5' fill='${W}' stroke='#0f172a' stroke-width='1'/>` +
    `<rect x='-21' y='-6' width='40' height='12' rx='1.5' fill='#0b5aa6'/><rect x='20' y='-6' width='3' height='12' rx='1' fill='#dbeafe'/></g>`;
};

const cone = (x, y) => `<circle cx='${f(x)}' cy='${f(y)}' r='3.4' fill='#f97316' stroke='#fff7ed' stroke-width='1.2'/>`;

// Diagonal hatch inside the square (x0, y0, s, s), both directions.
function hatch(x0, y0, s, step, color, sw) {
    let out = '';
    for (let d = -s; d <= s; d += step) {
        const ax = x0 + Math.max(0, d), ay = y0 + Math.max(0, -d);
        const bx = x0 + Math.min(s, d + s), by = y0 + Math.min(s, s - d);
        out += `<path d='M${f(ax)} ${f(ay)} L${f(bx)} ${f(by)} M${f(bx)} ${f(ay)} L${f(ax)} ${f(by)}' stroke='${color}' stroke-width='${sw}'/>`;
    }
    return out;
}

// Row of white give-way triangles across [xa, xb] at y, apex pointing toward the driver.
function yieldRow(xa, xb, y, apexDown) {
    const out = [];
    for (let x = xa + 2; x + 7 <= xb - 1; x += 10) {
        out.push(`<polygon points='${poly(apexDown ? [[x, y], [x + 7, y], [x + 3.5, y + 8]] : [[x, y], [x + 7, y], [x + 3.5, y - 8]])}' fill='${W}'/>`);
    }
    return out.join('');
}

// White lane arrow painted on the asphalt, pointing up.
const laneArrow = (x, y) =>
    `<rect x='${f(x - 1)}' y='${f(y - 2)}' width='2' height='14' fill='${W}'/>` +
    `<polygon points='${poly([[x, y - 10], [x - 4, y - 2], [x + 4, y - 2]])}' fill='${W}'/>`;

// Painted lane arrow as one polygon. deg is clockwise: 0 up, 90 right, 180 down, -90 left.
function laneArrowDir(x, y, deg) {
    note('lane-arrow');
    const t = (deg * Math.PI) / 180;
    const c = Math.cos(t);
    const s = Math.sin(t);
    const pts = [[0, -11], [4.5, -3], [1.4, -3], [1.4, 11], [-1.4, 11], [-1.4, -3], [-4.5, -3]]
        .map(([px, py]) => [x + px * c - py * s, y + px * s + py * c]);
    return `<polygon points='${poly(pts)}' fill='${W}'/>`;
}

// Flecha de fin de carril: a shaft that bends towards the lane the current one ends in (upwards here).
function mergeArrow(x, y) {
    note('lane-arrow');
    return `<path d='M${x - 14} ${y} H${x + 2} L${x + 9} ${y - 7}' stroke='${W}' stroke-width='3.2' fill='none' stroke-linejoin='round'/>` +
        `<polygon points='${x + 13.5},${y - 11.5} ${x + 11.5},${y - 4.5} ${x + 6.5},${y - 9.5}' fill='${W}'/>`;
}

// White guidance chevron pointing along travel inside a neutral area (cuña).
function chevron(x, yTop, yBot) {
    const y = (yTop + yBot) / 2;
    const h = (yBot - yTop) / 2 - 1.5;
    return `<path d='M${x - 4} ${f(y - h)} L${x + 4} ${f(y)} L${x - 4} ${f(y + h)}' stroke='${W}' stroke-width='1.8' fill='none' stroke-linejoin='round'/>`;
}

// Grass on both sides of a carriageway running across the full width: the verge keeps shoulders,
// bus lanes and slip lanes readable as elements outside the through carriageway.
const roadBand = (y0, y1, verge = GRASS, fill = ASPH) => roadRect(0, 0, 240, 160, verge) + roadRect(0, y0, 240, y1 - y0, fill);

// Línea de detención: wide transverse line across the approach lane implied by a STOP sign or red light.
const stopLine = (x1, x2, y) => { note('stop-line'); return lineH(x1, x2, y, false, W, 5); };

// Red and white works barrier along a horizontal stretch of road.
const barrier = (x1, x2, y) => `<rect x='${x1}' y='${y - 3}' width='${x2 - x1}' height='6' fill='${W}'/>` +
    `<path d='M${x1} ${y} H${x2}' stroke='${RED}' stroke-width='6' stroke-dasharray='10 10'/>`;

// Portal gantry in plan view: a beam between two posts standing on the verges; lane signals hang from it.
function gantry(x1, y1, x2, y2) {
    scene.gantries.push({ x1: Math.min(x1, x2), x2: Math.max(x1, x2), y1: Math.min(y1, y2), y2: Math.max(y1, y2) });
    return `<path d='M${x1} ${y1} L${x2} ${y2}' stroke='#4b5563' stroke-width='2.5'/>` +
        [[x1, y1], [x2, y2]].map(([x, y]) => `<rect x='${x - 3}' y='${y - 3}' width='6' height='6' fill='#374151'/>`).join('');
}

// Building footprint closing the view at a junction corner.
const building = (x, y, w, h) => `<rect x='${x}' y='${y}' width='${w}' height='${h}' fill='#b9c0cb' stroke='#6b7280' stroke-width='1.2'/>` +
    `<rect x='${x + 5}' y='${y + 5}' width='${w - 10}' height='${h - 10}' fill='none' stroke='#e5e9ef' stroke-width='1.2'/>`;

// Side view of a car heading right (flip: heading left), for scenes drawn in elevation.
function sideCar(x, y, deg, color, flip = false) {
    place('side-car', x, y, flip ? 180 : 0, color);
    return `<g transform='translate(${f(x)} ${f(y)}) rotate(${f(deg)})${flip ? ' scale(-1 1)' : ''}'>` +
        `<path d='M-15 -4 L-10 -14 H7 L14 -4 Z' fill='${color}' stroke='#0f172a' stroke-width='1'/>` +
        `<rect x='-7.5' y='-12.5' width='8' height='7' fill='#dbeafe'/><rect x='2.5' y='-12.5' width='3.6' height='7' fill='#dbeafe'/>` +
        `<rect x='-20' y='-5' width='40' height='11' rx='3.5' fill='${color}' stroke='#0f172a' stroke-width='1'/>` +
        `<rect x='17.6' y='-3' width='2.4' height='3.4' rx='0.8' fill='#fde68a'/>` +
        `<circle cx='-12' cy='6' r='4.6' fill='${K}'/><circle cx='12' cy='6' r='4.6' fill='${K}'/><circle cx='-12' cy='6' r='1.9' fill='#cbd5e1'/><circle cx='12' cy='6' r='1.9' fill='#cbd5e1'/>` +
        `</g>`;
}

// ---------------------------------------------------------------- backdrops

const wrap = (body) =>
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 160' width='240' height='160'>` +
    `<rect width='240' height='160' rx='8' fill='#f3f5f8'/>` + body + `</svg>`;
const wrapDark = (body) =>
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 160' width='240' height='160'>` +
    `<rect width='240' height='160' rx='8' fill='#1b2433'/>` + body + `</svg>`;

// Sign-only card: large sign centred above a short post on grass.
const signCard = (sign) => wrap(roadRect(0, 120, 240, 40, GRASS) + pole(120, 104, 124) + sign);

// Side view: sky, grass and a two-lane road.
const sideRoad = () =>
    roadRect(0, 0, 240, 160, '#e7eef7') + roadRect(0, 96, 240, 64, GRASS) + roadRect(0, 112, 240, 30, ASPH) +
    lineH(0, 240, 114, false, W, 1.2) + lineH(0, 240, 127, true, W, 1.4) + lineH(0, 240, 140, false, W, 1.2);

// Top-down crossroads: vertical road centred on vx (width vw), horizontal road centred on hy (height hh).
function crossroads(vx, vw, hy, hh, dashed = true) {
    const e = 2;
    let out = roadRect(vx - vw / 2, 0, vw, 160) + roadRect(0, hy - hh / 2, 240, hh);
    out += lineV(vx - vw / 2 + e, 0, hy - hh / 2) + lineV(vx - vw / 2 + e, hy + hh / 2, 160);
    out += lineV(vx + vw / 2 - e, 0, hy - hh / 2) + lineV(vx + vw / 2 - e, hy + hh / 2, 160);
    out += lineH(0, vx - vw / 2, hy - hh / 2 + e) + lineH(vx + vw / 2, 240, hy - hh / 2 + e);
    out += lineH(0, vx - vw / 2, hy + hh / 2 - e) + lineH(vx + vw / 2, 240, hy + hh / 2 - e);
    if (dashed) {
        out += lineV(vx, 0, hy - hh / 2 - 4, true) + lineV(vx, hy + hh / 2 + 4, 160, true);
        out += lineH(0, vx - vw / 2 - 4, hy, true) + lineH(vx + vw / 2 + 4, 240, hy, true);
    }
    return roadRect(0, 0, 240, 160, GRASS) + out;
}

// ---------------------------------------------------------------- visuals

const VISUALS = {
    // ------------------------------------------------------------ TEMA 9
    'quiz_t9_s01': () => { scene.view = 'side'; return wrap(sideRoad() + trafficLight(62, 70, 'red') + pole(62, 96, 112) + agent(160, 88, 'come') + sideCar(206, 119, 0, ME, true)); },
    'quiz_t9_s02': () => wrap(roadRect(0, 120, 240, 40, GRASS) + pole(120, 60, 124) + priorityRoadSign(120, 44, 22) + yieldSign(120, 96, 22)),
    'quiz_t9_s03': () => { traffic('two-way', 120, 29); return wrap(
        roadRect(0, 0, 240, 160, GRASS) + roadRect(98, 0, 44, 160) + roadRect(0, 14, 240, 30) +
        lineV(100, 44, 160) + lineV(140, 44, 160) + stopLine(121, 139, 50) + car(131, 130, -90, ME) +
        stopSign(74, 66, 19) + pole(74, 80, 98) + trafficLight(166, 66, 'green') + pole(166, 92, 112)
    ); },
    'quiz_t9_s04': () => wrap(roadRect(0, 120, 240, 40, GRASS) + pole(120, 110, 124) + yieldSign(120, 70, 44, YEL)),
    'quiz_t9_s05': () => wrap(crossroads(120, 56, 80, 56) + agent(120, 86, 'stop')),
    'quiz_t9_s06': () => wrap(crossroads(120, 56, 80, 56) + agent(120, 88, 'both')),
    'quiz_t9_s07': () => wrapDark(roadRect(0, 112, 240, 48, '#2c3444') + lineH(0, 240, 136, true, '#8a93a3', 1.4) + agent(112, 84, 'light')),
    'quiz_t9_s08': () => { scene.view = 'side'; return wrap(sideRoad() +
        `<g transform='translate(120 133)'>` +
        `<rect x='-19' y='-46' width='2.5' height='41' fill='#4b5563'/><polygon points='-16.5,-46 14,-39 -16.5,-32' fill='${RED}'/>` +
        `<circle cx='-22' r='6.5' fill='${K}'/><circle cx='24' r='6.5' fill='${K}'/><circle cx='-22' r='2' fill='#cbd5e1'/><circle cx='24' r='2' fill='#cbd5e1'/>` +
        `<path d='M-22 0 L-12 -10 H6 L22 -3 M-13 -3 H13' stroke='#c2410c' stroke-width='3.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/>` +
        `<path d='M22 -3 L18 -17 M14 -17 H22' stroke='${K}' stroke-width='2.4' fill='none' stroke-linecap='round'/>` +
        `<path d='M-2 -25 L1 -13 M1 -22 L16 -16 M1 -13 L11 -3' stroke='${K}' stroke-width='3.6' stroke-linecap='round'/>` +
        `<circle cx='-3' cy='-30' r='4.5' fill='${K}'/><path d='M-8 -33 q5 -5 10 0' stroke='#1e3a5f' stroke-width='3' fill='none'/></g>`); },
    'quiz_t9_s10': () => { traffic('one-way'); return wrap(
        roadBand(30, 130) + lineH(0, 240, 34) + lineH(0, 240, 126) + lineH(0, 240, 80, true) +
        laneArrowDir(40, 57, 90) + laneArrowDir(40, 103, 90) + roadRect(152, 84, 88, 38, '#eab308') + barrier(154, 238, 80) +
        [[100, 82], [113, 94], [126, 105], [139, 116], [150, 125]].map(([x, y]) => cone(x, y)).join('') +
        car(64, 104, 0, ME) + car(150, 57, 0, OTHER)
    ); },
    'quiz_t9_s12': () => { scene.view = 'side'; return wrap(sideRoad() +
        `<rect x='26' y='24' width='4' height='90' fill='#64748b'/><rect x='210' y='24' width='4' height='90' fill='#64748b'/><rect x='26' y='22' width='188' height='8' fill='#64748b'/>` +
        `<rect x='76' y='32' width='88' height='30' rx='3' fill='#0b0f14' stroke='#334155'/>` +
        [41, 47, 53].map((yy) => [86, 96, 106, 116, 126, 136, 146].map((xx) => `<circle cx='${xx}' cy='${yy}' r='2' fill='#f59e0b'/>`).join('')).join('')
    ); },
    'quiz_t9_s13': () => wrap(roadRect(0, 112, 240, 48, GRASS) + pole(120, 84, 116) + pedLight(120, 70, true)),
    'quiz_t9_s14': () => wrap(
        roadRect(0, 0, 240, 160, GRASS) + roadRect(98, 0, 44, 160) + lineV(100, 0, 160) + lineV(140, 0, 160) +
        `<path d='M102 92 H138' stroke='${W}' stroke-width='12' stroke-dasharray='4 4'/>` +
        stopLine(121, 139, 106) + pole(166, 76, 98) + trafficLight(166, 50, 'red')
    ),
    'quiz_t9_s15': () => { scene.view = 'side'; return wrap(sideRoad() + pole(70, 92, 112) + pole(170, 92, 112) + trafficLight(70, 66, 'amber') + trafficLight(170, 66, 'amber', 6.5, true)); },
    'quiz_t9_s16': () => { traffic('two-way', 120, 80); return wrap(
        roadRect(0, 0, 240, 160, GRASS) + roadRect(98, 0, 44, 160) + lineV(100, 0, 160) + lineV(140, 0, 160) + lineV(120, 0, 90, true) +
        laneArrowDir(126, 78, 0) + laneArrowDir(137, 84, 45) + stopLine(121, 139, 96) +
        pole(172, 58, 96) + trafficLight(172, 32, 'red') +
        `<rect x='157' y='62' width='30' height='30' rx='3' fill='#0b0f14' stroke='#3a4351'/>` + arrowGlyph(172, 77, 22, '#2bb35a', 0) +
        car(131, 114, -90, ME) + car(131, 144, -90, OTHER)
    ); },
    'quiz_t9_s17': () => { traffic('two-way', 120, 80); return wrap(
        roadBand(30, 130) + lineH(0, 240, 34) + lineH(0, 240, 126) + lineH(0, 240, 80, true) +
        gantry(132, 24, 132, 136) + laneSignal(132, 104, 'down') + car(76, 104, 0, ME) + car(184, 56, 180, OTHER)
    ); },
    'quiz_t9_s18': () => { traffic('two-way', 120, 75); return wrap(
        roadRect(0, 0, 240, 160, '#dfe3e8') + roadRect(0, 14, 240, 118) + roadRect(0, 96, 240, 36, '#7c879a') +
        lineH(0, 240, 16) + lineH(0, 240, 58, true) + lineH(0, 240, 96) + lineH(0, 240, 110, false, '#cbd5e1', 1) + lineH(0, 240, 122, false, '#cbd5e1', 1) +
        gantry(150, 14, 150, 132) + laneSignal(150, 114, 'bar') + bus(72, 114, 0) + car(196, 36, 180, OTHER)
    ); },
    'quiz_t9_s19': () => { traffic('two-way', 120, 80); return wrap(
        roadRect(0, 0, 240, 160, GRASS) +
        `<path d='M-10 80 H120 Q170 80 170 30 V-10' stroke='${ASPH}' stroke-width='52' fill='none'/>` +
        `<path d='M-10 56 H120 Q146 56 146 30 V-10 M-10 104 H120 Q194 104 194 30 V-10' stroke='${W}' stroke-width='1.6' fill='none'/>` +
        `<path d='M-10 80 H120 Q170 80 170 30 V-10' stroke='${W}' stroke-width='1.6' fill='none' stroke-dasharray='9 7'/>` +
        dangerSign(70, 126, 20, bendArrowGlyph(70, 128, 6.5)) + pole(70, 136, 152) + car(22, 92, 0, ME)
    ); },
    'quiz_t9_s20': () => { traffic('two-way', 120, 80); return wrap(crossroads(120, 52, 80, 52) + pole(172, 134, 156) + dangerSign(172, 128, 18, crossGlyph(172, 129, 8, 3.2)) + car(133, 140, -90, ME) + car(204, 67, 180, OTHER)); },
    'quiz_t9_s21': () => wrap(roadRect(0, 118, 240, 42, GRASS) + [3, 1, 2].map((n, i) => {
        const x = 60 + i * 60;
        const stripes = Array.from({ length: n }, (_, k) => {
            const yc = 58 + (k - (n - 1) / 2) * 15;
            return `<path d='M${x - 5.5} ${f(yc + 5.5)} L${x + 5.5} ${f(yc - 5.5)}' stroke='${RED}' stroke-width='4'/>`;
        }).join('');
        return pole(x, 86, 124) + `<rect x='${x - 8}' y='30' width='16' height='56' rx='2' fill='${W}' stroke='#334155'/>` + stripes;
    }).join('')),
    'quiz_t9_s22': () => { traffic('two-way', 120, 64); return wrap(crossroads(120, 52, 64, 52, false) + stopLine(121, 145, 106) + car(133, 140, -90, ME) + pole(164, 125, 150) + stopSign(164, 108, 18)); },
    'quiz_t9_s23': () => { traffic('single-lane'); return wrap(
        roadRect(0, 0, 240, 160, GRASS) + roadRect(0, 58, 240, 44) + roadRect(0, 46, 240, 12, '#7fb069') + roadRect(0, 102, 240, 12, '#7fb069') +
        car(56, 80, 0, ME) + car(184, 80, 180, OTHER) + pole(120, 146, 158) + prohib(120, 126, 21, narrowGlyph(120, 126, 17))
    ); },
    'quiz_t9_s24': () => wrap(
        roadRect(0, 120, 240, 40, GRASS) + pole(66, 98, 124) + pole(174, 98, 124) +
        prohib(66, 64, 34, '') + `<circle cx='174' cy='64' r='34' fill='${RED}'/><rect x='142' y='55' width='64' height='18' rx='2' fill='${W}'/>`
    ),
    'quiz_t9_s25': () => signCard(prohib(120, 68, 44, carGlyph(120, 68, 50, K))),
    'quiz_t9_s26': () => signCard(prohib(120, 68, 44, `<text x='120' y='77' ${FONT} font-size='20' fill='${K}'>5,5 t</text>`)),
    'quiz_t9_s27': () => wrap(
        roadRect(0, 120, 240, 40, GRASS) + pole(120, 55, 124) + dangerSign(120, 42, 26, bendArrowGlyph(120, 44, 8)) +
        prohib(120, 96, 18, `<text x='120' y='102' ${FONT} font-size='15' fill='${K}'>50</text>`)
    ),
    'quiz_t9_s28': () => signCard(prohib(120, 68, 44, uTurnGlyph(120, 68, 19) + slash(120, 68, 44))),
    'quiz_t9_s29': () => signCard(prohib(120, 68, 44, carGlyph(101, 70, 28, RED) + carGlyph(139, 70, 28, K))),
    'quiz_t9_s30': () => signCard(noParking(120, 68, 44, 0, '1-15')),
    'quiz_t9_s31': () => signCard(oblig(120, 68, 44, arrowGlyph(120, 68, 50, W, 0))),
    'quiz_t9_s32': () => signCard(oblig(120, 68, 44, bikeGlyph(120, 66, 46, W))),
    'quiz_t9_s33': () => signCard(endProhibitions(120, 68, 44)),
    'quiz_t9_s34': () => signCard(indSq(120, 70, 36,
        `<path d='M92 92 v-18 l13 -11 l13 11 v18 z' fill='${W}'/>` +
        `<circle cx='126' cy='67' r='4.5' fill='${W}'/>` +
        `<path d='M126 72 v9 m0 0 l-5 8 m5 -8 l5 8 m-5 -15 l-8 4 m8 -4 l8 5' stroke='${W}' stroke-width='2.8' stroke-linecap='round' fill='none'/>` +
        `<circle cx='143' cy='80' r='4' fill='${W}'/>`
    )),
    'quiz_t9_s35': () => wrap(
        roadRect(0, 120, 240, 40, GRASS) + pole(120, 52, 124) + dangerSign(120, 40, 24, `<rect x='118.5' y='31' width='3' height='12' fill='${K}'/><circle cx='120' cy='48' r='2' fill='${K}'/>`) +
        `<rect x='82' y='70' width='76' height='26' rx='2' fill='${W}' stroke='#334155'/>` +
        `<text x='120' y='89' ${FONT} font-size='15' fill='${K}'>4 km</text>` +
        `<path d='M92 90 v-12 m-3 4 l3 -5 l3 5 M148 90 v-12 m-3 4 l3 -5 l3 5' stroke='${K}' stroke-width='1.7' fill='none' stroke-linecap='round' stroke-linejoin='round'/>`
    ),
    'quiz_t9_s36': () => { traffic('two-way', 120, 78); return wrap(
        roadRect(0, 20, 240, 120) + lineH(0, 240, 24, false) + lineH(0, 240, 116, false) +
        lineH(0, 240, 79.2, false, W, 3) + lineH(0, 240, 76.2, true, W, 3) + car(120, 98, 0, ME) + car(84, 46, 180, OTHER)
    ); },
    'quiz_t9_s37': () => { traffic('two-way', 120, 74); return wrap(crossroads(120, 52, 74, 52, false) + `<path d='M122 106 H145' stroke='${W}' stroke-width='5' stroke-dasharray='5 4'/>` + car(133, 140, -90, ME) + car(198, 61, 180, OTHER)); },
    'quiz_t9_s38': () => wrap(crossroads(120, 56, 80, 56, false) + roadRect(92, 52, 56, 56) + hatch(92, 52, 56, 7, YEL, 1.4) + `<rect x='92' y='52' width='56' height='56' fill='none' stroke='${YEL}' stroke-width='2'/>`),

    // ------------------------------------------------------------ TEMA 6
    'quiz_t6_s04': () => { traffic('two-way', 120, 80); return wrap(crossroads(120, 52, 80, 52) + car(131, 136, -90, ME) + car(30, 93, 0, OTHER) + car(210, 67, 180, '#16a34a')); },
    'quiz_t6_s05': () => { traffic('two-way', 120, 80); return wrap(
        roadRect(0, 0, 240, 160, GRASS) + roadRect(150, 100, 30, 60, '#b89b6b') + roadRect(0, 56, 240, 48) +
        lineH(0, 240, 58, false) + lineH(0, 240, 102, false) + lineH(0, 240, 80, true) + car(60, 91, 0, ME) + car(165, 136, -90, OTHER)
    ); },
    'quiz_t6_s06': () => { traffic('two-way', 120, 80); return wrap(crossroads(120, 52, 80, 52) + lineH(0, 240, 74, false, '#bfc7d1', 1) + lineH(0, 240, 86, false, '#bfc7d1', 1) +
        tram(44, 80, 0) + car(131, 136, -90, ME)); },
    'quiz_t6_s07': () => { traffic('two-way', 120, 66); return wrap(
        roadRect(0, 0, 240, 160, GRASS) + roadRect(0, 44, 76, 44) + roadRect(164, 44, 76, 44) + roadRect(98, 0, 44, 62) + roadRect(98, 70, 44, 90) +
        `<circle cx='120' cy='66' r='50' fill='${ASPH}'/><circle cx='120' cy='66' r='26' fill='${GRASS}' stroke='${W}' stroke-width='1.4'/>` +
        `<circle cx='120' cy='66' r='50' fill='none' stroke='${W}' stroke-width='1.4' pathLength='360' stroke-dasharray='38.4 51.6' stroke-dashoffset='-25.8'/>` +
        lineH(0, 68, 66, true) + lineH(172, 240, 66, true) + lineV(120, 0, 14, true) + lineV(120, 118, 160, true) +
        yieldRow(121, 141, 101, true) + car(131, 141, -90, ME) + car(147, 93, -45, OTHER)
    ); },
    'quiz_t6_s08': () => { traffic('one-way'); return wrap(
        roadRect(0, 0, 240, 160, GRASS) + roadRect(0, 34, 240, 64) +
        `<path d='M40 170 L40 150 Q40 116 72 116 H216' stroke='${ASPH}' stroke-width='36' fill='none'/>` +
        `<path d='M156 134 L216 94 L216 138 L156 138 Z' fill='${GRASS}'/>` +
        lineH(0, 240, 38) + lineH(0, 240, 66, true) + lineH(140, 174, 94, true) +
        `<path d='M0 94 H140 M216 94 H240 M22 164 L22 150 Q23 98 64 94 M58 164 L58 150 Q57 132 72 134 H156 L216 94' stroke='${W}' stroke-width='1.6' fill='none'/>` +
        laneArrowDir(40, 52, 90) + laneArrowDir(112, 116, 90) + mergeArrow(140, 118) + chevron(182, 96, 116) + chevron(196, 96, 107) +
        car(80, 116, 0, ME) + car(158, 80, 0, OTHER)
    ); },
    'quiz_t6_s12': () => { traffic('two-way', 120, 66); return wrap(
        roadRect(0, 0, 240, 160, GRASS) + roadRect(0, 40, 240, 52) + roadRect(94, 92, 52, 68) + lineV(96, 92, 160) + lineV(144, 92, 160) +
        building(4, 98, 82, 46) + building(192, 98, 44, 46) +
        pole(170, 124, 150) + stopSign(170, 110, 16) + stopLine(121, 143, 106) + car(133, 140, -90, ME) + car(30, 79, 0, OTHER)
    ); },
    'quiz_t6_s19': () => { traffic('two-way', 118, 80); return wrap(
        roadRect(0, 0, 240, 160, GRASS) + roadRect(70, 0, 8, 160, '#dfe3e8') + roadRect(158, 0, 8, 160, '#dfe3e8') +
        roadRect(76, 0, 82, 160) + roadRect(166, 52, 74, 30) + roadRect(158, 52, 8, 30) + lineV(118, 0, 160, true) +
        lineV(146, 0, 50) + lineV(146, 84, 160) + lineV(146, 50, 84, true) +
        `<g transform='rotate(-90 152 146)'>${bikeGlyph(152, 146, 9, W)}</g>` + bike(152, 118, -90, 1.2) + car(136, 102, -35, ME)
    ); },
    'quiz_t6_s27': () => { traffic('two-way', 120, 80); return wrap(
        roadRect(0, 0, 240, 160, GRASS) + roadRect(0, 44, 240, 72) +
        `<path d='M30 44 L120 68 L210 44 Z M30 116 L120 92 L210 116 Z' fill='#7fb069'/>` +
        `<path d='M30 46 L120 70 L210 46 M30 114 L120 90 L210 114' stroke='${W}' stroke-width='1.4' fill='none'/>` +
        truck(62, 97, 0) + car(178, 64, 180, ME) + trailer(210, 64, 180)
    ); },
    'quiz_t6_s30': () => { scene.view = 'side'; const y = (x) => 132 - (62 * (x - 30)) / 180; return wrap(
        roadRect(0, 0, 240, 160, '#e7eef7') +
        `<path d='M0 132 L30 132 L210 70 L240 70 L240 160 L0 160 Z' fill='${GRASS}'/>` +
        `<path d='M0 132 L30 132 L210 70 L240 70' stroke='${ASPH}' stroke-width='9' fill='none'/>` +
        sideCar(92, y(92) - 10.6, -19, ME) + sideCar(151, y(151) - 10.6, -19, OTHER, true)
    ); },
    'quiz_t6_s32': () => { traffic('two-way', 120, 80); return wrap(
        roadBand(24, 136) + lineH(0, 240, 28) + lineH(0, 240, 132) + lineH(0, 240, 80, true) +
        roadRect(124, 32, 116, 40, '#eab308') + barrier(124, 238, 76) + agent(104, 46, 'stop') + car(96, 116, 0, OTHER) + car(26, 116, 0, ME)
    ); },

    // ------------------------------------------------------------ TEMA 4
    'quiz_t4_s12': () => wrap(
        roadBand(20, 120) + lineH(0, 240, 24, false) + lineH(0, 240, 116, false) +
        `<path d='M80 70 q0 -12 14 -12 h52 q14 0 14 12 q0 12 -14 12 h-52 q-14 0 -14 -12 z' fill='${W}' stroke='#334155'/>` +
        [98, 106, 114, 122, 130, 138].map((x) => `<path d='M${x - 5} 76 L${x + 5} 64 M${x + 5} 76 L${x - 5} 64' stroke='#334155' stroke-width='1'/>`).join('') +
        laneArrowDir(62, 41, -90) + laneArrowDir(62, 99, 90)
    ),
    'quiz_t4_s19': () => { traffic('two-way', 120, 80); return wrap(
        roadBand(44, 132, GRASS, '#8b93a3') + roadRect(0, 44, 240, 72) + lineH(0, 240, 48, false) + lineH(0, 240, 116, false) + lineH(0, 240, 80, true) +
        truck(124, 98, 0) + car(60, 98, 0, ME) + car(176, 62, 180, OTHER)
    ); },
    'quiz_t4_s21': () => { traffic('two-way', 120, 70); return wrap(
        roadRect(0, 20, 240, 100) + lineH(0, 240, 24, false) + lineH(0, 240, 55, true) + lineH(0, 240, 85, true) + lineH(0, 240, 116, false) +
        `<g transform='rotate(-90 60 40)'>${laneArrow(60, 40)}</g>` + `<g transform='rotate(90 60 100)'>${laneArrow(60, 100)}</g>` + car(180, 100, 0, OTHER)
    ); },
    'quiz_t4_s22': () => wrap(
        roadRect(0, 20, 240, 100) + lineH(0, 240, 24, false) + lineH(0, 240, 55, true) + lineH(0, 240, 85, true) + lineH(0, 240, 116, false) +
        [[60, 40], [120, 70], [180, 100]].map(([x, y]) => `<g transform='rotate(90 ${x} ${y})'>${laneArrow(x, y)}</g>`).join('')
    ),
    'quiz_t4_s25': () => { traffic('reversible', 120, 80); return wrap(
        roadBand(30, 130) + lineH(0, 240, 34, false) + lineH(0, 240, 126, false) +
        lineH(0, 240, 60, true) + lineH(0, 240, 66, true) + lineH(0, 240, 94, true) + lineH(0, 240, 100, true) +
        gantry(118, 24, 118, 136) + laneSignal(118, 80, 'down') + car(84, 80, 0, ME) + car(158, 47, 180, OTHER)
    ); },
    'quiz_t4_s26': () => { traffic('two-way', 120, 80); return wrap(
        roadBand(30, 130) + lineH(0, 240, 34, false) + lineH(0, 240, 126, false) + lineH(0, 240, 80, true) +
        gantry(110, 24, 110, 136) + laneSignal(110, 57, 'x') + laneSignal(110, 103, 'down') + car(60, 103, 0, ME) + car(150, 57, 180, OTHER)
    ); },
    'quiz_t4_s32': () => { traffic('one-way'); return wrap(
        roadRect(0, 0, 240, 160, '#dfe3e8') + roadRect(0, 12, 240, 124) + roadRect(0, 92, 240, 44, '#7c879a') + roadRect(180, 136, 52, 24) +
        lineH(0, 240, 15, false) + lineH(0, 240, 52, true) + lineH(0, 240, 92, true) +
        laneArrowDir(40, 33, 90) + laneArrowDir(40, 72, 90) + `<text x='56' y='119' ${FONT} font-size='13' fill='${W}'>BUS</text>` +
        bus(104, 114, 0) + car(150, 72, 0, ME)
    ); },
    'quiz_t4_s33': () => { traffic('two-way', 120, 70); return wrap(
        roadRect(0, 20, 240, 100) + lineH(0, 240, 24, false) + lineH(0, 240, 116, false) + lineH(0, 240, 55, true) + lineH(0, 240, 85, false, W, 2) +
        `<g transform='rotate(-90 60 40)'>${laneArrow(60, 40)}</g>` + `<g transform='rotate(-90 120 70)'>${laneArrow(120, 70)}</g>` +
        `<g transform='rotate(90 180 100)'>${laneArrow(180, 100)}</g>` + car(60, 100, 0, ME)
    ); },
    'quiz_t4_s37': () => { traffic('two-way', 120, 82); return wrap(
        roadBand(44, 134, GRASS, '#8b93a3') + roadRect(0, 44, 240, 76) + lineH(0, 240, 48, false) + lineH(0, 240, 120, false) + lineH(0, 240, 82, true) +
        car(60, 102, 0, ME) + car(150, 64, 180, OTHER)
    ); },
};

// ---------------------------------------------------------------- encoding & write

// Minimal URL-encoding: keeps the SVG readable while making it safe inside src="..." and JSON.
const toDataUri = (svg) =>
    'data:image/svg+xml;utf8,' +
    svg.replace(/[%<>&"#\u0080-\uffff]/g, (c) => '%' + c.codePointAt(0).toString(16).toUpperCase().padStart(2, '0'));

const TARGETS = [9, 6, 4];

// Builds one visual and returns it together with what its primitives registered (used by the geometry gate).
function buildVisual(id) {
    resetScene();
    const svg = VISUALS[id]();
    return { svg, scene: JSON.parse(JSON.stringify(scene)) };
}

function writeVisuals() {
    let total = 0;
    const sizes = [];
    for (const t of TARGETS) {
        const file = path.join(DATA_DIR, `tema_${t}_quiz.json`);
        const bank = JSON.parse(fs.readFileSync(file, 'utf-8'));
        let count = 0;
        const next = bank.map((q) => {
            const entry = {};
            for (const [k, v] of Object.entries(q)) if (k !== 'img') entry[k] = v;
            const visual = VISUALS[q.id];
            if (visual) {
                const svg = buildVisual(q.id).svg;
                if (!svg.startsWith('<svg') || !svg.endsWith('</svg>')) throw new Error(`Malformed SVG for ${q.id}`);
                if (svg.includes('"')) throw new Error(`Double quote in SVG for ${q.id}`);
                if (/https?:\/\//.test(svg.replace("xmlns='http://www.w3.org/2000/svg'", ''))) throw new Error(`External URL in SVG for ${q.id}`);
                if (/[\u0400-\u04ff]/.test(svg)) throw new Error(`Cyrillic text in SVG for ${q.id}`);
                if (svg.length > 3000) throw new Error(`SVG too large for ${q.id}: ${svg.length} bytes`);
                entry.img = toDataUri(svg);
                sizes.push(svg.length);
                count++;
            }
            return entry;
        });
        const mapped = Object.keys(VISUALS).filter((id) => id.startsWith(`quiz_t${t}_`));
        const known = new Set(bank.map((q) => q.id));
        const unknown = mapped.filter((id) => !known.has(id));
        if (unknown.length) throw new Error(`VISUALS mapped to unknown question ids: ${unknown.join(', ')}`);
        if (mapped.length !== count) throw new Error(`Tema ${t}: expected ${mapped.length} visuals, wrote ${count}`);
        fs.writeFileSync(file, JSON.stringify(next, null, 2) + '\n', 'utf-8');
        console.log(`tema_${t}_quiz.json: ${count} offline SVG visuals (of ${bank.length} questions)`);
        total += count;
    }
    console.log(`Total: ${total} visuals; raw SVG size ${Math.min(...sizes)}-${Math.max(...sizes)} bytes (avg ${Math.round(sizes.reduce((a, b) => a + b, 0) / sizes.length)}).`);
    console.log('Next: node scripts/sync_all_topics.js');
}

if (require.main === module) writeVisuals();

module.exports = { VISUALS, buildVisual, toDataUri };
