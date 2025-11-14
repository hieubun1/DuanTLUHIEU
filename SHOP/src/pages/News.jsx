// Import React và các hook useEffect, useState để quản lý trạng thái và lifecycle của component
import React, { useEffect, useState } from "react";
// Import Link từ react-router-dom để tạo các liên kết điều hướng trong ứng dụng
import { Link } from "react-router-dom";

/**
 * Component News hiển thị danh sách các bài viết tin tức.
 * Nó tải dữ liệu tin tức từ API và hiển thị chúng dưới dạng thẻ.
 */
export default function News() {
  // news: Lưu trữ danh sách các bài viết tin tức
  const [news, setNews] = useState([]);
  // loading: Quản lý trạng thái tải dữ liệu, hiển thị loading spinner khi true
  const [loading, setLoading] = useState(true);
  // error: Lưu trữ thông báo lỗi nếu có bất kỳ lỗi nào xảy ra trong quá trình fetch dữ liệu
  const [error, setError] = useState(null);

  // useEffect: Hook này chạy một lần sau lần render đầu tiên để tải dữ liệu tin tức
  useEffect(() => {
    /**
     * Hàm fetchData: Thực hiện fetch dữ liệu tin tức từ API.
     * Cập nhật state `news` và xử lý các trạng thái loading, error.
     */
    const fetchData = async () => {
      try {
        const res = await fetch("/api/news"); // Gửi request GET đến API để lấy dữ liệu tin tức
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`); // Ném lỗi nếu response không thành công
        }
        const data = await res.json(); // Parse response thành JSON
        setNews(data); // Cập nhật state news với dữ liệu nhận được
      } catch (err) {
        console.error("Error fetching news:", err); // Ghi lỗi ra console
        setError("Không thể tải tin tức. Vui lòng thử lại sau."); // Cập nhật state error
      } finally {
        setLoading(false); // Kết thúc tải, đặt loading = false bất kể thành công hay thất bại
      }
    };

    fetchData(); // Gọi hàm fetchData khi component mount
  }, []); // Dependency array rỗng, đảm bảo useEffect chỉ chạy một lần khi component mount

  /**
   * Hàm formatDate: Định dạng chuỗi ngày thành định dạng "ngày tháng năm" theo tiếng Việt.
   * @param {string} dateString - Chuỗi ngày cần định dạng.
   * @returns {string} Chuỗi ngày đã được định dạng hoặc chuỗi rỗng nếu dateString không hợp lệ.
   */
  const formatDate = (dateString) => {
    if (!dateString) return ""; // Trả về chuỗi rỗng nếu không có dateString
    const date = new Date(dateString); // Tạo đối tượng Date từ chuỗi
    return date.toLocaleDateString("vi-VN", { // Định dạng ngày theo ngôn ngữ và tùy chọn
      year: "numeric", // Hiển thị năm
      month: "long",   // Hiển thị tên tháng đầy đủ
      day: "numeric",  // Hiển thị ngày
    });
  };

  // Hiển thị trạng thái tải khi dữ liệu đang được fetch
  if (loading) {
    return (
      <main className="bg-[#fff5eb] min-h-screen"> {/* Container chính của trang loading */}
        <div className="max-w-7xl mx-auto px-4 py-16 text-center"> {/* Padding, căn giữa, text căn giữa */}
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-700 mb-4"></div> {/* Loading spinner */}
          <p className="text-gray-600 text-lg">Đang tải tin tức...</p> {/* Thông báo đang tải */}
        </div>
      </main>
    );
  }

  // Hiển thị thông báo lỗi nếu có lỗi xảy ra
  if (error) {
    return (
      <main className="bg-[#fff5eb] min-h-screen"> {/* Container chính của trang lỗi */}
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-red-700 text-xl"> {/* Padding, căn giữa, text căn giữa, màu đỏ */}
          {error}
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#fff5eb] min-h-screen"> {/* Container chính của trang tin tức */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12"> {/* Container giới hạn chiều rộng, căn giữa, có padding */}
        <h1 className="text-4xl md:text-5xl font-bold text-red-700 text-center mb-10 md:mb-16"> {/* Tiêu đề trang */}
          Tin tức mới nhất
        </h1>

        {news.length === 0 && !loading && !error ? ( // Kiểm tra nếu không có tin tức nào để hiển thị
          <div className="text-center text-gray-600 text-lg py-12"> {/* Thông báo không có tin tức */}
            Chưa có tin tức nào để hiển thị.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"> {/* Layout grid cho danh sách tin tức */}
            {news.map((item) => (
              <Link
                key={item.id} // Key duy nhất
                to={`/tin-tuc/${item.slug || item.id}`} // Liên kết đến trang chi tiết tin tức
                className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1" // Style thẻ tin tức với hiệu ứng hover
              >
                {item.image && ( // Hình ảnh tin tức nếu có
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div> {/* Overlay gradient khi hover */}
                  </div>
                )}
                <div className="p-6"> {/* Nội dung thẻ tin tức */}
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-3"> {/* Ngày đăng */}
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span>{formatDate(item.createdAt || item.date)}</span>
                  </div>
                  <h3 className="text-xl font-bold text-red-700 mb-3 group-hover:text-red-800 transition-colors line-clamp-2"> {/* Tiêu đề tin tức */}
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-6 line-clamp-3 mb-4"> {/* Mô tả ngắn tin tức */}
                    {item.excerpt}
                  </p>
                  <div className="flex items-center text-red-600 text-sm font-medium group-hover:text-red-700 transition-colors"> {/* Nút "Đọc tiếp" */}
                    <span>Đọc tiếp</span>
                    <svg
                      className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
