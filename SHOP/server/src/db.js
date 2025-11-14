// Import module mysql2/promise để làm việc với MySQL bằng Promise (hỗ trợ async/await)
const mysql = require("mysql2/promise");
// Import và cấu hình dotenv để tải các biến môi trường từ file .env
require("dotenv").config();

/**
 * Cấu hình kết nối MySQL.
 * Các giá trị được lấy từ biến môi trường (file .env) hoặc sử dụng giá trị mặc định.
 */
const dbConfig = {
  host: process.env.DB_HOST || "localhost", // Địa chỉ host của MySQL server
  port: process.env.DB_PORT || 3306,       // Cổng kết nối MySQL
  user: process.env.DB_USER || "root",       // Tên người dùng MySQL
  password: process.env.DB_PASS || "",       // Mật khẩu người dùng MySQL
  database: process.env.DB_NAME || "news_btl", // Tên cơ sở dữ liệu để kết nối
  waitForConnections: true,                // Chờ đợi nếu tất cả các kết nối đều đang được sử dụng
  connectionLimit: 10,                     // Số lượng kết nối tối đa trong pool
  queueLimit: 0,                           // Không giới hạn số lượng yêu cầu trong hàng đợi
  enableKeepAlive: true,                   // Bật tính năng keep-alive cho kết nối
  keepAliveInitialDelay: 0,                // Độ trễ ban đầu cho keep-alive (ms)
};

// Tạo một pool kết nối MySQL để quản lý và tái sử dụng các kết nối cơ sở dữ liệu hiệu quả
const pool = mysql.createPool(dbConfig);

/**
 * Kiểm tra kết nối cơ sở dữ liệu khi ứng dụng khởi động.
 * Sử dụng pool.getConnection() để lấy một kết nối và kiểm tra.
 */
pool
  .getConnection()
  .then((connection) => {
    console.log("✅ Kết nối MySQL thành công!");
    console.log(`📊 Database: ${dbConfig.database}`);
    console.log(`🔗 Host: ${dbConfig.host}`);
    connection.release(); // Giải phóng kết nối trở lại pool sau khi kiểm tra
  })
  .catch((err) => {
    console.error("❌ Lỗi kết nối MySQL:");
    console.error("   - Kiểm tra MySQL đã được cài đặt và đang chạy chưa");
    console.error("   - Kiểm tra file .env có đúng cấu hình không");
    console.error("   - Kiểm tra database đã được tạo chưa (chạy seed.sql)");
    console.error(`   - Chi tiết lỗi: ${err.message}`);
  });

/**
 * Xử lý sự kiện khi một kết nối mới được tạo trong pool.
 * Ghi log ID của kết nối để theo dõi.
 */
pool.on("connection", (connection) => {
  console.log(`🔌 Connection ${connection.threadId} được tạo`);
});

/**
 * Xử lý lỗi từ connection pool.
 * Ghi log lỗi và cảnh báo nếu kết nối bị đóng.
 */
pool.on("error", (err) => {
  console.error("❌ MySQL Pool Error:", err);
  if (err.code === "PROTOCOL_CONNECTION_LOST") {
    console.error("⚠️  Kết nối MySQL bị đóng. Đang thử kết nối lại...");
  }
});

// Xuất pool kết nối để có thể sử dụng trong các module khác của ứng dụng
module.exports = pool;