# 📖 Hướng dẫn cài đặt & sử dụng — TạpHóa Pro v4

## 🚀 Cài đặt nhanh

```bash
# 1. Vào thư mục dự án
cd taphoav4

# 2. Cài dependencies
npm install

# 3. Chạy môi trường phát triển
npm run dev
# → Mở trình duyệt tại http://localhost:5173

# 4. Build production
npm run build
```

---

## 🔐 Tài khoản demo

| Tên            | Vai trò       | PIN  |
|----------------|---------------|------|
| Triệu Văn Thể  | 👑 Chủ cửa hàng | 1234 |
| Nguyễn Quản Lý | 🧑‍💼 Quản lý   | 2222 |
| Trần Nhân Viên | 🧑‍🦱 Nhân viên  | 3333 |

---

## 📋 Phân quyền chi tiết

| Tính năng              | Chủ cửa hàng | Quản lý | Nhân viên |
|------------------------|:---:|:---:|:---:|
| Thêm sản phẩm          | ✅ | ✅ | ❌ |
| Sửa sản phẩm           | ✅ | ✅ | ❌ |
| Xóa sản phẩm           | ✅ | ❌ | ❌ |
| Nhập kho               | ✅ | ✅ | ✅ |
| Xem giá vốn            | ✅ | ✅ | ❌ |
| Sửa điểm khách hàng    | ✅ | ✅ | ❌ |
| Xóa khách hàng         | ✅ | ❌ | ❌ |
| Xem chi tiêu KH        | ✅ | ✅ | ❌ |
| Cấu hình tích điểm     | ✅ | ✅ | Chỉ xem |

---

## 🗂️ Các module chính

### 🛒 Bán hàng (POS)
- Quét mã vạch sản phẩm (nhập tay hoặc máy quét USB)
- Tìm & liên kết khách hàng qua mã QA hoặc SĐT
- Giảm giá: theo %, cố định, mã khuyến mãi, điểm tích lũy
- Ưu đãi hạng thành viên tự động (Đồng / Bạc / Vàng / Bạch Kim)
- In bill / thanh toán nhanh

### 📦 Sản phẩm
- Quản lý danh mục, giá bán, giá vốn, tồn kho
- Nhập kho nhanh
- Phân quyền xem/sửa/xóa theo vai trò

### 📱 Đơn Zalo
- Quản lý trạng thái đơn (Mới → Xác nhận → Chuẩn bị → Đã giao)
- Panel thanh toán tích hợp: liên kết KH bằng mã QA, áp ưu đãi
- Đồng bộ điểm khách hàng sau giao hàng

### 👥 Khách hàng
- Hệ thống hạng thành viên 4 cấp với điểm tích lũy
- Mã QA cá nhân kèm QR Code cho mỗi khách
- Cấu hình quy tắc tích điểm & ưu đãi theo hạng
- Lịch sử mua hàng, điều chỉnh điểm thủ công

### 🏷️ Khuyến mãi
- Tạo/sửa/xóa mã khuyến mãi theo thời gian thực
- Flash Sale với countdown đếm ngược live
- Thêm ảnh banner cho từng chương trình
- Gửi KM đến từng nhóm khách hàng (Zalo / SMS / App)
- Lịch sử chiến dịch đã gửi

### 📈 Báo cáo
- Doanh thu theo ngày/tuần/tháng với biểu đồ xu hướng
- Doanh số từng sản phẩm: tổng hợp theo tháng/quý/năm
- Lịch sử mua hàng từng khách hàng
- Tổng hợp hiệu quả chương trình khuyến mãi
- Thuế khoán TT40/2021 (VAT 1% + TNCN 0.5%)

---

## 🏗️ Cấu trúc thư mục

```
taphoav4/
├── src/
│   ├── App.jsx          # Toàn bộ ứng dụng (single-file architecture)
│   ├── main.jsx         # React entry point
│   └── index.css        # Tailwind CSS entry
├── public/
│   └── favicon.svg
├── docs/
│   └── HUONG_DAN.md     # File này
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## 🔧 Yêu cầu hệ thống
- Node.js ≥ 18
- npm ≥ 9 (hoặc yarn / pnpm)
- Trình duyệt hiện đại (Chrome / Edge / Firefox)

---

## 📝 Ghi chú kỹ thuật
- Framework: React 18 + Vite 5
- Styling: Tailwind CSS 3
- State: React useState/useEffect (không cần Redux)
- Lưu trữ: in-memory (dữ liệu reset khi reload — tích hợp localStorage nếu cần)
- QR Code: render bằng Canvas API thuần (không cần thư viện ngoài)
