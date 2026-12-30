BẠN NHỎ CHĂM HỌC · TÀI KHOẢN HỌC SINH

1. Mở trang chủ và chọn Tạo tài khoản. Mỗi bé có tên đăng nhập riêng, tên gọi, khối và lớp.
2. Chọn Duy trì đăng nhập trên máy riêng để mở lại mà không gõ mật khẩu. Máy dùng chung nên bỏ chọn và bấm Đăng xuất sau mỗi buổi. Trình duyệt có thể đề nghị lưu mật khẩu.
3. Mở Kết quả để xem lịch sử, điểm theo môn và các bài chờ chấm. Dùng Hồ sơ để chỉnh lớp và tên gọi. Kho đề tích hợp có lớp 3 và 5. Khối khác cần người lớn thêm đề.
4. Hồ sơ và kết quả của từng tài khoản được mã hóa trong IndexedDB của trình duyệt đang dùng. Không có máy chủ tài khoản, không gửi mật khẩu ra ngoài và không có chức năng lấy lại mật khẩu. Duy trì đăng nhập lưu khóa phiên trong trình duyệt. Người dùng máy có thể mở hồ sơ nếu chưa đăng xuất.
5. Hồ sơ khách vẫn giữ dữ liệu cũ. Khi đăng ký, tài khoản mới nhận bản sao đề tự tạo, cấu hình đáp án và bài giao của hồ sơ khách. Kết quả và bài dở không tự chuyển. Đề mới và thay đổi kể từ sau đó lưu riêng trong hồ sơ đang mở.
6. Mở tài khoản của bé, dùng mã phụ huynh hoặc giáo viên và vào Lớp học để sao lưu. Tệp sao lưu chứa dữ liệu học tập, không chứa tài khoản hoặc mật khẩu. Giữ tệp riêng tư. Khi chuyển máy, tạo tài khoản bên máy mới trước rồi khôi phục bản sao lưu vào đúng hồ sơ. Khôi phục thay dữ liệu trong hồ sơ đang mở.
7. Xóa dữ liệu trang, sử dụng cửa sổ riêng tư hoặc đổi địa chỉ website có thể khiến không truy cập được dữ liệu cũ. Chỉ nên mở một thẻ làm bài cùng lúc.

BẠN NHỎ CHĂM HỌC · PHÂN QUYỀN VÀ NỐI CẶP

Ứng dụng luôn mở ở chế độ học sinh. Chọn Phụ huynh / Giáo viên, chọn đúng vai trò
và nhập mã đã nhận riêng. Hai mã dùng chung cho từng vai trò, không có trong ZIP.
Bấm Khóa trước khi đưa thiết bị cho học sinh. Đổi thẻ hoặc 5 phút không hoạt động
sẽ tự khóa. Thay đổi hồ sơ học sinh cũng đưa ứng dụng về chế độ học sinh.

Sau khi mở khóa, vào môn học, chọn đề, mở Đáp án và hướng dẫn chấm hoặc Chỉnh sửa
đáp án. Thay đổi được lưu trên trình duyệt hiện tại. Hãy sao lưu trong Lớp học.
Chỉ mở bản sao lưu tin cậy. Nếu dùng chung máy, cất mã riêng, không lưu cùng mã
nguồn hay cung cấp bản sao lưu cho học sinh. Vào Cài đặt AI · Gemini → Phương án khác khi đang mở khóa
để cấu hình Worker. Không gửi thông tin nhận dạng học sinh đi chấm.

Bài nối có hai cột. Kéo từ chấm bên trái sang ô bên phải hoặc chọn lần lượt hai
ô. Mỗi ô bên phải chỉ nhận một dây. Nối lại cùng cặp để gỡ, chọn ô khác để đổi.
Dùng Tab và Enter nếu dùng bàn phím. Nhấn Xóa các dây để làm lại nhóm hiện tại.
A. Cách dùng
Mở https://ban-nho-cham-hoc.phamvuvietdung.workers.dev
Nếu đang dùng phiên cũ, nhấn Ctrl + F5. Trước khi chuyển máy hoặc đổi tên miền,
vào Lớp học > Tải bản sao lưu. Điểm, đề đã nhập và hồ sơ chỉ lưu ở trình duyệt.
Sau khi đổi tên miền, dùng Khôi phục từ bản sao lưu trên trình duyệt mới.
Khôi phục thay thế dữ liệu đang có trên trình duyệt đích. Không gửi bản sao lưu
có tên hoặc điểm học sinh cho người khác.

