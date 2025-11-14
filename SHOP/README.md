# SHOP (Frontend + Backend)

Frontend:
- Vào d:\newsBTL\SHOP
- npm install
- npm run dev (vite)

Backend:
- Vào d:\newsBTL\SHOP\server
- npm install
- copy .env.example -> .env và chỉnh thông tin DB
- Tạo database `news_btl` và table `products (id, title, excerpt, image)` hoặc dùng dữ liệu fake
- npm run dev (yêu cầu nodemon) hoặc npm start

Kết nối:
- Frontend gọi API /api/... đến backend (nếu chạy backend ở port khác, cấu hình proxy hoặc đổi fetch URLs).
