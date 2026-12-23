# BTVN Session 06: file quy ước AGENTS.md (8 bài nhỏ)

Buổi thực hành Session 06 tách thành 8 bài nhỏ, mỗi bài luyện một việc. Đề đầy đủ của từng bài nằm trên LMS và trong `README.md` của thư mục bài. Nộp đúng tệp đề yêu cầu.

**Đọc `SETUP.md` trước**, rồi chạy `node check-environment.js` ở thư mục này.

## Các bài

| Bài | Thư mục | Việc chính | Cấp độ | Thời gian | Mức AI | Tự kiểm bằng |
|---|---|---|---|---|---|---|
| 1 | `ex1` | Lọc tin nhắn nhóm, giữ lại quy ước lâu dài | Dễ | 20 phút | AI-0 | `node check-sheet.js message-sheet.md` |
| 2 | `ex2` | Đọc số đo hai lần giao việc, viết bảng so sánh | Dễ | 20 phút | AI-0 | `node check-comparison.js COMPARISON.md` |
| 3 | `ex3` | Viết `AGENTS.md` bốn phần cho `todo-api` | Trung bình | 30 phút | AI-0 | `node check-agents-md.js todo-api/AGENTS.md` |
| 4 | `ex4` | Kiểm bản agent làm so với quy ước của nhóm | Trung bình | 30 phút | AI-0 | `python check.py --part 1` |
| 5 | `ex5` | Viết `AGENTS.md` mà lệnh kiểm bắt được bản agent sai | Khá | 40 phút | AI-0 | `python check.py --part 2` |
| 6 | `ex6` | Phản biện và sửa commit agent báo "đã làm theo AGENTS.md" | Khá | 45 phút | AI-0 | `node check.mjs review ai-code-review/todo-ai` |
| 7 | `ex7` | Bài tổng hợp: giao hai task trước và sau khi có `AGENTS.md`, đo, so sánh | Giỏi | 90 phút | AI-2 | `node check.mjs todo-api-a todo-api-b` |
| 8 | `ex8` | Nâng cao (tùy chọn): nối máy chủ MCP `task-board`, làm task theo thẻ | Xuất sắc | 45 phút | AI-2 | `node check.mjs mcp todo-api-b` |

Mức AI: AI-0 là tự làm, không hỏi agent hay công cụ AI nào; AI-2 là làm cùng agent của Antigravity và ghi nhật ký.

## Thứ tự nên làm

- Làm từ Bài 1 đến Bài 6 theo thứ tự: dễ trước, khó sau. Sáu bài này không cần agent nên không tốn lượt dùng.
- Mỗi bài làm độc lập được: thư mục bài nào có đủ thứ bài đó cần (repo được dựng bằng script có sẵn trong thư mục). Bạn có thể làm bài nào trước cũng được.
- Bài 7 gộp gần hết các ý của buổi; nên làm sau Bài 1 đến Bài 3. Bài 8 là bài thêm cho bạn muốn thử MCP.

## Ghi nhớ chung

- Công cụ tự kiểm chỉ kiểm điều đọc được trên tệp và repo (đủ phần, đúng số, lệnh có thật...). Đạt hết chưa có nghĩa là điểm tối đa: giảng viên còn đọc bài.
- Không sửa công cụ tự kiểm, script dựng repo, `starter/measure/`.
- Không nén `node_modules`. Bài có repo git thì nén kèm thư mục ẩn `.git`.
