# Phần 3 · Hồ sơ sinh viên và doanh nghiệp

Chức năng thuộc TV1, dùng lại JWT và Axios chung. Không cần cài thêm thư viện hay sửa `.env`.

## Phân chia dữ liệu và file

- `User`: giữ tài khoản, tên liên hệ, số điện thoại và `companyProfile` của nhà tuyển dụng.
- `StudentProfile`: collection `studentProfiles`, liên kết tới `User` bằng trường `user` có unique index. Mỗi sinh viên có tối đa một hồ sơ.
- `server/src/validators/profileValidator.js`: kiểm tra dữ liệu; không cho gửi thêm trường để đổi chủ sở hữu, email hoặc vai trò.
- `server/src/controllers/userController.js` và `routes/userRoutes.js`: đọc/lưu/xóa hồ sơ theo `req.user.id` lấy từ JWT.
- `client/src/api/authUserApi.js`: gọi các API bằng Axios chung, tự gửi Bearer token.
- `client/src/hooks/useProfile.js`: tải/lưu/xóa hồ sơ, giữ trạng thái lỗi, tải lại và hủy request khi rời trang hoặc đổi tài khoản.
- `client/src/components/profile/ProfilePage.jsx`: điều phối hook, trạng thái mở/đóng và thao tác từ menu tài khoản. `ProfileLayout.jsx` chỉ hiển thị dữ liệu và phát sự kiện chỉnh sửa.
- `client/src/components/profile/forms/`: `AccountForm`, `ProfileForm`, `Preview` và `Editors` chứa form, bản xem chi tiết và hộp thoại xóa.
- `EditDialog.jsx`, `FormControls.jsx` và `ui.js`: dialog, trường nhập, nút và trạng thái lỗi dùng chung. `SkillsInput`/`SuggestionInput` dùng lớp UI chung, không phụ thuộc class của trang.
- `constants/profile.js` giữ cấu hình và danh sách gợi ý; `utils/profile.js` giữ các hàm kiểm tra/chuẩn hóa. Các nhóm utility riêng cho hồ sơ nằm trong `components/profile/styles.js`; utility của layout chung nằm trong `components/layout/layout.styles.js`.
- Hai trang `StudentProfile.jsx`, `CompanyProfile.jsx` chọn vai trò và nội dung tương ứng.
- `components/layout/AppLayout.jsx` dùng chung sidebar/header/footer cho các trang chức năng qua `Outlet`. `AccountMenu` và `Breadcrumb` nằm cùng thư mục layout; `Avatar` nằm trong `components/common/`. Đăng nhập và đăng ký giữ `AuthLayout` riêng.

Hồ sơ CV/nộp đơn do TV3 phát triển; portfolio ở đây là đường dẫn tham khảo và không phải chức năng tải CV lên.

## API và phân quyền

Tất cả request dưới đây cần header:

```http
Authorization: Bearer <accessToken>
```

| Method | URL | Vai trò | Kết quả thành công |
| --- | --- | --- | --- |
| GET | `/api/users/me` | Cả hai | `200 { user }` |
| PATCH | `/api/users/me` | Cả hai | `200 { user }` |
| PUT | `/api/users/me/avatar` | Cả hai | `200 { user }`; lưu ảnh đại diện của tài khoản đang đăng nhập |
| DELETE | `/api/users/me/avatar` | Cả hai | `200 { user }`; `user.avatarUrl` trở về chuỗi rỗng |
| GET | `/api/users/me/student-profile` | student | `200 { profile }`; chưa có thì `profile: null` |
| PUT | `/api/users/me/student-profile` | student | `200 { profile }`; tạo mới hoặc thay nội dung hồ sơ |
| PATCH | `/api/users/me/student-profile` | student | `200 { profile }`; chỉ cập nhật các trường được gửi |
| DELETE | `/api/users/me/student-profile` | student | `204`, không có body; xóa lại vẫn trả `204` |
| GET | `/api/users/me/company-profile` | employer | `200 { profile }`; chưa có thì `profile: null` |
| PUT | `/api/users/me/company-profile` | employer | `200 { profile }`; tạo mới hoặc thay nội dung hồ sơ |
| PATCH | `/api/users/me/company-profile` | employer | `200 { profile }`; chỉ cập nhật các trường được gửi |
| DELETE | `/api/users/me/company-profile` | employer | `204`, không có body |

