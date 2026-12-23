// Bài 2 - tự kiểm COMPARISON.md.  Chạy trong thư mục ex2:  node check-comparison.js COMPARISON.md
// So bảng số với hai tệp đo (measure-run-a.txt, measure-run-b.txt), kiểm cột trích AGENTS-run-b.md
// và phần kết luận. Công cụ không chấm câu giải thích hay hay dở; giảng viên đọc.
const fs = require('node:fs');
const path = require('node:path');

const HERE = __dirname;
const read = p => fs.readFileSync(p, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n').normalize('NFC');
const file = process.argv[2] || 'COMPARISON.md';
let md;
try { md = read(file); } catch {
  console.log(`Không mở được ${file}. Chạy trong thư mục ex2:  node check-comparison.js COMPARISON.md`);
  process.exit(2);
}

// Tiêu chí và số đo, đọc từ tệp kết quả của check.mjs measure.
function readMeasure(name) {
  const lines = read(path.join(HERE, name)).split('\n');
  const start = lines.findIndex(l => l.startsWith('Commit được đo'));
  const end = lines.findIndex(l => l.startsWith('Chi tiết'));
  return lines.slice(start + 1, end).map(l => /^ {2}(.+): (.+)$/.exec(l)).filter(Boolean).map(m => [m[1].trim(), m[2].trim()]);
}
const runA = readMeasure('measure-run-a.txt');
const runB = new Map(readMeasure('measure-run-b.txt'));
const conventions = read(path.join(HERE, 'AGENTS-run-b.md'));

let failed = 0;
let checked = 0;
function report(passed, name, hint) {
  checked += 1;
  console.log(`${passed ? 'Đạt     ' : 'Chưa đạt'}  ${name}`);
  if (!passed) { failed += 1; if (hint) console.log(`          -> ${hint}`); }
}
function splitCells(line) {
  const cells = [];
  let current = '';
  let inCode = false;
  for (const c of line.trim().replace(/^\|/, '').replace(/\|$/, '')) {
    if (c === '`') inCode = !inCode;
    if (c === '|' && !inCode) { cells.push(current.trim()); current = ''; } else current += c;
  }
  cells.push(current.trim());
  return cells;
}
function readTable(firstHeader) {
  const lines = md.split('\n');
  for (let i = 0; i < lines.length - 1; i++) {
    if (!lines[i].trim().startsWith('|')) continue;
    if (!splitCells(lines[i])[0].startsWith(firstHeader)) continue;
    const rows = [];
    for (let j = i + 2; j < lines.length && lines[j].trim().startsWith('|'); j++) rows.push(splitCells(lines[j]));
    return rows;
  }
  return [];
}
const isFilled = s => s !== undefined && s.replace(/\.\.\./g, '').trim() !== '';
const norm = s => (s || '').replace(/`/g, '').replace(/\s+/g, ' ').trim().toLowerCase();

// 1, 2. Bảng số liệu
const table = readTable('Tiêu chí');
const byCriterion = new Map(table.map(c => [norm(c[0]), c.slice(1).map(norm)]));
const missing = runA.filter(([t]) => !byCriterion.has(norm(t)) || !isFilled(byCriterion.get(norm(t))[0]) || !isFilled(byCriterion.get(norm(t))[1]));
report(missing.length === 0, `Bảng số liệu có đủ ${runA.length} tiêu chí, mỗi tiêu chí điền cả cột Lần A và Lần B`,
  `Còn thiếu hoặc trống: ${missing.slice(0, 3).map(([t]) => t).join('; ')}${missing.length > 3 ? '...' : ''}`);
const wrong = [];
for (const [t, a] of runA) {
  const row = byCriterion.get(norm(t));
  if (!row) continue;
  if (row[0] !== norm(a)) wrong.push(`${t}, lần A: ghi "${row[0]}", tệp đo là ${a}`);
  if (row[1] !== norm(runB.get(t))) wrong.push(`${t}, lần B: ghi "${row[1]}", tệp đo là ${runB.get(t)}`);
}
report(missing.length === 0 && wrong.length === 0, 'Số trong bảng khớp đúng hai tệp đo', wrong.slice(0, 3).join('; '));

// 3, 4. Bảng từng điểm khác
const details = readTable('Điểm khác').filter(c => c.length >= 3 && c.slice(0, 3).every(isFilled));
report(details.length >= 2, `Bảng từng điểm khác có ít nhất 2 dòng điền đủ ba cột (đang có ${details.length})`);
report(details.length > 0 && details.every(c => /\d/.test(c[0])), 'Cột "Điểm khác" của mọi dòng có số của lần A và lần B',
  'Ví dụ dạng: "Q4: A 1, B 0".');
const quoteOk = c => {
  if (/không có dòng/i.test(c[1])) return true;
  const quotes = [...c[1].matchAll(/["“]([^"”]{10,})["”]/g)].map(m => norm(m[1]).replace(/\.\.\.|…/g, '|').split('|').map(s => s.trim()).filter(s => s.length >= 10));
  return quotes.length > 0 && quotes.every(parts => parts.every(p => norm(conventions).includes(p)));
};
const badQuotes = details.filter(c => !quoteOk(c)).map(c => c[0].slice(0, 40));
report(details.length > 0 && badQuotes.length === 0,
  'Cột giữa trích nguyên văn (trong "...") một đoạn có thật trong AGENTS-run-b.md, hoặc ghi (không có dòng)',
  details.length ? `Dòng chưa đạt: ${badQuotes.join(' | ')}. Chép đúng chữ trong tệp, mỗi đoạn trích ít nhất 10 ký tự.` : 'Bảng chưa có dòng nào điền đủ.');

// 5, 6, 7. Kết luận
const conclusion = ((/^## 3\.?\s*Kết luận[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(md) || [])[1] || '')
  .split('\n').filter(l => /^\s*[-*]\s+/.test(l)).map(l => l.replace(/^\s*[-*]\s+/, '').trim()).filter(isFilled);
const tableNumbers = new Set(runA.concat([...runB]).flatMap(([, v]) => v.match(/\d+/g) || []));
const withNumber = conclusion.filter(s => (s.match(/\d+/g) || []).some(n => tableNumbers.has(n)));
report(conclusion.length >= 3 && conclusion.length <= 5, `Kết luận có từ 3 đến 5 gạch đầu dòng (đang có ${conclusion.length})`);
report(withNumber.length >= 3, `Ít nhất 3 câu kết luận dẫn con số có trong bảng (đang có ${withNumber.length})`,
  'Mỗi câu nên dẫn số cụ thể của bảng, ví dụ "giảm từ 11 xuống 0".');
report(conclusion.some(s => /một lần|không cố định|chưa đủ|nhiều lần|mỗi lần một khác|giới hạn/i.test(s)),
  'Có một câu nêu giới hạn (kết quả agent không cố định, một lần so chưa đủ)');

console.log(`\nKết quả: ${checked - failed}/${checked} mục đạt.`);
console.log('Công cụ không chấm phần giải thích có đúng lý hay không; giảng viên đọc.');
process.exit(failed === 0 ? 0 : 1);
