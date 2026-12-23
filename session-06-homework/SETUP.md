# Cài đặt và kiểm máy (BTVN Session 06)

Làm một lần trước bài đầu tiên. Mất khoảng 10 phút nếu máy đã có Node và Git từ các buổi trước.

## 1. Giải nén đúng chỗ

- **Tải zip về máy rồi giải nén.** Trình xem zip của Drive chỉ hiện tên tệp, không chạy được.
- Giải nén vào đường ngắn, không dấu cách, không dấu tiếng Việt, ví dụ `D:\aidd-s06-hw`. Máy không có ổ D thì dùng thư mục khác.
- Sau khi giải nén, thư mục có `README.md`, `SETUP.md`, `check-environment.js` và các thư mục `ex1` đến `ex8`.

## 2. Cần có

| Thứ cần có | Dùng cho | Kiểm bằng |
|---|---|---|
| Node 22 trở lên | Mọi bài | `node --version` |
| Git, đã đặt `user.name` và `user.email` | Bài 4 đến Bài 8 | `git --version`, `git config user.name` |
| Python 3.10 trở lên | Chỉ Bài 4, Bài 5 | `python --version` (Windows có thể là `py -3 --version`) |
| Antigravity IDE, đã đăng nhập, mở được hội thoại với agent | Chỉ Bài 7, Bài 8 | Mở IDE, gửi một câu chào, thấy agent trả lời |

Không có Antigravity hoặc hết lượt dùng agent vẫn làm được Bài 1 đến Bài 6 (không cần agent). Bài 7 và Bài 8 có đường dự phòng ghi trong đề.

Không chép khóa, mật khẩu, email đăng nhập vào repo hay bài nộp.

## 3. Mở terminal

- Trong Antigravity: mở thư mục bài (File, Open Folder), mở terminal của IDE, chọn **Git Bash** nếu có.
- Hoặc mở cửa sổ Git Bash riêng rồi `cd` tới thư mục bài, ví dụ `cd /d/aidd-s06-hw/ex3`.

Lệnh trong đề viết cho Git Bash. Phần lớn chạy giống hệt ở PowerShell; chỗ khác có ghi riêng.

## 4. Kiểm máy

Đứng ở thư mục gốc vừa giải nén (chỗ có `check-environment.js`):

```bash
node check-environment.js
```

Mong đợi: các dòng `ĐẠT` cho Node, Git, tên Git, email Git, rồi `Máy đã sẵn sàng...`. Dòng về Python chỉ là thông tin: chưa có Python thì chỉ chưa làm được Bài 4, Bài 5.

Nếu `git config user.name` chưa có:

```bash
git config --global user.name "Họ và tên của bạn"
git config --global user.email "email-cua-ban@example.com"
```

## 5. Lỗi thường gặp

| Lỗi | Cách xử lý |
|---|---|
| `node: command not found` hoặc `'node' is not recognized` | Cài Node 22 từ nodejs.org, đóng hẳn terminal rồi mở lại |
| `Cannot find module ...check-...js` | Đang đứng sai thư mục: `cd` vào đúng `exN` rồi chạy lại |
| `python` mở Microsoft Store | Cài Python từ python.org (tick "Add python to PATH"), hoặc dùng `py -3` thay cho `python` |
| `git commit` báo "Please tell me who you are" | Đặt `user.name`, `user.email` như mục 4 |
