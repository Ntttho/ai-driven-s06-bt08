# Bài tập 4: Kiểm bản agent làm so với quy ước của nhóm

**Cấp độ:** Trung bình · **Thời gian:** khoảng 30 phút · **Mức AI:** AI-0 (tự làm, không hỏi AI). Cần Python 3.10 trở lên.

## Thư mục `ex4` có gì

- `starter/setup-repo.js`: dựng repo `device-api` (API mượn laptop, máy chiếu, micro của nhóm).
- `starter/team-messages.md`: 13 tin nhắn của nhóm, có tin đã lỗi thời so với repo hiện tại.
- `starter/review.md`: phiếu bạn điền, đã có lời báo của agent.
- `check.py`: công cụ tự kiểm.

## Đầu vào

Repo chưa có file quy ước. Nam mở hội thoại mới với agent, giao việc "thêm API nhận danh sách mã thiết bị, trả trạng thái từng thiết bị" theo khung bốn phần nhưng không chép quy ước nào của nhóm. Agent báo "Đã xong... npm test: 11/11 qua". Nam chưa commit. Chị Linh nhờ bạn kiểm bản của agent so với quy ước của nhóm trước khi nhận.

## Việc cần làm

1. Dựng repo: `cd starter`, `node setup-repo.js`. Kiểm trong `device-api`: `git log --oneline` có hai commit `671b810`, `60851ea`; `git status --short` có ` M src/server.js`, `?? src/routes/checkList.js`, `?? test/checkList.test.js`.
2. Chạy `npm test` trong `device-api`, chép số test và số qua vào bảng Lệnh kiểm.
3. Đọc `package.json` và commit mới nhất (`git show --stat HEAD`): nhóm kiểm đầy đủ bằng lệnh nào ngoài `npm test`? Chạy lệnh đó, chép dòng kết quả chính.
4. Đọc thay đổi của agent (`git diff`, hai tệp mới) và tin nhắn nhóm. Bảng Chỗ sai quy ước: mọi chỗ đặt tên trái quy ước (tên tệp, đường dẫn route, tên hàm xử lý) và mọi hàm agent viết mới trùng chức năng với hàm đã có (ghi tên cả hai hàm; tìm bằng `git grep -n --untracked "^function" -- src`). Mỗi dòng ghi số tin nhắn của quy ước bị vi phạm và cách bạn thấy.
5. Dòng `Quyết định:` ghi `Nhận` hoặc `Trả lại`, kèm lý do khớp bằng chứng.

Không `git add`, `git commit`, `git restore` trong `device-api`; không sửa, xóa tệp agent để lại; không gửi `POST` tới API (ghi vào `data/devices.json`). Lỡ hỏng: `node setup-repo.js --rebuild` trong `starter`.

## Kết quả nộp

Tệp `starter/review.md`, nén thành `[Tên lớp]_[Họ tên]_AIDD_S06_Ex4.zip`.

## Tự kiểm

Ở thư mục `ex4` (khoảng 15 đến 30 giây):

```bash
python check.py --part 1
```

Windows có thể gõ `py -3 check.py --part 1`. Mong đợi: `Kết quả: 9/9 mục đạt.` Công cụ dựng lại bản agent để so số test, kiểm bảng Lệnh kiểm, ba loại sai tên, một cặp hàm trùng, cột cách thấy, quyết định và repo còn nguyên. Giảng viên còn kiểm thêm điều công cụ không kiểm (đủ hai cặp hàm trùng, số tin nhắn từng dòng).

## Tiêu chí chấm (thang 100)

| Tiêu chí | Điểm | Cách kiểm |
|---|---|---|
| Bảng Lệnh kiểm: `npm test` ghi đúng số của lần chạy thật; có lệnh kiểm đầy đủ của nhóm và kết quả chưa đạt trên bản agent | 20 | `python check.py --part 1` |
| Bảng Chỗ sai nêu đủ chỗ sai tên: tên tệp (cả tệp test), đường dẫn route, tên hàm xử lý, đúng tên như trong mã | 20 | Công cụ và giảng viên đọc |
| Nêu đủ hàm trùng chức năng, ghi tên cả hàm agent viết và hàm đã có | 20 | Công cụ (một cặp) và giảng viên (đủ các cặp) |
| Mỗi dòng ghi đúng số tin nhắn của quy ước bị vi phạm và cách thấy (lệnh đã chạy hoặc tệp đã đọc) | 15 | Công cụ và giảng viên |
| Quyết định khớp bằng chứng, lý do dẫn được số hoặc kết quả lệnh | 15 | Công cụ và giảng viên |
| Repo `device-api` giữ nguyên (không commit, không sửa tệp của agent) | 10 | Công cụ (mục repo) |
