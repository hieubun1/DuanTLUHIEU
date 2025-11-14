// Import React và các hook useEffect, useState để quản lý trạng thái và lifecycle của component
import React, { useEffect, useState } from "react";
// Import Link từ react-router-dom để tạo các liên kết điều hướng trong ứng dụng
import { Link } from "react-router-dom";

/**
 * Component DongY hiển thị danh sách các sản phẩm thuốc Đông y.
 * Nó tải dữ liệu sản phẩm (hiện tại là dữ liệu mẫu) và hiển thị chúng dưới dạng thẻ.
 */
export default function DongY() {
  // products: Lưu trữ danh sách các sản phẩm thuốc Đông y
  const [products, setProducts] = useState([]);
  // loading: Quản lý trạng thái tải dữ liệu, hiển thị "Đang tải..." khi true
  const [loading, setLoading] = useState(true);

  // useEffect: Hook này chạy một lần sau lần render đầu tiên để tải dữ liệu
  useEffect(() => {
    // Thay vì sử dụng dữ liệu mẫu, chúng ta sẽ fetch dữ liệu từ API backend
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => {
        setProducts(data); // Cập nhật state products với dữ liệu từ API
        setLoading(false); // Đặt loading về false sau khi tải dữ liệu
      })
      .catch((err) => {
        console.error("Lỗi khi tải sản phẩm:", err); // Ghi lỗi ra console
        setLoading(false); // Đặt loading về false ngay cả khi có lỗi
        // Có thể thêm thông báo lỗi cho người dùng ở đây nếu cần
      });
  }, []); // Dependency array rỗng, đảm bảo useEffect chỉ chạy một lần khi component mount

  // Hiển thị trạng thái tải nếu dữ liệu đang được fetch
  if (loading) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-8"> {/* Container chính của trang */}
        <div className="text-center">Đang tải...</div> {/* Thông báo đang tải */}
      </main>
    );
  }

  return (
    <main className="bg-[#fff5eb] min-h-screen"> {/* Container chính với màu nền và chiều cao tối thiểu */}
      <div className="max-w-7xl mx-auto px-4 py-8"> {/* Container giới hạn chiều rộng, căn giữa, có padding */}
        <h1 className="text-3xl md:text-4xl font-bold text-red-700 mb-6">Thuốc Đông y</h1> {/* Tiêu đề trang */}
        {/* Grid layout cho danh sách các sản phẩm */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"> {/* Grid 2 hoặc 3 cột tùy kích thước màn hình */}
          {products.map((p) => ( // Lặp qua mảng products để render từng sản phẩm
            <Link
              key={p.id} // Key duy nhất cho mỗi mục list
              to={`/thuoc-dong-y/${p.slug || p.id}`} // Liên kết đến trang chi tiết sản phẩm (sử dụng slug hoặc id)
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition" // Style cho mỗi thẻ sản phẩm, có hiệu ứng hover
            >
              {/* Khung hình ảnh sản phẩm */}
              <div className="h-48 bg-gray-100 overflow-hidden"> {/* Chiều cao cố định, nền xám, overflow hidden */}
                {p.image ? ( // Hiển thị hình ảnh nếu có
                  <img
                    src={p.image} // Nguồn hình ảnh
                    alt={p.title || p.name} // Alt text cho hình ảnh (dùng title hoặc name)
                    className="w-full h-full object-cover" // Hình ảnh chiếm toàn bộ kích thước và cover không gian
                  />
                ) : ( // Hiển thị placeholder nếu không có hình ảnh
                  <div className="w-full h-full flex items-center justify-center text-gray-400"> {/* Placeholder "No Image" */}
                    No Image
                  </div>
                )}
              </div>
              {/* Phần nội dung text của thẻ */}
              <div className="p-5"> {/* Padding xung quanh nội dung */}
                <h3 className="text-red-700 font-semibold text-lg mb-2 hover:underline"> {/* Tiêu đề sản phẩm */}
                  {p.title || p.name} {/* Hiển thị title hoặc name */}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-3">{p.excerpt || p.description}</p> {/* Mô tả ngắn gọn, giới hạn 3 dòng (dùng excerpt hoặc description) */}
                <span className="text-red-600 text-sm mt-3 inline-block hover:underline"> {/* Liên kết "Xem tiếp..." */}
                  Xem tiếp...
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