• Mở môn > Thêm đề. Nhập tên đề, chọn DE_MAU.txt, kiểm tra nội dung rồi lưu.
• Mỗi dòng là một câu, dùng | để phân chia. Đặt ? ở cột cuối khi chưa có đáp án.
  Ví dụ trắc nghiệm có đáp án: 2 + 3 | 4 | 5 | B
  Ví dụ trắc nghiệm thiếu đáp án: 2 + 3 | 4 | 5 | ?
  Ví dụ tự luận thiếu đáp án: Vì sao có mưa? | ?
  Ví dụ trả lời ngắn có đáp án: 2 + 3 | 5
• Câu có đáp án so khớp ngay trên máy. Trả lời khác cách diễn đạt có thể bị tính
  sai với câu trả lời ngắn. Không gửi câu có đáp án cho AI để chấm lại.
• Câu bỏ trống nhận 0 điểm. Câu đã trả lời nhưng thiếu đáp án chờ chấm khi nộp.
  Điểm mỗi câu từ 0 tới 10, trắc nghiệm chỉ 0 hoặc 10. Điểm chung là trung bình
  các câu trong lượt làm. Nếu còn câu chờ thì chưa có điểm cuối bài.
• Kết quả > Xem bài > Chấm câu đang chờ để thử lại. Nếu thiếu ảnh hay dữ kiện,
  dùng Bổ sung đáp án. Đáp án giáo viên được ưu tiên, kể cả khi đã có điểm AI.
  Việc tính lại áp dụng cho lượt làm từ bản nâng cấp. Với đề Tin học, Công nghệ
  lớp 3 thiếu khóa gốc, xem gợi ý cũ trong Giáo viên chỉnh đáp án.
• AI là công cụ hỗ trợ. Giáo viên cần kiểm tra trước khi sử dụng điểm.

B. Đưa lên web bằng Windows 10/11
1. Đăng ký Cloudflare tại https://dash.cloudflare.com/ và xác minh email.
   Cài Node.js LTS từ https://nodejs.org/ rồi mở lại cửa sổ dòng lệnh.
2. Giải nén ZIP. Mở đúng thư mục có wrangler.json, worker.mjs và public.
   Bấm thanh địa chỉ File Explorer, gõ cmd rồi Enter.
3. Chạy từng dòng bên dưới, chờ mỗi lệnh hoàn tất. Nếu npm hỏi cài Wrangler,
   nhập y. Đăng nhập trình duyệt và cấp quyền cho Wrangler bằng tài khoản của bạn.

   npx wrangler@4 login
   npx wrangler@4 deploy

   Nếu được hỏi, đăng ký tên miền con workers.dev. Ghi lại đường dẫn HTTPS
   kết thúc bằng .workers.dev. Worker phục vụ cả ứng dụng và /api/grade.
   Nội dung public sẽ được đưa lên mạng công khai. Chỉ để tài liệu được phép chia sẻ.
   Thư mục này chứa 76 đề tích hợp, không bao gồm hồ sơ, điểm và đề mới lưu trên máy.
   Nếu muốn đổi tên ứng dụng khi triển khai, sửa trường name trước lần chạy đầu.
4. Đặt mã bí mật riêng cho giáo viên bằng lệnh sau.

   npx wrangler@4 secret put GRADING_CODE

   Khi được hỏi, dán một chuỗi ngẫu nhiên 24–48 ký tự chữ A–Z, a–z, số, - hoặc _.
   Lưu mã trong trình quản lý mật khẩu. Không dùng mật khẩu tài khoản.
   Không đưa mã vào mã nguồn, file ZIP hay đường dẫn. Dùng lại lệnh trên để đổi mã.
