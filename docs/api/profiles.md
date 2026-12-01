# Hồ sơ sinh viên và doanh nghiệp

TV1 quản lý tài khoản và hồ sơ. `studentProfiles.user` và `jobs.employer` cùng tham chiếu `users._id`; hồ sơ doanh nghiệp lưu tại `users.companyProfile`. Portfolio không thay thế tệp CV của TV3.

## API và phân quyền

Base URL: `http://localhost:5000/api`. Mọi endpoint bên dưới cần `Authorization: Bearer <accessToken>`. Owner lấy từ `req.user.id`, không nhận ID chủ sở hữu từ payload.

| Method | Endpoint | Role | Response |
| --- | --- | --- | --- |
| GET | `/users/me` | student, employer | `200 { user }` |
| PATCH | `/users/me` | student, employer | `200 { user }` |
| PUT | `/users/me/avatar` | student, employer | `200 { user }` |
| DELETE | `/users/me/avatar` | student, employer | `200 { user }`, xóa ảnh |
| GET | `/users/me/student-profile` | student | `200 { profile }`, chưa có trả `null` |
| PUT | `/users/me/student-profile` | student | `200 { profile }` |
| PATCH | `/users/me/student-profile` | student | `200 { profile }` |
| DELETE | `/users/me/student-profile` | student | `204` |
| GET | `/users/me/company-profile` | employer | `200 { profile }`, chưa có trả `null` |
| PUT | `/users/me/company-profile` | employer | `200 { profile }` |
| PATCH | `/users/me/company-profile` | employer | `200 { profile }` |
| DELETE | `/users/me/company-profile` | employer | `204` |

- `PUT` tạo/thay hồ sơ; trường tùy chọn bị bỏ qua trở về mặc định. `PATCH` cập nhật từng trường, hỗ trợ tạo hồ sơ ban đầu; payload rỗng trả `400`.
- `PATCH /users/me` chỉ nhận `name`, `phone`. Schema strict không cho đổi `email`, `role`, owner hoặc `passwordHash`.
- Avatar nhận `{ "avatarUrl": "data:image/jpeg;base64,..." }`: JPEG 512 × 512, tối đa 200 KB; JSON tối đa 280 KB. DELETE trả `avatarUrl: ""`.
- Xóa hồ sơ chi tiết không xóa tài khoản, ảnh đại diện, jobs hoặc applications.
- Hồ sơ sinh viên bổ sung `languages`, `certifications`, `employmentHistory`, `experiences`; mặc định `[]`, không thay đổi owner, collection hoặc API jobs/applications. JSON riêng endpoint student-profile tối đa 256 KB. Dùng PATCH để sửa từng nhóm, gửi `[]` để xóa nhóm đó.
- `languages`: tối đa 10 mục `{name, proficiency}`; mức độ `basic`, `conversational`, `fluent`, `native`, không trùng tên. Ba nhóm còn lại tối đa 20 mục/nhóm; mô tả công việc/trải nghiệm tối đa 1.000 ký tự. Tháng/năm dùng `YYYY-MM` từ 1900 đến 2100; kết thúc không trước bắt đầu. Công việc `current: true` phải có `endDate: ""`.

Payload PUT sinh viên — bắt buộc `university`, `major`:

```json
{
  "university": "Học viện Công nghệ Bưu chính Viễn thông",
  "major": "Công nghệ thông tin",
  "graduationYear": 2028,
  "skills": ["React", "SQL"],
  "bio": "Tìm vị trí thực tập Frontend.",
  "portfolioUrl": "https://example.com/portfolio"
}
```

Ví dụ PATCH bổ sung hồ sơ sinh viên (các nhóm đều tùy chọn):

```json
{
  "languages": [{"name":"Tiếng Anh","proficiency":"conversational"}],
  "certifications": [{"name":"Chứng chỉ Frontend","issuer":"Đơn vị cấp","issueDate":"2026-06","credentialId":"FE-001","url":"https://example.com/verify"}],
  "employmentHistory": [{"company":"UniJob Demo","title":"Thực tập Frontend","city":"Hà Nội","country":"Việt Nam","startDate":"2026-06","endDate":"","current":true,"description":"Phát triển giao diện React."}],
  "experiences": [{"title":"Hoạt động tình nguyện","organization":"Câu lạc bộ sinh viên","startDate":"2025-01","endDate":"2025-03","description":"Hỗ trợ tổ chức chương trình dành cho sinh viên."}]
}
```

Ngoại ngữ được gợi ý ở mục Ngôn ngữ; tag ngoại ngữ trong `skills` cũ vẫn giữ nguyên, không tự chuyển hoặc xóa. PUT vẫn thay toàn bộ hồ sơ: nhóm bị bỏ qua trở về `[]`; frontend giữ các nhóm đã lưu khi gửi form đầy đủ.

Payload PUT doanh nghiệp — bắt buộc `name`:

```json
{
  "name": "UniJob Demo",
  "industry": "Công nghệ thông tin",
  "size": "11-50",
  "address": "Hà Nội",
  "website": "https://example.com",
  "description": "Tuyển sinh viên và thực tập sinh."
}
```

