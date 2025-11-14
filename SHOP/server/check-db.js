// Tải các biến môi trường từ file .env
require("dotenv").config();
// Import module mysql2/promise để kết nối và tương tác với MySQL
const mysql = require("mysql2/promise");

/**
 * Hàm bất đồng bộ để kiểm tra trạng thái của MySQL server và database mục tiêu.
 * Kết nối đến MySQL, liệt kê các database và kiểm tra sự tồn tại của database cần dùng.
 */
(async () => {
  try {
    console.log("🔍 Đang kiểm tra MySQL...\n");

    // Thiết lập kết nối đến MySQL server (không chỉ định database cụ thể ban đầu)
    const conn = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost", // Lấy host từ .env hoặc mặc định là localhost
      user: process.env.DB_USER || "root",       // Lấy user từ .env hoặc mặc định là root
      password: process.env.DB_PASS || "",       // Lấy password từ .env hoặc mặc định là rỗng
    });

    console.log("✅ Kết nối MySQL thành công!\n");

    // Lấy danh sách tất cả các database hiện có trên server MySQL
    const [dbs] = await conn.query("SHOW DATABASES");
    console.log("📊 Các database hiện có:");
    // In ra tên của từng database
    dbs.forEach((db) => console.log("   -", db.Database));

    // Xác định tên database mục tiêu từ biến môi trường hoặc mặc định
    const targetDb = process.env.DB_NAME || "news_btl";
    // Kiểm tra xem database mục tiêu có tồn tại trong danh sách các database không
    const dbExists = dbs.some((db) => db.Database === targetDb);

    console.log(`\n🎯 Database mục tiêu: ${targetDb}`);
    // Nếu database mục tiêu tồn tại
    if (dbExists) {
      console.log("✅ Database đã tồn tại!");

      // Chọn database mục tiêu để hiển thị các bảng bên trong
      await conn.query(`USE ${targetDb}`);
      const [tables] = await conn.query("SHOW TABLES");
      console.log(`\n📋 Số bảng: ${tables.length}`);
      // Nếu có bảng, liệt kê tên các bảng
      if (tables.length > 0) {
        tables.forEach((table) => {
          const tableName = Object.values(table)[0];
          console.log(`   - ${tableName}`);
        });
      }
    } else {
      console.log("❌ Database chưa tồn tại!");
      console.log("\n💡 Tạo database bằng lệnh:");
      // Hướng dẫn tạo database và chạy seed.sql nếu database không tồn tại
      console.log(`   mysql -u root -p -e "CREATE DATABASE ${targetDb} CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;"`);
      console.log(`   mysql -u root -p ${targetDb} < seed.sql`);
    }

    await conn.end(); // Đóng kết nối MySQL
  } catch (e) {
    console.error("❌ Lỗi:", e.message); // Ghi lại lỗi chung
    // Nếu lỗi là do không thể kết nối đến MySQL server
    if (e.code === "ECONNREFUSED") {
      console.error("\n💡 MySQL chưa chạy. Hãy khởi động MySQL service.");
    }
  }
})();

