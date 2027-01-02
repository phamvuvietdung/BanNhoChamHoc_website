# Bạn nhỏ chăm học

Ứng dụng ôn tập và làm bài kiểm tra cho học sinh tiểu học. Kho hiện có **76 đề với 1.084 câu và ý** cho lớp 3 và lớp 5.

[Mở ứng dụng](https://ban-nho-cham-hoc.phamvuvietdung.workers.dev/) · [Hướng dẫn sử dụng và triển khai](README.txt) · [Mẫu nhập đề](DE_MAU.txt)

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

- Mở **Phụ huynh / Giáo viên** bằng một mã chung để thêm đề, xem hoặc sửa đáp án. Khóa lại trước khi giao thiết bị cho học sinh.
- Ứng dụng ưu tiên đáp án đã lưu. Câu thiếu đáp án có thể chờ giáo viên chấm hoặc dùng AI nếu đã cấu hình và có đủ dữ kiện. Hãy kiểm tra điểm AI trước khi sử dụng.
- Trong **Kết quả**, điểm trung bình chỉ tính các lượt đã chấm xong, bao gồm cả lượt luyện lại.

### Google AI Studio · Gemini

1. Mở khóa **Phụ huynh / Giáo viên** và chọn **Cài đặt AI · Gemini**. Chuẩn bị khóa từ [Google AI Studio](https://aistudio.google.com/apikey) trước khi mở khóa vì chuyển thẻ sẽ khóa phiên người lớn.
2. Dán khóa vào ô mật khẩu. Nếu muốn sử dụng lại trên máy riêng, tích **Lưu mã hóa trên trình duyệt này**. Chọn **Kiểm tra và dùng Gemini**. Ứng dụng kiểm tra danh sách mô hình rồi gửi một yêu cầu thử ngắn đến Google. Có thể phát sinh phí. Nếu đổi mô hình, hãy kiểm tra lại.
3. Khi kết nối thành công, có thể nhận diện đề hoặc mở **Kết quả → Xem bài → Chấm câu đang chờ**. Đáp án có sẵn luôn được ưu tiên. Chỉ các câu thiếu đáp án, đủ văn bản và có bài làm mới được gửi chấm. Kiểm tra văn bản không đảm bảo mô hình hỗ trợ mọi định dạng tệp.
4. Khi khóa phiên, khóa Gemini đang dùng bị xóa khỏi bộ nhớ ứng dụng. Để sử dụng bản lưu, mở lại đúng hồ sơ, để trống ô khóa rồi bấm kiểm tra. **Tắt phiên** giữ bản lưu. **Xóa khóa đã lưu** gỡ bản lưu trên trình duyệt này, không thu hồi khóa tại Google.

Khóa lưu riêng bằng AES-GCM theo mã mở khóa chung và hồ sơ trên trình duyệt hiện tại, không nằm trong bản sao lưu. Người có cùng mã chung và quyền mở hồ sơ trên thiết bị có thể dùng bản lưu. Không lưu trên máy chung. Ứng dụng gửi khóa trong tiêu đề HTTPS trực tiếp đến Google, không qua Worker. Thiết bị hoặc tiện ích trình duyệt không đáng tin cậy vẫn có thể làm lộ khóa trong lúc sử dụng. Không gửi dữ liệu nhận dạng học sinh cho AI.

### Thêm đề

Mỗi dòng là một câu. Dùng dấu `|` để ngăn cách các trường. Cột cuối ghi đáp án hoặc `?` nếu chưa có đáp án.

```text
2 + 3 bằng bao nhiêu? | 4 | 5 | 6 | B
Thủ đô của Việt Nam là gì? | Hà Nội
Vì sao có mưa? | ?
```

Đề thêm trong ứng dụng được lưu trong hồ sơ hiện tại. Đề này không tự xuất hiện trong kho GitHub hoặc trên thiết bị khác.

## Săn kho báu theo tuần

Mỗi ải bắt đầu với 100% máu. Khi đến cổng, em có 60 giây cho từng câu. Nếu chưa chọn đáp án, em mất 5% máu ở giây 70, 80, 90 và cứ thế sau mỗi 10 giây. Chuyển câu rồi quay lại sẽ tiếp tục tính thời gian đã dùng. Màn hình dọc đặt nhân vật phía trên câu hỏi. Màn hình ngang đặt nhân vật bên trái và câu hỏi bên phải.

- Bấm **Đỡ** khi thấy cảnh báo để tránh cú húc gây mất 2% máu. Chạm gai mất 20%. Áo giáp giảm một nửa cả ba loại sát thương.
- Khi đạt số câu đúng cần thiết, em nhận một lượt **Phép sao** cho mỗi câu đúng. Trong trận giữ rương, bấm **Phép** hoặc **D** để đánh từ xa, gây 3 sát thương mỗi lượt.
- Bản đồ hiển thị bài có điểm cao nhất của từng ải trong tuần. Mục **Kết quả** giữ từng lượt đã nộp, kể cả lượt chơi lại.

## Hồ sơ và sao lưu

Tài khoản, điểm và bài đang làm được lưu trên trình duyệt của thiết bị. Chỉ bật **Duy trì đăng nhập** trên máy riêng. Khi chuyển thiết bị, đổi địa chỉ website hoặc trước khi xóa dữ liệu trình duyệt, hãy mở đúng hồ sơ, nhập mã chung của người lớn và chọn **Lớp học → Tải bản sao lưu**. Khôi phục vào đúng hồ sơ trên thiết bị mới vì thao tác này thay thế dữ liệu hiện có.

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
