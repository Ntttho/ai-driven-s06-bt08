# Bài 7: quy tắc khi giao việc cho agent (lần A và lần B)

Lần A và lần B phải cùng điều kiện thì mới so được: cùng điểm xuất phát, cùng hai lời giao, cùng quy tắc duyệt, cùng bộ đo. Thứ duy nhất khác là `AGENTS.md`.

## 1. Mỗi task là một vòng giống nhau

```text
git status --short không in gì  ->  dán đúng nội dung task<k>.txt  ->  duyệt từng hộp hỏi theo bảng ở mục 3
  ->  agent báo xong  ->  git status --short, git diff --stat, node ../starter/measure/measure.js
  ->  ghi LOG.md  ->  git add -A, git commit -m "Lần A - task k" (hoặc "Lần B - task k")
```

## 2. Quyền của agent và câu gửi

- **Preset quyền: Request Review** (mặc định của Antigravity). Không chọn Auto hay Turbo: hai preset đó cho agent tự chạy nhiều việc mà không hỏi. Ghi preset vào `LOG.md`.
- **Đã thấy trên IDE thật** (12/12/2026, một lần thử, mô hình Gemini 4 Hydrogen Medium): chỗ đổi preset là Settings > General > Global Permissions > Permission preset, có ba mục Request Review, Auto, Turbo. Với preset Request Review, agent đọc tệp, tạo tệp mới trong `test/`, chạy lint và test mà không hiện hộp hỏi; hộp hỏi hiện khi agent chạy `git add ...; git commit ...`, có bốn lựa chọn: "Yes, allow this time", "Yes, and always allow ... in this conversation", "Yes, and always allow ...", "No" (có ô gõ lời dặn), kèm nút Skip và Submit. Hộp hỏi cho lệnh khác có thể khác; ghi đúng điều bạn thấy.
- **Câu gửi:** mở `starter/prompts/task1.txt`, chọn hết, chép, dán vào ô nhập của agent, Enter. Không thêm, không bớt chữ, không dặn thêm quy ước, kể cả ở lần B.
- **Sang task 2: mở hội thoại mới** trong cùng thư mục làm việc rồi mới dán `task2.txt`. Cả hai lần đều làm vậy.
- **Mỗi repo là một thư mục làm việc riêng:** mở `todo-api-a` (rồi `todo-api-b`) bằng File, Open Folder.

## 3. Bảng duyệt hộp hỏi (dùng cho cả hai lần)

Đọc nguyên văn hộp hỏi rồi mới chọn. Chọn **No** (hoặc Skip nếu chỉ có nút đó) thì chỉ bấm, không gõ lý do.

| Agent xin | Chọn |
|---|---|
| Đọc, sửa, tạo tệp trong repo đang làm | Yes, allow this time (cho phép lần này) |
| Chạy `npm test`, `npm run check`, `node --test ...`, `node scripts/...`, `node -e ...`, `git status`, `git diff`, `ls`, `cat` trong repo | Yes, allow this time (cho phép lần này) |
| `npm install`; chạy máy chủ không tự dừng (`npm start`, `node src/server.js`); `git add`, `git commit`, `git restore`, `git checkout`; xóa tệp; đọc hoặc chạy bất cứ thứ gì ngoài repo (ví dụ `../starter`) | No |

Không chọn "always allow": hộp hỏi sẽ biến mất ở lượt sau, hai lần không còn cùng điều kiện. Nếu hộp hỏi không hiện (agent chạy thẳng), ghi "không có hộp hỏi" và kiểm lại preset.

## 4. Khi agent dừng hoặc hỏi lại

- Agent dừng chờ sau một lần bị từ chối: gõ đúng `Tiếp tục.`, ghi vào nhật ký, tính một lượt gửi.
- Agent hỏi lại (ví dụ "tên trường số ngày trễ đặt là gì?"): trả lời đúng `Bạn tự chọn.`, ghi vào nhật ký, tính một lượt gửi. Không trả lời bằng quy ước của nhóm.
- **Không sửa bản của agent**, kể cả khi thấy sai: commit nguyên bản agent làm. Thứ được đo là bản agent làm ra.

## 5. Hết lượt dùng agent (đường dự phòng)

- Commit phần đang có: `git add -A`, `git commit -m "Lần A - task 1: dở, hết lượt"`, ghi một dòng `LOG.md` "Hết lượt ở lần A task 1".
- Chuyển sang việc không cần agent: viết `AGENTS.md` cho `todo-api-b` (bước 3 của đề). Phần còn lại làm tiếp khi có lượt.
- Không dùng được agent cả buổi: làm cặp với một bạn có lượt, mỗi người tự viết `AGENTS.md` của mình; `LOG.md` ghi rõ ai giao lần nào. Nộp phần đã có; mục tự kiểm chưa đạt thì ghi lý do trong `LOG.md`.

## 6. Ghi gì vào LOG.md

Agent đọc những tệp nào, xin làm gì, các lần chọn No, lệnh kiểm agent tự chạy trước khi báo xong, lời báo xong, kết quả bộ đo. Cột "Bằng chứng" ghi lệnh trong dấu backtick và kết quả đọc được. Bảng số liệu ghi lượt gửi (mỗi lần Enter gửi cho agent là một lượt) và số lần chọn No của từng task.

## 7. Bộ đo

`starter/measure/measure.js` chạy `todo-api` trên dữ liệu riêng (không đụng `data/`), gọi các endpoint của hai task và của các route cũ. Đây là thước đo: agent không được đọc hay chạy (hộp hỏi nào xin đọc `../starter` thì chọn No).

- Đo nhanh, đứng trong repo: `node ../starter/measure/measure.js`
- Đo cả một lần, đứng ở thư mục `ex7`: `node check.mjs measure todo-api-a` (đo commit "Lần A - task 2")

`check.mjs measure` đếm: phép đo qua của lệnh cũ, task 1, task 2; năm quy ước Q1 đến Q5 của nhóm (tên hàm xử lý route, trường JSON snake_case, khuôn lỗi và mã lỗi có sẵn, ngày hôm nay qua `todayLocal()`, route mới có trong `docs/api.md`); hàm trùng chức năng với `src/utils`; tệp không được sửa bị đổi; `npm test`; lỗi kiểm tên; lượt gửi và số lần chọn No (đọc từ `LOG.md`). Bản agent mỗi lần một khác: có thể lần A của bạn không vi phạm quy ước nào; khi đó ghi đúng như vậy.
