# Unijob — Nền tảng Kết nối Việc làm Bán thời gian & Thực tập cho Sinh viên

**BTL-Web-Unijob** là ứng dụng Web Fullstack được thiết kế theo kiến trúc **Client–Server phân tách (Decoupled Architecture)**, hỗ trợ sinh viên tìm kiếm cơ hội thực tập, việc làm bán thời gian (part-time) và giúp doanh nghiệp quản lý quy trình tuyển dụng trực tuyến.

---

## 1. Kiến trúc Kỹ thuật & Công nghệ (Tech Stack)

- **Môi trường thực thi (Runtime Environment):** **Node.js 24 LTS**
- **Frontend (Single Page Application):** React (khởi tạo qua Vite), React Router (Client-side Routing), Tailwind CSS, Lucide React, React Hook Form & Sonner.
- **Quản lý Trạng thái (State Management) & Giao tiếp API:** React Context API (`AuthContext` quản lý phiên xác thực toàn cục), Zustand (`useJobStore`, `useApplicationStore` quản lý state nghiệp vụ) kết hợp Axios Interceptors.
- **Backend (RESTful API Server):** Node.js & Express.js, kiến trúc phân tầng `Routes -> Validators -> Controllers -> Models`, tích hợp Middleware xử lý lỗi tập trung (`errorMiddleware`).
- **Cơ sở dữ liệu (Database & ODM):** MongoDB Atlas & Mongoose (4 Collections liên kết qua khóa ngoại `ObjectId`).
- **Bảo mật & Triển khai (Security & Cloud Deployment):** Mã hóa mật khẩu một chiều bằng `bcrypt`, xác thực và phân quyền dựa trên vai trò (**RBAC — Role-Based Access Control**) thông qua **JWT (JSON Web Token)**; dự kiến triển khai trên **Vercel** (Frontend) và **Render** (Backend).

---

## 2. Hướng dẫn Khởi chạy Môi trường Cục bộ (Local Development)

Dự án sử dụng **Node.js 24 LTS** và lệnh `npm ci` để đảm bảo cài đặt chính xác phiên bản thư viện từ `package-lock.json` (Deterministic Installation).

Sau khi `git clone` kho mã nguồn về máy, hãy mở **hai cửa sổ Terminal (PowerShell)** tại thư mục gốc của dự án (`BTL-Web-Unijob`) và thực thi độc lập từng khối lệnh sau:

### Terminal 1: Khởi chạy Máy chủ Backend (`server`)

```powershell
Set-Location server
npm.cmd ci
if (-not (Test-Path -LiteralPath '.env')) {
  Copy-Item .env.example .env
}
```

**Trước khi chạy backend**, mở `server/.env` và điền:

- `MONGODB_URI`: chuỗi kết nối MongoDB thật của nhóm, trỏ đến database `unijob`.
- `JWT_SECRET`: khóa ngẫu nhiên dài tối thiểu 32 ký tự, dùng để ký JWT.
- `CLIENT_ORIGIN=http://localhost:5173` và `PORT=5000` cho môi trường cục bộ.

File `.env.example` để trống hai giá trị bắt buộc; chỉ sao chép file rồi chạy ngay sẽ khiến backend dừng.

Sau khi lưu `.env`, chạy trong Terminal đang ở thư mục `server`:

```powershell
npm.cmd run dev
```

### Terminal 2: Khởi chạy Giao diện Frontend (`client`)

```powershell
Set-Location client
npm.cmd ci
if (-not (Test-Path -LiteralPath '.env')) {
  Copy-Item .env.example .env
}
npm.cmd run dev
```

---

## 3. Địa chỉ Kiểm tra Hệ thống (Verification Endpoints)

Khi cả hai tiến trình Development Server đang hoạt động, hệ thống có thể được truy cập và kiểm thử tại các địa chỉ sau:

| Thành phần Hệ thống             | Địa chỉ Truy cập (URL)                                               | Mô tả Kỹ thuật                                                                               |
| :------------------------------ | :------------------------------------------------------------------- | :------------------------------------------------------------------------------------------- |
| **Ứng dụng Web (Frontend SPA)** | [http://localhost:5173](http://localhost:5173)                       | Giao diện người dùng React/Vite với 9 định tuyến màn hình (Routes)                           |
| **API Health Check**            | [http://localhost:5000/api/health](http://localhost:5000/api/health) | Endpoint giám sát trạng thái vận hành của Express Server và kết nối CSDL                     |
| **Auth Router**                 | `http://localhost:5000/api/auth`                                     | Đăng ký (`POST /register`) và đăng nhập, cấp JWT (`POST /login`)                             |
| **Users & Profiles Router**     | `http://localhost:5000/api/users`                                    | `GET/PATCH /me`, CRUD hồ sơ sinh viên và doanh nghiệp; xem [API hồ sơ](docs/api/profiles.md) |
| **Jobs Router**                 | `http://localhost:5000/api/jobs`                                     | Định tuyến CRUD tin tuyển dụng và truy vấn lọc công việc đa điều kiện                        |
| **Applications Router**         | `http://localhost:5000/api/applications`                             | Định tuyến nộp hồ sơ ứng tuyển, xét duyệt trạng thái và thống kê dữ liệu                     |

---

## 4. Phân công Nhiệm vụ theo Chức năng Dọc (Fullstack Feature Ownership)

Nhóm áp dụng mô hình phân công theo chiều dọc (**Giao diện UI $\rightarrow$ RESTful API $\rightarrow$ MongoDB Schema**), đảm bảo mỗi thành viên làm chủ trọn vẹn luồng dữ liệu và các thao tác CRUD trên nhánh chức năng của mình:

| Thành viên            | Chức năng Phụ trách                                 | Hạng mục Giao diện (Frontend)                                                                                                                                                                                                                                                                                                                                                                                                                | Hạng mục Hệ thống & CSDL (Backend & DevOps)                                                                                                                                                                                                                                                                                                                                   |
| :-------------------- | :-------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **TV1 (Trưởng nhóm)** | **Quản lý Người dùng, Phân quyền & Cấu hình Dự án** | - Kiến trúc Layout dùng chung (`AppLayout`, `Sidebar`, `Header`, `Footer`) và cấu hình định tuyến tổng (`App.jsx`)<br>- Xây dựng trang Đăng nhập (`LoginPage`) và Đăng ký (`RegisterPage`)<br>- Thiết lập `AuthContext` và `ProtectedRoute` để kiểm soát truy cập theo vai trò (`student` / `employer`)<br>- Giao diện quản lý Hồ sơ Sinh viên & Doanh nghiệp                                                                                | - Khởi tạo cấu trúc mã nguồn (Boilerplate), thiết lập quy chuẩn Git/GitHub và biên soạn tài liệu `README.md`<br>- Thiết kế Collection `Users` (kèm `StudentProfiles`), xây dựng REST API `/api/auth` và `/api/users`<br>- **Phần nâng cao:** Tích hợp mã hóa mật khẩu `bcrypt`, xác thực & phân quyền bằng `JWT`, phụ trách triển khai (Deploy) hệ thống lên Vercel và Render |
| **TV2**               | **Quản lý Tin tuyển dụng & Tìm kiếm**               | - Xây dựng Trang Chủ (`JobListPage`) hiển thị danh sách việc làm dạng thẻ (`JobCard`)<br>- Phát triển Trang Chi tiết việc làm (`JobDetailPage`)<br>- Xây dựng Dashboard Quản lý tin đăng (`EmployerJobDashboard` — Thêm/Sửa/Xóa tin dành cho Nhà tuyển dụng)<br>- Tích hợp thanh công cụ tìm kiếm và bộ lọc việc làm (`JobFilterBar`) kết hợp quản lý state qua Zustand (`useJobStore`)                                                      | - Thiết kế Collection `Jobs` liên kết khóa ngoại với Nhà tuyển dụng<br>- Xây dựng tầng kiểm tra tính hợp lệ của dữ liệu đầu vào (`jobValidator`)<br>- Phát triển REST API `/api/jobs` hỗ trợ đầy đủ các phương thức CRUD<br>- Xây dựng thuật toán truy vấn và lọc công việc động theo từ khóa, ngành nghề và địa điểm                                                         |
| **TV3**               | **Quản lý Ứng tuyển & Thống kê**                    | - Xây dựng luồng nghiệp vụ nộp hồ sơ ứng tuyển (CV) cho Sinh viên<br>- Phát triển trang "Việc làm đã ứng tuyển" (`StudentApplicationsPage`) giúp Sinh viên theo dõi kết quả và rút đơn<br>- Phát triển trang "Duyệt ứng viên" (`ApplicantReviewPage` — Thêm/Sửa/Xóa trạng thái đơn dành cho Nhà tuyển dụng)<br>- Tích hợp bảng thống kê trực quan (tổng số lượng đơn đã nhận, phân loại theo trạng thái) qua Zustand (`useApplicationStore`) | - Thiết kế Collection `Applications` liên kết giữa Sinh viên (`User`) và Tin tuyển dụng (`Job`)<br>- Phát triển REST API `/api/applications` đáp ứng đầy đủ các thao tác CRUD<br>- Xử lý ràng buộc toàn vẹn nghiệp vụ (Business Logic): Chặn một sinh viên nộp đơn trùng lặp 2 lần cho cùng một công việc<br>- Xây dựng API tổng hợp số liệu thống kê đơn ứng tuyển           |

---

## 5. Trạng thái Khởi tạo & Quy chuẩn Môi trường (Current Project Status)

- **Kiến trúc Khung (Scaffold & Routing):** Đã thiết lập **9 định tuyến giao diện** và **4 Router API** trên Backend (`/api/auth`, `/api/users`, `/api/jobs`, `/api/applications`). Đăng ký, đăng nhập, khôi phục phiên và quản lý hồ sơ sinh viên/doanh nghiệp đã có chức năng; các phần nghiệp vụ còn lại tiếp tục được hoàn thiện theo phân công.
- **Chuẩn phản hồi Endpoint chờ triển khai:** Các nhánh Router hoặc Controller đang trong quá trình phát triển được cấu hình trả về mã trạng thái chuẩn **HTTP `501 Not Implemented`** để phân biệt rõ với lỗi đường dẫn (`404 Not Found`) hoặc lỗi máy chủ (`500 Internal Server Error`).
- **Kết nối CSDL:** Backend chỉ bắt đầu lắng nghe sau khi cấu hình hợp lệ và kết nối MongoDB thành công. Nếu thiếu `MONGODB_URI`, `JWT_SECRET` ngắn hơn 32 ký tự hoặc kết nối thất bại, backend sẽ dừng. Sau khi khởi động, `/api/health` trả về `database: connected` khi CSDL đang kết nối.
- **Cô lập Biến Môi trường (Environment Isolation):** Kho lưu trữ Git chỉ lưu giữ tệp cấu hình mẫu `.env.example` nhằm bảo mật thông tin nhạy cảm. Các thông số thực tế (như `MONGODB_URI`, `JWT_SECRET`) được lưu trữ cục bộ trong tệp `.env` trên máy cá nhân của từng thành viên và đã được loại trừ khỏi lịch sử Git thông qua `.gitignore`.

## 6. Quy ước giao diện Tailwind

- `components/layout/AppLayout.jsx` ghép `Sidebar`, `Header`, vùng nội dung qua `Outlet` và `Footer`. Các trang jobs, hồ sơ và ứng tuyển dùng layout này; `/login`, `/register` dùng riêng `AuthLayout`. Menu trong sidebar đổi theo vai trò; breadcrumb trong header đổi theo URL. `AccountMenu` và `Breadcrumb` nằm trong `components/layout/`, ảnh đại diện dùng chung nằm tại `components/common/Avatar.jsx`.

- Dùng utility Tailwind trong JSX. Các nhóm utility dùng nhiều lần được gom vào bốn file: `components/auth/styles.js` (đăng nhập/đăng ký), `components/layout/layout.styles.js` (sidebar, menu tài khoản, breadcrumb, header và footer), `components/profile/styles.js` (bố cục, banner, cắt ảnh) và `components/profile/ui.js` (dialog, input, nút, gợi ý).
- `EditDialog.jsx` và `FormControls.jsx` sở hữu các thành phần dùng chung. Component con không lấy class từ trang `ProfilePage`. Các file utility xuất object chứa tên class đầy đủ; tránh ghép tên như `bg-${color}-500` để Tailwind nhận diện được khi build.
- Các marker ngắn như `ui-*`, `pf-*`, `ws-*` chỉ giới hạn selector con/trạng thái, không có stylesheet riêng. Khi đổi marker cần sửa cả các selector tham chiếu nó.
- `client/src/index.css` import Tailwind và giữ hai keyframe cho hiệu ứng ảnh đại diện/vòng xoay tải dữ liệu. Các giá trị động của carousel và cắt ảnh vẫn dùng inline style.
- `hooks/useProfile.js` xử lý tải/lưu/xóa, lỗi, tải lại và hủy request khi rời trang hoặc đổi tài khoản. `ProfilePage.jsx` điều phối modal, `ProfileLayout.jsx` hiển thị nội dung; các form nằm trong `components/profile/forms/`.
- Cấu hình trường, giới hạn kỹ năng và danh sách gợi ý nằm trong `constants/profile.js`; các hàm chuẩn hóa, kiểm tra và tìm gợi ý nằm trong `utils/profile.js`. Hai trang `StudentProfile.jsx`, `CompanyProfile.jsx` chọn vai trò, giữ nguyên URL.
- Sau khi sửa giao diện, chạy `npm.cmd run lint` và `npm.cmd run build` trong `client`; kiểm tra cả desktop và điện thoại.
