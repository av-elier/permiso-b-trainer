/**
 * build_favicon.js
 * Generates the site icons from one geometry description:
 *   favicon.svg  vector icon for browsers that support it,
 *   favicon.ico  16, 32 and 48 px frames (PNG) for the rest and for the default /favicon.ico request.
 * The picture is a tyre with a rim and a plate carrying the "L" of the Spanish V-13
 * «Conductor novel» sign: a white letter on a green plate.
 * Pure Node: no browser or image library is needed, so the output is reproducible.
 *
 *   node scripts/build_favicon.js
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ROOT_DIR = path.resolve(__dirname, '..');

const TYRE = [17, 24, 39];
const TREAD = [11, 18, 32];
const RIM = [148, 163, 184];
const PLATE = [47, 158, 68]; // green of the V-13 plate
const LETTER = [255, 255, 255];

// All coordinates are in a 64 x 64 design space centred on (32, 32).
const GEOMETRY = {
    tyre: { r: 31 },
    tread: { r: 29, w: 3 },
    rim: { r: 22.25, w: 3.5 },
    plate: { r: 20.5 },
    letter: { bar: [22, 18, 30, 46], foot: [22, 38, 42, 46] }
};
const ICO_SIZES = [16, 32, 48];

const hex = (rgb) => '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('');

// ---------------------------------------------------------------- vector output

function svgSource() {
    const g = GEOMETRY;
    const [bx0, by0, bx1, by1] = g.letter.bar;
    const [fx0, fy0, fx1] = g.letter.foot;
    const letter = `M${bx0} ${by0}h${bx1 - bx0}v${fy0 - by0}h${fx1 - bx1}v${by1 - fy0}H${fx0}z`;
    return [
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">',
        `  <circle cx="32" cy="32" r="${g.tyre.r}" fill="${hex(TYRE)}"/>`,
        `  <circle cx="32" cy="32" r="${g.tread.r}" fill="none" stroke="${hex(TREAD)}" stroke-width="${g.tread.w}"/>`,
        `  <circle cx="32" cy="32" r="${g.rim.r}" fill="none" stroke="${hex(RIM)}" stroke-width="${g.rim.w}"/>`,
        `  <circle cx="32" cy="32" r="${g.plate.r}" fill="${hex(PLATE)}"/>`,
        `  <path d="${letter}" fill="${hex(LETTER)}"/>`,
        '</svg>',
        ''
    ].join('\n');
}

// ---------------------------------------------------------------- raster output

// Coverage of a shape over one pixel: a box filter of half width hw in design units.
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const disc = (r) => (x, y, hw) => clamp01((r - Math.hypot(x - 32, y - 32)) / (2 * hw) + 0.5);
const ring = (outer, inner) => {
    const o = disc(outer);
    const i = disc(inner);
    return (x, y, hw) => o(x, y, hw) - i(x, y, hw);
};
const rect = ([x0, y0, x1, y1]) => (x, y, hw) =>
    clamp01((Math.min(x1, x + hw) - Math.max(x0, x - hw)) / (2 * hw)) *
    clamp01((Math.min(y1, y + hw) - Math.max(y0, y - hw)) / (2 * hw));
// Union of two shapes as A + B - (A and B).
const union = (a, b, both) => (x, y, hw) => a(x, y, hw) + b(x, y, hw) - both(x, y, hw);

function layers() {
    const g = GEOMETRY;
    const [bx0, by0, bx1, by1] = g.letter.bar;
    const [fx0, fy0, , fy1] = g.letter.foot;
    return [
        [disc(g.tyre.r), TYRE],
        [ring(g.tread.r + g.tread.w / 2, g.tread.r - g.tread.w / 2), TREAD],
        [ring(g.rim.r + g.rim.w / 2, g.rim.r - g.rim.w / 2), RIM],
        [disc(g.plate.r), PLATE],
        [union(rect(g.letter.bar), rect(g.letter.foot), rect([bx0, fy0, bx1, fy1])), LETTER]
    ];
}

function render(size) {
    const scale = size / 64;
    const hw = 0.5 / scale;
    const list = layers();
    const rgba = Buffer.alloc(size * size * 4);
    for (let py = 0; py < size; py++) {
        for (let px = 0; px < size; px++) {
            const x = (px + 0.5) / scale;
            const y = (py + 0.5) / scale;
            let alpha = 0;
            let color = [0, 0, 0];
            for (const [cover, rgb] of list) {
                const c = cover(x, y, hw);
                if (c <= 0) continue;
                const kept = alpha * (1 - c);
                const next = kept + c;
                color = color.map((v, i) => (v * kept + rgb[i] * c) / next);
                alpha = next;
            }
            const o = (py * size + px) * 4;
            rgba[o] = Math.round(color[0]);
            rgba[o + 1] = Math.round(color[1]);
            rgba[o + 2] = Math.round(color[2]);
            rgba[o + 3] = Math.round(alpha * 255);
        }
    }
    return rgba;
}

// ---------------------------------------------------------------- PNG and ICO encoding

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    return c >>> 0;
});
const crc32 = (buf) => {
    let c = 0xffffffff;
    for (const byte of buf) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
};

function pngChunk(type, data) {
    const length = Buffer.alloc(4);
    length.writeUInt32BE(data.length);
    const typed = Buffer.concat([Buffer.from(type, 'ascii'), data]);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(typed));
    return Buffer.concat([length, typed, crc]);
}

function encodePng(size, rgba) {
    const stride = size * 4 + 1;
    const raw = Buffer.alloc(stride * size);
    for (let y = 0; y < size; y++) rgba.copy(raw, y * stride + 1, y * size * 4, (y + 1) * size * 4);
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(size, 0);
    ihdr.writeUInt32BE(size, 4);
    ihdr[8] = 8; // bit depth
    ihdr[9] = 6; // colour type: RGBA
    return Buffer.concat([
        Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
        pngChunk('IHDR', ihdr),
        pngChunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
        pngChunk('IEND', Buffer.alloc(0))
    ]);
}

function encodeIco(frames) {
    const header = Buffer.alloc(6);
    header.writeUInt16LE(1, 2); // icon type
    header.writeUInt16LE(frames.length, 4);
    const directory = Buffer.alloc(16 * frames.length);
    let offset = header.length + directory.length;
    frames.forEach(({ size, png }, i) => {
        const o = i * 16;
        directory[o] = size;
        directory[o + 1] = size;
        directory.writeUInt16LE(1, o + 4); // colour planes
        directory.writeUInt16LE(32, o + 6); // bits per pixel
        directory.writeUInt32LE(png.length, o + 8);
        directory.writeUInt32LE(offset, o + 12);
        offset += png.length;
    });
    return Buffer.concat([header, directory, ...frames.map((f) => f.png)]);
}

// ---------------------------------------------------------------- write

fs.writeFileSync(path.join(ROOT_DIR, 'favicon.svg'), svgSource(), 'utf-8');
const ico = encodeIco(ICO_SIZES.map((size) => ({ size, png: encodePng(size, render(size)) })));
fs.writeFileSync(path.join(ROOT_DIR, 'favicon.ico'), ico);

console.log(`favicon.svg and favicon.ico (${ICO_SIZES.join(', ')} px, ${ico.length} bytes) written to ${ROOT_DIR}`);
