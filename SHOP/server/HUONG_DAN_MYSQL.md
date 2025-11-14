# Hướng dẫn kết nối MySQL cho dự án Đông Dược Phúc Hưng

## 📋 Mục lục
1. [Cài đặt MySQL](#1-cài-đặt-mysql)
2. [Tạo Database](#2-tạo-database)
3. [Cấu hình kết nối](#3-cấu-hình-kết-nối)
4. [Kiểm tra kết nối](#4-kiểm-tra-kết-nối)
5. [Xử lý lỗi thường gặp](#5-xử-lý-lỗi-thường-gặp)

---

## 1. Cài đặt MySQL

### Windows
1. Tải MySQL từ: https://dev.mysql.com/downloads/installer/
2. Chọn "MySQL Installer for Windows"
3. Cài đặt và nhớ mật khẩu root

### macOS
```bash
# Sử dụng Homebrew
brew install mysql
brew services start mysql
```

### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
sudo systemctl enable mysql
```

---

## 2. Tạo Database

### Bước 1: Đăng nhập MySQL
```bash
mysql -u root -p
```

### Bước 2: Tạo database
```sql
CREATE DATABASE news_btl CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
```

### Bước 3: Import schema và dữ liệu mẫu
```bash
# Từ thư mục SHOP/server
mysql -u root -p news_btl < seed.sql
```

Hoặc từ MySQL command line:
```sql
USE news_btl;
SOURCE seed.sql;
```

---

## 3. Cấu hình kết nối

### Bước 1: Tạo file .env
Tạo file `.env` trong thư mục `SHOP/server/` với nội dung:

```env
PORT=4000
DB_HOST=localhost
DB_USER=root
DB_PASS=your_password
DB_NAME=news_btl
```

**Lưu ý:** 
- Thay `your_password` bằng mật khẩu MySQL của bạn
- Nếu MySQL chạy trên port khác (mặc định 3306), không cần thay đổi trong file .env

### Bước 2: Kiểm tra file .env
Đảm bảo file `.env` nằm trong `SHOP/server/` và có cấu trúc đúng.

---

## 4. Kiểm tra kết nối

### Bước 1: Chạy server
```bash
cd SHOP/server
npm install
npm start
```

### Bước 2: Kiểm tra log
Nếu kết nối thành công, bạn sẽ thấy:
```
✅ Kết nối MySQL thành công!
📊 Database: news_btl
🔗 Host: localhost
Server running on 4000
```

### Bước 3: Test API
Mở trình duyệt và truy cập:
- http://localhost:4000/api/products
- http://localhost:4000/api/categories
- http://localhost:4000/api/news

---

## 5. Xử lý lỗi thường gặp

### Lỗi 1: "Access denied for user"
**Nguyên nhân:** Sai username hoặc password

**Giải pháp:**
1. Kiểm tra lại file `.env`
2. Đảm bảo MySQL user có quyền truy cập database
3. Tạo user mới nếu cần:
```sql
CREATE USER 'your_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON news_btl.* TO 'your_user'@'localhost';
FLUSH PRIVILEGES;
```

### Lỗi 2: "Unknown database 'news_btl'"
**Nguyên nhân:** Database chưa được tạo

**Giải pháp:**
```sql
CREATE DATABASE news_btl CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
mysql -u root -p news_btl < seed.sql
```

### Lỗi 3: "ECONNREFUSED"
**Nguyên nhân:** MySQL service chưa chạy

**Giải pháp:**
- **Windows:** Mở Services và start MySQL service
- **macOS:** `brew services start mysql`
- **Linux:** `sudo systemctl start mysql`

### Lỗi 4: "Can't connect to MySQL server on 'localhost'"
**Nguyên nhân:** MySQL đang chạy trên port khác hoặc host khác

**Giải pháp:**
1. Kiểm tra MySQL port (mặc định 3306)
2. Nếu dùng XAMPP/WAMP, kiểm tra port trong file config
3. Thử đổi `DB_HOST=127.0.0.1` thay vì `localhost`

### Lỗi 5: "Table doesn't exist"
**Nguyên nhân:** Chưa chạy file seed.sql

**Giải pháp:**
```bash
cd SHOP/server
mysql -u root -p news_btl < seed.sql
```

---

## 6. Sử dụng MySQL Workbench (Tùy chọn)

MySQL Workbench là công cụ GUI để quản lý database:

1. **Tải MySQL Workbench:** https://dev.mysql.com/downloads/workbench/
2. **Kết nối:**
   - Connection Name: Local MySQL
   - Hostname: localhost
   - Port: 3306
   - Username: root
   - Password: [mật khẩu của bạn]
3. **Import database:**
   - File → Run SQL Script
   - Chọn file `seed.sql`

---

## 7. Cấu trúc Database

### Các bảng chính:
- `categories` - Danh mục sản phẩm
- `products` - Sản phẩm (Thuốc Đông Y)
- `news` - Tin tức
- `intro_sections` - Các section giới thiệu
- `cam_nang` - Cẩm nang sức khỏe
- `bai_thuoc` - Bài thuốc đông y
- `duoc_lieu` - Dược liệu quý
- `dong_y_phat_phap` - Đông Y & Phật Pháp
- `banners` - Banners

### Xem cấu trúc chi tiết:
```sql
USE news_btl;
SHOW TABLES;
DESCRIBE products;
DESCRIBE categories;
```

---

## 8. Backup và Restore

### Backup database:
```bash
mysqldump -u root -p news_btl > backup.sql
```

### Restore database:
```bash
mysql -u root -p news_btl < backup.sql
```

---

## 9. Kết nối từ code

File `db.js` đã được cấu hình sẵn với connection pool:

```javascript
const db = require("../db");

// Sử dụng trong controller
const [rows] = await db.query("SELECT * FROM products");
```

### Ví dụ query:
```javascript
// SELECT
const [rows] = await db.query("SELECT * FROM products WHERE id = ?", [1]);

// INSERT
const [result] = await db.query(
  "INSERT INTO products (name, slug) VALUES (?, ?)",
  ["Tên sản phẩm", "ten-san-pham"]
);

// UPDATE
await db.query("UPDATE products SET name = ? WHERE id = ?", ["Tên mới", 1]);

// DELETE
await db.query("DELETE FROM products WHERE id = ?", [1]);
```

---

## 10. Liên hệ hỗ trợ

Nếu gặp vấn đề, kiểm tra:
1. ✅ MySQL đã được cài đặt và đang chạy
2. ✅ Database đã được tạo
3. ✅ File `.env` đã được cấu hình đúng
4. ✅ File `seed.sql` đã được import
5. ✅ Port 4000 không bị conflict

---

**Chúc bạn thành công! 🎉**

