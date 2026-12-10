/**
 * Audits colour contrast for every token pair in light and dark mode.
 * Reads the raw hex values from src/app/globals.css.
 * Run with: npm run check-contrast
 */
import { readFileSync } from 'node:fs';

const css = readFileSync(
    new URL('../src/app/globals.css', import.meta.url),
    'utf-8',
);

function block(selector) {
    const start = css.indexOf(`${selector} {`);
    const end = css.indexOf('\n}', start);
    const vars = {};
    for (const [, name, value] of css
        .slice(start, end)
        .matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})/g)) {
        vars[name] = value;
    }
    return vars;
}

const light = block(':root');
const dark = { ...light, ...block('.dark') };
const night = { ...dark, ...block('.night') };

const channel = (v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const luminance = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    return (
        0.2126 * channel((n >> 16) & 255) +
        0.7152 * channel((n >> 8) & 255) +
        0.0722 * channel(n & 255)
    );
};
const ratio = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
};

// [foreground, background, minimum ratio, description]
const TEXT = 4.5;
const UI = 3; // icons, focus rings, large or bold text
const pairs = [
    ['label', 'bg', TEXT],
    ['label', 'bg-elevated', TEXT],
    ['label-2', 'bg', TEXT],
    ['label-2', 'bg-elevated', TEXT],
    ['label-2', 'fill', TEXT],
    ['label-3', 'bg', TEXT],
    ['label-3', 'bg-elevated', TEXT],
    ['label-3', 'fill', TEXT],
    ['tint', 'bg', TEXT],
    ['tint', 'bg-elevated', TEXT],
    ['on-tint', 'tint-fill', TEXT],
    ['destructive-text', 'bg', TEXT],
    ['destructive-text', 'bg-elevated', TEXT],
    ['on-destructive', 'destructive-fill', TEXT],
    ['on-status', 'status-green', TEXT],
    ['on-status', 'status-yellow', TEXT],
    ['on-status', 'status-amber', TEXT],
    ['on-status', 'status-red', TEXT],
    ['tint', 'bg-elevated', UI],
    ['separator', 'bg-elevated', 1.2],
];

let failures = 0;
for (const [mode, vars] of [
    ['light', light],
    ['dark', dark],
]) {
    for (const [fg, bg, min] of pairs) {
        if (!vars[fg] || !vars[bg]) {
            console.error(`✗ [${mode}] unknown token in pair ${fg} / ${bg}`);
            failures++;
            continue;
        }
        const r = ratio(vars[fg], vars[bg]);
        const ok = r >= min;
        if (!ok) failures++;
        console.log(
            `${ok ? '✓' : '✗'} [${mode}] ${fg} on ${bg}: ${r.toFixed(2)}:1 (min ${min})`,
        );
    }
}
if (failures) {
    console.error(`\n${failures} contrast check(s) failed`);
    process.exit(1);
}
console.log('\nAll contrast checks passed');
