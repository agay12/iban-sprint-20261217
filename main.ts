import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const IND = process.env.MAKEFUN_INPUT_DIR || '/input';
const OUTD = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const [name] = readdirSync(IND);
const buf = readFileSync(IND + '/' + name);

const out = [];
let acc = 0;          // running number mod 97, reduced whenever it passes 10^7
let n = 0;            // non-space characters seen in the line
let ok = true;        // no byte outside [0-9A-Za-z] so far
let dg = 0;           // 1 when both check-digit positions hold digits
let c0 = 0, c1 = 0;   // first two non-space bytes, upper-cased
let p0 = 0, p1 = 0, p2 = 0, p3 = 0; // values of the first four characters
const LIMIT = 1e7;

for (let i = 0, len = buf.length; i < len; i++) {
  const b = buf[i];
  if (b === 32) continue;
  if (b !== 10) {
    let v = -1;
    let up = b;
    if (b >= 48 && b <= 57) v = b - 48;
    else if (b >= 65 && b <= 90) v = b - 55;
    else if (b >= 97 && b <= 122) { v = b - 87; up = b - 32; }
    else ok = false;
    if (n === 0) c0 = up;
    else if (n === 1) c1 = up;
    else if (n === 2) p2 = v;
    else if (n === 3) p3 = v;
    if (n === 2 || n === 3) { if (v < 0 || v > 9) dg = 2; else dg |= 1; }
    if (n === 0) p0 = v; else if (n === 1) p1 = v;
    n++;
    if (ok && v >= 0 && n > 4) {
      acc = acc * (v >= 10 ? 100 : 10) + v;
      while (acc > LIMIT) acc %= 97;
    }
    continue;
  }
  // line break: fold the moved first four characters, then decide
  let line;
  if (ok && n >= 15 && n <= 34 && dg === 1 && c0 >= 65 && c0 <= 90 && c1 >= 65 && c1 <= 90) {
    acc = acc * (p0 >= 10 ? 100 : 10) + p0;
    acc = acc * (p1 >= 10 ? 100 : 10) + p1;
    acc = acc * (p2 >= 10 ? 100 : 10) + p2;
    acc = acc * (p3 >= 10 ? 100 : 10) + p3;
    acc %= 97;
    line = (String.fromCharCode(c0) + String.fromCharCode(c1)) + (acc === 1 ? ' VALID' : ' INVALID');
  } else {
    const cc = c0 >= 65 && c0 <= 90 && c1 >= 65 && c1 <= 90
      ? String.fromCharCode(c0) + String.fromCharCode(c1) : 'XX';
    line = cc + ' INVALID';
  }
  out.push(line);
  acc = 0; n = 0; ok = true; dg = 0; c0 = 0; c1 = 0;
}
if (buf.length && buf[buf.length - 1] !== 10) {
  // a trailing line without its LF: finalize it the same way
  let line;
  if (ok && n >= 15 && n <= 34 && dg === 1 && c0 >= 65 && c0 <= 90 && c1 >= 65 && c1 <= 90) {
    acc = acc * (p0 >= 10 ? 100 : 10) + p0;
    acc = acc * (p1 >= 10 ? 100 : 10) + p1;
    acc = acc * (p2 >= 10 ? 100 : 10) + p2;
    acc = acc * (p3 >= 10 ? 100 : 10) + p3;
    acc %= 97;
    line = (String.fromCharCode(c0) + String.fromCharCode(c1)) + (acc === 1 ? ' VALID' : ' INVALID');
  } else {
    const cc = c0 >= 65 && c0 <= 90 && c1 >= 65 && c1 <= 90
      ? String.fromCharCode(c0) + String.fromCharCode(c1) : 'XX';
    line = cc + ' INVALID';
  }
  out.push(line);
}

writeFileSync(OUTD + '/' + name, out.join('\n') + '\n');
