# Bài tập 3: Viết AGENTS.md bốn phần cho todo-api

**Cấp độ:** Trung bình · **Thời gian:** khoảng 30 phút · **Mức AI:** AI-0 (tự viết, không nhờ agent hay AI viết hộ)

## Thư mục `ex3` có gì

- `todo-api/`: mã của API Todo nhóm chị Linh (Node 22, `node:http`, không gói npm ngoài, dữ liệu JSON trong `data/`). Chưa có file quy ước.
- `team-messages.md`: tin nhắn của nhóm, nguồn để viết quy ước.
- `AGENTS-skeleton.md`: khung bốn tiêu đề để chép.
- `check-agents-md.js`: công cụ tự kiểm.

## Đầu vào

Agent của Antigravity nạp `AGENTS.md` ở gốc dự án khi mở hội thoại mới. Nhờ agent tự dò thư mục để viết thì nó chỉ thấy điều nằm trong mã; quy ước của nhóm nằm trong tin nhắn. Việc của bài này là chính bạn đưa những điều đó vào file: ngắn, cụ thể, kiểm được.

## Việc cần làm

1. Đọc lướt repo: `todo-api/README.md`, `package.json` (mục `scripts`), `src/server.js`, `src/utils/`, `docs/api.md`, `test/helpers.js`.
2. Đọc hết `team-messages.md`; tin sau có thể thay tin trước.
3. Chép `AGENTS-skeleton.md` thành `todo-api/AGENTS.md`, giữ đúng bốn tiêu đề `## Lệnh`, `## Cấu trúc thư mục`, `## Quy ước code`, `## Không được làm`.
4. Điền, mỗi dòng một điều:
   - Lệnh: lệnh nguyên văn trong dấu \`, kèm điều kiện (ví dụ phải qua trước khi báo xong).
   - Cấu trúc thư mục: đường dẫn có thật trong dấu \`, tên hàm có thật.
   - Quy ước code: một dòng một quy ước, có ví dụ tên đúng, lý do trong ngoặc ở chỗ agent không tự đoán được.
   - Không được làm: gọi tên thư mục, tệp; nói việc được làm thay thế.
5. Không quá 60 dòng. Không chép nguyên tin nhắn. Không ghi yêu cầu riêng của một việc (điều riêng một việc để ở lời giao). Không chép file quy ước có sẵn ở bài khác.
6. Chạy thử từng lệnh bạn đã ghi, đứng trong `todo-api`. Ví dụ `npm run check` phải in `Kiểm tên: 0 lỗi.` rồi kết quả test có `pass 6`, `fail 0`.
7. Tự kiểm, sửa tới khi đạt hết.

## Kết quả nộp

Tệp `todo-api/AGENTS.md`, nén thành `[Tên lớp]_[Họ tên]_AIDD_S06_Ex3.zip`.

## Tự kiểm

Ở thư mục `ex3`:

```bash
node check-agents-md.js todo-api/AGENTS.md
```

Mong đợi: `Kết quả: 9/9 mục đạt.` Công cụ kiểm: đủ bốn phần, độ dài, lệnh có trong `package.json` hay repo, đường dẫn có thật, đủ bảy ý nhóm đã chốt và ở đúng phần, không theo tin đã bị thu lại, không chép yêu cầu riêng, không chép file có sẵn. Dòng có cụ thể, có lý do không, giảng viên đọc.

## Tiêu chí chấm (thang 100)

| Tiêu chí | Điểm | Cách kiểm |
|---|---|---|
| Đúng chỗ, đủ bốn phần, không quá 60 dòng | 10 | `node check-agents-md.js todo-api/AGENTS.md` |
| Mục Lệnh: lệnh có thật, có lệnh kiểm đầy đủ của nhóm kèm điều kiện phải qua trước khi báo xong, có cách gọi thử không đụng `data/` | 15 | Công cụ và giảng viên chạy thử lệnh |
| Mục Cấu trúc thư mục: đường dẫn và tên hàm có thật, chỉ đúng chỗ có hàm dùng chung | 15 | Công cụ và giảng viên đọc |
| Đủ bảy ý nhóm đã chốt, mỗi ý ở đúng phần | 25 | Công cụ (mục bảy ý) và giảng viên |
| Cụ thể, kiểm được: mỗi dòng có tên hoặc ví dụ; có lý do ở chỗ agent không đoán được (công cụ báo cáo đọc tên trường, app rẽ nhánh theo mã lỗi, giờ máy chủ); Không được làm nói cả việc làm thay | 20 | Giảng viên đọc |
| Không chép tin đã bị thu lại, không chép yêu cầu riêng một việc, không lời chung chung, không chép file có sẵn | 15 | Công cụ và giảng viên |
