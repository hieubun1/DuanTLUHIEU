# Hướng dẫn Setup Project Đông Dược Phúc Hưng

## Yêu cầu
- Node.js (v16+)
- MySQL (v8+)
- npm hoặc yarn

## Cài đặt

### 1. Cài đặt Frontend
```bash
cd SHOP
npm install
```

### 2. Cài đặt Backend
```bash
cd SHOP/server
npm install
```

### 3. Setup Database
1. Tạo database MySQL:
```sql
CREATE DATABASE news_btl CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
```

2. Chạy file seed.sql để tạo tables và dữ liệu mẫu:
```bash
mysql -u root -p news_btl < server/seed.sql
```

Hoặc import file `server/seed.sql` vào MySQL bằng phpMyAdmin hoặc MySQL Workbench.

**Lưu ý:** Nếu database đã tồn tại và có dữ liệu cũ, chạy file `server/migration.sql` để cập nhật schema:
```bash
mysql -u root -p news_btl < server/migration.sql
```

### 4. Cấu hình Backend
Tạo file `.env` trong thư mục `server/`:
```
PORT=4000
DB_HOST=localhost
DB_USER=root
DB_PASS=your_password
DB_NAME=news_btl
```

### 5. Chạy ứng dụng

**Terminal 1 - Backend:**
```bash
cd SHOP/server
npm start
# hoặc npm run dev (nếu có nodemon)
```

**Terminal 2 - Frontend:**
```bash
cd SHOP
npm run dev
```

Frontend sẽ chạy tại: http://localhost:5173
Backend API sẽ chạy tại: http://localhost:4000

## API Endpoints

### Products (CRUD)
- `GET /api/products` - Lấy danh sách sản phẩm
- `GET /api/products?featured=true` - Lấy sản phẩm nổi bật
- `GET /api/products?category_id=1` - Lấy sản phẩm theo danh mục
- `GET /api/products/:id` - Lấy sản phẩm theo ID
- `GET /api/products/slug/:slug` - Lấy sản phẩm theo slug
- `POST /api/products` - Tạo sản phẩm mới
- `PUT /api/products/:id` - Cập nhật sản phẩm
- `DELETE /api/products/:id` - Xóa sản phẩm

### Categories (CRUD)
- `GET /api/categories` - Lấy danh sách danh mục
- `GET /api/categories/:id` - Lấy danh mục theo ID
- `GET /api/categories/slug/:slug` - Lấy danh mục theo slug
- `POST /api/categories` - Tạo danh mục mới
- `PUT /api/categories/:id` - Cập nhật danh mục
- `DELETE /api/categories/:id` - Xóa danh mục

### Other Endpoints
- `GET /api/news` - Lấy danh sách tin tức
- `GET /api/intro` - Lấy các section giới thiệu
- `GET /api/cam-nang` - Lấy cẩm nang sức khỏe
- `GET /api/bai-thuoc` - Lấy bài thuốc đông y
- `GET /api/duoc-lieu` - Lấy dược liệu quý
- `GET /api/dong-y-phat-phap` - Lấy bài viết Đông Y & Phật Pháp
- `GET /api/banners` - Lấy banners

## Trang Admin

Truy cập `/admin` để quản lý:
- **Danh mục sản phẩm**: Thêm, sửa, xóa danh mục
- **Sản phẩm**: Thêm, sửa, xóa sản phẩm, gán danh mục, đánh dấu nổi bật

## Cấu trúc Project

```
SHOP/
├── src/
│   ├── components/     # React components
│   ├── pages/          # Các trang
│   └── App.jsx         # Main app component
├── server/
│   ├── src/
│   │   ├── controllers/  # API controllers
│   │   ├── routes/       # API routes
│   │   ├── db.js         # Database connection
│   │   └── index.js      # Server entry point
│   └── seed.sql          # Database schema + seed data
└── package.json
```

## Ghi chú
- Đảm bảo MySQL đang chạy trước khi start backend
- Frontend sử dụng Vite proxy để kết nối với backend API
- Tất cả styling sử dụng Tailwind CSS

