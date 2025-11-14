// Import React và các hook useEffect, useState để quản lý trạng thái và lifecycle của component
import React, { useEffect, useState } from "react";
// Import Link từ react-router-dom để tạo các liên kết điều hướng trong ứng dụng
import { Link } from "react-router-dom";

/**
 * Component CamNang hiển thị danh sách các bài viết cẩm nang sức khỏe.
 * Nó tải dữ liệu cẩm nang (hiện tại là dữ liệu mẫu) và hiển thị chúng dưới dạng thẻ.
 */
export default function CamNang() {
  // items: Lưu trữ danh sách các bài viết cẩm nang
  const [items, setItems] = useState([]);
  // loading: Quản lý trạng thái tải dữ liệu, hiển thị "Đang tải..." khi true
  const [loading, setLoading] = useState(true);

  // useEffect: Hook này chạy một lần sau lần render đầu tiên để tải dữ liệu
  useEffect(() => {
    // Hiện tại, bỏ qua fetch API và thay bằng dữ liệu mẫu để demo
    setItems([
      { id: 1, title: "Cẩm nang chăm sóc sức khỏe mùa đông", slug: "cam-nang-mua-dong", image: "/images/camnang-muadong.jpg", excerpt: "Bí quyết giữ ấm và phòng bệnh trong thời tiết lạnh giá." },
      { id: 2, title: "10 loại thực phẩm tốt cho tim mạch", slug: "thuc-pham-tim-mach", image: "/images/camnang-timmach.jpg", excerpt: "Những thực phẩm nên bổ sung để có trái tim khỏe mạnh." },
      { id: 3, title: "Hướng dẫn tập yoga tại nhà", slug: "yoga-tai-nha", image: "/images/camnang-yoga.jpg", excerpt: "Các động tác yoga cơ bản giúp cải thiện thể chất và tinh thần." },
      { id: 4, title: "Lợi ích của trà thảo mộc", slug: "tra-thao-moc", image: "/images/camnang-trathaomoc.jpg", excerpt: "Khám phá những công dụng tuyệt vời của các loại trà thảo mộc." },
    ]);
    setLoading(false); // Đặt loading về false sau khi tải dữ liệu mẫu
    // Đoạn code fetch API bị comment, có thể bỏ comment để lấy dữ liệu từ backend
    // fetch("/api/cam-nang")
    //   .then((r) => r.json())
    //   .then((data) => {
    //     setItems(data);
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
        <h1 className="text-3xl md:text-4xl font-bold text-red-700 mb-6"> {/* Tiêu đề trang */}
          Cẩm nang sức khỏe
        </h1>
        {/* Grid layout cho danh sách các bài viết cẩm nang */}
        <div className="grid md:grid-cols-2 gap-6"> {/* Grid 2 cột trên màn hình trung bình trở lên */}
          {items.map((item) => ( // Lặp qua mảng items để render từng bài viết
            <Link
              key={item.id} // Key duy nhất cho mỗi mục list
              to={`/cam-nang-suc-khoe/${item.slug || item.id}`} // Liên kết đến trang chi tiết bài viết (sử dụng slug hoặc id)
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition" // Style cho mỗi thẻ bài viết, có hiệu ứng hover
            >
              {item.image && ( // Hiển thị hình ảnh nếu có
                <img
                  src={item.image} // Nguồn hình ảnh
                  alt={item.title} // Alt text cho hình ảnh
                  className="w-full h-48 object-cover" // Style hình ảnh
                />
              )}
              <div className="p-6"> {/* Phần nội dung text của thẻ */}
                <h3 className="text-xl font-semibold text-red-700 mb-3 hover:underline"> {/* Tiêu đề bài viết */}
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-6 line-clamp-3"> {/* Mô tả ngắn gọn, giới hạn 3 dòng */}
                  {item.excerpt}
                </p>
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
