# Bài tập 5: Viết AGENTS.md cho device-api, lệnh kiểm phải bắt được bản agent sai

**Cấp độ:** Khá · **Thời gian:** khoảng 40 phút · **Mức AI:** AI-0 (tự viết; được dùng trình soạn mã của Antigravity, không mở khung chat agent). Cần Python 3.10 trở lên.

## Thư mục `ex5` có gì

- `steps.md`: **phiếu từng bước**, mỗi bước ba dòng Làm gì / Gõ gì / Đạt khi. Làm theo phiếu này.
- `starter/setup-repo.js`: dựng repo `device-api` (API mượn thiết bị) gồm hai commit của Nam và thay đổi chưa commit agent để lại.
- `starter/team-messages.md`: 13 tin nhắn nhóm từ 02/12 đến 10/12.
- `check.py`: công cụ tự kiểm.

## Đầu vào

Agent đã làm một việc trên repo này mà không biết quy ước của nhóm (đặt tên sai, viết lại hàm đã có). Nhóm cần `AGENTS.md` để phiên sau agent đọc quy ước ngay khi bắt đầu. Khó ở ba chỗ: có tin nhắn đã lỗi thời so với repo hiện tại (phải đọc commit mới nhất), có tin chung chung hoặc chỉ là yêu cầu riêng của một việc (phải bỏ), và mục Lệnh phải chứa lệnh **chạy được** mà **bắt được** bản agent sai tên.

## Việc cần làm

Làm lần lượt sáu bước trong `steps.md`:

1. Dựng repo, kiểm hai commit và ba thay đổi của agent.
2. Đọc commit mới nhất và `package.json`: lệnh test, lệnh kiểm đầy đủ, thư mục và tên hàm dùng chung **hiện tại**.
3. Lọc 13 tin nhắn: giữ, sửa theo repo hiện tại, hay bỏ.
4. Viết `device-api/AGENTS.md`: đúng bốn mục `## Lệnh`, `## Cấu trúc thư mục`, `## Quy ước code`, `## Không được làm`; không quá 40 dòng có chữ; mỗi cặp dấu \` ở mục Lệnh chứa đúng một lệnh `node`, `npm` hoặc `git` (không `|`, `&&`, `;`, `>`); mỗi dòng quy ước có tên hoặc ví dụ trong dấu \`; mỗi dòng cấm có lý do.
5. Chạy thử từng lệnh đã ghi. Lệnh kiểm đầy đủ báo sai trên bản agent là đúng mong đợi.
6. Tự kiểm.

Không commit `AGENTS.md`; không `git add`, `git restore` trong `device-api`; không sửa, xóa tệp agent để lại.

## Kết quả nộp

Tệp `starter/device-api/AGENTS.md`, nén thành `[Tên lớp]_[Họ tên]_AIDD_S06_Ex5.zip`.

## Tự kiểm

Ở thư mục `ex5` (khoảng 15 đến 30 giây):

```bash
python check.py --part 2
```

Mong đợi: `Kết quả: 16/16 mục đạt.` Công cụ chạy thật từng lệnh của mục Lệnh trên bản trước khi giao (phải chạy được) và trên bản agent (phải có lệnh chưa đạt), kiểm đường dẫn, tên hàm có thật, các quy ước đặt tên, dòng cấm. Giảng viên còn chạy mục Lệnh của bạn trên vài bản chỉ sai một quy ước, và đọc kỹ file.

## Tiêu chí chấm (thang 100)

| Tiêu chí | Điểm | Cách kiểm |
|---|---|---|
| Các mục máy kiểm: đúng chỗ, bốn mục, không quá 40 dòng, lệnh chạy được và bắt được bản agent, đường dẫn và tên có thật, quy ước đặt tên tệp, route, hàm xử lý, dùng hàm có sẵn, dòng cấm, không chung chung, repo giữ nguyên | 50 | `python check.py --part 2` (16 mục, mỗi mục khoảng 3 điểm) |
| Mục Lệnh bắt được cả bản chỉ sai một quy ước (tên tệp test, route, tên hàm xử lý); dòng lệnh kiểm đầy đủ nói phải qua trước khi báo xong | 15 | Bộ kiểm của giảng viên |
| Không còn tên đã lỗi thời (lệnh test cũ, thư mục và tên hàm cũ trong tin nhắn) ở bất kỳ mục nào | 15 | Bộ kiểm của giảng viên |
| Quy ước code nêu cách trả kết quả và trả lỗi (hàm, dạng JSON); nêu hàm xử lý route của thiết bị viết ở tệp nào | 10 | Bộ kiểm của giảng viên và giảng viên đọc |
| Dòng cấm có lý do (vì sao không được sửa dữ liệu, không sửa script kiểm tên) | 10 | Giảng viên đọc |