`PATCH /me` cập nhật các trường được gửi lên, phải có ít nhất một trong hai trường:

```json
{
  "name": "Nguyen Van An",
  "phone": "0912 345 678"
}
```

PUT là thay nội dung hồ sơ: các trường tùy chọn không gửi sẽ trở về giá trị mặc định. Không gửi `user`, `id`, `email`, `role` hay `passwordHash`. Xóa hồ sơ không xóa tài khoản, tin tuyển dụng hoặc đơn ứng tuyển.

PATCH dùng khi chỉnh sửa từng mục bằng biểu tượng bút: kỹ năng, giới thiệu, học vấn, portfolio, lĩnh vực hoặc website. Các trường khác được giữ nguyên. PATCH có thể tạo hồ sơ ban đầu chưa đầy đủ, ví dụ sinh viên thêm kỹ năng trước khi điền trường/ngành học. Không chấp nhận body rỗng hoặc trường ngoài danh sách cho phép.

Ví dụ chỉ thay kỹ năng, không tác động học vấn hay giới thiệu:

```json
{
  "skills": ["React", "SQL", "Tiếng Anh"]
}
```

## Body mẫu cho sinh viên

```json
{
  "university": "Hoc vien Cong nghe Buu chinh Vien thong",
  "major": "Cong nghe thong tin",
  "graduationYear": 2028,
  "skills": ["React", "JavaScript", "Tieng Anh"],
  "bio": "Toi dang tim co hoi thuc tap frontend.",
  "portfolioUrl": "https://github.com/ten-cua-ban"
}
```

- Bắt buộc: `university` (2–160 ký tự), `major` (2–120 ký tự).
- `graduationYear`: số nguyên 2000–2100 hoặc `null`.
- `skills`: mảng tối đa 20 chuỗi, mỗi chuỗi 1–50 ký tự. Giao diện hiển thị các thẻ có nút xóa, gợi ý khi nhập, cho phép chọn gợi ý hoặc nhấn Enter để thêm kỹ năng mới; có thể dán danh sách ngăn cách bằng dấu phẩy. Không thêm kỹ năng trùng nhau.
- `bio`: tối đa 2000 ký tự; URL: 500 ký tự, bắt đầu bằng `http://` hoặc `https://`, hoặc để trống.
- Giao diện sinh viên đã bỏ mục địa điểm mong muốn ở đầu trang, form, bản xem chi tiết và tỷ lệ hoàn thiện. API vẫn chấp nhận trường `location` tối đa 120 ký tự để tương thích dữ liệu cũ; chỉnh sửa từng mục bằng PATCH không xóa dữ liệu này.

## Body mẫu cho doanh nghiệp

```json
{
  "name": "Cong ty UniJob Demo",
  "industry": "Cong nghe thong tin",
  "size": "11-50",
  "address": "Ha Noi",
  "website": "https://example.com",
  "description": "Moi truong lam viec danh cho sinh vien va thuc tap sinh."
}
```

- Bắt buộc: `name` (2–120 ký tự).
- `size`: `""`, `1-10`, `11-50`, `51-200`, `201-500` hoặc `500+`.
- `industry`: 120 ký tự; `address`: 240 ký tự; `description`: 1000 ký tự.
- `website`: cùng quy tắc URL ở hồ sơ sinh viên.

## Nghiệm thu bằng Thunder Client và giao diện

