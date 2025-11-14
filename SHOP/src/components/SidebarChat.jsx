// Import React để sử dụng cú pháp JSX
import React from "react";

/**
 * Component SidebarChat hiển thị các nút liên hệ nhanh nổi ở bên trái
 * và một hộp chat hỗ trợ khách hàng ở góc dưới bên phải màn hình.
 */
export default function SidebarChat() {
  return (
    <>
      {/* Các icon liên hệ nhanh nổi bên trái màn hình */}
      <div className="fixed left-4 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-50"> {/* Định vị cố định, căn giữa theo chiều dọc, z-index cao */}
        {/* Nút Zalo */}
        <a
          href="#" // Liên kết đến Zalo (cần cập nhật link thực tế)
          className="w-11 h-11 bg-[#1E88E5] rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition" // Style cho nút Zalo
          aria-label="Zalo"
        >
          <span className="text-white font-semibold">Z</span> {/* Text "Z" */}
        </a>
        {/* Nút gọi điện thoại */}
        <a
          href="tel:1800545435" // Liên kết gọi điện thoại
          className="w-11 h-11 bg-[#8e44ad] rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition" // Style cho nút gọi điện
          aria-label="Phone"
        >
          <span className="text-white text-lg">☎</span> {/* Icon điện thoại */}
        </a>
        {/* Nút chat (có thể là Messenger hoặc live chat khác) */}
        <a
          href="#" // Liên kết đến kênh chat (cần cập nhật link thực tế)
          className="w-11 h-11 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition" // Style cho nút chat
          aria-label="Chat"
        >
          <span className="text-white text-lg">💬</span> {/* Icon chat */}
        </a>
      </div>

      {/* Hộp hỗ trợ khách hàng nổi ở góc dưới bên phải màn hình */}
      <div className="fixed right-4 bottom-4 w-80 z-50 drop-shadow-xl"> {/* Định vị cố định, kích thước, z-index cao, đổ bóng */}
        {/* Thanh tiêu đề của hộp hỗ trợ */}
        <div className="bg-green-600 text-white px-3 py-2 rounded-t-lg flex items-center justify-between"> {/* Nền xanh, chữ trắng, bo góc trên, flexbox căn chỉnh */}
          <span className="font-medium">Hỗ trợ</span> {/* Tiêu đề "Hỗ trợ" */}
          <button className="text-xl leading-none" aria-label="Menu">≡</button> {/* Nút menu (hiện tại chỉ là icon) */}
        </div>
        {/* Nội dung hộp hỗ trợ */}
        <div className="bg-white p-3 rounded-b-lg border-2 border-t-0 border-green-600"> {/* Nền trắng, padding, bo góc dưới, viền xanh */}
          <p className="text-xs mb-2">
            Chào bạn! Bạn đang có băn khoăn về sức khỏe cần được giải đáp?
          </p>
          {/* Thông tin hotline */}
          <div className="text-xs text-gray-600 mb-3">
            Hotline: <span className="font-bold">1800 5454 35</span>
          </div>
          {/* Phần nhập tin nhắn và nút gửi */}
          <div className="flex gap-2"> {/* Flexbox cho input và button */}
            <input
              type="text"
              className="flex-1 border rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-green-600" // Style cho ô input
              placeholder="Nhập nội dung..."
            />
            <button className="bg-green-600 text-white px-3 rounded text-sm hover:bg-green-700"> {/* Style cho nút gửi */}
              Gửi
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
