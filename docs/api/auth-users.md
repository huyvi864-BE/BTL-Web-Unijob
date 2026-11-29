# Auth API

Phân hệ Auth hỗ trợ hai role: `student` và `employer`.

| API | Request body | Response |
|---|---|---|
| `POST /api/auth/register` | `name`, `email`, `password`, `role` | `{ user }` |
| `POST /api/auth/login` | `email`, `password` | `{ user, accessToken }` |
| `GET /api/users/me` | Không có body; cần token | `{ user }` |
| `PATCH /api/users/me` | `name` và/hoặc `phone`; cần token | `{ user }` |
| `PUT /api/users/me/avatar` | `avatarUrl` là Data URL JPEG đã cắt; cần token | `{ user }` |
| `DELETE /api/users/me/avatar` | Không có body; cần token | `{ user }` |

`user` gồm `id`, `name`, `email`, `role`, `phone`, `avatarUrl` (chuỗi rỗng nếu chưa có ảnh). PATCH tài khoản chỉ nhận `name` và `phone`, không nhận `email`, `role` hay mật khẩu; ảnh được cập nhật qua API avatar riêng. Tên/số điện thoại và ảnh mới được cập nhật vào AuthContext ngay sau khi lưu thành công.

Xem [API hồ sơ sinh viên và doanh nghiệp](profiles.md) cho phần 3 của TV1.

API yêu cầu đăng nhập phải gửi header:

```http
Authorization: Bearer <accessToken>
```

Backend dùng `requireAuth` để xác thực token. Sau middleware, lấy ID tại `req.user.id` và role tại `req.user.role`. Các API dành cho nhà tuyển dụng gắn thêm `authorizeRoles('employer')` sau `requireAuth`.

Frontend dùng chung Axios tại `client/src/api/axiosClient.js` để tự gắn token và xử lý `401`. Token được lưu trong `sessionStorage` với key `unijob.accessToken`.

Các mã lỗi chính:

- `400`: Dữ liệu không hợp lệ.
- `401`: Sai thông tin đăng nhập hoặc token thiếu/sai/hết hạn.
- `403`: Không có quyền truy cập.
- `409`: Email hoặc dữ liệu bị trùng.
- `429`: Vượt giới hạn request.