1. Khởi động backend/frontend như README. Đăng ký một tài khoản `student`, một tài khoản `employer`; đăng nhập từng tài khoản để lấy token riêng.
2. Với student, GET hồ sơ lần đầu nhận `null`; PUT body mẫu, GET lại và kiểm tra cùng dữ liệu. PUT nội dung mới rồi GET lại để kiểm tra cập nhật.
3. Mở `/student/profile`. Bấm bút ở Kỹ năng: chỉ có trình chỉnh sửa kỹ năng; thêm thẻ bằng gợi ý/Enter, xóa thẻ rồi Lưu kỹ năng. Bấm bút ở Học vấn, Giới thiệu hoặc Portfolio: chỉ thấy các trường thuộc mục đó. F5 phải giữ đúng dữ liệu và sửa một mục không làm thay đổi mục khác. Nút **Xem hồ sơ chi tiết** ở đầu trang mở bản xem đầy đủ dữ liệu đã lưu, không mở form chỉnh sửa. Bấm bút ở Thông tin liên hệ để đổi tên/số điện thoại, kiểm tra tên trong thanh bên.
4. Đăng xuất, đăng nhập employer và làm tương tự tại `/employer/profile` với body doanh nghiệp.
5. Dùng token student gọi API company-profile, và token employer gọi student-profile: phải trả `403`. Thiếu token phải trả `401`.
6. Gửi thêm `user`, `role` hoặc `email` trong PUT: phải trả `400`. Gửi URL `javascript:alert(1)`, năm không hợp lệ, quá nhiều kỹ năng hoặc bỏ trường bắt buộc: phải trả `400`.
7. Dùng tài khoản student thứ hai: GET chỉ thấy hồ sơ của chính tài khoản đó; không được thấy hồ sơ student đầu tiên.
8. Trong giao diện, bấm Xóa hồ sơ chi tiết ở cuối trang rồi Giữ lại hồ sơ: dữ liệu còn nguyên. Xác nhận xóa: GET nhận `null`, F5 vẫn trống nhưng tài khoản vẫn đăng nhập được. Kiểm tra Hủy thay đổi và phím Escape đóng hộp thoại mà không lưu.
9. Trong Atlas, xem `studentProfiles.user` trỏ đến `_id` của sinh viên; thông tin doanh nghiệp nằm ở `users.companyProfile`. Không cần sửa dữ liệu thủ công.

Mã lỗi: `400` dữ liệu sai, `401` chưa đăng nhập/token hết hạn, `403` sai vai trò, `404` tài khoản đã bị xóa, `409` trùng unique index. Lỗi mạng không được hiển thị thành thông báo lưu thành công; trang có nút tải lại.

## Bố cục trang hồ sơ

