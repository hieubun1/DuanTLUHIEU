// Import React và các hook useEffect, useState để quản lý trạng thái và lifecycle của component
import React, { useEffect, useState } from "react";
// Import Link từ react-router-dom để tạo các liên kết điều hướng trong ứng dụng
import { Link } from "react-router-dom";

/**
 * Component Home hiển thị trang chủ của ứng dụng, bao gồm banner, sản phẩm nổi bật,
 * các phần giới thiệu, tin tức mới nhất và danh mục sản phẩm.
 * Nó fetch dữ liệu từ nhiều API và render các section tương ứng.
 */
export default function Home() {
  // banner: Lưu trữ thông tin banner chính
  const [banner, setBanner] = useState(null);
  // featured: Lưu trữ danh sách sản phẩm nổi bật
  const [featured, setFeatured] = useState([]);
  // introSections: Lưu trữ các phần giới thiệu về công ty
  const [introSections, setIntroSections] = useState([]);
  // news: Lưu trữ danh sách tin tức mới nhất
  const [news, setNews] = useState([]);
  // categories: Lưu trữ danh sách các danh mục sản phẩm (hiện tại là dữ liệu mẫu)
  const [categories, setCategories] = useState([]);
  // loading: Quản lý trạng thái tải dữ liệu, hiển thị loading spinner khi true
  const [loading, setLoading] = useState(true);

  // useEffect: Hook này chạy một lần sau lần render đầu tiên để tải tất cả dữ liệu cần thiết
  useEffect(() => {
    /**
     * Hàm fetchData: Thực hiện fetch dữ liệu từ nhiều API endpoint cùng lúc.
     * Cập nhật các state tương ứng sau khi dữ liệu được tải về.
     * Xử lý lỗi nếu bất kỳ request nào thất bại.
     */
    const fetchData = async () => {
      try {
        // Thực hiện nhiều request API song song bằng Promise.all
        const [bannersRes, productsRes, introRes, newsRes] = // Destructuring các kết quả fetch
          await Promise.all([
            fetch("/api/banners").then((r) => r.json()), // Fetch banners
            fetch("/api/products?featured=true").then((r) => r.json()), // Fetch sản phẩm nổi bật
            fetch("/api/intro").then((r) => r.json()), // Fetch các phần giới thiệu
            fetch("/api/news").then((r) => r.json()), // Fetch tin tức
            // fetch("/api/categories").then((r) => r.json()), // Bỏ fetch categories từ API, sử dụng dữ liệu mẫu
          ]);

        // Cập nhật state với dữ liệu nhận được
        if (bannersRes.length > 0) setBanner(bannersRes[0]); // Lấy banner đầu tiên nếu có
        setFeatured(productsRes.slice(0, 3)); // Lấy 3 sản phẩm nổi bật đầu tiên
        setIntroSections(introRes);
        setNews(newsRes.slice(0, 3)); // Lấy 3 tin tức mới nhất
        // setCategories(categoriesRes); // Bỏ set categories từ API

        // Dữ liệu mẫu cứng cho categories (tạm thời hoặc nếu không có API cho categories)
        setCategories([
          { id: 1, name: "Thuốc ho", slug: "thuoc-ho", description: "Các sản phẩm hỗ trợ điều trị ho", image: "/images/category-ho.jpg", icon: "" },
          { id: 2, name: "Tiêu hóa", slug: "tieu-hoa", description: "Sản phẩm hỗ trợ hệ tiêu hóa", image: "/images/category-tieuhoa.jpg", icon: "" },
          { id: 3, name: "Tim mạch", slug: "tim-mach", description: "Sản phẩm hỗ trợ tim mạch", image: "/images/category-timmach.jpg", icon: "" },
          { id: 4, name: "Hô hấp", slug: "ho-hap", description: "Sản phẩm điều trị các bệnh về hô hấp", image: "/images/category-hohap.jpg", icon: "" },
          { id: 5, name: "Xương khớp", slug: "xuong-khop", description: "Sản phẩm hỗ trợ xương khớp", image: "/images/category-xuongkhop.jpg", icon: "" },
          { id: 6, name: "Thần kinh", slug: "than-kinh", description: "Sản phẩm hỗ trợ thần kinh", image: "/images/category-thankinh.jpg", icon: "" },
        ]);

      } catch (err) {
        console.error("Error fetching data:", err); // Ghi lỗi ra console nếu có vấn đề khi fetch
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
        <div className="max-w-7xl mx-auto px-4 py-16"> {/* Padding và căn giữa */}
          <div className="flex items-center justify-center"> {/* Căn giữa spinner */}
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-700 mb-4"></div> {/* Loading spinner */}
              <p className="text-gray-600 text-lg">Đang tải...</p> {/* Thông báo đang tải */}
            </div>
          </div>
        </div>
      </main>
    );
  }

  // Tìm các phần giới thiệu cụ thể từ mảng introSections
  const generalIntro = introSections.find((s) => s.slug === "gioi-thieu-chung");
  const historySection = introSections.find((s) => s.slug === "lich-su-hinh-thanh");
  const philosophySection = introSections.find((s) => s.slug === "gia-tri-triet-ly");
  const communitySection = introSections.find((s) => s.slug === "trach-nhiem-cong-dong");

  return (
    <main className="bg-[#fff5eb] min-h-screen"> {/* Container chính của trang chủ */}
      {/* Phần Hero Banner */}
      {banner && ( // Chỉ render banner nếu có dữ liệu banner
        <section className="relative mb-8 md:mb-12"> {/* Section banner với margin bottom */}
          <div className="relative h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden"> {/* Kích thước banner responsive */}
            <img
              src={banner.image || "/images/hero-siro.jpg"} // Nguồn hình ảnh banner hoặc ảnh mặc định
              alt={banner.title || "Siro P/H"} // Alt text cho hình ảnh
              className="w-full h-full object-cover" // Hình ảnh cover toàn bộ không gian
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div> {/* Overlay gradient */}
            {banner.title && ( // Chỉ hiển thị nội dung text nếu có tiêu đề banner
              <div className="absolute inset-0 flex items-center"> {/* Nội dung text của banner */}
                <div className="max-w-7xl mx-auto px-4 md:px-8 w-full text-white"> {/* Container text, căn giữa */}
                  <div className="max-w-2xl">
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight"> {/* Tiêu đề banner */}
                      {banner.title}
                    </h1>
                    {banner.description && ( // Mô tả banner nếu có
                      <p className="text-lg md:text-xl text-gray-100 mb-6">
                        {banner.description}
                      </p>
                    )}
                    <Link
                      to="/thuoc-dong-y" // Liên kết đến trang sản phẩm
                      className="inline-block bg-red-700 hover:bg-red-800 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-lg" // Style nút "Xem sản phẩm"
                    >
                      Xem sản phẩm
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12"> {/* Container chính cho các section bên dưới banner */}
        {/* Phần giới thiệu chung với Video */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16"> {/* Layout grid cho phần giới thiệu và video */}
          {/* Cột trái: Hình ảnh giới thiệu + Text */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg overflow-hidden"> {/* Style cho khung nội dung */}
            <div className="p-6 md:p-8"> {/* Padding nội dung */}
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-red-700 text-white px-4 py-2 text-sm font-semibold rounded"> {/* Tag "GIỚI THIỆU" */}
                  GIỚI THIỆU
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6 items-center"> {/* Grid cho hình ảnh và text giới thiệu */}
                {generalIntro?.image && ( // Hiển thị hình ảnh giới thiệu nếu có
                  <div className="relative overflow-hidden rounded-lg group"> {/* Khung hình ảnh với hiệu ứng hover */}
                    <img
                      src={generalIntro.image}
                      alt="Đông dược Phúc Hưng"
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" // Style hình ảnh với hiệu ứng scale khi hover
                    />
                  </div>
                )}
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-red-700 mb-4"> {/* Tiêu đề phần giới thiệu */}
                    {generalIntro?.title || "Giới thiệu chung"}
                  </h3>
                  <p className="text-gray-700 leading-7 mb-4"> {/* Nội dung tóm tắt */}
                    {generalIntro?.content?.substring(0, 200) ||
                      "Công ty TNHH Đông Dược Phúc Hưng, tiền thân là tổ hợp tác sản xuất, kinh doanh dược liệu được thành lập năm..."}
                    ...
                  </p>
                  <Link
                    to="/gioi-thieu" // Liên kết đến trang giới thiệu chi tiết
                    className="inline-flex items-center text-red-600 hover:text-red-700 font-semibold group transition-colors" // Style nút "Xem tiếp"
                  >
                    <span>Xem tiếp</span>
                    <svg
                      className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" // Icon mũi tên với hiệu ứng translate khi hover
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Cột phải: Video giới thiệu/quảng cáo */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden"> {/* Style cho khung video */}
            <div className="p-4 md:p-6"> {/* Padding nội dung */}
              <div className="relative aspect-video rounded-lg overflow-hidden mb-4 group"> {/* Container video với tỷ lệ khung hình */}
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ" // Nguồn video YouTube (rickroll, cần thay đổi)
                  title="Đại tràng hoàn P/H"
                  allowFullScreen // Cho phép xem toàn màn hình
                ></iframe>
              </div>
              <div className="text-sm md:text-base text-gray-700 font-medium"> {/* Tiêu đề video */}
                Đại Tràng Hoàn P/H - Đặc trị viêm đại tràng mãn tính
              </div>
            </div>
          </div>
        </section>

        {/* Phần ba thẻ tính năng "Về chúng tôi" */}
        <section className="mb-12 md:mb-16"> {/* Section với margin bottom */}
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-red-700 mb-2"> {/* Tiêu đề "Về chúng tôi" */}
              Về chúng tôi
            </h2>
            <div className="w-24 h-1 bg-red-700 mx-auto"></div> {/* Đường kẻ trang trí */}
          </div>
          <div className="grid md:grid-cols-3 gap-6 md:gap-8"> {/* Grid 3 cột cho các thẻ tính năng */}
            {[
              { section: historySection, title: "Lịch sử hình thành và phát triển" },
              { section: philosophySection, title: "Giá trị - Triết lý" },
              { section: communitySection, title: "Trách nhiệm cộng đồng" },
            ].map((item, idx) => ( // Render từng thẻ tính năng
              <Link
                key={idx} // Key duy nhất
                to="/gioi-thieu" // Liên kết đến trang giới thiệu
                className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2" // Style thẻ với hiệu ứng hover
              >
                {item.section?.image && ( // Hình ảnh thẻ nếu có
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={item.section.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div> {/* Overlay gradient khi hover */}
                  </div>
                )}
                <div className="p-6"> {/* Nội dung thẻ */}
                  <h4 className="text-xl font-bold text-red-700 mb-3 group-hover:text-red-800 transition-colors"> {/* Tiêu đề thẻ */}
                    {item.title}
                  </h4>
                  {item.section?.content && (
                    <p className="text-gray-600 text-sm leading-6 line-clamp-3 mb-4"> {/* Nội dung tóm tắt */}
                      {item.section.content.substring(0, 120)}...
                    </p>
                  )}
                  <div className="flex items-center text-red-600 text-sm font-medium group-hover:text-red-700 transition-colors"> {/* Nút "Xem chi tiết" */}
                    <span>Xem chi tiết</span>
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
        </section>

        {/* Phần Danh mục sản phẩm */}
        <section className="mb-12 md:mb-16"> {/* Section với margin bottom */}
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-red-700 mb-2"> {/* Tiêu đề "Danh mục sản phẩm" */}
              Danh mục sản phẩm
            </h2>
            <div className="w-24 h-1 bg-red-700 mx-auto"></div> {/* Đường kẻ trang trí */}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"> {/* Grid responsive cho danh mục */}
            {categories.map((category) => ( // Render từng danh mục
              <div
                key={category.id} // Key duy nhất
                className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col items-center justify-center p-4 text-center hover:shadow-lg transition-shadow duration-300" // Style thẻ danh mục
              >
                <h3 className="text-lg font-bold text-red-700 mb-2">{category.name}</h3> {/* Tên danh mục */}
              </div>
            ))}
          </div>
        </section>

        {/* Phần Nội dung chính + Sidebar */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8"> {/* Layout grid cho nội dung chính và sidebar */}
          {/* Cột chính: Tin tức/Bài viết */}
          <div className="lg:col-span-2 space-y-6"> {/* Cột chính chiếm 2/3 chiều rộng trên màn hình lớn */}
            {/* Phần Tin tức */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden"> {/* Khung tin tức */}
              <div className="p-6 md:p-8"> {/* Padding nội dung */}
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl md:text-3xl font-bold text-red-700"> {/* Tiêu đề "Tin tức mới nhất" */}
                    Tin tức mới nhất
                  </h3>
                  <Link
                    to="/tin-tuc" // Liên kết đến trang tin tức
                    className="text-red-600 hover:text-red-700 text-sm font-semibold flex items-center gap-1" // Nút "Xem tất cả"
                  >
                    Xem tất cả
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
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>
                <div className="space-y-6"> {/* Danh sách tin tức */}
                  {news.map((item, index) => (
                    <Link
                      key={item.id} // Key duy nhất
                      to={`/tin-tuc/${item.slug || item.id}`} // Liên kết đến trang chi tiết tin tức
                      className="block group hover:bg-gray-50 p-4 rounded-lg transition-colors duration-200" // Style thẻ tin tức
                    >
                      <div className="flex flex-col md:flex-row gap-4"> {/* Layout flex cho hình ảnh và nội dung tin tức */}
                        {item.image && ( // Hình ảnh tin tức nếu có
                          <div className="w-full md:w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                        )}
                        <div className="flex-1"> {/* Nội dung text tin tức */}
                          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2"> {/* Ngày đăng */}
                            <svg
                              className="w-3 h-3"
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
                          <h4 className="text-lg font-bold text-red-700 mb-2 group-hover:text-red-800 transition-colors line-clamp-2"> {/* Tiêu đề tin tức */}
                            {item.title}
                          </h4>
                          <p className="text-gray-600 text-sm line-clamp-2 mb-2"> {/* Mô tả ngắn tin tức */}
                            {item.excerpt}
                          </p>
                          <span className="text-red-600 text-sm font-medium inline-flex items-center gap-1"> {/* Nút "Đọc tiếp" */}
                            Đọc tiếp
                            <svg
                              className="w-3 h-3 transform group-hover:translate-x-1 transition-transform"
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
                          </span>
                        </div>
                      </div>
                      {index < news.length - 1 && ( // Đường kẻ phân cách giữa các tin tức
                        <div className="mt-4 border-b border-gray-200"></div>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Banner quảng cáo */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden"> {/* Khung banner quảng cáo */}
              <div className="p-4">
                <div className="h-48 bg-gradient-to-r from-red-700 via-red-600 to-yellow-500 rounded-lg flex items-center justify-center text-white font-semibold text-lg md:text-xl shadow-md"> {/* Style banner gradient */}
                  <div className="text-center">
                    <p>Quảng cáo - Banner</p>
                    <p className="text-sm font-normal mt-2">Liên hệ: 1800 5454 35</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cột phải: Sidebar */}
          <aside className="space-y-6"> {/* Sidebar với khoảng cách giữa các phần tử */}
            {/* Sản phẩm nổi bật trong sidebar */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden"> {/* Khung sản phẩm nổi bật */}
              <div className="p-5 md:p-6"> {/* Padding nội dung */}
                <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-red-700"> {/* Tiêu đề "Sản phẩm nổi bật" */}
                  <h4 className="text-xl font-bold text-red-700">Sản phẩm nổi bật</h4>
                  <Link
                    to="/thuoc-dong-y" // Liên kết "Xem tất cả"
                    className="text-red-600 hover:text-red-700 text-xs font-semibold"
                  >
                    Xem tất cả
                  </Link>
                </div>
                <div className="space-y-4"> {/* Danh sách sản phẩm nổi bật */}
                  {featured.map((p) => (
                    <Link
                      key={p.id}
                      to={`/thuoc-dong-y/${p.slug || p.id}`}
                      className="block hover:bg-gray-50 p-3 rounded-lg transition-all duration-200 group" // Style mỗi sản phẩm
                    >
                      <div className="flex gap-3"> {/* Layout flex cho hình ảnh và nội dung sản phẩm */}
                        <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 group-hover:shadow-md transition-shadow"> {/* Khung hình ảnh */}
                          {p.image ? ( // Hình ảnh sản phẩm nếu có
                            <img
                              src={p.image}
                              alt={p.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          ) : ( // Placeholder nếu không có hình ảnh
                            <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs bg-gray-50">
                              <svg
                                className="w-8 h-8"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                />
                              </svg>
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0"> {/* Nội dung text sản phẩm */}
                          <h5 className="text-red-600 font-semibold text-sm mb-1 group-hover:text-red-700 line-clamp-2 transition-colors"> {/* Tiêu đề sản phẩm */}
                            {p.title}
                          </h5>
                          <p className="text-xs text-gray-600 line-clamp-2">{p.excerpt}</p> {/* Mô tả ngắn sản phẩm */}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Tư vấn Online */}
            <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl shadow-lg overflow-hidden border-2 border-green-200"> {/* Khung tư vấn online */}
              <div className="p-5 md:p-6"> {/* Padding nội dung */}
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-green-200"> {/* Tiêu đề và icon */}
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-md"> {/* Icon bác sĩ */}
                    <span className="text-2xl">👩‍⚕️</span>
                  </div>
                  <h4 className="text-lg font-bold text-gray-800">Tư vấn online</h4>
                </div>
                <div className="space-y-3"> {/* Các liên kết hotline */}
                  <a
                    href="tel:1800545435" // Liên kết gọi hotline 1
                    className="block bg-white rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
                  >
                    <p className="font-bold text-green-600 text-xl mb-1">1800 5454 35</p>
                    <p className="text-xs text-gray-500">Hotline miễn phí</p>
                  </a>
                  <a
                    href="tel:0916561338" // Liên kết gọi hotline 2
                    className="block bg-white rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
                  >
                    <p className="font-bold text-green-600 text-lg mb-1">0916.561.338</p>
                    <p className="text-xs text-gray-500">Hotline di động</p>
                  </a>
                  <p className="text-xs text-gray-600 text-center pt-2">
                    Hệ thống phân phối toàn quốc
                  </p>
                </div>
              </div>
            </div>

            {/* Banner Cẩm Nang Sức Khỏe */}
            <Link
              to="/cam-nang-suc-khoe" // Liên kết đến trang cẩm nang
              className="block bg-gradient-to-r from-red-700 to-red-800 text-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-200 group" // Style banner cẩm nang
            >
              <div className="text-4xl mb-3">📚</div>
              <h4 className="font-bold text-lg mb-2 group-hover:underline">
                Cẩm Nang Sức Khỏe
              </h4>
              <p className="text-sm text-red-100">
                Kiến thức y học bổ ích
              </p>
            </Link>
          </aside>
        </section>

        {/* Phần chữ chạy Marquee */}
        <section className="mt-8 mb-4"> {/* Section chữ chạy */}
          <div className="bg-red-700 text-white py-3 overflow-hidden relative"> {/* Khung chữ chạy */}
            <div className="marquee-container">
              <div className="marquee-content">
                {/* Nội dung chữ chạy được lặp lại để tạo hiệu ứng liên tục */}
                <span className="px-4">
                  Bệnh hen phế quản • Viêm đại tràng • Ho mãn tính • Đau đầu • Thoát vị đĩa đệm • 
                  Thấp khớp • Viêm khớp • Bệnh Gout • Loãng xương • Thoái hóa khớp • 
                  Viêm tụy • Bệnh trĩ • Viêm ruột thừa • Viêm màng não • 
                  Viêm đa dây thần kinh • Bệnh trầm cảm • Vô sinh • Viêm cổ tử cung • 
                  Đau bụng kinh • Viêm âm đạo • Rong kinh • Polyp cổ tử cung • 
                  U nang buồng trứng • Ung thư nội mạc tử cung • Mất ngủ • Đau nửa đầu • 
                  Bệnh Alzheimer • Stress • Viêm loét dạ dày tá tràng • Viêm thực quản • 
                  Viêm xoang cấp • Viêm thanh quản • Viêm nắp thanh quản • 
                  Viêm mũi không do dị ứng • Viêm mũi dị ứng • Polyp mũi • 
                  Viêm tuyến nước bọt • Viêm tai giữa • Viêm amidan • Viêm họng • 
                  Viêm xoang • Hen phế quản • Viêm xoang mãn tính • Viêm phế quản • 
                  Viêm phổi • Kiết lỵ • U đại tràng • Tiêu chảy • Táo bón • 
                  Lồng ruột • Hội chứng ruột kích thích • Xơ gan • Gan nhiễm mỡ • 
                  Viêm gan • Bệnh phổi tắc nghẽn mãn tính • Tràn khí màng phổi • 
                  Tràn dịch màng phổi • Bệnh tiểu đường • Động kinh • 
                  Tai biến mạch máu não • Thiết kế dichvuso
                </span>
                <span className="px-4">
                  Bệnh hen phế quản • Viêm đại tràng • Ho mãn tính • Đau đầu • Thoát vị đĩa đệm • 
                  Thấp khớp • Viêm khớp • Bệnh Gout • Loãng xương • Thoái hóa khớp • 
                  Viêm tụy • Bệnh trĩ • Viêm ruột thừa • Viêm màng não • 
                  Viêm đa dây thần kinh • Bệnh trầm cảm • Vô sinh • Viêm cổ tử cung • 
                  Đau bụng kinh • Viêm âm đạo • Rong kinh • Polyp cổ tử cung • 
                  U nang buồng trứng • Ung thư nội mạc tử cung • Mất ngủ • Đau nửa đầu • 
                  Bệnh Alzheimer • Stress • Viêm loét dạ dày tá tràng • Viêm thực quản • 
                  Viêm xoang cấp • Viêm thanh quản • Viêm nắp thanh quản • 
                  Viêm mũi không do dị ứng • Viêm mũi dị ứng • Polyp mũi • 
                  Viêm tuyến nước bọt • Viêm tai giữa • Viêm amidan • Viêm họng • 
                  Viêm xoang • Hen phế quản • Viêm xoang mãn tính • Viêm phế quản • 
                  Viêm phổi • Kiết lỵ • U đại tràng • Tiêu chảy • Táo bón • 
                  Lồng ruột • Hội chứng ruột kích thích • Xơ gan • Gan nhiễm mỡ • 
                  Viêm gan • Bệnh phổi tắc nghẽn mãn tính • Tràn khí màng phổi • 
                  Tràn dịch màng phổi • Bệnh tiểu đường • Động kinh • 
                  Tai biến mạch máu não • Thiết kế dichvuso
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Inline styles cho hiệu ứng chữ chạy marquee */}
      <style>{`
        .marquee-container {
          width: 100%;
          overflow: hidden;
          white-space: nowrap;
        }
        
        .marquee-content {
          display: inline-flex;
          animation: marquee 60s linear infinite;
        }
        
        .marquee-content span {
          display: inline-block;
        }
        
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .marquee-content:hover {
          animation-play-state: paused; // Dừng animation khi hover
        }
      `}</style>
    </main>
  );
}
