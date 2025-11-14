// Import module express để tạo và quản lý các route
const express = require("express");
// Tạo một đối tượng router mới từ express
const router = express.Router();
// Import controller xử lý logic cho các route Đông y & Phật pháp
const ctrl = require("../controllers/dong_y_phat_phap");

// Định nghĩa các tuyến đường (routes) cho 'Đông y & Phật pháp'

// GET /api/dong-y-phat-phap: Lấy tất cả các bài viết Đông y & Phật pháp
router.get("/", ctrl.getAll);
// GET /api/dong-y-phat-phap/:id: Lấy một bài viết Đông y & Phật pháp theo ID
router.get("/:id", ctrl.getById);
// GET /api/dong-y-phat-phap/slug/:slug: Lấy một bài viết Đông y & Phật pháp theo slug
router.get("/slug/:slug", ctrl.getBySlug);
// POST /api/dong-y-phat-phap: Tạo một bài viết Đông y & Phật pháp mới
router.post("/", ctrl.create);
// PUT /api/dong-y-phat-phap/:id: Cập nhật một bài viết Đông y & Phật pháp theo ID
router.put("/:id", ctrl.update);
// DELETE /api/dong-y-phat-phap/:id: Xóa một bài viết Đông y & Phật pháp theo ID
router.delete("/:id", ctrl.remove);

// Xuất router để có thể sử dụng trong file index.js chính
module.exports = router;