- Chỉ hai trang hồ sơ dùng `Workspace`: thanh điều hướng trái có thể thu gọn/mở rộng, nền trắng/xanh lá, biểu tượng Lucide React. Nội dung sử dụng chiều rộng còn lại của màn hình; banner gợi ý ở bên phải chuyển xuống dưới khi không đủ chỗ.
- Khi sidebar thu gọn, di chuột hoặc dùng Tab để focus vào logo thì biểu tượng mở hiện đè đúng vị trí logo; bấm hoặc Enter/Space để thực hiện. Khi mở rộng, logo hiện bình thường và dẫn về trang chủ; một nút thu gọn riêng hiện ở góc phải. Hai nút không chạy từ trái sang phải. Các nút ẩn không nhận Tab; sau khi bấm, focus chuyển sang nút điều khiển của trạng thái mới. Trên điện thoại giữ nút mở menu và logo dẫn về trang chủ. Dòng “Chỉ bạn có thể chỉnh sửa” đã được bỏ khỏi đầu trang.
- Sidebar rộng 68 px khi thu gọn và 260 px khi mở rộng, padding ngang 12 px. Logo, avatar và mọi icon có cột cố định 44 × 44 px, tâm ngang luôn ở x = 34 px. Chiều cao header, tài khoản, hàng menu và khoảng dành cho tiêu đề được giữ nguyên giữa hai trạng thái để các icon không dịch theo chiều dọc. Nội dung chữ có chiều rộng cố định và không xuống dòng giữa chừng.
- Mép sidebar và lề nội dung chuyển động trong 520 ms với `cubic-bezier(.25, 1, .5, 1)` để mở từ từ. Chữ chờ 180 ms rồi hiện dần và dịch nhẹ 6 px trong 260 ms; khi đóng thì mờ trong 120 ms, không chờ. Logo/avatar/icon không có transform khi chuyển trạng thái. Bấm đảo chiều giữa chừng vẫn chuyển tiếp bằng CSS; không thêm thư viện chuyển động. Chế độ giảm chuyển động tắt thời gian và độ trễ của hiệu ứng.
- Phần avatar/tên trong thanh bên là nút mở menu tài khoản theo mẫu Lucian #408 (MIT). Menu hiển thị tên/email/vai trò thực, liên kết đến hồ sơ và đơn ứng tuyển hoặc tin tuyển dụng, mở form thông tin liên hệ từ “Thông tin tài khoản”, trợ giúp và đăng xuất. Đóng bằng nút avatar, bấm ngoài hoặc Escape; hỗ trợ mũi tên, Home/End và Enter. Khi đóng, các mục menu bị `inert` và không nhận focus. Trên điện thoại, menu nằm trong chiều rộng thanh bên.
- Thanh “KHÔNG GIAN UNIJOB” phía trên đã được bỏ. Breadcrumb theo mẫu Lucian #415 (MIT) nằm ngay đầu nội dung: Trang chủ → Hồ sơ sinh viên/doanh nghiệp. Liên kết Trang chủ điều hướng thật đến `/`; trang hiện tại có `aria-current="page"`. Thành phần có thể gộp cấp trung gian vào dấu ba chấm khi được truyền đường dẫn dài; đường dẫn hồ sơ hiện chỉ có hai cấp nên không thêm cấp giả. Các chuyển động của menu và breadcrumb được bỏ khi bật `prefers-reduced-motion`.
- Các lối tắt dẫn đến trang thật theo vai trò. Thông báo, tin nhắn và danh sách đã lưu dùng cùng màu chữ/icon với các mục khác, không hiện nhãn “Sắp có”; các mục này vẫn chưa nối API. Trợ giúp giải thích cách sử dụng hồ sơ ngay trong thanh bên.
- Nút “Xem hồ sơ chi tiết” mở hộp thoại chỉ đọc, gồm thông tin liên hệ và toàn bộ thông tin chi tiết đã lưu. Phần ghi chú “Đây là bản xem…” đã được bỏ; nút dưới cùng ghi “Đóng”. Chưa tạo trang hồ sơ công khai hoặc đường dẫn chia sẻ.
- Các nút bút và các gợi ý bổ sung thông tin mở trình chỉnh sửa từng mục, tiếp tục sử dụng API PATCH để giữ nguyên các mục khác.
- Sidebar có nền xám nhạt, mục đang chọn và hover dùng xám; không có dấu chấm bên cạnh mục được chọn. Nội dung chính nền trắng, chữ đen/xám, đường chia xám nhẹ; thẻ kỹ năng/lĩnh vực dùng nền xám và góc bo nhỏ. Các khối hoàn thiện hồ sơ, gợi ý và hình portfolio dùng màu trung tính; riêng banner bên phải giữ lại bảng màu xanh nhạt ban đầu. Xanh lá dành cho nút, liên kết thao tác, focus và thanh tiến độ. Hộp thoại có nền trắng, bóng xám; phần phía sau không bị phủ màu hay làm mờ.
- Không hiện thanh thông báo thành công sau khi lưu hồ sơ, sửa liên hệ, đổi/xóa ảnh hoặc xóa hồ sơ chi tiết. Lưu thành công sẽ đóng hộp thoại và cập nhật nội dung ngay tại vị trí tương ứng. Lỗi nhập liệu, kết nối hoặc lưu thất bại vẫn hiện trong form để người dùng sửa hoặc thử lại.
- Lĩnh vực hoạt động và địa chỉ doanh nghiệp có combobox gợi ý: tìm không dấu, chọn bằng chuột hoặc phím mũi tên/Enter; Escape đóng gợi ý trước khi đóng hộp thoại. Có thể lưu nội dung tự nhập và xóa giá trị khi cần.
- Gợi ý lĩnh vực và địa điểm dùng danh sách cục bộ trong `constants/profile.js` (lọc qua `utils/profile.js`), không gọi dịch vụ bản đồ hoặc tự xác minh địa chỉ. Với địa chỉ đầy đủ, khi gõ thành phố sau dấu phẩy và chọn gợi ý, phần số nhà/tên đường phía trước được giữ nguyên. Giá trị gửi API vẫn là chuỗi, không thay đổi cấu trúc dữ liệu backend.
- Banner có hiệu ứng đếm số và mở màn theo mẫu Lucian #256 (MIT); chỉ là chuyển cảnh của banner, không biểu thị tiến độ tải API hoặc phần trăm hoàn thiện hồ sơ. Tỷ lệ hoàn thiện thực vẫn lấy từ dữ liệu hồ sơ trong khối “Hoàn thiện hồ sơ”. Hiệu ứng không chặn thao tác và bỏ qua khi bật `prefers-reduced-motion`.
- Kiểm tra ở màn hình hẹp: menu đóng/mở được, nội dung không tràn ngang, hộp thoại cuộn được và Escape đóng bản xem. Các trang đăng nhập, đăng ký, việc làm và ứng tuyển tiếp tục dùng bố cục hiện có.

