# Bài tập 1: Lọc tin nhắn nhóm thành quy ước lâu dài

**Cấp độ:** Dễ · **Thời gian:** khoảng 20 phút · **Mức AI:** AI-0 (tự làm, không hỏi agent hay công cụ AI)

## Thư mục `ex1` có gì

- `team-messages.md`: 14 tin nhắn của nhóm chị Linh về repo `todo-api` (API Todo, Node 22, dữ liệu JSON trong `data/`).
- `message-sheet.md`: phiếu bạn điền.
- `check-sheet.js`: công cụ kiểm hình thức phiếu.

## Đầu vào

Quy ước của nhóm không nằm trong mã mà rải rác trong tin nhắn. Có tin đã bị một tin sau thu lại, có tin chỉ kể sự cố, có tin không liên quan repo. Agent mở repo chỉ đọc được mã, không đọc được tin nhắn: muốn agent làm đúng quy ước thì phải chép quy ước vào file `AGENTS.md`. Bài này là bước lọc trước khi viết file đó.

## Việc cần làm

1. Đọc hết `team-messages.md` theo thứ tự ngày. Để ý tin sau có thể thay tin trước.
2. Mở `message-sheet.md`, điền Họ tên, Lớp.
3. Phần A, mỗi dòng một tin: ghi `Có` hoặc `Không` (có phải quy ước lâu dài, cần cho mọi phiên làm việc với repo không).
4. Tin `Có`: ghi phần của `AGENTS.md` (`Lệnh`, `Cấu trúc thư mục`, `Quy ước code`, `Không được làm`) và viết lại thành **một dòng ngắn, cụ thể**, có tên thật trong dấu \` (lệnh, đường dẫn, tên hàm, tên trường). Chỗ agent không tự đoán được lý do thì ghi lý do trong ngoặc.
5. Tin `Không`: cột Phần ghi `-`, cột cuối ghi lý do bỏ.
6. Phần B: trả lời hai câu hỏi ngắn.
7. Tự kiểm, sửa tới khi đạt hết.

## Kết quả nộp

Tệp `message-sheet.md` đã điền, nén thành `[Tên lớp]_[Họ tên]_AIDD_S06_Ex1.zip`.

## Tự kiểm

Mở terminal ở thư mục `ex1`:

```bash
node check-sheet.js message-sheet.md
```

Mong đợi: mọi dòng là `Đạt`, cuối cùng `Kết quả: 9/9 mục đạt.` Công cụ chỉ kiểm hình thức (đủ 14 dòng, đúng chữ `Có`/`Không`, đúng tên phần, có tên thật trong dấu \`, không lời chung chung); phân loại đúng hay sai giảng viên chấm.

## Tiêu chí chấm (thang 100)

| Tiêu chí | Điểm | Cách kiểm |
|---|---|---|
| Phiếu đủ hình thức: `node check-sheet.js message-sheet.md` đạt 9/9 | 20 | Chạy công cụ trên bài nộp |
| Phân loại đúng: tin đã bị thu lại và tin không liên quan repo ghi `Không`; mọi quy ước còn hiệu lực ghi `Có`. Tin chỉ là lý do hay sự cố dẫn tới tin khác: chấp nhận `Có` hoặc `Không` nếu lý do đúng | 25 | Đối chiếu đáp án trong hướng dẫn giảng viên |
| Đúng phần của `AGENTS.md` cho mỗi tin `Có` (tin có hai ý: một trong hai phần đúng là được) | 15 | Đối chiếu đáp án |
| Dòng viết lại cụ thể, kiểm được: tên thật (lệnh, đường dẫn, hàm, trường); có lý do ở chỗ agent không tự đoán được từ mã | 25 | Giảng viên đọc từng dòng `Có` |
| Phần B: chỉ đúng cặp tin cũ, tin mới và hậu quả nếu chép tin cũ; giải thích vì sao lý do không có trong mã | 15 | Giảng viên đọc |
