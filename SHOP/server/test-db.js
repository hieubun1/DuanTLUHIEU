/**
 * Script kiểm tra kết nối MySQL và trạng thái database.
 * Để chạy: node test-db.js
 */

// Tải các biến môi trường từ file .env
require("dotenv").config();
// Import module mysql2/promise để kết nối và tương tác với MySQL
const mysql = require("mysql2/promise");

/**
 * Hàm bất đồng bộ để kiểm tra kết nối và trạng thái của MySQL database.
 * Nó sẽ in ra các thông tin cấu hình, kiểm tra sự tồn tại của database và các bảng,
 * cũng như số lượng bản ghi trong các bảng quan trọng.
 */
async function testConnection() {
    console.log("🔍 Đang kiểm tra kết nối MySQL...\n");

    // Cấu hình kết nối MySQL, lấy thông tin từ biến môi trường hoặc dùng giá trị mặc định
    const config = {
        host: process.env.DB_HOST || "localhost",     // Địa chỉ host của MySQL server
        user: process.env.DB_USER || "root",         // Tên người dùng MySQL
        password: process.env.DB_PASS || "",         // Mật khẩu người dùng MySQL
        database: process.env.DB_NAME || "news_btl", // Tên database mục tiêu
    };

    console.log("📋 Cấu hình kết nối:");
    console.log(`   Host: ${config.host}`);
    console.log(`   User: ${config.user}`);
    console.log(`   Database: ${config.database}`);
    console.log(`   Password: ${config.password ? "***" : "(trống)"}\n`); // Hiển thị mật khẩu dưới dạng *** nếu có

    try {
        // Tạo kết nối đến MySQL server với cấu hình đã cho
        const connection = await mysql.createConnection(config);
        console.log("✅ Kết nối MySQL thành công!\n");

        // Kiểm tra sự tồn tại của database
        console.log("🔍 Đang kiểm tra database...");
        const [databases] = await connection.query("SHOW DATABASES");
        console.log(`✅ Tìm thấy ${databases.length} databases\n`);

        // Xác định xem database mục tiêu có tồn tại không
        const dbExists = databases.some((db) => db.Database === config.database);
        if (!dbExists) {
            console.error(`❌ Database '${config.database}' không tồn tại!`);
            console.log(`💡 Giải pháp: Chạy lệnh SQL để tạo database: CREATE DATABASE ${config.database};`);
            await connection.end(); // Đóng kết nối trước khi thoát
            return; // Thoát hàm nếu database không tồn tại
        }

        // Nếu database tồn tại, chọn database và kiểm tra các bảng
        await connection.query(`USE ${config.database}`);
        const [tables] = await connection.query("SHOW TABLES");
        console.log(`✅ Database '${config.database}' có ${tables.length} bảng:\n`);

        // Liệt kê các bảng nếu có
        if (tables.length === 0) {
            console.error("❌ Database trống! Chưa có bảng nào.");
            console.log("💡 Giải pháp: Chạy lệnh để import dữ liệu từ seed.sql: mysql -u root -p news_btl < seed.sql");
        } else {
            tables.forEach((table) => {
                const tableName = Object.values(table)[0];
                console.log(`   - ${tableName}`);
            });

            // Kiểm tra số lượng bản ghi trong các bảng quan trọng
            console.log("\n📊 Số lượng records trong các bảng:");
            const tablesToCheck = [
                "categories",
                "products",
                "news",
                "intro_sections",
                "banners",
                "cam_nang",
                "bai_thuoc",
                "duoc_lieu",
                "dong_y_phat_phap",
            ];

            for (const table of tablesToCheck) {
                try {
                    const [rows] = await connection.query(`SELECT COUNT(*) as count FROM ${table}`);
                    const count = rows[0].count;
                    console.log(`   - ${table}: ${count} records`);
                } catch (err) {
                    console.log(`   - ${table}: ❌ Bảng không tồn tại hoặc lỗi khi truy vấn`);
                }
            }
        }

        await connection.end(); // Đóng kết nối MySQL sau khi hoàn tất
        console.log("\n✅ Kiểm tra hoàn tất!");
    } catch (err) {
        console.error("\n❌ Lỗi kết nối MySQL:");
        console.error(`   ${err.message}\n`);

        // Gợi ý giải pháp dựa trên mã lỗi MySQL
        if (err.code === "ER_ACCESS_DENIED_ERROR") {
            console.error("💡 Giải pháp:");
            console.error("   - Kiểm tra lại username và password trong file .env");
            console.error("   - Đảm bảo user MySQL có quyền truy cập database\n");
        } else if (err.code === "ECONNREFUSED") {
            console.error("💡 Giải pháp:");
            console.error("   - Kiểm tra MySQL service đã được khởi động chưa");
            console.error("   - Windows: Mở Services và start MySQL");
            console.error("   - macOS: brew services start mysql");
            console.error("   - Linux: sudo systemctl start mysql\n");
        } else if (err.code === "ER_BAD_DB_ERROR") {
            console.error("💡 Giải pháp:");
            console.error(`   - Tạo database: CREATE DATABASE ${config.database};`);
            console.error(`   - Import dữ liệu: mysql -u root -p ${config.database} < seed.sql\n`);
        } else {
            console.error("💡 Kiểm tra:");
            console.error("   - File .env đã được tạo và cấu hình đúng chưa");
            console.error("   - MySQL đã được cài đặt chưa");
            console.error("   - Database đã được tạo chưa\n");
        }
    }
}

// Gọi hàm để bắt đầu kiểm tra kết nối
testConnection();

