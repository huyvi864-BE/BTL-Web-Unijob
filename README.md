# UniJob — Việc làm và thực tập cho sinh viên

UniJob là dự án web fullstack giúp sinh viên xây dựng hồ sơ, tìm việc làm và thực tập; đồng thời hỗ trợ doanh nghiệp giới thiệu thông tin và quản lý tin tuyển dụng. Dự án được thực hiện theo nhóm 3 thành viên, tách riêng frontend React và backend Express, sử dụng MongoDB để lưu dữ liệu.

Repository: [huyvi864-BE/BTL-Web-Unijob](https://github.com/huyvi864-BE/BTL-Web-Unijob).


## Mục lục

- [1. Chức năng và phân công](#1-chức-năng-và-phân-công)
- [2. Công nghệ và yêu cầu](#2-công-nghệ-và-yêu-cầu)
- [3. Cài đặt và chạy trên máy](#3-cài-đặt-và-chạy-trên-máy)
- [4. Cấu hình MongoDB và biến môi trường](#4-cấu-hình-mongodb-và-biến-môi-trường)
- [5. Cấu trúc dự án](#5-cấu-trúc-dự-án)
- [6. Các trang và phân quyền](#6-các-trang-và-phân-quyền)
- [7. API và dữ liệu](#7-api-và-dữ-liệu)
- [8. Kiểm tra bằng Thunder Client](#8-kiểm-tra-bằng-thunder-client)
- [9. Kiểm tra giao diện và bản build](#9-kiểm-tra-giao-diện-và-bản-build)
- [10. Deploy](#10-deploy)
- [11. Tài liệu](#11-tài-liệu)

## 1. Chức năng và phân công

| Thành viên        | Phụ trách                    | Phạm vi                                                                                                                                       |
| ----------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Vi Quang Huy (Trưởng nhóm) | Cấu hình, tài khoản và hồ sơ | Source chung, Git/GitHub, README, layout, đăng ký/đăng nhập, JWT, phân quyền, hồ sơ sinh viên/doanh nghiệp, ảnh đại diện; phối hợp triển khai |
| Hoàng Quang Nhật              | Việc làm và tìm kiếm         | Model và API jobs, danh sách/chi tiết việc làm, tìm kiếm/bộ lọc, thêm/sửa/xóa tin, quản lý tin theo nhà tuyển dụng                            |
| Vũ Hoàng Bách               | Ứng tuyển và thống kê        | Model/API applications, nộp CV, danh sách đã ứng tuyển, duyệt ứng viên, trạng thái đơn, chống nộp trùng và thống kê                           |

### Trạng thái chức năng trong source

| Nhóm               | Nội dung                                                                                               |
| ------------------ | ------------------------------------------------------------------------------------------------------ |
| Tài khoản          | Đăng ký hai vai trò; đăng nhập bằng email/mật khẩu; đăng xuất                                          |
| Xác thực           | Hash mật khẩu bcrypt, JWT, khôi phục phiên khi F5, bảo vệ trang và API tài khoản/hồ sơ theo vai trò    |
| Hồ sơ sinh viên    | Giới thiệu, học vấn, kỹ năng, ngôn ngữ, chứng chỉ, lịch sử làm việc, trải nghiệm và liên kết portfolio |
| Hồ sơ doanh nghiệp | Tên, lĩnh vực, quy mô, địa chỉ, website, giới thiệu và thông tin liên hệ                               |
| Ảnh đại diện       | Chọn ảnh, cắt, phóng to/thu nhỏ, xoay, lưu và xóa ảnh                                                  |
| Giao diện hồ sơ    | Sidebar thu gọn, account menu, breadcrumb, chỉnh sửa theo từng mục và xem hồ sơ chi tiết               |
| Việc làm           | Danh sách, chi tiết, tìm kiếm, phân trang và quản lý tin                                               |
| Ứng tuyển          | Nộp CV, quản lý đơn, duyệt ứng viên và thống kê                                                        |

## 2. Công nghệ và yêu cầu

| Thành phần                   | Công nghệ                                       |
| ---------------------------- | ----------------------------------------------- |
| Môi trường chạy              | Node.js 24, npm                                 |
| Frontend                     | React 19, Vite 8, React Router 8                |
| Giao diện                    | Tailwind CSS 4, Lucide React, React Icons       |
| Form và thông báo            | React Hook Form, Sonner                         |
| Trạng thái và HTTP           | React Context, Zustand 5, Axios                 |
| Backend                      | Express 5, JavaScript ES Modules                |
| Cơ sở dữ liệu                | MongoDB, Mongoose 9                             |
| Xác thực và kiểm tra dữ liệu | bcrypt, jwt, Zod, express-rate-limit |
| Kiểm tra code frontend       | Oxlint                                          |

Phiên bản dependency cụ thể nằm trong `client/package.json`, `server/package.json` và các file `package-lock.json` tương ứng. Dùng `npm ci` để cài theo lockfile của nhóm.

Cần chuẩn bị Git, Node.js 24, VS Code và MongoDB Atlas hoặc MongoDB chạy cục bộ. Thunder Client dùng để kiểm tra API trong VS Code.

Kiểm tra môi trường trong terminal:

```powershell
node --version
npm.cmd --version
git --version
```

Các lệnh bên dưới dành cho PowerShell trên Windows. Trên macOS/Linux, dùng `npm` thay `npm.cmd` và lệnh sao chép file tương ứng.

## 3. Cài đặt và chạy trên máy

### 3.1. Lấy source

Nếu chưa có repository trên máy:

```powershell
git clone https://github.com/huyvi864-BE/BTL-Web-Unijob.git
cd BTL-Web-Unijob
code .
```

Nếu đã có source, mở thư mục hiện tại trong VS Code và kiểm tra `git status` trước khi cập nhật. Không clone đè hoặc xóa các thay đổi đang làm.

### 3.2. Cài dependency và tạo file cấu hình

Chạy từ thư mục gốc `BTL-Web-Unijob`:

```powershell
npm.cmd --prefix server ci
npm.cmd --prefix client ci

if (-not (Test-Path server/.env)) {
    Copy-Item server/.env.example server/.env
}
if (-not (Test-Path client/.env)) {
    Copy-Item client/.env.example client/.env
}
```

Mở `server/.env`, điền `MONGODB_URI` và `JWT_SECRET` theo mục 4. File mẫu để trống hai giá trị này; chỉ sao chép file mẫu chưa đủ để backend chạy.

Repository có hai package riêng. Không chạy `npm ci` trực tiếp ở thư mục gốc mà không chỉ định `--prefix`, vì thư mục gốc không có bộ `package.json`/`package-lock.json` chung.

### 3.3. Chạy backend — terminal thứ nhất

Mở terminal mới tại thư mục gốc:

```powershell
cd server
npm.cmd run dev
```

Backend đọc `server/.env`, kết nối MongoDB, khởi tạo index của tài khoản/hồ sơ rồi mới lắng nghe tại `http://localhost:5000`. Khi sửa file, Node tự khởi động lại nhờ `--watch`.

### 3.4. Chạy frontend — terminal thứ hai

Mở một terminal khác tại thư mục gốc:

```powershell
cd client
npm.cmd run dev
```

Truy cập `http://localhost:5173`. Giữ cả hai terminal chạy; dừng bằng `Ctrl+C`.

Kiểm tra backend bằng Thunder Client với `GET http://localhost:5000/api/health`. Khi hoạt động bình thường, response là:

```json
{
  "status": "ok",
  "database": "connected"
}
```

Không có tài khoản demo được tạo tự động. Đăng ký tài khoản sinh viên và nhà tuyển dụng để kiểm tra từng luồng.

## 4. Cấu hình MongoDB và biến môi trường

### 4.1. Tạo kết nối MongoDB Atlas

Được triển khai trong nhóm đến từng thành viên.

### 4.2. Backend — `server/.env`

```dotenv
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
MONGODB_URI=mongodb+srv://<db_user>:<db_password>@<cluster-host>/unijob?retryWrites=true&w=majority
JWT_SECRET=<chuoi-ngau-nhien-it-nhat-32-ky-tu>
```

| Biến            | Ý nghĩa                                                                                     |
| --------------- | ------------------------------------------------------------------------------------------- |
| `PORT`          | Cổng backend; mặc định `5000`                                                               |
| `CLIENT_ORIGIN` | Origin frontend được CORS cho phép; phải khớp giao thức, host và cổng, không thêm đường dẫn |
| `MONGODB_URI`   | Connection string có tên database; bắt buộc                                                 |
| `JWT_SECRET`    | Khóa ký/xác minh JWT, tối thiểu 32 ký tự; bắt buộc                                          |

Tạo khóa ngẫu nhiên bằng terminal rồi tự điền vào `server/.env`:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Thay đổi `JWT_SECRET` làm token đã cấp bằng khóa cũ không còn hợp lệ. Không dùng nguyên chuỗi minh họa trong README làm khóa.

### 4.3. Frontend — `client/.env`

```dotenv
VITE_API_URL=http://localhost:5000/api
```

không đặt `MONGODB_URI`, mật khẩu database hay `JWT_SECRET` trong file cấu hình frontend. Khởi động lại Vite sau khi sửa `.env`; khi triển khai cần build lại.

### 4.4. Chia sẻ cấu hình trong nhóm

- Commit `.env.example` để mọi người biết các biến cần tạo.
- Mỗi người tự tạo `client/.env` và `server/.env` trên máy; chia sẻ thông tin kết nối cần thiết qua kênh riêng.
- `.gitignore` loại bỏ `.env`, `node_modules`, bản build và log. Vẫn commit hai file `package-lock.json`.
- Kiểm tra trước khi commit:

```powershell
git check-ignore client/.env server/.env
git ls-files -- client/.env server/.env
```

Lệnh đầu cần hiển thị hai file bị bỏ qua; lệnh thứ hai cần không có kết quả. `.gitignore` không tự gỡ một file đã được Git theo dõi trước đó.

## 5. Cấu trúc dự án

Sơ đồ dưới đây thể hiện các thư mục và file chính:

```text
BTL-Web-Unijob/
├── .gitignore
├── README.md
├── docs/
│   └── api/
│       ├── auth-users.md
│       └── profiles.md
├── server/
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── src/
│       ├── app.js                  # CORS, JSON parser, mount routes, xử lý lỗi
│       ├── server.js               # Đọc env, kết nối DB, khởi động server
│       ├── config/db.js
│       ├── controllers/            # Auth, tài khoản, hồ sơ, avatar, việc làm
│       ├── middlewares/            # JWT, vai trò, lỗi tập trung
│       ├── models/                 # User, StudentProfile, Job
│       ├── routes/                 # auth, users, jobs, applications
│       └── validators/             # Zod và kiểm tra dữ liệu nghiệp vụ
└── client/
    ├── .env.example
    ├── index.html
    ├── vite.config.js
    ├── package.json
    ├── package-lock.json
    └── src/
        ├── App.jsx                 # Khai báo route
        ├── main.jsx                # Điểm khởi tạo React
        ├── index.css               # Tailwind và style toàn cục
        ├── api/                    # axiosClient.js, userApi.js
        ├── assets/                 # Ảnh và tài nguyên giao diện
        ├── components/
        │   ├── auth/               # Form layout, carousel, ProtectedRoute
        │   ├── common/             # Avatar, Logo
        │   ├── home/               # Thành phần trang chủ
        │   ├── jobs/               # Thẻ việc làm, bộ lọc, form tin
        │   ├── layout/             # Sidebar, account menu, breadcrumb, layout
        │   └── profile/            # Dialog, input, ảnh và các nhóm form hồ sơ
        ├── constants/profile.js
        ├── context/                # AuthContext.jsx, useAuth.js
        ├── hooks/useProfile.js     # Tải, lưu, xóa dữ liệu hồ sơ
        ├── pages/
        │   ├── auth/
        │   ├── home/
        │   ├── jobs/
        │   ├── profile/ProfilePage.jsx
        │   └── applications/
        ├── store/jobStore.js
        └── utils/profile.js
```

Frontend dùng Tailwind; các nhóm class tái sử dụng được gom trong `styles.js` của từng nhóm component. `ProfilePage` lắp ghép giao diện; logic dữ liệu nằm trong `useProfile`, các form/modal nằm trong `components/profile`.

## 6. Các trang và phân quyền

| Đường dẫn                          | Nội dung                             | Truy cập                                                |
| ---------------------------------- | ------------------------------------ | ------------------------------------------------------- |
| `/`                                | Trang chủ / tìm việc                 | Công khai; giao diện thay đổi theo trạng thái đăng nhập |
| `/login`                           | Đăng nhập                            | Công khai                                               |
| `/register`                        | Đăng ký                              | Công khai                                               |
| `/jobs/:id`                        | Chi tiết việc làm                    | Công khai                                               |
| `/student/profile`                 | Hồ sơ sinh viên                      | `student`                                               |
| `/student/applications`            | Việc làm đã ứng tuyển — trang khung  | `student`                                               |
| `/employer/profile`                | Hồ sơ doanh nghiệp                   | `employer`                                              |
| `/employer/jobs`                   | Quản lý tin tuyển dụng               | `employer`                                              |
| `/employer/jobs/:jobId/applicants` | Duyệt ứng viên của tin — trang khung | `employer`                                              |


## 7. API và dữ liệu

Base URL cục bộ: `http://localhost:5000/api`.

### 7.1. Auth, tài khoản và hồ sơ

| Method                     | Endpoint                    | Quyền / kết quả chính                            |
| -------------------------- | --------------------------- | ------------------------------------------------ |
| GET                        | `/health`                   | Công khai; trạng thái server/database            |
| POST                       | `/auth/register`            | Công khai; tạo tài khoản, trả `{ user }`         |
| POST                       | `/auth/login`               | Công khai; trả `{ user, accessToken }`           |
| GET                        | `/users/me`                 | Đã đăng nhập; tài khoản hiện tại                 |
| PATCH                      | `/users/me`                 | Đã đăng nhập; sửa `name`, `phone`                |
| PUT / DELETE               | `/users/me/avatar`          | Đã đăng nhập; lưu/xóa ảnh đại diện               |
| GET / PUT / PATCH / DELETE | `/users/me/student-profile` | `student`; đọc/tạo hoặc thay/cập nhật/xóa hồ sơ  |
| GET / PUT / PATCH / DELETE | `/users/me/company-profile` | `employer`; đọc/tạo hoặc thay/cập nhật/xóa hồ sơ |

- Mật khẩu tối thiểu 8 ký tự, tối đa 72 byte UTF-8; được hash bằng bcrypt trước khi lưu.
- JWT có thời hạn 1 giờ. Frontend lưu token trong `sessionStorage` với key `unijob.accessToken`, gửi qua header `Authorization: Bearer <accessToken>`, và gọi `/users/me` để khôi phục phiên khi F5.
- Đây là lưu phiên trong tab, không phải chức năng ghi nhớ đăng nhập lâu dài. Token hết hạn cần đăng nhập lại; chưa có cơ chế refresh token.
- Đăng ký thành công chuyển sang trang đăng nhập; API đăng ký không trả token. Đăng xuất hiện xóa phiên phía frontend, chưa có API thu hồi token riêng.
- Đăng nhập và đăng ký dùng chung giới hạn 30 request/15 phút theo IP.
- `PUT` thay toàn bộ hồ sơ; trường tùy chọn bỏ qua trở về mặc định. `PATCH` sửa từng trường. Xóa hồ sơ chi tiết không xóa tài khoản hoặc ảnh đại diện.
- Ảnh chọn từ máy hỗ trợ JPG/PNG/WebP tối đa 5 MB; giao diện xử lý thành JPEG 512 × 512, tối đa 200 KB trước khi gửi. Backend lưu Data URL trong tài khoản.

Chi tiết payload và các trường hồ sơ: [Auth API](docs/api/auth-users.md), [API hồ sơ](docs/api/profiles.md).

### 7.2. Việc làm và ứng tuyển

Các route jobs hiện có:

| Method | Endpoint            | Nội dung                         |
| ------ | ------------------- | -------------------------------- |
| GET    | `/jobs`             | Danh sách, bộ lọc và phân trang  |
| GET    | `/jobs/:id`         | Chi tiết tin                     |
| GET    | `/jobs/employer/me` | Danh sách tin của nhà tuyển dụng |
| POST   | `/jobs`             | Tạo tin                          |
| PUT    | `/jobs/:id`         | Cập nhật tin                     |
| DELETE | `/jobs/:id`         | Xóa tin                          |

Danh sách hỗ trợ `keyword`, `category`, `location`, `jobType`, `page`, `limit`; mặc định `page=1`, `limit=9`. Response danh sách dùng `{ success, data, pagination }`.


### 7.3. Dữ liệu và lỗi API

| Collection / nơi lưu     | Nội dung                                                                                                |
| ------------------------ | ------------------------------------------------------------------------------------------------------- |
| `users`                  | Tài khoản, hash mật khẩu, vai trò, liên hệ, ảnh đại diện; hồ sơ doanh nghiệp nằm trong `companyProfile` |
| `studentProfiles`        | Hồ sơ sinh viên, liên kết `user` đến `users._id`; mỗi tài khoản có một hồ sơ                            |
| `jobs`                   | Tin tuyển dụng, liên kết `employer` đến `users._id`                                                     |
| `applications` — dự kiến | Đơn ứng tuyển, liên kết sinh viên và tin tuyển dụng; chưa có model trong source hiện tại                |

MongoDB tạo collection/index theo model và các thao tác ghi; database mới có thể chưa hiển thị đầy đủ collection khi chưa có dữ liệu.

Auth và hồ sơ dùng lỗi dạng:

```json
{
  "error": {
    "code": "AUTH_REQUIRED",
    "message": "Bạn cần đăng nhập."
  }
}
```

Các mã HTTP cần chú ý: `400` dữ liệu sai, `401` thiếu/sai/hết hạn token, `403` sai quyền, `404` không tìm thấy, `409` trùng dữ liệu, `413` body quá lớn, `429` quá giới hạn, `500` lỗi server và `501` chức năng chưa triển khai. Một số response jobs hiện dùng `{ success, message }`; cần đọc đúng định dạng của từng phân hệ.

## 8. Kiểm tra bằng Thunder Client

### 8.1. Tạo environment

Trong Thunder Client, tạo environment với các biến:

| Biến            | Giá trị                                    |
| --------------- | ------------------------------------------ |
| `baseUrl`       | `http://localhost:5000/api`                |
| `studentToken`  | Token lấy sau khi đăng nhập sinh viên      |
| `employerToken` | Token lấy sau khi đăng nhập nhà tuyển dụng |

Với request có JSON body, chọn **Body → JSON** và dùng `Content-Type: application/json`. Các API cần đăng nhập phải thêm **Auth → Bearer**, chọn token đúng vai trò. Không gửi mật khẩu trong Query Params.

### 8.2. Đăng ký và đăng nhập

`POST {{baseUrl}}/auth/register`:

```json
{
  "name": "Nguyễn An",
  "email": "student.demo@example.com",
  "password": "UniJobDemo2026!",
  "role": "student"
}
```

Kết quả mong đợi: `201`, có `user` và không có mật khẩu/hash trong response. Đây là dữ liệu tự tạo để kiểm tra, không phải tài khoản có sẵn. Để tạo nhà tuyển dụng, dùng email khác và `role: "employer"`.

`POST {{baseUrl}}/auth/login`:

```json
{
  "email": "student.demo@example.com",
  "password": "UniJobDemo2026!"
}
```

Kết quả mong đợi: `200`, có `user` và `accessToken`. Sao chép `accessToken` vào biến token phù hợp, rồi gửi `GET {{baseUrl}}/users/me` để kiểm tra.

### 8.3. Các tình huống cần kiểm tra

| Tình huống                                              | Kết quả mong đợi                     |
| ------------------------------------------------------- | ------------------------------------ |
| Đăng ký lại email đã dùng                               | `409`                                |
| Đăng nhập sai mật khẩu                                  | `401`                                |
| Gửi thiếu trường hoặc gửi thêm trường ngoài schema auth | `400`                                |
| Gọi `/users/me` không có token hoặc token sai           | `401`                                |
| Dùng token sinh viên gọi company-profile hoặc ngược lại | `403`                                |
| GET hồ sơ bằng tài khoản mới chưa có hồ sơ              | `200`, `profile: null`               |
| Lưu/sửa hồ sơ, GET lại và F5 giao diện                  | Dữ liệu đã lưu vẫn còn               |
| Xóa hồ sơ chi tiết                                      | `204`; tài khoản vẫn đăng nhập được  |
| Lưu và xóa ảnh đại diện                                 | Ảnh đổi đúng ở hồ sơ và account menu |


## 9. Kiểm tra giao diện và bản build

Từ thư mục `client`:

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

`build` tạo `client/dist`; `preview` xem bản build cục bộ tại URL Vite in ra trong terminal. Nếu kiểm tra API qua preview, đặt `CLIENT_ORIGIN` khớp origin preview rồi khởi động lại backend; khi trở về dev cần đổi lại.

Trước khi mở pull request, kiểm tra:

- Đăng ký và đăng nhập được cả hai vai trò; sai dữ liệu có thông báo phù hợp.
- Đã đăng nhập rồi F5 vẫn khôi phục phiên; đăng xuất không mở được trang được bảo vệ.
- Đổi từ tài khoản A sang B không hiển thị hồ sơ hoặc tin của A.
- Nút bút mở đúng nhóm thông tin; hủy không lưu, lưu xong tải lại vẫn còn dữ liệu.
- Upload/cắt/xóa ảnh cập nhật đúng trên các vị trí hiển thị.
- Sidebar, account menu, breadcrumb, liên kết và bố cục hoạt động trên desktop và màn hình nhỏ.
- Các trang công khai vẫn mở được khi việc khôi phục phiên gặp lỗi dịch vụ.
- Không có lỗi mới trong terminal hoặc Console; phân biệt chức năng đang phát triển với lỗi phát sinh.




## 10. Deploy

UniJob chạy theo mô hình **React trên Vercel → Express trên Render → MongoDB Atlas**. Hai dịch vụ hiện triển khai từ nhánh `deploy`.

### 10.1. Địa chỉ truy cập

- Website: [unijob-demo.vercel.app](https://unijob-demo.vercel.app).
- Backend: [unijob-api.onrender.com](https://unijob-api.onrender.com).
- Health check: [GET /api/health](https://unijob-api.onrender.com/api/health). Kết quả khi database hoạt động: HTTP `200`, `status: "ok"`, `database: "connected"`.

### 10.2. Cấu hình hosting

| Thiết lập | Vercel — frontend | Render — backend |
| --- | --- | --- |
| Nhánh triển khai | `deploy` | `deploy` |
| Root Directory | `client` | `server` |
| Node.js | `24.x` | `24` |
| Install / Build | `npm ci` → `npm run build` | `npm ci` |
| Output / Start | `dist` | `npm start` → `node src/server.js` |
| Cập nhật bản chạy | Theo Production Branch | Manual Deploy; Auto Deploy đang tắt |

`client/vercel.json` cấu hình Vite và SPA rewrite để truy cập trực tiếp/F5 các route frontend. `render.yaml` lưu cấu hình dịch vụ backend; `PORT` do Render cấp.

### 10.3. Biến môi trường

| Nơi khai báo | Biến | Giá trị |
| --- | --- | --- |
| Vercel | `VITE_API_URL` | `https://unijob-api.onrender.com/api` |
| Render | `CLIENT_ORIGIN` | `https://unijob-demo.vercel.app` |
| Render | `MONGODB_URI` | Chuỗi kết nối MongoDB Atlas |
| Render | `JWT_SECRET` | Giá trị ngẫu nhiên riêng cho môi trường deploy, ít nhất 32 ký tự |
| Render | `NODE_ENV` | `production` |
| Render | `NODE_VERSION` | `24` |
| Render | `TRUST_PROXY_HOPS` | `1` |

Khai báo giá trị thật trong Environment Variables của hosting. File `.env` trên máy giữ cấu hình `localhost` để chạy local; không commit `.env`, mật khẩu database hoặc JWT secret.

Khi đổi domain frontend, cập nhật `CLIENT_ORIGIN` trên Render rồi redeploy backend. Khi đổi `VITE_API_URL`, build/redeploy frontend để áp dụng giá trị mới.

### 10.4. Cập nhật và gộp vào main

1. Commit/push thay đổi lên `deploy`, mở pull request **`deploy` → `main`** và chờ trưởng nhóm review/merge.
2. Khi thống nhất dùng `main` làm nhánh phát hành, đổi Production Branch trên Vercel, Branch trên Render và `branch` trong `render.yaml` sang `main`.
3. Triển khai lại hai dịch vụ từ commit đã được duyệt; kiểm tra health, CORS, đăng nhập, hồ sơ và tin tuyển dụng.

Render Free có thời gian khởi động lại sau khi không có truy cập. Trước buổi demo, mở health check và đợi `database: "connected"`. Luồng nộp CV của TV3 còn cần hoàn thiện kiểm thử tích hợp.

Hướng dẫn cấu hình, kiểm tra và rollback: [Deploy Vercel và Render](docs/deploy.md).

## 11. Tài liệu

Tài liệu trong repository:

- [Auth, tài khoản và quy ước JWT](docs/api/auth-users.md).
- [Hồ sơ sinh viên/doanh nghiệp, avatar và tình huống Thunder Client](docs/api/profiles.md).
- [Dependency và script frontend](client/package.json).
- [Dependency và script backend](server/package.json).

Khi thay đổi route, schema, biến môi trường hoặc trạng thái chức năng, cập nhật README và tài liệu API trong cùng pull request để các thành viên chạy đúng phiên bản source.