## Ảnh đại diện

Áp dụng cho cả sinh viên và nhà tuyển dụng. Bấm ảnh đại diện ở đầu hồ sơ hoặc **Đổi ảnh đại diện** trong menu tài khoản để mở trình chọn/cắt ảnh theo mẫu Lucian #069 (MIT).

1. Chọn ảnh JPG, PNG hoặc WebP, tối đa 5 MB. Mỗi chiều ít nhất 128 px; tối đa 24 triệu điểm ảnh và không chiều nào vượt 10.000 px.
2. Kéo ảnh để căn vị trí, dùng thanh trượt hoặc con lăn để phóng to 100–300%, bấm xoay để quay 90°. Có thể dùng phím mũi tên để di chuyển và `+`/`−` để chỉnh zoom.
3. Bấm **Lưu ảnh đại diện**. Trình duyệt xuất vùng đã chọn thành JPEG vuông 512 × 512, nén xuống tối đa 200 KB rồi mới gửi API. Ảnh gốc không được gửi lên server.
4. Sau khi lưu thành công, ảnh ở đầu hồ sơ, bản xem chi tiết và menu tài khoản cùng cập nhật. F5 lấy lại ảnh đã lưu từ API. **Hủy** không thay ảnh hiện tại; **Xóa ảnh hiện tại** lưu lại trạng thái không có ảnh và giao diện hiển thị chữ viết tắt của tên.

API lưu ảnh nhận JSON, không dùng multipart:

```http
PUT /api/users/me/avatar
Authorization: Bearer <accessToken>
Content-Type: application/json
```

```json
{
  "avatarUrl": "data:image/jpeg;base64,<noi-dung-JPEG-da-cat>"
}
```

`avatarUrl` là Data URL JPEG lưu trực tiếp ở `users.avatarUrl` trong MongoDB. Không cần biến môi trường, tài khoản lưu trữ ảnh hay thư viện mới. `toPublicUser()` trả thêm trường này trong phản hồi đăng nhập và đọc/cập nhật tài khoản. Không có ảnh thì giá trị là `""`.

Backend kiểm tra định dạng Data URL, base64, dấu hiệu JPEG, kích thước khai báo 512 × 512 và giới hạn 200 KB sau giải mã. Chỉ route ảnh có giới hạn JSON `280kb` để chứa base64; các API JSON thông thường giữ `32kb`. `PUT` không nhận trường ngoài `avatarUrl`, không cho đổi ảnh của người khác bằng cách gửi ID. `DELETE` không cần body. Cả hai route lấy chủ sở hữu từ `req.user.id`.

Kiểm tra bằng Thunder Client: thiếu token trả `401`; ảnh sai định dạng/kích thước hoặc thêm `user`, `role` trả `400`; JSON vượt giới hạn trả `413`. Sau PUT, GET `/api/users/me` phải trả đúng `avatarUrl`; DELETE rồi GET phải trả chuỗi rỗng. Đổi tên/số điện thoại hoặc xóa hồ sơ chi tiết không làm mất ảnh đại diện của tài khoản.
