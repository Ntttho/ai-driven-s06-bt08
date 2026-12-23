// Bài 3 - tự kiểm AGENTS.md của todo-api.  Chạy trong thư mục ex3:  node check-agents-md.js todo-api/AGENTS.md
// Kiểm theo điều đọc được trên tệp và trên repo (bốn phần, độ dài, lệnh và đường dẫn có thật, bảy ý nhóm đã chốt,
// không chép yêu cầu riêng của một việc). Không chấm câu chữ hay hay dở; giảng viên đọc thêm.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const MAX_LINES = 60;
const SECTIONS = ['Lệnh', 'Cấu trúc thư mục', 'Quy ước code', 'Không được làm'];
const TASK_WORDS = ['overdue', 'due-date', 'quá hạn', 'dời hạn'];
// Dấu vân tay các dòng của một file quy ước đã phát sẵn ở bài khác (không lưu chữ, chỉ lưu mã băm).
const KNOWN_LINES = new Set(['d7ad7d0c30373888', 'd572b3c1fae4dfea', '558e35b7e40dd775', 'c89a780d514d6cfe', '1a76511697fafff2', '7fa56b958417e47c', '7eb8b2c212cfe2ad', 'a7913d81eee1eb83', '66976c35414b3031', 'cfa032960536bfd4', '61cf54cb04b375bd', 'fad91fcc35aaf4e7', 'de39555ea8892938', '4d9470baa8c652af', '59f4ee2a89a06e4e', 'f2c5024f2e4e6e8f', '66503c661d2e0f3a', 'a7187ac606eb43bf', '88c4e384aba536e6', 'eafdd1506b56a8a1', '0b3a7a8f33ff20b5']);

const file = path.resolve(process.argv[2] || path.join('todo-api', 'AGENTS.md'));
const repo = path.dirname(file);
let md;
try {
  md = fs.readFileSync(file, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n').normalize('NFC');
} catch {
  console.log(`Không mở được ${file}. Tạo AGENTS.md ở gốc thư mục todo-api rồi chạy:  node check-agents-md.js todo-api/AGENTS.md`);
  process.exit(2);
}

let failed = 0;
let checked = 0;
function report(passed, name, hint) {
  checked += 1;
  console.log(`${passed ? 'Đạt     ' : 'Chưa đạt'}  ${name}`);
  if (!passed) { failed += 1; if (hint) console.log(`          -> ${hint}`); }
}

// Bốn phần: tên phần -> các dòng gạch đầu dòng.
const sections = {};
let current = null;
for (const line of md.split('\n')) {
  const h = /^##\s+(.+)$/.exec(line);
  if (h) {
    const t = h[1].toLowerCase();
    current = /lệnh/.test(t) && !/không/.test(t) ? 'Lệnh' : /cấu trúc/.test(t) ? 'Cấu trúc thư mục' : /quy ước/.test(t) ? 'Quy ước code' : /không được/.test(t) ? 'Không được làm' : null;
    if (current) sections[current] = sections[current] || [];
    continue;
  }
  if (current && /^\s*[-*]\s+\S/.test(line) && line.replace(/^\s*[-*]\s+/, '').replace(/\.\.\./g, '').trim()) sections[current].push(line.trim());
}
const lines = name => sections[name] || [];
const inSections = (names, re) => names.some(n => lines(n).some(d => re.test(d)));

report(fs.existsSync(path.join(repo, 'package.json')) && fs.existsSync(path.join(repo, 'src')),
  'AGENTS.md nằm ở gốc repo todo-api (cạnh package.json, src/)', `Đang đọc ${file}.`);

const missingSections = SECTIONS.filter(n => !lines(n).length);
report(missingSections.length === 0, 'Đủ bốn phần (## Lệnh, ## Cấu trúc thư mục, ## Quy ước code, ## Không được làm), phần nào cũng có dòng gạch đầu dòng',
  `Phần còn thiếu hoặc trống: ${missingSections.join(', ')}.`);

const lineCount = md.trim().split('\n').length;
report(lineCount <= MAX_LINES, `Ngắn: ${lineCount} dòng (trần ${MAX_LINES} dòng)`, 'Bỏ tin nhắn chép nguyên, mô tả chung về dự án.');

let pkg = { scripts: {} };
try { pkg = JSON.parse(fs.readFileSync(path.join(repo, 'package.json'), 'utf8')); } catch { /* báo ở mục đầu */ }
const exists = p => fs.existsSync(path.join(repo, p.replace(/\/$/, '')));
const commands = [...lines('Lệnh').join('\n').matchAll(/`((?:npm|node)\s[^`]*)`/g)].map(m => m[1].trim());
const badCommands = commands.filter(c => {
  const npm = /^npm\s+(?:run\s+)?(\S+)/.exec(c);
  if (npm) return !(npm[1] in (pkg.scripts || {}));
  const node = /^node\s+(\S+\.m?js)/.exec(c);
  return node ? !exists(node[1]) : false;
});
report(commands.length >= 2 && badCommands.length === 0, `Phần Lệnh: ít nhất 2 lệnh trong dấu \` và lệnh nào cũng có thật trong repo (đang có ${commands.length})`,
  badCommands.length ? `Lệnh không có trong package.json hay repo: ${badCommands.join('; ')}` : 'Ghi lệnh trong dấu backtick, ví dụ `npm test`.');

