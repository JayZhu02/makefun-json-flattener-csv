// Flatten nested JSON objects into sorted dotted-column CSV rows.
// Input: a JSON array of objects, read from /input/<id>.in files when they
// exist, otherwise from stdin (or argv[2]). Output: /output/<id>.out files,
// otherwise stdout (or argv[3]).
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';

function cell(v) {
  if (v === null || v === undefined) return '';
  const t = typeof v;
  if (t === 'string') return v;
  if (t === 'number' || t === 'boolean') return String(v);
  // Arrays (and anything else) stay as compact JSON strings.
  return JSON.stringify(v);
}

function quote(s) {
  return (s.includes(',') || s.includes('"') || s.includes('\n') || s.includes('\r'))
    ? '"' + s.replaceAll('"', '""') + '"'
    : s;
}

function convert(text) {
  const data = JSON.parse(text);
  const rows = Array.isArray(data) ? data : [data];
  const flat = new Array(rows.length);
  const colSet = new Set();
  for (let i = 0; i < rows.length; i++) {
    const out = Object.create(null);
    // Iterative flattening: stack of [prefix, value] for plain objects.
    const stack = [['', rows[i]]];
    while (stack.length) {
      const [prefix, obj] = stack.pop();
      if (obj !== null && typeof obj === 'object' && !Array.isArray(obj)) {
        for (const k of Object.keys(obj)) {
          const key = prefix ? prefix + '.' + k : k;
          const v = obj[k];
          if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
            stack.push([key, v]);
          } else {
            out[key] = cell(v);
            colSet.add(key);
          }
        }
      } else if (prefix) {
        out[prefix] = cell(obj);
        colSet.add(prefix);
      }
    }
    flat[i] = out;
  }
  if (rows.length === 0) return '';
  const cols = [...colSet].sort();
  const lines = new Array(rows.length + 1);
  lines[0] = cols.map(quote).join(',');
  for (let i = 0; i < rows.length; i++) {
    const out = flat[i];
    const parts = new Array(cols.length);
    for (let j = 0; j < cols.length; j++) {
      const v = out[cols[j]];
      parts[j] = v === undefined ? '' : quote(v);
    }
    lines[i + 1] = parts.join(',');
  }
  return lines.join('\n') + '\n';
}

const inDir = '/input';
let files = [];
try { files = readdirSync(inDir).filter(f => f.endsWith('.in')).sort(); } catch {}
if (files.length && !process.argv[2]) {
  if (!existsSync('/output')) mkdirSync('/output', { recursive: true });
  for (const f of files) {
    const out = convert(readFileSync(inDir + '/' + f, 'utf8'));
    writeFileSync('/output/' + f.slice(0, -3) + '.out', out);
  }
} else {
  const text = process.argv[2] ? readFileSync(process.argv[2], 'utf8') : readFileSync(0, 'utf8');
  const out = convert(text.trim() ? text : '[]');
  if (process.argv[3]) writeFileSync(process.argv[3], out);
  else process.stdout.write(out);
}
