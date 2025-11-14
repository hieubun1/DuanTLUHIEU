// Import React và các hook useEffect, useState để quản lý trạng thái và lifecycle của component
import React, { useEffect, useState } from "react";

/**
 * Component Intro hiển thị trang giới thiệu về công ty.
 * Nó fetch dữ liệu từ API cho các phần giới thiệu khác nhau (chung, lịch sử, triết lý, cộng đồng)
 * và hiển thị chúng trên trang.
 */
export default function Intro() {
  // sections: Lưu trữ danh sách các phần giới thiệu
  const [sections, setSections] = useState([]);
  // loading: Quản lý trạng thái tải dữ liệu, hiển thị loading spinner khi true
  const [loading, setLoading] = useState(true);
  // error: Lưu trữ thông báo lỗi nếu có bất kỳ lỗi nào xảy ra trong quá trình fetch dữ liệu
  const [error, setError] = useState(null);

  // useEffect: Hook này chạy một lần sau lần render đầu tiên để tải dữ liệu
  useEffect(() => {
    /**
     * Hàm fetchData: Thực hiện fetch tất cả các phần giới thiệu từ API.
     * Cập nhật state `sections` và xử lý các trạng thái loading, error.
     */
    const fetchData = async () => {
      try {
        const res = await fetch("/api/intro"); // Gửi request GET đến API để lấy dữ liệu giới thiệu
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`); // Ném lỗi nếu response không thành công
        }
        const data = await res.json(); // Parse response thành JSON
        setSections(data); // Cập nhật state sections với dữ liệu nhận được
      } catch (err) {
        console.error("Error fetching intro sections:", err); // Ghi lỗi ra console
        setError("Không thể tải thông tin giới thiệu. Vui lòng thử lại sau."); // Cập nhật state error
      } finally {
        setLoading(false); // Kết thúc tải, đặt loading = false bất kể thành công hay thất bại
      }
    };

    fetchData(); // Gọi hàm fetchData khi component mount
  }, []); // Dependency array rỗng, đảm bảo useEffect chỉ chạy một lần khi component mount

  // Hiển thị trạng thái tải khi dữ liệu đang được fetch
  if (loading) {
    return (
      <main className="bg-[#fff5eb] min-h-screen"> {/* Container chính của trang loading */}
        <div className="max-w-7xl mx-auto px-4 py-16 text-center"> {/* Padding, căn giữa, text căn giữa */}
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-700 mb-4"></div> {/* Loading spinner */}
          <p className="text-gray-600 text-lg">Đang tải thông tin giới thiệu...</p> {/* Thông báo đang tải */}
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

  // Tìm các phần giới thiệu cụ thể từ mảng sections
  const generalIntro = sections.find((s) => s.slug === "gioi-thieu-chung");
  const historySection = sections.find((s) => s.slug === "lich-su-hinh-thanh");
  const philosophySection = sections.find((s) => s.slug === "gia-tri-triet-ly");
  const communitySection = sections.find((s) => s.slug === "trach-nhiem-cong-dong");

  return (
    <main className="bg-[#fff5eb] min-h-screen"> {/* Container chính của trang giới thiệu */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12"> {/* Container giới hạn chiều rộng, căn giữa, có padding */}
        <h1 className="text-4xl md:text-5xl font-bold text-red-700 text-center mb-10 md:mb-16"> {/* Tiêu đề trang */}
          Giới thiệu về Đông Dược Phúc Hưng
        </h1>

        {/* Phần Giới thiệu chung */}
        {generalIntro && ( // Chỉ render nếu có dữ liệu giới thiệu chung
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-10 mb-12 md:mb-16"> {/* Style section giới thiệu chung */}
            <h2 className="text-3xl font-bold text-red-700 mb-6"> {/* Tiêu đề phần giới thiệu chung */}
              {generalIntro.title || "Giới thiệu chung"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"> {/* Layout grid cho hình ảnh và nội dung */}
              {generalIntro.image && ( // Hình ảnh giới thiệu chung nếu có
                <div className="relative overflow-hidden rounded-lg">
                  <img
                    src={generalIntro.image}
                    alt={generalIntro.title}
                    className="w-full h-64 object-cover"
                  />
                </div>
              )}
              <div>
                <p className="text-gray-700 leading-7"> {/* Nội dung giới thiệu chung */}
                  {generalIntro.content}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Phần Lịch sử hình thành và phát triển */}
        {historySection && ( // Chỉ render nếu có dữ liệu lịch sử
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-10 mb-12 md:mb-16"> {/* Style section lịch sử */}
            <h2 className="text-3xl font-bold text-red-700 mb-6"> {/* Tiêu đề phần lịch sử */}
              {historySection.title || "Lịch sử hình thành và phát triển"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"> {/* Layout grid cho nội dung và hình ảnh */}
              <div>
                <p className="text-gray-700 leading-7"> {/* Nội dung lịch sử */}
                  {historySection.content}
                </p>
              </div>
              {historySection.image && ( // Hình ảnh lịch sử nếu có
                <div className="relative overflow-hidden rounded-lg">
                  <img
                    src={historySection.image}
                    alt={historySection.title}
                    className="w-full h-64 object-cover"
                  />
                </div>
              )}
            </div>
          </section>
        )}

        {/* Phần Giá trị - Triết lý */}
        {philosophySection && ( // Chỉ render nếu có dữ liệu triết lý
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-10 mb-12 md:mb-16"> {/* Style section triết lý */}
            <h2 className="text-3xl font-bold text-red-700 mb-6"> {/* Tiêu đề phần triết lý */}
              {philosophySection.title || "Giá trị - Triết lý"}
            </h2>
            <p className="text-gray-700 leading-7"> {/* Nội dung triết lý */}
              {philosophySection.content}
            </p>
          </section>
        )}

        {/* Phần Trách nhiệm cộng đồng */}
        {communitySection && ( // Chỉ render nếu có dữ liệu trách nhiệm cộng đồng
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-10"> {/* Style section trách nhiệm cộng đồng */}
            <h2 className="text-3xl font-bold text-red-700 mb-6"> {/* Tiêu đề phần trách nhiệm cộng đồng */}
              {communitySection.title || "Trách nhiệm cộng đồng"}
            </h2>
            <p className="text-gray-700 leading-7"> {/* Nội dung trách nhiệm cộng đồng */}
              {communitySection.content}
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