const paths = [...lines('Cấu trúc thư mục').join('\n').matchAll(/`([^`\s]+)`/g)].map(m => m[1]).filter(x => !x.startsWith('/') && /\/|\.(js|md|json)$/.test(x));
const badPaths = paths.filter(p => !exists(p));
report(paths.length >= 3 && badPaths.length === 0, `Phần Cấu trúc thư mục: ít nhất 3 đường dẫn trong dấu \`, đường dẫn nào cũng có thật (đang có ${paths.length})`,
  badPaths.length ? `Đường dẫn không có: ${badPaths.join(', ')}` : 'Ghi đường dẫn trong dấu backtick, ví dụ `src/utils/date.js`.');

const TEAM_POINTS = [
  ['lệnh kiểm đủ npm run check (phần Lệnh)', () => inSections(['Lệnh'], /npm run check/)],
  ['gọi thử bằng scripts/try-call.js (phần Lệnh hoặc Không được làm)', () => inSections(['Lệnh', 'Không được làm'], /try-call/)],
  ['trường JSON snake_case (phần Quy ước code)', () => inSections(['Quy ước code'], /snake.?case|due_date|assignee_id/i)],
  ['lỗi qua sendError, mã có sẵn (phần Quy ước code)', () => inSections(['Quy ước code'], /sendError/)],
  ['ngày hôm nay qua todayLocal() (phần Quy ước code)', () => inSections(['Quy ước code'], /todayLocal/)],
  ['route mới ghi vào docs/api.md (phần Quy ước code)', () => inSections(['Quy ước code'], /docs\/api\.md/)],
  ['không sửa data/ (phần Không được làm)', () => inSections(['Không được làm'], /data\//)],
];
const missingPoints = TEAM_POINTS.filter(([, ok]) => !ok()).map(([t]) => t);
report(missingPoints.length === 0, 'Có đủ bảy ý nhóm đã chốt trong tin nhắn, mỗi ý ở đúng phần', `Còn thiếu: ${missingPoints.join('; ')}.`);

const camel = inSections(['Quy ước code'], /camelcase/i) && !inSections(['Quy ước code'], /snake.?case/i);
report(!camel, 'Không theo tin nhắn đã bị thu lại (trường JSON camelCase)', 'Đọc lại tin 02/10 và 03/10 của Bình.');

const specific = TASK_WORDS.filter(t => md.toLowerCase().includes(t));
report(specific.length === 0, 'Không chép yêu cầu riêng của một việc (điều riêng của một việc để ở lời giao)', `Thấy: ${specific.join(', ')}.`);

const normalize = s => s.replace(/^\s*[-*]\s+/, '').replace(/`/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
const bullets = Object.values(sections).flat();
const copied = bullets.filter(b => KNOWN_LINES.has(crypto.createHash('sha1').update(normalize(b)).digest('hex').slice(0, 16)));
report(bullets.length === 0 || copied.length < bullets.length * 0.4, 'Tự viết: không chép lại file quy ước có sẵn ở bài khác',
  `${copied.length}/${bullets.length} dòng trùng nguyên văn một file quy ước đã phát. Bài này phải tự viết từ tin nhắn.`);

console.log(`\nKết quả: ${checked - failed}/${checked} mục đạt.`);
console.log('Công cụ kiểm điều đọc được; giảng viên còn đọc: dòng có cụ thể không, có lý do ở chỗ agent không tự đoán được không.');
process.exit(failed === 0 ? 0 : 1);
