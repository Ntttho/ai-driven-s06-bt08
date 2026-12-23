# Bài 1: Lọc tin nhắn nhóm thành quy ước lâu dài

- Họ tên: ...
- Lớp: ...

Đọc `team-messages.md` (14 tin nhắn của nhóm chị Linh về repo `todo-api`). Với mỗi tin, quyết định: đây có phải **quy ước lâu dài** (điều agent cần biết ở mọi phiên làm việc với repo này) không?

## Phần A. Phân loại từng tin

Cách điền mỗi dòng:

- Cột **Quy ước lâu dài?**: ghi `Có` hoặc `Không`.
- Cột **Phần của AGENTS.md**: nếu `Có`, ghi một hoặc hai trong bốn tên `Lệnh`, `Cấu trúc thư mục`, `Quy ước code`, `Không được làm` (hai tên thì cách nhau dấu phẩy). Nếu `Không`, ghi `-`.
- Cột **Dòng sẽ viết vào AGENTS.md / Lý do bỏ**: nếu `Có`, viết lại thành **một dòng ngắn, cụ thể**, có ít nhất một tên thật trong cặp dấu \` (lệnh, đường dẫn, tên hàm, tên trường). Nếu `Không`, ghi lý do bỏ (ví dụ: tin đã bị thu lại, chuyện riêng, chỉ là lý do của tin khác).

| Số | Tin nhắn (người, ngày, ý chính) | Quy ước lâu dài? | Phần của AGENTS.md | Dòng sẽ viết vào AGENTS.md / Lý do bỏ |
|---|---|---|---|---|
| 1 | Bình (02/10): tên trường JSON đổi sang camelCase | ... | ... | ... |
| 2 | Linh (03/10): công cụ báo cáo Python đọc `due_date`, `assignee_id` | ... | ... | ... |
| 3 | Bình (03/10): thu lại tin hôm qua, trường JSON giữ snake_case | ... | ... | ... |
| 4 | Hà (15/10): thêm route thì thêm dòng vào `docs/api.md` | ... | ... | ... |
| 5 | Bình (21/10): lỗi trả một khuôn qua `sendError`, mã lỗi có sẵn | ... | ... | ... |
| 6 | Nam (05/11): lỡ chạy thử làm `data/tasks.json` có thêm ba việc | ... | ... | ... |
| 7 | Linh (05/11): `data/` là dữ liệu thật, gọi thử bằng `try-call.js` | ... | ... | ... |
| 8 | Bình (05/11): `--today` để giả ngày, thân yêu cầu viết `field=value` | ... | ... | ... |
| 9 | Bình (12/11): ngày hôm nay gọi `todayLocal()`, tìm hàm trong `src/utils/` | ... | ... | ... |
| 10 | Bình (12/11): tên hàm xử lý route, tên tệp, `npm run check` | ... | ... | ... |
| 11 | Hà (20/11): không sửa test cũ, test mới để tệp mới | ... | ... | ... |
| 12 | Linh (25/11): không cài gói npm, không commit hộ | ... | ... | ... |
| 13 | Nam (01/12): không sửa `tools/task-board/` và `scripts/` | ... | ... | ... |
| 14 | An (03/12): hỏi giờ mở cửa quán cơm | ... | ... | ... |

## Phần B. Hai câu hỏi ngắn

Trả lời mỗi câu một đến hai câu, ngay sau dấu hai chấm.

- Tin nào bị một tin sau thay thế (ghi số tin cũ, số tin mới) và nếu chép nhầm tin cũ vào AGENTS.md thì agent sẽ làm sai điều gì: ...
- Chọn một dòng bạn đã viết ở Phần A có kèm lý do; vì sao agent không tự đoán được lý do đó khi chỉ đọc mã: ...

## Tự kiểm trước khi nộp

- [ ] Chạy `node check-sheet.js message-sheet.md`: mọi dòng phải là `Đạt` (công cụ chỉ kiểm hình thức, nội dung giảng viên chấm).
- [ ] Không còn ô `...` nào.
- [ ] Mỗi dòng `Có` đọc xong là biết agent phải làm gì, có tên thật trong dấu \`.
- [ ] Không dòng nào kiểu "code sạch", "đặt tên rõ ràng", "cẩn thận".
