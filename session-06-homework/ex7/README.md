# Bài tập 7 (tổng hợp): Giao hai task trước và sau khi có AGENTS.md, đo và so sánh

**Cấp độ:** Giỏi · **Thời gian:** khoảng 90 phút (phần lớn là chờ agent) · **Mức AI:** AI-2 (làm cùng agent của Antigravity, ghi nhật ký); bước viết `AGENTS.md` và so sánh là AI-0

## Thư mục `ex7` có gì

- `RULES.md`: **quy tắc giao việc cho agent**, đọc trước khi bắt đầu (preset quyền, bảng duyệt hộp hỏi, khi agent hỏi lại, hết lượt).
- `starter/`: `setup-repo.js` (dựng hai repo), `todo-api-base/`, `team-messages.md`, `prompts/task1.txt`, `task2.txt` (hai lời giao cố định), `measure/measure.js` (bộ đo, agent không được đọc), `templates/` (`LOG.md`, `COMPARISON.md`).
- `check.mjs`: đo, so sánh, tự kiểm.

## Đầu vào

Chị Linh giao hai việc cho `todo-api`: `GET /tasks/overdue` và `PATCH /tasks/<id>/due-date`. Chị muốn xem số vi phạm quy ước khi giao cho agent lúc repo chưa có file quy ước (lần A) và khi đã có `AGENTS.md` (lần B), trên hai repo cùng điểm xuất phát.

## Việc cần làm

Lệnh chạy ở Git Bash, đứng ở `ex7` trừ khi ghi khác.

1. **Dựng và đọc** (AI-0): `node starter/setup-repo.js`. Mong đợi hai repo cùng commit `2e325e6` và dòng "Bộ đo trên điểm xuất phát: 8/20". Đọc lướt repo và `starter/team-messages.md`.
2. **Lần A** (AI-2): mở `todo-api-a` bằng File, Open Folder, kiểm preset Request Review, hội thoại mới, dán nguyên văn `task1.txt`, duyệt theo `RULES.md`. Agent xong: `git status --short`, `git diff --stat`, `node ../starter/measure/measure.js`, ghi `LOG.md`, `git add -A`, `git commit -m "Lần A - task 1"`. Hội thoại mới, làm như vậy với `task2.txt`, commit `"Lần A - task 2"`. Đo: `node check.mjs measure todo-api-a`.
3. **Viết AGENTS.md** (AI-0): tạo `todo-api-b/AGENTS.md` bốn phần (`## Lệnh`, `## Cấu trúc thư mục`, `## Quy ước code`, `## Không được làm`), không quá 60 dòng, không nhắc `overdue`, `due-date`. Chạy thử lệnh đã ghi, rồi `git add AGENTS.md`, `git commit -m "Thêm AGENTS.md"` (chỉ tệp này). Sau đó không sửa `AGENTS.md` nữa.
4. **Lần B** (AI-2): như bước 2 trong `todo-api-b`, commit `"Lần B - task 1"`, `"Lần B - task 2"`. Không dặn thêm quy ước trong ô nhập.
5. **So sánh** (AI-0): `node check.mjs compare todo-api-a todo-api-b`, chép bảng vào mục 1 của `todo-api-b/COMPARISON.md` (không sửa số), điền mục 2 (mỗi điểm khác một dòng, chép đúng dòng `AGENTS.md` liên quan) và mục 3 (3 đến 5 câu có số, một câu nêu giới hạn). Commit `"So sánh lần A và lần B"`.
6. Tự kiểm.

Không sửa bản của agent, kể cả khi thấy sai. Hết lượt dùng agent: làm theo mục 5 của `RULES.md`.

## Kết quả nộp

Hai thư mục `todo-api-a`, `todo-api-b` (kể cả thư mục ẩn `.git`, không `node_modules`), nén thành `[Tên lớp]_[Họ tên]_AIDD_S06_Ex7.zip`.

## Tự kiểm

Ở thư mục `ex7`:

```bash
node check.mjs todo-api-a todo-api-b
```

Mong đợi: `Kết quả: 29/29 mục đạt` (hoặc `LOG.md` ghi rõ mục nào chưa đạt và vì sao, ví dụ hết lượt). Số vi phạm của agent giảm nhiều hay ít không phải là điểm.

## Tiêu chí chấm (thang 100)

| Tiêu chí | Điểm | Cách kiểm |
|---|---|---|
| Hai lần cùng điều kiện: cùng điểm xuất phát, lần A không có file quy ước, đủ commit đúng thứ tự, commit "Thêm AGENTS.md" chỉ thêm `AGENTS.md`, không sửa `AGENTS.md` giữa hai task, `git status` sạch | 20 | `node check.mjs todo-api-a todo-api-b` |
| `AGENTS.md`: bốn phần, ngắn, lệnh và đường dẫn có thật, đủ bảy ý nhóm đã chốt, không chép task (máy kiểm); cụ thể, có lý do, không theo tin đã bị thu lại (giảng viên đọc) | 25 | Công cụ và giảng viên |
| Nhật ký hai lần: đủ dòng cho mỗi task, bằng chứng có lệnh và bộ đo, có lượt gửi và số hộp hỏi chọn No; điều thấy khớp bằng chứng | 25 | Công cụ (tám mục nhật ký) và giảng viên |
| So sánh: số khớp số đo lại; mỗi điểm khác gọi đúng dòng `AGENTS.md`, phân biệt "dòng thiếu hoặc chung chung" với "có dòng mà agent không theo"; kết luận dẫn số, có câu giới hạn | 30 | Công cụ (bốn mục) và giảng viên |
