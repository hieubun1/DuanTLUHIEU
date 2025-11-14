# 🚀 Hướng dẫn nhanh kết nối MySQL

## Bước 1: Cài đặt MySQL
- Windows: Tải từ https://dev.mysql.com/downloads/installer/
- macOS: `brew install mysql && brew services start mysql`
- Linux: `sudo apt install mysql-server && sudo systemctl start mysql`

## Bước 2: Tạo Database
```bash
mysql -u root -p
```
```sql
CREATE DATABASE news_btl CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
EXIT;
```

## Bước 3: Import dữ liệu
```bash
cd SHOP/server
mysql -u root -p news_btl < seed.sql
```

## Bước 4: Tạo file .env
Tạo file `.env` trong thư mục `SHOP/server/`:
```env
PORT=4000
DB_HOST=localhost
DB_USER=root
DB_PASS=your_password
DB_NAME=news_btl
```
**Lưu ý:** Thay `your_password` bằng mật khẩu MySQL của bạn!

## Bước 5: Cài đặt dependencies
```bash
cd SHOP/server
npm install
```

## Bước 6: Kiểm tra kết nối
```bash
npm run test-db
```

## Bước 7: Chạy server
```bash
npm start
```

Nếu thấy thông báo:
```
✅ Kết nối MySQL thành công!
📊 Database: news_btl
🔗 Host: localhost
Server running on 4000
```

Thì bạn đã thành công! 🎉

---

## ❓ Gặp lỗi?

Xem file **HUONG_DAN_MYSQL.md** để biết cách xử lý các lỗi thường gặp.

## 🔍 Test API
Sau khi server chạy, mở trình duyệt:
- http://localhost:4000/api/products
- http://localhost:4000/api/categories
- http://localhost:4000/api/news

