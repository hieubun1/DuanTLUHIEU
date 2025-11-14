// Import React để sử dụng cú pháp JSX
import React from "react";

/**
 * Component ProductCard hiển thị thông tin tóm tắt của một sản phẩm.
 * Nó nhận một đối tượng `product` làm prop và hiển thị hình ảnh, tiêu đề, mô tả ngắn và liên kết xem chi tiết.
 * @param {Object} props - Các props truyền vào component.
 * @param {Object} props.product - Đối tượng sản phẩm chứa thông tin để hiển thị.
 * @param {string} props.product.image - Đường dẫn URL của hình ảnh sản phẩm.
 * @param {string} props.product.title - Tiêu đề của sản phẩm.
 * @param {string} [props.product.excerpt] - Mô tả ngắn gọn của sản phẩm. Nếu không có, sẽ dùng một đoạn mặc định.
 * @param {string} props.product.id - ID của sản phẩm để tạo liên kết xem chi tiết.
 */
export default function ProductCard({ product }) {
  return (
    // Card container với style Tailwind CSS cho nền trắng, bo góc, đổ bóng và hiệu ứng hover
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Phần hình ảnh sản phẩm */}
      <div className="relative aspect-w-4 aspect-h-3"> {/* Tỷ lệ khung hình 4:3 */}
        <img
          className="w-full h-full object-cover" // Hình ảnh chiếm toàn bộ kích thước container và cover không gian
          src={product.image} // Nguồn hình ảnh từ prop product.image
          alt={product.title} // Alt text cho hình ảnh từ prop product.title (quan trọng cho SEO và khả năng tiếp cận)
        />
      </div>

      {/* Phần nội dung text của sản phẩm */}
      <div className="p-4"> {/* Padding xung quanh nội dung */}
        {/* Tiêu đề sản phẩm */}
        <h3 className="text-red-700 font-semibold text-lg mb-2 hover:text-red-600"> {/* Style cho tiêu đề, có hiệu ứng hover */}
          {product.title} {/* Hiển thị tiêu đề sản phẩm */}
        </h3>

        {/* Mô tả ngắn của sản phẩm */}
        <p className="text-gray-600 text-sm mb-3 line-clamp-2"> {/* Style cho mô tả, giới hạn 2 dòng */}
          {product.excerpt ||
            "Đối tượng sử dụng: Người bị ho khan, ho có đờm, ho do thay đổi thời tiết..."} {/* Hiển thị mô tả hoặc text mặc định */}
        </p>

        {/* Nút/liên kết xem tiếp */}
        <div className="flex justify-end"> {/* Căn chỉnh liên kết sang phải */}
          <a
            href={`/san-pham/${product.id}`} // Liên kết động đến trang chi tiết sản phẩm
            className="text-red-600 text-sm hover:text-red-700 hover:underline inline-flex items-center gap-1" // Style cho liên kết, có hiệu ứng hover và gạch chân
          >
            Xem tiếp... {/* Text của liên kết */}
          </a>
        </div>
      </div>
    </div>
  );
}
