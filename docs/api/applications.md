# API Ứng tuyển

Tất cả endpoint bên dưới dùng tiền tố `/api`. Các API yêu cầu đăng nhập gửi `Authorization: Bearer <accessToken>`.

| Method | Endpoint | Quyền | Request | Mục đích |
|---|---|---|---|---|
| `POST` | `/applications` | Student | `multipart/form-data`: `jobId`, `cv` (PDF/DOC/DOCX, tối đa 5 MB), `coverLetter` (tùy chọn, tối đa 3000 ký tự) | Nộp hồ sơ; trạng thái ban đầu `pending` |
| `GET` | `/applications/me` | Student | — | Danh sách đơn của sinh viên đang đăng nhập |
| `DELETE` | `/applications/:id` | Student | — | Rút đơn khi trạng thái còn `pending` |
| `GET` | `/jobs/:jobId/applications` | Employer sở hữu tin | — | Xem hồ sơ ứng viên của tin tuyển dụng |
| `PATCH` | `/applications/:id/status` | Employer sở hữu tin | `{ "status": "reviewing" }` hoặc `{ "status": "accepted" }` / `{ "status": "rejected" }` | Chuyển `pending → reviewing → accepted/rejected` |

## Quy tắc upload

CV được kiểm tra phần mở rộng và chữ ký file PDF/DOC/DOCX, giới hạn cứng 5 MB, đặt tên lưu trữ ngẫu nhiên trong `server/uploads/` và phục vụ qua `/uploads/<tên-ngẫu-nhiên>`. Không gửi đường dẫn lưu trữ trong request. Thư giới thiệu tối đa 3000 ký tự. Một sinh viên chỉ có thể có một đơn cho mỗi tin tuyển dụng; chỉ có thể rút đơn đang chờ duyệt. API ứng viên kiểm tra quyền sở hữu tin trước khi trả dữ liệu.

`POST /applications` yêu cầu multipart field tên `cv`, `jobId` là Mongo ObjectId; response thành công `201 { success: true, data: application }`. Trạng thái đơn hợp lệ: `pending`, `reviewing`, `accepted`, `rejected`.
