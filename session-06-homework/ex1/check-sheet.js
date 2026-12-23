// Bài 1 - kiểm hình thức phiếu lọc tin nhắn.  Chạy:  node check-sheet.js message-sheet.md
// Công cụ chỉ kiểm hình thức (đủ dòng, đúng chữ, có tên thật trong dấu `); nội dung đúng hay sai giảng viên chấm.
const fs = require('node:fs');

const SECTIONS = ['lệnh', 'cấu trúc thư mục', 'quy ước code', 'không được làm'];
const GENERIC = ['gọn gàng', 'dễ đọc', 'sạch sẽ', 'code sạch', 'rõ ràng', 'cẩn thận', 'hợp lý', 'tối ưu', 'chuẩn chỉnh'];
const MESSAGE_COUNT = 14;

const file = process.argv[2] || 'message-sheet.md';
let text;
try {
  text = fs.readFileSync(file, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n').normalize('NFC');
} catch {
  console.log(`Không mở được ${file}. Chạy trong thư mục ex1:  node check-sheet.js message-sheet.md`);
  process.exit(2);
}

let failed = 0;
let checked = 0;
function report(passed, name, hint) {
  checked += 1;
  console.log(`${passed ? 'Đạt     ' : 'Chưa đạt'}  ${name}`);
  if (!passed) {
    failed += 1;
    if (hint) console.log(`          -> ${hint}`);
  }
}

// Tách ô của một dòng bảng, không tách dấu | nằm trong cặp dấu `.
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

const isFilled = s => s !== undefined && s.replace(/\.\.\./g, '').trim() !== '';
const plain = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');

// Bảng Phần A: các dòng bắt đầu bằng | có cột đầu là số.
const rows = text.split('\n').filter(l => l.trim().startsWith('|')).map(splitCells).filter(c => /^\d+$/.test(c[0]));
const byNumber = new Map(rows.map(c => [Number(c[0]), c]));
const missingRows = Array.from({ length: MESSAGE_COUNT }, (_, i) => i + 1).filter(n => !byNumber.has(n));
report(missingRows.length === 0, `Bảng Phần A có đủ ${MESSAGE_COUNT} dòng, đánh số 1 đến ${MESSAGE_COUNT}`,
  missingRows.length ? `Thiếu dòng số: ${missingRows.join(', ')}. Đừng xóa dòng nào của bảng.` : '');

const answer = c => plain(c[2] || '').replace(/[`*_.]/g, '').trim();
const badAnswer = rows.filter(c => !['co', 'khong'].includes(answer(c))).map(c => c[0]);
report(rows.length > 0 && badAnswer.length === 0, 'Cột "Quy ước lâu dài?" của mọi dòng ghi Có hoặc Không',
  `Dòng chưa đúng: ${badAnswer.join(', ')}.`);

const yesRows = rows.filter(c => answer(c) === 'co');
const noRows = rows.filter(c => answer(c) === 'khong');

const badSection = yesRows.filter(c => {
  const parts = (c[3] || '').split(',').map(s => s.replace(/[`*_]/g, '').trim().toLowerCase()).filter(Boolean);
  return parts.length === 0 || parts.length > 2 || !parts.every(p => SECTIONS.includes(p));
}).map(c => c[0]);
report(yesRows.length > 0 && badSection.length === 0,
  'Dòng "Có": cột Phần ghi một hoặc hai trong bốn tên Lệnh, Cấu trúc thư mục, Quy ước code, Không được làm',
  yesRows.length ? `Dòng chưa đúng: ${badSection.join(', ')}. Viết đúng tên phần, cách nhau dấu phẩy.` : 'Chưa có dòng nào ghi Có.');

const noBacktick = yesRows.filter(c => !isFilled(c[4]) || !/`[^`]+`/.test(c[4])).map(c => c[0]);
report(yesRows.length > 0 && noBacktick.length === 0,
  'Dòng "Có": dòng viết vào AGENTS.md đã điền và có ít nhất một tên thật trong cặp dấu ` (lệnh, đường dẫn, tên hàm, tên trường)',
  yesRows.length ? `Dòng chưa đạt: ${noBacktick.join(', ')}.` : 'Chưa có dòng nào ghi Có.');

const generic = yesRows.filter(c => GENERIC.some(g => (c[4] || '').toLowerCase().includes(g))).map(c => c[0]);
report(generic.length === 0, 'Dòng "Có": không có lời dặn chung chung (gọn gàng, rõ ràng, cẩn thận...)',
  `Dòng còn lời chung chung: ${generic.join(', ')}. Viết thành điều cụ thể agent làm theo được.`);

const badNo = noRows.filter(c => !['-', '', '–'].includes((c[3] || '').replace(/\.\.\./g, '').trim()) || !isFilled(c[4]) || (c[4] || '').replace(/\.\.\./g, '').trim().length < 10).map(c => c[0]);
report(badNo.length === 0, 'Dòng "Không": cột Phần ghi -, cột cuối ghi lý do bỏ (ít nhất một câu ngắn)',
  `Dòng chưa đúng: ${badNo.join(', ')}.`);

report(noRows.length >= 1, 'Có ít nhất một dòng "Không" (đề nói có tin đã bị thay và có tin không phải quy ước)',
  'Đọc lại: tin nào bị tin sau thu lại? tin nào không nói gì về repo?');

// Phần B: hai gạch đầu dòng có dấu hai chấm.
const partB = (text.split(/^## Phần B[^\n]*$/m)[1] || '').split(/^## /m)[0];
const bLines = partB.split('\n').filter(l => /^\s*-\s+/.test(l)).map(l => l.slice(l.indexOf(':') + 1).trim());
const bFilled = bLines.filter(s => isFilled(s) && !/\.\.\.\s*$/.test(s) && s.length >= 20);
report(bLines.length >= 2 && bFilled.length >= 2, 'Phần B: trả lời đủ hai câu (mỗi câu ít nhất 20 ký tự, không còn ...)',
  `Đang có ${bFilled.length}/2 câu đã trả lời.`);
report(bLines.length >= 1 && (bLines[0].match(/\b\d{1,2}\b/g) || []).length >= 2, 'Phần B, câu 1: có ghi số tin cũ và số tin mới',
  'Ví dụ dạng: "tin 5 bị tin 9 thay ...".');

console.log(`\nKết quả: ${checked - failed}/${checked} mục đạt.`);
console.log(`Đang có ${yesRows.length} dòng Có, ${noRows.length} dòng Không. Công cụ chỉ kiểm hình thức; giảng viên chấm nội dung.`);
process.exit(failed === 0 ? 0 : 1);