5. Vào trang workers.dev vừa tạo hoặc đường dẫn ChatGPT ở phần A.
   Bấm Cài đặt AI · Gemini → Phương án khác → Cấu hình Cloudflare. Nhập địa chỉ Worker nếu chưa có, mã vừa đặt
   và chọn Bật tự chấm khi nộp bài. Mở đề mẫu, làm đủ ba câu rồi nộp.
   Câu đầu chấm theo B. Hai câu còn lại mới gửi đến AI. Phần Chấm bài AI
   chỉ lưu cấu hình trong bộ nhớ đến khi tải lại trang. Bấm Tắt và quên mã
   trước khi giao máy cho người khác. Không phát mã cho học sinh.
6. Mã này dùng Cloudflare Workers AI qua binding AI. Không cần khóa Gemini để chấm.
   Gemini là lựa chọn đầu tiên cho nhận diện và chấm bài. Worker là phương án thay thế.
   Khi chấm, hệ thống gửi câu thiếu đáp án, các lựa chọn và câu trả lời.
   Không nhập thông tin nhận dạng. Chỉ bật trên thiết bị của giáo viên.
   Mỗi máy có kho riêng. Khi học sinh làm trên máy khác, không có đồng bộ
   điểm trực tuyến. Tính năng phù hợp cho tự luyện và giáo viên chấm trên máy.
   Theo dõi mức sử dụng Workers AI trong Cloudflare. Giới hạn 45 yêu cầu mỗi phút
   theo bộ đếm tại điểm xử lý không phải giới hạn chi phí toàn tài khoản.

C. Khắc phục
• Không nhận npx: cài lại Node.js LTS, đóng rồi mở cmd.
• 401: nhập lại mã. 503: tạo GRADING_CODE. 429: đợi rồi chấm lại hoặc xem hạn mức.
• 502: xem Workers & Pages > Worker > Logs, kiểm tra binding AI và mô hình.
  Không ghi bài làm hoặc mã bí mật vào log. Chỉ thử lại các câu còn chờ.
• Nếu không muốn dùng AI, chọn Giáo viên chỉnh đáp án để nhập khóa.
• Cập nhật giao diện hoặc mã: chạy lại npx wrangler@4 deploy trong thư mục này.
  Không cần deploy lại khi thêm đề chỉ dùng trên máy đang nhập.
• Không kéo thả riêng public vào Pages nếu cần chấm AI. Phải triển khai cả Worker.

Tài liệu
https://developers.cloudflare.com/workers/static-assets/
https://developers.cloudflare.com/workers/configuration/secrets/
https://developers.cloudflare.com/workers-ai/get-started/workers-wrangler/
https://developers.cloudflare.com/workers-ai/platform/pricing/

D. Làm bài trực tiếp
• Làm đề gốc giữ nguyên thứ tự câu hỏi. Làm đề đảo câu hỏi đổi thứ tự các nhóm
  câu và giữ nguyên thứ tự các ý chung đoạn đọc, bảng hoặc tranh.
• Cả hai chế độ đều tính giờ. Để luyện tập, tích Ôn tập trước khi chọn đề.
  Khi ôn tập, bấm Kiểm tra sau khi hoàn thành từng nhóm.
• Tích vào True hoặc False trên từng dòng. Bấm ô còn lại để đổi câu trả lời.
  Với bài nối, kéo dây từ trái qua phải. Với bài điền từ, nhập ngay vào
  chỗ trống trong đoạn văn hoặc dưới hình. Tự luận có vùng nhập ngay dưới câu hỏi.
• Đề được trình bày trực tiếp trên website. Một số câu dùng hình trích từ đề,
  yêu cầu trình bày hoặc mô tả bằng chữ. Chưa hỗ trợ vẽ tay.
• Điểm tính đều theo ý trong ngân hàng câu hỏi. Câu bổ sung có nhiều ô trong
  cùng một ý dùng dấu | để ghép các đáp án khi lưu, ví dụ Đ | S | S | Đ.
• Mã nguồn giao diện ở public/app.js và public/index.html. Dữ liệu đề tích hợp
  ở public/classroom.json. Hình minh họa gồm các tệp trong public/parts và public.
  Đưa đầy đủ các tệp này lên GitHub khi cập nhật.

Bản ngày 30/12/2026 · 76 đề. Tích vào đầu dòng hoặc chạm chữ, hình để chọn. Để đổi lựa chọn, chạm dòng khác. Khi nhập đề mới, tách phương án bằng dấu | và chỉ ghi đáp án ở cột cuối. Rà lại nội dung nhận diện trước khi lưu.
