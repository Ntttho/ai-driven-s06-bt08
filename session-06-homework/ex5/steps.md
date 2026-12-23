# Bài 5: phiếu từng bước

Mỗi bước có ba dòng: **Làm gì**, **Gõ gì**, **Đạt khi**. Xong bước nào đánh dấu `[x]` bước đó. Lệnh chạy ở Git Bash; đứng ở thư mục `ex5` trừ khi bước ghi khác.

## [ ] Bước 1. Dựng repo

- Làm gì: dựng repo `device-api` (hai commit của Nam và thay đổi agent để lại, chưa commit).
- Gõ gì: `cd starter`, `node setup-repo.js`, `cd device-api`, `git log --oneline`, `git status --short`
- Đạt khi: `git log` hiện đúng hai commit `671b810`, `60851ea`; `git status --short` hiện ` M src/server.js`, `?? src/routes/checkList.js`, `?? test/checkList.test.js`.

## [ ] Bước 2. Xem repo hiện tại khác tin nhắn cũ ở đâu

- Làm gì: tin nhắn số 10 nói "chi tiết trong commit mới nhất". Đọc commit đó và `package.json` để biết lệnh test, lệnh kiểm đầy đủ và tên thư mục, tên hàm **hiện tại**.
- Gõ gì: `git show --stat HEAD`, `cat package.json`, `ls -R src`, `git grep -n "^function" -- src`
- Đạt khi: bạn ghi ra nháp được: lệnh chạy test hiện tại, lệnh kiểm đầy đủ (test và kiểm tên), thư mục chứa hàm dùng chung và tên ba hàm trong đó. Tin nào trong `team-messages.md` đã lỗi thời so với repo thì gạch đi trong nháp.

## [ ] Bước 3. Lọc tin nhắn

- Làm gì: với mỗi tin 1 đến 13, quyết định: giữ (viết theo repo hiện tại), sửa (tin cũ, viết lại theo bước 2) hay bỏ (lời dặn chung chung, hoặc yêu cầu riêng của một việc).
- Gõ gì: không cần lệnh; đọc `../team-messages.md`.
- Đạt khi: mỗi tin giữ lại thuộc đúng một trong bốn mục `Lệnh`, `Cấu trúc thư mục`, `Quy ước code`, `Không được làm`.

## [ ] Bước 4. Viết AGENTS.md

- Làm gì: tạo `AGENTS.md` ở gốc `device-api` (cạnh `package.json`), lưu UTF-8, đúng bốn tiêu đề `## Lệnh`, `## Cấu trúc thư mục`, `## Quy ước code`, `## Không được làm`, không quá 40 dòng có chữ.
- Gõ gì: tạo tệp trong trình soạn mã của Antigravity (không mở khung chat agent).
- Đạt khi: mục Lệnh mỗi dòng có đúng một lệnh `node`, `npm` hoặc `git` trong một cặp dấu \` (không `|`, `&&`, `>`, `;`); có lệnh kiểm đầy đủ và câu nói phải qua lệnh đó trước khi báo xong; mỗi dòng Quy ước code có tên hoặc ví dụ trong dấu \`; mỗi dòng cấm có lý do.

## [ ] Bước 5. Chạy thử từng lệnh bạn đã ghi

- Làm gì: chạy từng lệnh ở mục Lệnh trong `device-api` (trừ lệnh mở API như `npm start`: chỉ kiểm là có trong `package.json`).
- Gõ gì: ví dụ `npm test`, rồi lệnh kiểm đầy đủ bạn đã ghi.
- Đạt khi: lệnh nào cũng chạy được (không báo "Missing script" hay "Cannot find module"). Lệnh kiểm đầy đủ **báo sai** trên repo hiện tại là đúng mong đợi: bản agent đang đặt tên trái quy ước. Nếu mọi lệnh đều xanh trên bản agent, mục Lệnh của bạn chưa bắt được lỗi.

## [ ] Bước 6. Tự kiểm

- Làm gì: chạy công cụ tự kiểm (khoảng 15 đến 30 giây).
- Gõ gì: đứng ở `ex5`: `python check.py --part 2` (Windows có thể là `py -3 check.py --part 2`)
- Đạt khi: dòng cuối là `Kết quả: N/N mục đạt.` (hai số bằng nhau). Mục nào `Chưa đạt` thì đọc dòng gợi ý ngay dưới, sửa `AGENTS.md`, chạy lại.

Nhớ: không `git add`, `git commit`, `git restore` trong `device-api`; không sửa, không xóa tệp agent để lại; không chạy `POST` lên API (ghi vào `data/devices.json`).
