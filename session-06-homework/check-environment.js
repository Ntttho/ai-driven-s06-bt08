// Kiểm máy của bạn đã sẵn sàng làm BTVN Session 06 chưa.  Chạy:  node check-environment.js
const { spawnSync } = require('node:child_process');

function run(command, args) {
  const r = spawnSync(command, args, { encoding: 'utf8', shell: process.platform === 'win32' });
  return { ok: r.status === 0, output: `${r.stdout || ''}${r.stderr || ''}`.trim() };
}

let problems = 0;
function report(passed, item, hint) {
  console.log(`${passed ? 'ĐẠT ' : 'HỎNG'} ${item}`);
  if (!passed) { problems += 1; console.log(`     -> ${hint}`); }
}

const nodeMajor = Number(process.versions.node.split('.')[0]);
report(nodeMajor >= 22, `Node từ 22 trở lên (đang là ${process.versions.node})`, 'Cài Node 22 hoặc mới hơn từ nodejs.org rồi mở lại terminal (xem SETUP.md).');

const git = run('git', ['--version']);
report(git.ok, `Có Git (${git.output || 'không thấy'})`, 'Cài Git từ git-scm.com rồi mở lại terminal (xem SETUP.md).');
if (git.ok) {
  const name = run('git', ['config', 'user.name']);
  const email = run('git', ['config', 'user.email']);
  report(name.ok && name.output !== '', 'Git đã có tên (user.name)', 'Chạy: git config --global user.name "Họ và tên của bạn"');
  report(email.ok && email.output !== '', 'Git đã có email (user.email)', 'Chạy: git config --global user.email "email-cua-ban@example.com"');
}

console.log(problems === 0 ? '\nMáy đã sẵn sàng cho các bài dùng Node và Git.' : `\nCòn ${problems} mục cần xử lý trước khi làm bài.`);

// Python chỉ cần cho Bài 4 và Bài 5: báo riêng, không tính là hỏng.
const python = [['python', ['--version']], ['py', ['-3', '--version']], ['python3', ['--version']]]
  .map(([c, a]) => ({ command: c, ...run(c, a) })).find(r => r.ok && /Python 3\.(1\d|[2-9]\d)/.test(r.output));
console.log(python
  ? `Python cho Bài 4, Bài 5: có (${python.output}, gõ lệnh "${python.command}").`
  : 'Python cho Bài 4, Bài 5: chưa thấy Python 3.10 trở lên. Chỉ cần nếu làm Bài 4 hoặc Bài 5 (xem SETUP.md).');
console.log('Antigravity cần cài và đăng nhập riêng (chỉ Bài 7, Bài 8 dùng agent); công cụ này không kiểm được.');
process.exit(problems === 0 ? 0 : 1);
