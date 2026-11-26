# voucher0dneww

Website voucher tĩnh, chạy trực tiếp bằng HTML/CSS/JavaScript. Không cần cài đặt phần mềm hay máy chủ.

## Xem thử trên máy
Mở file `index.html` bằng Chrome/Edge.

## Thay mã mẫu bằng mã thật
Mở `script.js`, tìm phần `const vouchers = [...]` ở đầu file. Mỗi mã có các trường:
- `id`: số riêng, không trùng.
- `platform`: `shopee` hoặc `tiktok`.
- `category`: `shop`, `freeship` hoặc `flash`.
- `discount`: ví dụ `-50K`, `20%`, `FREESHIP`.
- `title`: tiêu đề voucher.
- `detail`: điều kiện, đơn tối thiểu, hạn dùng...
- `code`: mã voucher thật.
- `url`: link Shopee/TikTok Shop cần mở.

Hãy thay toàn bộ dữ liệu mẫu `THEM_MA_...` và kiểm tra link trước khi công khai.
Sau khi sửa, lưu file và tải lại trang.

## Đưa website lên mạng miễn phí bằng Netlify
1. Giải nén file ZIP này trên điện thoại hoặc máy tính.
2. Truy cập https://app.netlify.com/drop
3. Đăng nhập/đăng ký Netlify.
4. Kéo thả thư mục `voucher0dneww` (thư mục chứa `index.html`, `style.css`, `script.js`) vào vùng tải lên. Nếu dùng điện thoại, mở trang bằng trình duyệt ở chế độ trang web cho máy tính nếu cần; thao tác kéo-thả thuận tiện nhất trên máy tính.
5. Netlify tạo một địa chỉ dạng `ten-ngau-nhien.netlify.app`. Mở phần Site configuration / Change site name để đổi tên nếu tên còn trống, ví dụ `voucher0dneww.netlify.app`.
6. Sao chép link đó và gửi cho mọi người.

## Cập nhật website sau này
Sửa các file trên máy, sau đó vào trang quản lý site của Netlify và tải lại thư mục website đã cập nhật (Deploy manually / drag and drop). Link website giữ nguyên.

## Lưu ý
- Đây là phiên bản đơn giản, dữ liệu voucher được nhập thủ công trong `script.js`.
- Chưa có trang quản trị, cơ sở dữ liệu hoặc tự động lấy mã từ Shopee/TikTok.
- Nút “Lấy mã” sao chép mã và mở link nền tảng; trình duyệt có thể yêu cầu quyền clipboard.
- Website không đại diện chính thức cho Shopee hoặc TikTok Shop. Không dùng logo/nhận diện theo cách khiến khách hiểu nhầm đây là website chính thức.
