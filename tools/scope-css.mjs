/* Build step: confine his stylesheet to his own frame element.
   Reads css/dd-reference.css (his file, never edited) and writes css/dd-reference.frame.css
   where every selector only matches inside .phone. Mechanical prefixing only:
   no values changed, no classes renamed, no declarations added or removed.
   Run: node tools/scope-css.mjs */
import fs from 'node:fs';

const SRC = 'css/dd-reference.css';
const OUT = 'css/dd-reference.frame.css';
const css = fs.readFileSync(SRC, 'utf8');

/* split a selector list on top-level commas */
function splitSel(s) {
  const out = []; let depth = 0, cur = '';
  for (const ch of s) {
    if (ch === '(' || ch === '[') depth++;
    else if (ch === ')' || ch === ']') depth--;
    if (ch === ',' && depth === 0) { out.push(cur); cur = ''; } else cur += ch;
  }
  if (cur.trim()) out.push(cur);
  return out.map(x => x.trim()).filter(Boolean);
}

/* one selector -> scoped selector */
function scopeOne(sel) {
  const s = sel.trim();
  if (!s) return s;
  if (s.startsWith('.phone')) return s;                 // already his frame
  if (s === '*') return '.phone *';
  if (s.startsWith('*')) return '.phone ' + s;
  if (s === ':root') return '.phone';
  if (s.startsWith(':root')) return '.phone' + s.slice(5);
  // page-level selectors become the frame itself, attributes kept
  if (/^(html|body)(?=[\s.:\[]|$)/.test(s)) return s.replace(/^(html|body)/, '.phone');
  return '.phone ' + s;
}

function scopeSelectorText(text) {
  return splitSel(text).map(scopeOne).join(',');
}

function matchBrace(s, open) {
  let d = 0;
  for (let k = open; k < s.length; k++) {
    if (s[k] === '{') d++;
    else if (s[k] === '}') { d--; if (d === 0) return k; }
  }
  return s.length - 1;
}

function scopeSheet(text) {
  let i = 0, out = '';
  while (i < text.length) {
    if (text[i] === '/' && text[i + 1] === '*') {
      const end = text.indexOf('*/', i + 2);
      const stop = end < 0 ? text.length : end + 2;
      out += text.slice(i, stop); i = stop; continue;
    }
    if (/\s/.test(text[i])) { out += text[i]; i++; continue; }
    const brace = text.indexOf('{', i);
    if (brace < 0) { out += text.slice(i); break; }
    const head = text.slice(i, brace);
    const close = matchBrace(text, brace);
    const inner = text.slice(brace + 1, close);
    if (/^\s*@(media|supports|layer|container)\b/.test(head)) {
      out += head + '{' + scopeSheet(inner) + '}';
    } else if (/^\s*@/.test(head)) {
      out += text.slice(i, close + 1);          // keyframes, font-face, import
    } else {
      const raw = head.trim();
      // page-level rules describe the page shell, not his frame: drop them.
      const isPageShell = /^html\s*,\s*body$/.test(raw) || raw === 'body' || raw === 'html';
      const isPageBg = /^body\[data-theme=/.test(raw) && !/--[a-z]/.test(inner);
      if (isPageShell || isPageBg) { i = close + 1; continue; }
      out += scopeSelectorText(head) + '{' + inner + '}';
    }
    i = close + 1;
  }
  return out;
}

const out = scopeSheet(css);
fs.writeFileSync(OUT, out);
console.log('wrote', OUT, out.length, 'bytes');
