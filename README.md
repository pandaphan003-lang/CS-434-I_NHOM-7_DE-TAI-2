<div align="center">

# 🍽️ TASTY HOUSE POS
### Hệ Thống Đặt Món QR Code & Quản Lý Nhà Hàng Realtime

![Tasty House POS](https://img.shields.io/badge/Project-Tasty%20House%20POS-0b1329?style=for-the-badge&logo=restaurant&logoColor=dfc9a5)
![React](https://img.shields.io/badge/Frontend-React%2018%20%7C%20Vite%205-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![NodeJS](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Prisma](https://img.shields.io/badge/ORM-Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![MySQL](https://img.shields.io/badge/Database-MySQL%208.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Socket.io](https://img.shields.io/badge/Realtime-Socket.io-010101?style=for-the-badge&logo=socketdotio&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

**Đồ án môn học:** Công Cụ & Phương Pháp Thiết Kế - Quản Lý Phần Mềm (`CS 434 I`)  
**Đơn vị:** Đại học Duy Tân — Khoa Công nghệ Phần mềm (SDA) — HK1 2026–2027  
**Giảng viên hướng dẫn:** *ThS. Nguyễn Trung Thuận*

</div>

---

## 📑 Mục lục

- [1. Giới thiệu tổng quan](#-1-giới-thiệu-tổng-quan)
- [2. Các phân hệ chức năng chính](#-2-các-phân-hệ-chức-năng-chính)
- [3. Công nghệ sử dụng](#-3-công-nghệ-sử-dụng)
- [4. Thiết kế cơ sở dữ liệu](#-4-thiết-kế-cơ-sở-dữ-liệu)
- [5. Hướng dẫn cài đặt & khởi chạy](#-5-hướng-dẫn-cài-đặt--khởi-chạy)
- [6. Tài khoản kiểm thử & Voucher mặc định](#-6-tài-khoản-kiểm-thử--voucher-mặc-định)
- [7. Cấu trúc thư mục dự án](#-7-cấu-trúc-thư-mục-dự-án)

---

## 📖 1. Giới thiệu tổng quan

**Tasty House POS** là hệ thống phần mềm hỗ trợ đặt món qua mã QR tại bàn và quản lý vận hành nhà hàng theo thời gian thực (*Realtime F&B Point-of-Sale System*).

Hệ thống giải quyết các bài toán vận hành phổ biến tại nhà hàng vừa và nhỏ:
- **Trải nghiệm thực khách:** Quét mã QR tại bàn gọi món trực tiếp không cần cài app; đặt bàn trước trực tuyến; gọi thêm món nhiều đợt và theo dõi tiến độ nấu nướng theo thời gian thực.
- **Đồng bộ Bếp & Thu ngân:** Màn hình Bếp (KDS) tiếp nhận đơn trong `< 2 giây` qua `Socket.io` kèm chuông cảnh báo; cập nhật trạng thái chế biến 4 bước và gạt tồn kho món tức thì.
- **Nghiệp vụ Thu ngân chuẩn xác:** Hỗ trợ xác nhận đơn đầu, gộp bàn, tách bill theo món, áp dụng mã voucher (`TASTY10`, `WELCOME20`, `VIP50K`, `COMBOFAMILY`), tính thuế VAT và xuất hóa đơn PDF.
- **Báo cáo kinh doanh:** Trực quan hóa doanh thu theo ngày/tháng/năm và top món bán chạy bằng biểu đồ `Recharts`.

---

## 🌟 2. Các phân hệ chức năng chính

<details>
<summary><b>📱 2.1. Phân hệ Khách hàng (Customer Mobile & Web)</b></summary>

- **Đặt bàn trước trực tuyến (`/`):** Khách đặt giữ chỗ online trên trang chủ (họ tên, SĐT, số khách, giờ đến, ghi chú). Dữ liệu được lưu vào CSDL và đồng bộ tới Thu ngân/Lễ tân.
- **Xem thực đơn qua mã QR (`/order?token=TBxx`):** Quét mã định danh riêng cho từng bàn; tự động tải thực đơn theo danh mục kèm hình ảnh và giá bán.
- **Giỏ hàng & Đặt món nhiều đợt:** Drawer trượt mượt mà; hỗ trợ tăng/giảm số lượng, ghi chú riêng từng món (ít cay, không đá...) và ghi chú chung.
- **Theo dõi tiến độ chế biến realtime:** Theo dõi món qua 4 trạng thái: `Chờ chế biến` ➔ `Đang nấu` ➔ `Nấu xong` ➔ `Đã lên món`.
- **Gọi phục vụ tại bàn:** Gửi yêu cầu nhanh (thêm đá, chén đũa, gọi tính tiền...) trực tiếp đến quầy Thu ngân.

</details>

<details>
<summary><b>🍳 2.2. Màn hình Nhà bếp — KDS (<code>/bep</code> hoặc <code>/kds</code>)</b></summary>

- **Tiếp nhận đơn tức thời:** Hiển thị đơn mới trong `< 2s` kèm âm thanh cảnh báo.
- **Quy trình 3 cột tiến độ:** Đơn mới (`PENDING`) ➔ Đang chế biến (`COOKING`) ➔ Đã hoàn thành (`READY` / `SERVED`).
- **Thao tác 1 chạm:** Nút chuyển trạng thái cho từng món hoặc nút *"Bắt đầu tất cả"* cho toàn phiếu.
- **Quản lý tồn kho trong ca:** Tab *"Tình trạng món"* cho phép đầu bếp gạt nhanh trạng thái Còn hàng / Tạm hết món (`isAvailable`), lập tức làm mờ món trên menu khách.

</details>

<details>
<summary><b>💰 2.3. Quầy Thu ngân — Cashier Dashboard (<code>/thu-ngan</code> hoặc <code>/cashier</code>)</b></summary>

- **Sơ đồ bàn trực quan theo màu:** Trống (Xanh lá), Có khách (Xanh dương), Chờ thanh toán (Cam), Đã đặt (Tím).
- **Xác nhận đơn đầu:** Tiếp nhận và phê duyệt đơn đầu tiên của bàn để chống đặt khống từ xa.
- **Gộp bàn (Merge Tables):** Chuyển toàn bộ đơn từ bàn nguồn sang bàn đích bằng `$transaction`, tự động cập nhật số bàn trên KDS Bếp.
- **Tách bill (Split Bill):** Tách các món đã nấu xong sang hóa đơn riêng để khách thanh toán riêng; bàn vẫn giữ trạng thái có khách cho tới khi toàn bộ bill được thanh toán.
- **Áp dụng Mã Khuyến Mãi (Voucher):** Kiểm tra điều kiện đơn tối thiểu và mức giảm tối đa tự động từ CSDL.
- **Thanh toán & Xuất hóa đơn PDF:** Hỗ trợ Tiền mặt, Chuyển khoản, VietQR; xuất hóa đơn chuẩn nhà hàng qua `jspdf` & `html2canvas`.

</details>

<details>
<summary><b>📊 2.4. Phân hệ Quản trị — Admin Portal (<code>/admin</code>)</b></summary>

- **Báo cáo & Thống kê (`/admin/dashboard`):** Biểu đồ doanh thu `Recharts` theo ngày/tháng/năm, thẻ KPI tài chính và Top món bán chạy nhất.
- **Quản lý Thực đơn & Danh mục (`/admin/menu`):** CRUD danh mục, món ăn, giá tiền, ảnh minh họa và cờ kinh doanh `isSelling`.
- **Quản lý Bàn & Sinh mã QR (`/admin/tables`):** Khởi tạo bàn, tự động sinh token QR bảo mật và tải ảnh mã QR dạng PNG để in dán tại bàn.
- **Quản lý Đặt bàn (`/admin/dat-ban`):** Tiếp nhận danh sách khách đặt bàn, duyệt, gán bàn và check-in.
- **Quản lý Khuyến mãi (`/admin/khuyen-mai`):** Thiết lập chương trình voucher chiết khấu theo `%` hoặc số tiền cố định.
- **Quản lý Nhân sự (`/admin/users`):** Phân quyền nhân viên (`ADMIN`, `CASHIER`, `KITCHEN`, `WAITER`), khóa/mở khóa tài khoản.

</details>

---

## 🛠️ 3. Công nghệ sử dụng

| Tầng kiến trúc | Công nghệ | Vai trò trong hệ thống |
|---|---|---|
| **Frontend** | React 18, Vite 5 | Xây dựng Single Page Application (SPA) tốc độ cao, giao diện Mobile-first |
| **UI & Styling** | Tailwind CSS v3, Lucide React | Giao diện hiện đại, Responsive trên Mobile, Tablet và Desktop |
| **Realtime** | Socket.io, Socket.io-client | Đồng bộ đơn hàng, gọi phục vụ, trạng thái món tức thời |
| **Biểu đồ & PDF** | Recharts, jsPDF, html2canvas | Biểu đồ thống kê doanh thu và xuất phiếu in hóa đơn PDF |
| **Backend** | Node.js, Express 4 | RESTful API và WebSocket Gateway |
| **Database & ORM** | MySQL 8.0, Prisma ORM 5 | Cơ sở dữ liệu quan hệ, thao tác an toàn qua `$transaction` |
| **Bảo mật** | JWT, bcryptjs | Xác thực người dùng, phân quyền RBAC, mã hóa mật khẩu |
| **QR Code** | qrcode.react | Hiển thị và xuất ảnh mã QR định danh theo bàn |

---

## 🗄️ 4. Thiết kế cơ sở dữ liệu

Hệ thống sử dụng **MySQL** với **12 bảng** được quản lý qua Prisma ORM (`backend/prisma/schema.prisma`):

```text
users ───────────┐
                 ├── orders ────────── order_details ────────── menu_items ──── categories
tables ──────────┘   │
  │                  ├── invoices
  │
  ├── reservations
  ├── support_requests
  ├── promotions
  ├── settings
  └── audit_logs
```

| Bảng | Mô tả chức năng |
|---|---|
| `users` | Tài khoản nhân sự (`ADMIN`, `CASHIER`, `KITCHEN`, `WAITER`) kèm cờ `isActive` |
| `tables` | Số bàn, khu vực, sức chứa, `qrToken` bảo mật và trạng thái bàn |
| `categories` | Danh mục thực đơn (Khai vị, Món chính, Đồ uống, Tráng miệng...) |
| `menu_items` | Món ăn, giá bán, ảnh, cờ `isSelling` (Admin) và `isAvailable` (Bếp) |
| `orders` | Đơn gọi món theo bàn và vòng đời (`PENDING` ➔ `COMPLETED` / `CANCELLED`) |
| `order_details` | Chi tiết từng món trong đơn, đơn giá, ghi chú và tiến độ 4 bước |
| `invoices` | Hóa đơn thanh toán, chiết khấu voucher, thuế VAT, phương thức thanh toán |
| `promotions` | Mã khuyến mãi (`code`, `type`, `value`, `minOrder`, `maxDiscount`, `usageLimit`) |
| `reservations` | Phiếu đặt bàn trước (`customerName`, `customerPhone`, `partySize`, `reservationTime`) |
| `support_requests` | Yêu cầu phục vụ tại bàn từ khách gửi về thu ngân |
| `settings` | Tham số cấu hình hệ thống (`vat_rate`, `discount_limit`...) |
| `audit_logs` | Nhật ký lưu vết các thao tác quan trọng |

---

## 🚀 5. Hướng dẫn cài đặt & khởi chạy

Làm theo đúng các bước dưới đây mỗi khi **clone hoặc tải lại dự án về máy mới**:

### 5.1. Yêu cầu môi trường
- **Node.js** `v18.x` trở lên (khuyến nghị `v20.x` hoặc `v22.x`)
- **MySQL Server** `8.0` (chạy ở cổng mặc định `3306`)

### 5.2. Tải dự án & cài đặt thư viện

> [!IMPORTANT]
> Thư mục gốc chỉ chứa script điều hướng, **không chứa `dependencies`**. Bạn phải cài thư viện cho cả **`backend`** và **`frontend`**.

```bash
# 1. Clone repository và đi vào thư mục dự án
git clone <url-repository-cua-ban>
cd CS-434-I_NHOM-7_DE-TAI-2

# 2. Cài đặt thư viện cho Backend và Frontend
npm --prefix backend install
npm --prefix frontend install
```

### 5.3. Tạo Database MySQL & cấu hình biến môi trường (`.env`)

1. Tạo một database trống trong MySQL (ví dụ tên `tasty_house_db`):
   ```sql
   CREATE DATABASE tasty_house_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

2. Tạo file **`backend/.env`** (có thể copy từ `backend/.env.example`):
   ```env
   PORT=5050
   NODE_ENV=development
   DATABASE_URL="mysql://root:MAT_KHAU_MYSQL_CUA_BAN@localhost:3306/tasty_house_db"
   JWT_SECRET="cs434_nhom_7_secret_key"
   JWT_EXPIRES_IN="1d"
   CLIENT_URL="http://localhost:5173"
   ```

3. Tạo file **`frontend/.env`** (có thể copy từ `frontend/.env.example`):
   ```env
   VITE_API_URL=/api
   VITE_SOCKET_URL=http://localhost:5050
   ```

> [!NOTE]
> `frontend/vite.config.js` đang proxy `/api` và `/socket.io` tới cổng **`5050`**, nên `PORT` trong `backend/.env` cần đặt là **`5050`** để Backend và Frontend kết nối khớp nhau.

### 5.4. Khởi tạo Prisma & nạp dữ liệu mẫu (Seed)

```bash
# 1. Sinh Prisma Client
npm --prefix backend run prisma:generate

# 2. Tạo các bảng trong MySQL theo schema
npm --prefix backend run prisma:migrate

# 3. Nạp dữ liệu mẫu (tài khoản, bàn, thực đơn, voucher...)
npm --prefix backend run prisma:seed
```

### 5.5. Khởi chạy dự án (Development)

Mở **2 cửa sổ terminal riêng biệt** tại thư mục gốc của dự án:

- **Terminal 1 — Chạy Backend:**
  ```bash
  npm run dev:backend
  ```
  Backend sẽ chạy tại: `http://localhost:5050` (Healthcheck: `http://localhost:5050/api/health`)

- **Terminal 2 — Chạy Frontend:**
  ```bash
  npm run dev:frontend
  ```
  Frontend sẽ chạy tại: `http://localhost:5173`

> [!TIP]
> **Các lệnh tiện ích khác tại thư mục gốc:**
> - Chạy unit/integration test Backend: `npm run test:backend`
> - Build production Frontend: `npm run build:frontend`

---

## 🔑 6. Tài khoản kiểm thử & Voucher mặc định

### Tài khoản nhân sự (Mật khẩu chung: `123456`)

| Vai trò | Tên đăng nhập | Mật khẩu | Quyền hạn & Chức năng truy cập |
|---|---|---|---|
| **Admin** | `admin` | `123456` | Toàn quyền: Thống kê doanh thu, Quản lý món, Bàn/QR, Nhân viên, Đặt bàn, Khuyến mãi |
| **Thu ngân** | `cashier` | `123456` | Sơ đồ bàn, xác nhận đơn, gộp bàn, tách bill, áp voucher, in bill PDF, quản lý đặt bàn |
| **Đầu bếp** | `kitchen` | `123456` | Màn hình KDS 3 cột, cập nhật tiến độ nấu 4 bước, bật/tắt tồn kho món trong ca |
| **Phục vụ** | `waiter` | `123456` | Xem sơ đồ bàn và tiếp nhận yêu cầu phục vụ từ khách |

### 🎟️ Mã Khuyến Mãi (Voucher) có sẵn sau khi Seed

| Mã Voucher | Ưu đãi | Điều kiện áp dụng |
|---|---|---|
| `TASTY10` | Giảm **10%** tổng hóa đơn | Tối đa `50.000đ` · Đơn tối thiểu `100.000đ` |
| `WELCOME20` | Giảm **20%** cho khách mới | Tối đa `100.000đ` · Đơn tối thiểu `200.000đ` |
| `VIP50K` | Giảm trực tiếp **50.000đ** | Đơn tối thiểu `300.000đ` |
| `COMBOFAMILY` | Giảm **15%** nhóm/gia đình | Tối đa `150.000đ` · Đơn tối thiểu `400.000đ` |

---

## 📁 7. Cấu trúc thư mục dự án

```text
CS-434-I_NHOM-7_DE-TAI-2/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma               # Định nghĩa 12 bảng CSDL MySQL
│   │   └── seed.js                     # Script tạo dữ liệu mẫu
│   ├── src/
│   │   ├── config/                     # Cấu hình Prisma, JWT, Socket.io
│   │   ├── middlewares/                # JWT Auth, Phân quyền RBAC, Error Handling
│   │   ├── modules/                    # Các module nghiệp vụ:
│   │   │   ├── auth/                   # Đăng nhập, xác thực nhân viên
│   │   │   ├── categories/             # Quản lý danh mục món
│   │   │   ├── menu/                   # Quản lý thực đơn & tồn kho
│   │   │   ├── orders/                 # Đặt món, cập nhật tiến độ KDS
│   │   │   ├── invoices/               # Gộp bàn, tách bill, áp voucher, xuất bill
│   │   │   ├── tables/                 # Quản lý bàn & sinh token QR
│   │   │   ├── reservations/           # Nghiệp vụ đặt bàn trước
│   │   │   ├── promotions/             # Nghiệp vụ voucher khuyến mãi
│   │   │   └── users/                  # Quản lý tài khoản nhân sự
│   │   ├── sockets/                    # Socket Gateway xử lý realtime
│   │   ├── app.js                      # Cấu hình Express app & routes
│   │   └── server.js                   # Entrypoint khởi tạo HTTP & Socket.io Server
│   ├── tests/                          # Bộ kiểm thử Jest & Supertest
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/                 # Navbar, Sidebar, Modals (Đặt bàn, Tách bill, Áp mã...)
│   │   ├── context/                    # SocketContext, AuthContext
│   │   ├── pages/                      # Các màn hình SPA (Home, Order QR, KDS, Cashier, Admin...)
│   │   └── services/                   # Axios API client & WebSocket listeners
│   ├── .env.example
│   ├── vite.config.js
│   └── package.json
├── package.json                        # Scripts điều hướng dev / test / build
└── README.md                           # Tài liệu hướng dẫn & tổng quan dự án
```

---

<div align="center">
<b>© 2026 Tasty House POS Team — Khoa Công nghệ Phần mềm (SDA), Đại học Duy Tân</b>
</div>
