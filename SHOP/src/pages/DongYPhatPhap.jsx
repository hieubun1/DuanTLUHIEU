// Import React và các hook useEffect, useState để quản lý trạng thái và lifecycle của component
import React, { useEffect, useState } from "react";
// Import Link từ react-router-dom để tạo các liên kết điều hướng trong ứng dụng
import { Link } from "react-router-dom";

/**
 * Component DongYPhatPhap hiển thị danh sách các bài viết liên quan đến Đông y và Phật pháp.
 * Nó tải dữ liệu bài viết (hiện tại là dữ liệu mẫu) và hiển thị chúng dưới dạng thẻ.
 */
export default function DongYPhatPhap() {
  // items: Lưu trữ danh sách các bài viết
  const [items, setItems] = useState([]);
  // loading: Quản lý trạng thái tải dữ liệu, hiển thị "Đang tải..." khi true
  const [loading, setLoading] = useState(true);

  // useEffect: Hook này chạy một lần sau lần render đầu tiên để tải dữ liệu
  useEffect(() => {
    // Hiện tại, bỏ qua fetch API và thay bằng dữ liệu mẫu để demo
    setItems([
      { id: 1, title: "Thiền định và sức khỏe", slug: "thien-dinh-suc-khoe", image: "/images/dypp-thien.jpg", excerpt: "Tìm hiểu về lợi ích của thiền định đối với sức khỏe thể chất và tinh thần theo quan điểm Đông y và Phật pháp." },
      { id: 2, title: "Dinh dưỡng chay và cơ thể", slug: "dinh-duong-chay-co-the", image: "/images/dypp-chay.jpg", excerpt: "Phân tích khoa học về chế độ ăn chay và ảnh hưởng của nó đến cơ thể." },
      { id: 3, title: "Thảo dược trong y học cổ truyền", slug: "thao-duoc-y-hoc", image: "/images/dypp-thaoduoc.jpg", excerpt: "Khám phá các loại thảo dược quý và ứng dụng trong y học cổ truyền." },
      { id: 4, title: "Yoga và sự cân bằng năng lượng", slug: "yoga-nang-luong", image: "/images/dypp-yoga.jpg", excerpt: "Yoga giúp cân bằng năng lượng và cải thiện sức khỏe theo Đông y." },
    ]);
    setLoading(false); // Đặt loading về false sau khi tải dữ liệu mẫu
    // Đoạn code fetch API bị comment, có thể bỏ comment để lấy dữ liệu từ backend
    // fetch("/api/dong-y-phat-phap")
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
          Đông y & Phật pháp
        </h1>
        {/* Grid layout cho danh sách các bài viết */}
        <div className="grid md:grid-cols-2 gap-6"> {/* Grid 2 cột trên màn hình trung bình trở lên */}
          {items.map((item) => ( // Lặp qua mảng items để render từng bài viết
            <Link
              key={item.id} // Key duy nhất cho mỗi mục list
              to={`/dong-y-phat-phap/${item.slug || item.id}`} // Liên kết đến trang chi tiết bài viết (sử dụng slug hoặc id)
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
