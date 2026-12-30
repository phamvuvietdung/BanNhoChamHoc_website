# Bạn nhỏ chăm học

Ứng dụng ôn tập và làm bài kiểm tra cho học sinh tiểu học. Kho hiện có **76 đề với 1.084 câu và ý** cho lớp 3 và lớp 5.

[Mở ứng dụng](https://ban-nho-cham-hoc-3726.tunedflint131072.chatgpt.site/) · [Hướng dẫn sử dụng và triển khai](README.txt) · [Mẫu nhập đề](DE_MAU.txt)

## Bắt đầu học

1. Học ngay với tư cách khách, hoặc chọn **Tạo tài khoản** để lưu hồ sơ riêng cho từng bé.
2. Chọn khối lớp, môn học và đề muốn làm.
3. Chọn **Làm đề gốc** để giữ thứ tự câu hỏi hoặc **Làm đề đảo câu hỏi** để luyện tập theo thứ tự khác.
4. Tích phương án, chọn Đúng/Sai, nối cặp hoặc nhập câu trả lời ngay trong bài. Nộp bài rồi vào **Kết quả** để xem lại và luyện câu sai.

| Khối | Môn có sẵn |
| --- | --- |
| Lớp 3 | Tiếng Anh, Tin học, Công nghệ |
| Lớp 5 | Tiếng Anh, Tin học, Khoa học, Công nghệ, Lịch sử và Địa lí |

## Phụ huynh và giáo viên

- Mở **Phụ huynh / Giáo viên** bằng mã riêng để thêm đề, xem hoặc sửa đáp án. Khóa lại trước khi giao thiết bị cho học sinh.
- Ứng dụng ưu tiên đáp án đã lưu. Câu thiếu đáp án có thể chờ giáo viên chấm hoặc dùng AI nếu đã cấu hình và có đủ dữ kiện. Hãy kiểm tra điểm AI trước khi sử dụng.
- Trong **Kết quả**, điểm trung bình chỉ tính các lượt đã chấm xong, bao gồm cả lượt luyện lại.

### Thêm đề

Mỗi dòng là một câu. Dùng dấu `|` để ngăn cách các trường. Cột cuối ghi đáp án hoặc `?` nếu chưa có đáp án.

```text
2 + 3 bằng bao nhiêu? | 4 | 5 | 6 | B
Thủ đô của Việt Nam là gì? | Hà Nội
Vì sao có mưa? | ?
```

Đề thêm trong ứng dụng được lưu trong hồ sơ hiện tại. Đề này không tự xuất hiện trong kho GitHub hoặc trên thiết bị khác.

## Hồ sơ và sao lưu

Tài khoản, điểm và bài đang làm được lưu trên trình duyệt của thiết bị. Chỉ bật **Duy trì đăng nhập** trên máy riêng. Khi chuyển thiết bị, đổi địa chỉ website hoặc trước khi xóa dữ liệu trình duyệt, hãy mở đúng hồ sơ, mở khóa vai trò người lớn và chọn **Lớp học → Tải bản sao lưu**. Khôi phục vào đúng hồ sơ trên thiết bị mới vì thao tác này thay thế dữ liệu hiện có.

**Không đưa bản sao lưu, thông tin học sinh, mật khẩu, mã mở khóa hoặc khóa API vào GitHub.**

## Mã nguồn

| Thành phần | Chức năng |
| --- | --- |
| [public/index.html](public/index.html) và [public/app.js](public/app.js) | Giao diện và logic làm bài |
| [public/classroom.json](public/classroom.json) và [public/parts](public/parts) | Kho đề và hình minh họa |
| [public/accounts.js](public/accounts.js) và [public/access.js](public/access.js) | Hồ sơ, đăng nhập và phân quyền |
| [public/grading.js](public/grading.js) và [worker.mjs](worker.mjs) | Chấm bài, kết nối AI |
| [public/sw.js](public/sw.js) | Bộ nhớ đệm để học ngoại tuyến |
| [wrangler.json](wrangler.json) | Cấu hình Cloudflare Workers |

## Chạy thử và triển khai

Để xem giao diện trên máy có Python 3, mở terminal tại thư mục gốc của kho và chạy lệnh sau.

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory public
```

Mở [localhost:8000](http://localhost:8000). Máy chủ tĩnh này chỉ phục vụ giao diện. Để dùng dịch vụ chấm AI, xem mục B trong [README.txt](README.txt) và cấu hình biến bí mật `GRADING_CODE` trên Cloudflare.

Khi cập nhật tài nguyên ngoại tuyến, kiểm tra phiên bản bộ nhớ đệm trong `public/sw.js`. Đẩy mã lên GitHub không tự cập nhật bản đang chạy trên ChatGPT Sites.
