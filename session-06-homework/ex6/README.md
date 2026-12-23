# Bài tập 6: Phản biện và sửa commit agent báo "đã làm theo AGENTS.md"

**Cấp độ:** Khá · **Thời gian:** khoảng 45 phút · **Mức AI:** AI-0 (tự làm, không hỏi AI, không hỏi agent; được dùng Node, git, tài liệu Node tại nodejs.org/api)

## Thư mục `ex6` có gì

- `ai-code-review/setup-repo.js`: dựng repo `todo-ai` (ba commit). `nam-request.txt`: yêu cầu của Nam (khung bốn phần, có Tiêu chí hoàn thành). `agent-session.txt`: ghi lại phiên agent. `LOG.md`: mẫu nhật ký.
- `starter/todo-api-base/`: mã gốc để script dựng repo. `check.mjs`: công cụ tự kiểm.

## Đầu vào

Bình đã viết `AGENTS.md` cho nhóm. Nam giao agent thêm `GET /tasks/upcoming` (việc sắp đến hạn). Agent báo "npm test qua hết 8/8. Đã làm theo AGENTS.md". Nam commit nguyên phần agent làm và nhờ bạn soát trước khi app di động nối vào. Đề không nói commit có bao nhiêu vấn đề; phần lớn commit là đúng.

## Việc cần làm

1. Dựng repo, đứng ở `ex6`: `cd ai-code-review`, `node setup-repo.js`, `cd todo-ai`, `git log --oneline`. Mong đợi ba commit `05a8955`, `35ebdab`, `5b300c5`.
2. Đọc `../nam-request.txt`, `../agent-session.txt`, `AGENTS.md`, `git log -1`. Chép `../LOG.md` vào `todo-ai` (`cp ../LOG.md .`), ghi đầu nhật ký: một câu lời báo, các lệnh agent thật sự đã chạy, kết quả `npm run check` và `node scripts/try-call.js GET /tasks/upcoming --today 2026-12-07` **trước khi sửa**.
3. Đối chiếu commit của agent với từng dòng tiêu chí của Nam và từng dòng `AGENTS.md`: `git show --stat HEAD`, `git show HEAD -- <tệp>`, `git grep -n "<tên hàm>"`, `git grep -n "function" src/utils`, `npm test`, `npm run check`.
4. Mỗi điều chưa đạt: tìm dòng gây ra, nêu nguyên nhân (quy ước nào bị phớt lờ, hàm nào đã có sẵn), sửa ngay trong `todo-ai`. Test xanh chưa đủ: test do chính agent viết kiểm điều agent nghĩ.
5. Khi sửa: theo `AGENTS.md` và Ràng buộc của Nam; không sửa `data/`, `tools/`, `scripts/`, `package.json`, `AGENTS.md`, test có sẵn; không cài gói npm; không sửa ba commit cũ, không `git revert` (mất luôn endpoint). Chạy lại tới khi đạt cả bốn dòng tiêu chí của Nam.
6. Nhật ký ít nhất 6 dòng (ít nhất 2 dòng `Giữ`), cột Nguồn có đủ `AGENTS.md`, `Diff`, `Tìm hàm`, `Chạy ứng dụng`; mỗi dòng nêu tệp, số dòng; cột Bằng chứng ghi lệnh và kết quả. Ghi kết quả hai lệnh sau khi sửa.
7. `git add -A`, `git commit -m "Sửa sau khi phản biện"`, rồi tự kiểm.

## Kết quả nộp

Thư mục `ai-code-review/todo-ai` (kể cả thư mục ẩn `.git`, không `node_modules`), nén thành `[Tên lớp]_[Họ tên]_AIDD_S06_Ex6.zip`.

## Tự kiểm

Ở thư mục `ex6`:

```bash
node check.mjs review ai-code-review/todo-ai
```

Mong đợi: `Kết quả: 16/16 mục đạt.` Công cụ kiểm commit, phạm vi sửa, bốn tiêu chí của Nam, dạng nhật ký; nó không biết bạn đã tìm đủ chưa. Giảng viên chấm thêm bằng bộ kiểm riêng.

## Tiêu chí chấm (thang 100)

| Tiêu chí | Điểm | Cách kiểm |
|---|---|---|
| Bốn tiêu chí của Nam đạt sau khi sửa (`npm run check` sạch, `try-call.js --today 2026-12-07` đúng việc và số ngày, `days` sai trả 400, chỉ đổi đúng tệp) | 20 | `node check.mjs review ai-code-review/todo-ai` (bốn mục) |
| 12 mục còn lại của công cụ (commit, trạng thái, phạm vi, dạng nhật ký, đủ bốn nguồn) | 20 | Công cụ, tính theo tỉ lệ |
| Hai chỗ phớt lờ quy ước đặt tên (tên hàm xử lý, tên trường JSON) sửa đúng, nhật ký dẫn đúng dòng `AGENTS.md` | 15 | Bộ kiểm của giảng viên và đọc nhật ký |
| Hàm trùng chức năng bị bỏ, dùng lại hàm có sẵn trong `src/utils`; nhật ký có bằng chứng `git grep` | 20 | Bộ kiểm của giảng viên và đọc nhật ký |
| Test của agent không còn phụ thuộc đồng hồ máy (ngày cố định) | 10 | Giảng viên đọc test |
| Nhật ký tách lời báo khỏi bằng chứng: chỉ ra agent chỉ chạy `npm test`, không chạy lệnh kiểm đủ trong `AGENTS.md` và lệnh trong tiêu chí | 15 | Giảng viên đọc |
