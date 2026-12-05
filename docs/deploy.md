# Deploy UniJob: Vercel + Render + MongoDB Atlas

Frontend và backend dùng chung repository, triển khai thành hai dịch vụ riêng từ nhánh `deploy`.

- Website: [unijob-demo.vercel.app](https://unijob-demo.vercel.app).
- Backend: [unijob-api.onrender.com](https://unijob-api.onrender.com).
- Health check: [GET /api/health](https://unijob-api.onrender.com/api/health).

Bản `a022460` đã triển khai ngày 05/12/2026, đạt 17/17 kiểm tra online chỉ đọc về route SPA, asset, API health, CORS, truy cập không có token và chuyển hướng domain cũ. Các kiểm tra này chưa bao gồm toàn bộ luồng đăng nhập thành công, ghi dữ liệu và nộp CV. Commit, push và gộp pull request do trưởng nhóm quyết định.

## 1. Phạm vi bản hiện tại

- Auth, tài khoản, hồ sơ, avatar và quản lý việc làm đã có trên `main`.
- Main đã gộp TV3. API danh sách ứng tuyển và duyệt đơn đã có; nộp CV còn lỗi `500`, link/quyền truy cập CV và deadline còn cần TV3 xử lý. Bản demo chưa hoàn thiện luồng ứng tuyển.
- TV2 còn thiếu kiểm tra query tìm kiếm/phân trang: từ khóa `[` và `page=0` có thể trả `500`; `limit=0` làm metadata phân trang sai. Các tình huống này đã được tái hiện trên database test; cần TV2 xử lý.
- Ảnh đại diện lưu trong MongoDB. CV của TV3 hiện ghi vào `server/uploads` và có đường dẫn công khai; chỉ dùng CV giả để demo. Cần storage bền vững và kiểm soát truy cập trước khi dùng dữ liệu thật.

## 2. MongoDB Atlas

1. Tạo database user chỉ có quyền cần dùng trên database của UniJob.
2. Cho phép kết nối từ các outbound IP của dịch vụ Render trong Atlas Network Access.
3. Chuỗi kết nối cần ghi rõ database: `mongodb+srv://<user>:<password>@<cluster>/unijob?retryWrites=true&w=majority`.
4. Dùng mật khẩu database và `JWT_SECRET` mới khi deploy nếu giá trị cũ đã được chia sẻ công khai. Không đưa bí mật vào GitHub hoặc frontend.

Không chép `.env` vào Git. Nhập giá trị thật trong Environment Variables của hosting.

## 3. Backend trên Render

Có thể tạo **Blueprint** từ `render.yaml`, hoặc **New → Web Service** với các giá trị sau:

| Thiết lập | Giá trị |
| --- | --- |
| Repository | `huyvi864-BE/BTL-Web-Unijob` |
| Branch | `deploy` |
| Root Directory | `server` |
| Runtime | Node |
| Build Command | `npm ci` |
| Start Command | `npm start` |
| Health Check Path | `/api/health` |
| Auto Deploy | Off — triển khai thủ công sau khi đã kiểm tra bản gộp |

`npm start` chạy `node src/server.js`, không chạy trực tiếp `src/app.js`.

| Biến môi trường | Giá trị |
| --- | --- |
| `NODE_VERSION` | `24` |
| `NODE_ENV` | `production` |
| `MONGODB_URI` | Chuỗi Atlas chứa tên database UniJob |
| `JWT_SECRET` | Giá trị ngẫu nhiên mới, ít nhất 32 ký tự; Blueprint tự sinh |
| `CLIENT_ORIGIN` | `https://unijob-demo.vercel.app`, không thêm `/` cuối |
| `TRUST_PROXY_HOPS` | `1` cho một reverse proxy phía trước API; cần xác nhận theo môi trường thực tế |

Render cung cấp `PORT`; server đã lắng nghe `0.0.0.0`. Tên biến CORS của dự án là **`CLIENT_ORIGIN`**, không phải `CLIENT_URL`.

Nếu chưa biết domain frontend, tạo project Vercel để lấy domain, điền vào Render rồi hoàn tất deploy frontend. Sau khi có URL chính thức, cập nhật CORS và redeploy backend. Chỉ origin được cấu hình mới đọc được phản hồi API từ trình duyệt; CORS không thay thế JWT.

Mở `https://unijob-api.onrender.com/api/health`. Khi database kết nối, kết quả phải là HTTP `200`, `status: "ok"`, `database: "connected"`. Mất kết nối database trả `503`.

Rate limit dùng IP do Express xác định. Không đặt `trust proxy=true` hoặc tin mọi header do client gửi. Sau deploy, kiểm tra request đăng nhập từ hai mạng khác nhau để xác nhận giới hạn được tách theo IP; nếu có thêm proxy/CDN, cấu hình số hop phù hợp.

## 4. Frontend trên Vercel

Tạo **Add New → Project**, import cùng repository:

| Thiết lập | Giá trị |
| --- | --- |
| Production Branch | `deploy` |
| Root Directory | `client` |
| Framework Preset | Vite |
| Node.js Version | `24.x` |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Environment Variable | `VITE_API_URL=https://unijob-api.onrender.com/api` |

`VITE_API_URL` cần có `/api` và dùng HTTPS. Đây là URL công khai, không chứa mật khẩu. Không đưa `MONGODB_URI` hoặc `JWT_SECRET` vào biến có tiền tố `VITE_`.

`client/vercel.json` cấu hình SPA rewrite để mở trực tiếp/F5 các route như `/login`, `/student/profile`, `/employer/jobs` không bị Vercel trả 404. Thay biến `VITE_*` cần build/redeploy frontend vì Vite nhúng giá trị vào bundle lúc build.

Render Free có thể khởi động lại sau khi không có truy cập; request đầu có thể mất khoảng một phút. Bản production đặt timeout Axios 90 giây, bản dev giữ 10 giây; không tự gửi lại các request tạo/sửa dữ liệu. Trước buổi demo, mở health endpoint và đợi trạng thái database connected rồi thao tác.

## 5. Kiểm tra sau deploy

Dùng tài khoản và database demo/test riêng để chạy các request ghi.

1. Mở trang chủ và mở trực tiếp `/login`, `/register`; F5 không trả 404.
2. Đăng ký student và employer; đăng nhập và F5 vẫn khôi phục đúng user.
3. Lưu hồ sơ, tải lại trang, sửa và xóa hồ sơ; kiểm tra dữ liệu trong database test.
4. Lưu/xóa ảnh đại diện; thử truy cập route khác vai trò, mong đợi chặn truy cập.
5. Employer tạo/sửa/xóa tin của mình; tài khoản employer khác không sửa được tin đó.
6. Không có token → `401`; sai vai trò → `403`; vượt giới hạn auth → `429`.
7. DevTools Network: request dùng domain Render HTTPS, có `/api`, không gọi `localhost:5000`, không lỗi CORS hoặc mixed content.
8. `GET /api/applications/me` có thể trả danh sách; thao tác nộp CV vẫn lỗi `500`. Không đánh dấu luồng nộp/duyệt CV là đã pass.

Kết quả test local không thay thế kiểm tra online. Cần xác nhận CORS, IP proxy, domain thật và kết nối Atlas sau deploy.

## 6. Chuyển nguồn triển khai sang main

1. Commit/push thay đổi trên `deploy`, mở PR `deploy` → `main`; trưởng nhóm review và merge.
2. Đổi `branch` trong `render.yaml` sang `main` trong thay đổi được duyệt; nếu chưa đổi trong PR hiện tại, cập nhật bằng PR tiếp theo. Thay file này không tự đổi dịch vụ Render hiện đang được quản lý thủ công.
3. Trên Vercel, đổi Production Branch từ `deploy` sang `main`; trên Render, đổi Branch sang `main`, giữ Auto Deploy tắt nếu tiếp tục phát hành thủ công.
4. Triển khai lại hai dịch vụ từ commit đã duyệt trên `main`, rồi kiểm tra health, CORS, route SPA và các luồng nghiệp vụ chính.

Push lên `deploy` không tự gộp vào `main`. Trước khi đổi cấu hình trên hosting, bản đang chạy vẫn lấy nguồn từ `deploy`.

## 7. Khôi phục khi triển khai lỗi

Ghi lại commit đã deploy thành công. Nếu mất đăng nhập, lỗi CORS hoặc dữ liệu hồ sơ không đọc/lưu được, rollback về bản deploy trước bằng dashboard của từng dịch vụ và kiểm tra lại biến môi trường. Không reset/force-push `main`, không xóa database để sửa lỗi deploy.

## Tài liệu nền tảng

- [Vite SPA trên Vercel](https://vercel.com/docs/frameworks/frontend/vite#using-vite-to-make-spas).
- [Express trên Render](https://render.com/docs/deploy-node-express-app).
- [Cấu hình dịch vụ và PORT](https://render.com/docs/web-services).
- [Giới hạn Render Free](https://render.com/docs/free).
- [Rate limit sau reverse proxy](https://express-rate-limit.mintlify.app/guides/troubleshooting-proxy-issues).
