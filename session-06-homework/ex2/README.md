# Bài tập 2: Đọc số đo hai lần giao việc, viết bảng so sánh

**Cấp độ:** Dễ · **Thời gian:** khoảng 20 phút · **Mức AI:** AI-0 (tự làm, không hỏi AI)

## Thư mục `ex2` có gì

- `measure-run-a.txt`, `measure-run-b.txt`: kết quả thật của bộ đo `check.mjs measure` trên hai lần giao cùng hai task cho agent ở repo `todo-api`. Lần A: repo chưa có file quy ước. Lần B: repo đã có `AGENTS.md`.
- `AGENTS-run-b.md`: file quy ước repo dùng ở lần B.
- `COMPARISON.md`: tệp bạn điền.
- `check-comparison.js`: công cụ tự kiểm.

## Đầu vào

Hai lần cùng điểm xuất phát, cùng hai lời giao, cùng quy tắc duyệt; thứ duy nhất khác là `AGENTS.md`. Bộ đo đếm: phép đo qua của từng task, năm quy ước Q1 đến Q5 của nhóm, hàm trùng chức năng với `src/utils`, tệp không được sửa bị đổi, `npm test`, lỗi kiểm tên, lượt gửi và số hộp hỏi chọn No. Phần "agent làm" trong hai repo là bản mẫu người soạn viết theo lỗi agent hay mắc, không phải phiên Antigravity thật.

## Việc cần làm

1. Đọc `measure-run-a.txt` rồi `measure-run-b.txt`, cả phần "Chi tiết" (tên hàm trùng, mã lỗi mới, tệp bị sửa).
2. Mục 1 của `COMPARISON.md`: chép đủ 15 tiêu chí theo đúng thứ tự trong tệp đo, cột Lần A và Lần B ghi đúng số (giữ dạng `4/7`). Không tự đếm lại.
3. Mục 2: ít nhất 2 dòng, mỗi dòng một điểm khác (ghi số của hai lần). Cột giữa trích **nguyên văn** trong dấu ngoặc kép một đoạn của dòng liên quan trong `AGENTS-run-b.md`; không có dòng nào liên quan thì ghi `(không có dòng)`. Cột cuối giải thích vì sao dòng đó làm kết quả khác đi, hoặc vì sao file quy ước không đổi được kết quả.
4. Mục 3: 3 đến 5 câu kết luận, ít nhất 3 câu dẫn số của bảng; có một câu nêu giới hạn (kết quả agent không cố định, một lần so chưa đủ).
5. Tự kiểm, sửa tới khi đạt hết.

## Kết quả nộp

Tệp `COMPARISON.md` đã điền, nén thành `[Tên lớp]_[Họ tên]_AIDD_S06_Ex2.zip`.

## Tự kiểm

Ở thư mục `ex2`:

```bash
node check-comparison.js COMPARISON.md
```

Mong đợi: `Kết quả: 8/8 mục đạt.` Công cụ kiểm số có khớp tệp đo không, đoạn trích có thật trong `AGENTS-run-b.md` không, kết luận có số và có câu giới hạn không. Giải thích có đúng lý không, giảng viên đọc.

## Tiêu chí chấm (thang 100)

| Tiêu chí | Điểm | Cách kiểm |
|---|---|---|
| Bảng số liệu đủ 15 tiêu chí, số khớp hai tệp đo | 25 | `node check-comparison.js COMPARISON.md` (hai mục đầu) |
| Bảng điểm khác có ít nhất 2 dòng, ghi số hai lần, trích đúng nguyên văn `AGENTS-run-b.md` hoặc ghi `(không có dòng)` | 15 | Công cụ (ba mục giữa) |
| Giải thích đúng lý: chỉ ra dòng quy ước nào làm kết quả khác đi; phân biệt "có dòng nên agent làm đúng", "không có dòng", "có dòng mà agent vẫn không theo"; nhận ra test xanh không nói gì về quy ước | 25 | Giảng viên đọc mục 2 |
| Kết luận 3 đến 5 câu, mỗi câu dẫn số đúng nghĩa, không suy diễn vượt quá số | 20 | Công cụ đếm câu có số; giảng viên đọc nội dung |
| Có câu nêu giới hạn hợp lý (một lần chạy, agent không cố định, bản mẫu) | 15 | Công cụ và giảng viên |
