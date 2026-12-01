// Rameshth Enterprises theme updater
// Chalane ka tareeka: frontend folder ke andar  ->  node apply-theme.js
const fs = require('fs');
const path = require('path');

const SRC = path.join(process.cwd(), 'src');
if (!fs.existsSync(SRC)) {
  console.log('ERROR: yeh script "frontend" folder ke andar chalao (jahan src folder hai).');
  process.exit(1);
}

// In lines ko red hi rehne do (delete / error jaise kaam ke liye)
const KEEP_RED_LINES = ['deleteCartProduct', 'handleDeleteProductImage', 'Please Upload Product Image'];
// Is poori file ko red rehne do (Payment Cancel page)
const KEEP_RED_FILES = ['Cancel.js'];

const RED_MAP = [
  [/hover:bg-red-700/g, 'hover:bg-brand-orange-dark'],
  [/hover:bg-red-600/g, 'hover:bg-brand-orange'],
  [/bg-red-600/g, 'bg-brand-orange'],
  [/bg-red-200/g, 'bg-brand-light'],
  [/hover:text-red-(500|600|700)/g, 'hover:text-brand-orange'],
  [/text-red-(500|600)/g, 'text-brand-orange'],
  [/border-red-600/g, 'border-brand-orange'],
];
const BLUE_MAP = [
  [/hover:bg-blue-700/g, 'hover:bg-brand-navy-dark'],
  [/bg-blue-600/g, 'bg-brand-navy'],
  [/hover:border-blue-400/g, 'hover:border-brand-navy'],
];

function walk(dir, out = []) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p, out);
    else if (p.endsWith('.js')) out.push(p);
  }
  return out;
}

let changedFiles = 0;
for (const file of walk(SRC)) {
  const name = path.basename(file);
  const original = fs.readFileSync(file, 'utf8');
  const lines = original.split('\n').map((line) => {
    let l = line;
    const keepRed = KEEP_RED_FILES.includes(name) || KEEP_RED_LINES.some((k) => l.includes(k));
    if (!keepRed) for (const [re, to] of RED_MAP) l = l.replace(re, to);
    for (const [re, to] of BLUE_MAP) l = l.replace(re, to);
    // Cart page ka "Summary" heading navy
    if (name === 'Cart.js' && l.includes('Summary') && l.includes('bg-brand-orange')) {
      l = l.replace('bg-brand-orange', 'bg-brand-navy');
    }
    return l;
  });
  let updated = lines.join('\n');
  if (name === 'Footer.js') {
    updated = updated.replace('bg-slate-300', 'bg-brand-navy text-white');
  }
  if (updated !== original) {
    fs.writeFileSync(file, updated);
    changedFiles++;
    console.log('updated:', path.relative(process.cwd(), file));
  }
}

// browser theme color
const idx = path.join(process.cwd(), 'public', 'index.html');
if (fs.existsSync(idx)) {
  const t = fs.readFileSync(idx, 'utf8');
  const n = t.replace(/(name="theme-color"\s+content=")#[0-9a-fA-F]{6}(")/, '$1#0A3280$2');
  if (n !== t) { fs.writeFileSync(idx, n); console.log('updated: public/index.html'); }
}
const man = path.join(process.cwd(), 'public', 'manifest.json');
if (fs.existsSync(man)) {
  const t = fs.readFileSync(man, 'utf8');
  const n = t.replace(/("theme_color":\s*")#[0-9a-fA-F]{6}(")/, '$1#0A3280$2');
  if (n !== t) { fs.writeFileSync(man, n); console.log('updated: public/manifest.json'); }
}

console.log('\nDone. ' + changedFiles + ' files updated.');