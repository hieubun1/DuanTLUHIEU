// Import React và các hook useEffect, useState để quản lý trạng thái và lifecycle của component
import React, { useEffect, useState } from "react";
// Import Link từ react-router-dom để tạo các liên kết điều hướng trong ứng dụng
import { Link } from "react-router-dom";

/**
 * Component DuocLieu hiển thị danh sách các dược liệu quý.
 * Nó tải dữ liệu dược liệu (hiện tại là dữ liệu mẫu) và hiển thị chúng dưới dạng thẻ.
 */
export default function DuocLieu() {
  // herbs: Lưu trữ danh sách các dược liệu
  const [herbs, setHerbs] = useState([]);
  // loading: Quản lý trạng thái tải dữ liệu, hiển thị "Đang tải..." khi true
  const [loading, setLoading] = useState(true);

  // useEffect: Hook này chạy một lần sau lần render đầu tiên để tải dữ liệu
  useEffect(() => {
    // Hiện tại, bỏ qua fetch API và thay bằng dữ liệu mẫu để demo
    setHerbs([
      { id: 1, name: "Nhân sâm", slug: "nhan-sam", image: "/images/duoclieu-nhansam.jpg", excerpt: "Dược liệu quý giúp tăng cường sức khỏe, bồi bổ cơ thể." },
      { id: 2, name: "Linh chi", slug: "linh-chi", image: "/images/duoclieu-linhchi.jpg", excerpt: "Nấm linh chi giúp hỗ trợ miễn dịch, chống lão hóa." },
      { id: 3, name: "Đông trùng hạ thảo", slug: "dong-trung-ha-thao", image: "/images/duoclieu-dongtrunghathao.jpg", excerpt: "Tăng cường sinh lực, bồi bổ phổi thận." },
      { id: 4, name: "Tam thất", slug: "tam-that", image: "/images/duoclieu-tamthat.jpg", excerpt: "Hỗ trợ cầm máu, giảm đau, bồi bổ khí huyết." },
    ]);
    setLoading(false); // Đặt loading về false sau khi tải dữ liệu mẫu
    // Đoạn code fetch API bị comment, có thể bỏ comment để lấy dữ liệu từ backend
    // fetch("/api/duoc-lieu")
    //   .then((r) => r.json())
    //   .then((data) => {
    //     setHerbs(data);
    //     setLoading(false);
    //   })
    //   .catch(() => setLoading(false));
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
        <h1 className="text-3xl md:text-4xl font-bold text-red-700 mb-6">Dược liệu quý</h1> {/* Tiêu đề trang */}
        {/* Grid layout cho danh sách các dược liệu */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"> {/* Grid 2 hoặc 3 cột tùy kích thước màn hình */}
          {herbs.map((h) => ( // Lặp qua mảng herbs để render từng dược liệu
            <Link
              key={h.id} // Key duy nhất cho mỗi mục list
              to={`/duoc-lieu-quy/${h.slug || h.id}`} // Liên kết đến trang chi tiết dược liệu (sử dụng slug hoặc id)
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition" // Style cho mỗi thẻ dược liệu, có hiệu ứng hover
            >
              {/* Khung hình ảnh dược liệu */}
              <div className="h-48 bg-gray-100 overflow-hidden"> {/* Chiều cao cố định, nền xám, overflow hidden */}
                {h.image ? ( // Hiển thị hình ảnh nếu có
                  <img
                    src={h.image} // Nguồn hình ảnh
                    alt={h.name} // Alt text cho hình ảnh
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
                <h3 className="text-red-700 font-semibold text-lg mb-2 hover:underline"> {/* Tiêu đề dược liệu */}
                  {h.name}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-3">{h.excerpt}</p> {/* Mô tả ngắn gọn, giới hạn 3 dòng */}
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