Giới hạn chính: năm tốt nghiệp 2000–2100 hoặc `null`; tối đa 20 kỹ năng × 50 ký tự; URL chỉ nhận HTTP/HTTPS hoặc chuỗi rỗng. Quy mô: `""`, `1-10`, `11-50`, `51-200`, `201-500`, `500+`. Trường `location` của sinh viên còn được API hỗ trợ để tương thích dữ liệu cũ.

## Kiểm thử Thunder Client

Tạo environment `baseUrl = http://localhost:5000/api`, `studentToken`, `employerToken`. Đăng nhập hai role để lấy token theo [auth-users.md](./auth-users.md). Thêm Bearer token tương ứng và `Content-Type: application/json` khi gửi body.

| Ca test | Thao tác | Kết quả mong đợi |
| --- | --- | --- |
| Tài khoản hiện tại | GET `{{baseUrl}}/users/me` | `200`; đúng ID/role, không có `passwordHash` |
| Cập nhật liên hệ | PATCH `/users/me` với `{"name":"Nguyễn An","phone":"0912345678"}`, GET lại | `200`; tên/số điện thoại cập nhật |
| Hồ sơ mới | GET hồ sơ bằng tài khoản mới đúng role | `200 { "profile": null }` |
| Lưu sinh viên | PUT `/users/me/student-profile` bằng payload mẫu, GET lại | `200`; dữ liệu lưu đúng |
| Lưu doanh nghiệp | PUT `/users/me/company-profile` bằng payload mẫu, GET lại | `200`; dữ liệu lưu đúng |
| Sửa từng mục | PATCH hồ sơ sinh viên với `{"skills":["React","SQL"]}`, GET lại | Chỉ đổi kỹ năng, giữ học vấn/bio/portfolio |
| Payload rỗng/thiếu trường | PATCH `{}`; PUT sinh viên thiếu trường/ngành hoặc công ty thiếu tên | `400` |
| Dữ liệu sai | Năm ngoài giới hạn, hơn 20 kỹ năng, URL `javascript:`, thêm `user`/`role`/`email` | `400` |
| Nhóm hồ sơ bổ sung | PATCH từng nhóm ngôn ngữ/chứng chỉ/việc làm/trải nghiệm, GET lại | Dữ liệu lưu đúng; các nhóm khác và kỹ năng cũ không đổi |
| Dữ liệu nhóm sai | Trùng ngôn ngữ, sai mức độ, vượt số lượng, URL sai, ngày kết thúc trước bắt đầu | `400` |
| Xóa mục trong nhóm | PATCH mảng còn lại hoặc `[]` | Chỉ xóa mục/nhóm tương ứng, giữ học vấn và thông tin khác |
| Sai role | Student gọi company-profile; employer gọi student-profile | `403` |
| Thiếu/sai token | Không gửi Bearer hoặc gửi token `abc` | `401` |
| Cô lập tài khoản | Dùng token sinh viên thứ hai để GET hồ sơ | Chỉ thấy hồ sơ tài khoản thứ hai |
| Xóa hồ sơ | DELETE hồ sơ đúng role, sau đó GET hồ sơ và GET `/users/me` | `204`; hồ sơ `null`, tài khoản còn đăng nhập |
| Lưu/xóa ảnh | PUT avatar bằng Data URL hợp lệ từ UI; DELETE; GET `/users/me` | `200`; ảnh lưu đúng rồi trở về chuỗi rỗng |
| Ảnh không hợp lệ | Sai loại/kích thước/JPEG hoặc thêm trường khác; JSON vượt 280 KB | `400`; vượt giới hạn body trả `413` |

Các request trong bảng dùng cùng `{{baseUrl}}`. Đây là checklist nghiệm thu; không phải báo cáo đã chạy trên MongoDB của nhóm.

### Việc còn cần ở nhánh TV2/TV3

- **TV2:** tích hợp bản `fix/jobs-complete`; dùng Axios chung, JWT và `req.user.id`, bỏ ID tạm. Dashboard đọc `/api/jobs/employer/me`; đồng bộ enum ngành nghề và tên file `Job.js` theo đúng chữ hoa/thường.
- **TV2:** `companyProfile.name/address` có thể dùng để điền trước `companyName/location`; hiện chưa tự đồng bộ. `industry` của công ty và `category` của job là hai trường độc lập.
- **TV3:** hoàn thiện Applications, upload CV, nộp/rút đơn, duyệt ứng viên và thống kê; chặn nộp trùng, kiểm tra owner của job trước khi trả hồ sơ ứng viên. Bản local hiện còn trang mẫu/API `501`.
- **Điều hướng:** Việc làm đã ứng tuyển dùng route `/student/applications`; nộp CV thuộc luồng ứng tuyển của TV3, không tách mục sidebar riêng. Duyệt ứng viên là mục chờ, TV3 tự gắn trang/route/API khi hoàn thành; TV1 giữ nguyên code nghiệp vụ.
- **Sau tích hợp:** kiểm tra lại với hai tài khoản employer và hai tài khoản student để xác nhận phân quyền, quyền sở hữu và dữ liệu lưu trong MongoDB.
