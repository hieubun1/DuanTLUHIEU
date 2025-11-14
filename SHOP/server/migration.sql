-- Đây là một script migration SQL.
-- Nó được sử dụng để cập nhật cấu trúc database bằng cách thêm bảng mới và sửa đổi bảng hiện có.
-- Chạy file này nếu database 'news_btl' đã tồn tại và bạn muốn áp dụng các thay đổi cấu trúc.

-- Chọn database để thực hiện các thao tác tiếp theo
USE news_btl;

-- Bắt đầu phần tạo bảng categories
-- Tạo bảng 'categories' nếu nó chưa tồn tại.
-- Bảng này lưu trữ thông tin về các danh mục sản phẩm hoặc bài viết.
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY, -- ID duy nhất cho mỗi danh mục, tự động tăng và là khóa chính
  name VARCHAR(255) NOT NULL,       -- Tên của danh mục, không được để trống
  slug VARCHAR(255) UNIQUE,         -- Slug của danh mục (đường dẫn thân thiện), phải là duy nhất
  description TEXT,                 -- Mô tả chi tiết về danh mục
  image VARCHAR(255),               -- Đường dẫn đến hình ảnh đại diện cho danh mục
  order_index INT DEFAULT 0,        -- Thứ tự hiển thị của danh mục, mặc định là 0
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- Thời gian tạo bản ghi, mặc định là thời gian hiện tại
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP -- Thời gian cập nhật bản ghi, tự động cập nhật khi có thay đổi
);

-- Bắt đầu phần cập nhật bảng products
-- Thêm cột 'category_id' vào bảng 'products' nếu nó chưa tồn tại.
-- Cột này sẽ liên kết sản phẩm với một danh mục cụ thể.
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS category_id INT AFTER image, -- Thêm cột category_id kiểu INT sau cột image
ADD CONSTRAINT fk_product_category 
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL; -- Thiết lập khóa ngoại liên kết với bảng categories, nếu danh mục bị xóa thì category_id sẽ được đặt là NULL

-- Bắt đầu phần chèn dữ liệu mặc định cho categories
-- Chèn các danh mục mặc định vào bảng 'categories' nếu chúng chưa tồn tại (sử dụng INSERT IGNORE).
INSERT IGNORE INTO categories (id, name, slug, description, order_index) VALUES
(1, 'Thuốc ho', 'thuoc-ho', 'Các sản phẩm hỗ trợ điều trị ho, long đờm, bổ phế', 1),
(2, 'Tiêu hóa', 'tieu-hoa', 'Sản phẩm hỗ trợ hệ tiêu hóa, điều trị các bệnh về đại tràng', 2),
(3, 'Tim mạch', 'tim-mach', 'Sản phẩm hỗ trợ tim mạch, hoạt huyết, thông mạch', 3),
(4, 'Hô hấp', 'ho-hap', 'Sản phẩm điều trị các bệnh về hô hấp, hen suyễn', 4);

-- Bắt đầu phần cập nhật category_id cho các sản phẩm hiện có
-- Cập nhật cột 'category_id' cho các sản phẩm đã có dựa trên giá trị cột 'category' (cũ) của chúng.
-- Điều này giúp di chuyển dữ liệu danh mục cũ sang cấu trúc khóa ngoại mới.
UPDATE products SET category_id = 1 WHERE category = 'Thuốc ho' OR category LIKE '%ho%';
UPDATE products SET category_id = 2 WHERE category = 'Tiêu hóa' OR category LIKE '%tiêu hóa%' OR category LIKE '%đại tràng%';
UPDATE products SET category_id = 3 WHERE category = 'Tim mạch' OR category LIKE '%tim%' OR category LIKE '%mạch%';
UPDATE products SET category_id = 4 WHERE category = 'Hô hấp' OR category LIKE '%hô hấp%' OR category LIKE '%hen%';

-- Xóa cột 'category' cũ sau khi đã di chuyển dữ liệu (tùy chọn).
-- Nếu bạn chắc chắn rằng tất cả dữ liệu đã được chuyển đổi thành công,
-- bạn có thể bỏ ghi chú dòng này để xóa cột cũ, giúp làm sạch schema database.
-- ALTER TABLE products DROP COLUMN IF EXISTS category;

