// Import React và hook useState để quản lý trạng thái component
import React, { useState } from "react";
// Import NavLink từ react-router-dom để tạo các liên kết điều hướng trong ứng dụng
import { NavLink } from "react-router-dom";

/**
 * Component Header hiển thị phần đầu trang của ứng dụng.
 * Bao gồm logo, tên thương hiệu và thanh điều hướng chính.
 */
export default function Header() {
  // State để quản lý trạng thái đóng/mở của menu mobile (hiện tại chưa sử dụng trong code)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Phần header chính của trang, có vị trí tương đối */}
      <header className="relative">
        {/* Top Header với Logo và tên thương hiệu */}
        <div className="bg-[#fff5eb] relative z-10"> {/* Background màu nhạt, z-index cao hơn để hiển thị trên cùng */}
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center"> {/* Container giới hạn chiều rộng, căn giữa, có padding và flexbox để căn chỉnh các phần tử */}
            <div className="flex items-center gap-6"> {/* Nhóm logo và text thương hiệu */}
              {/* Logo P/H */}
              <div className="w-16 h-16 bg-white rounded-lg shadow flex items-center justify-center"> {/* Style cho khung logo */}
                <span className="text-red-700 font-bold text-xl tracking-tight"> {/* Text "P/H" */}
                  P/H
                </span>
              </div>
              {/* Text thương hiệu */}
              <div className="flex flex-col"> {/* Bao gồm slogan và tên công ty */}
                <span
                  className="text-3xl text-red-600 font-bold italic" // Slogan với style chữ đặc biệt
                  style={{ fontFamily: "'Brush Script MT', cursive" }}
                >
                  Thuốc Nam của người Việt
                </span>
                <span className="text-sm text-red-700">PHUC HUNG</span> {/* Tên công ty */}
              </div>
            </div>
          </div>
        </div>

        {/* Thanh điều hướng chính (Main Navigation) */}
        <nav className="bg-red-700 border-t border-red-800"> {/* Nền đỏ đậm, có viền trên */}
          <div className="max-w-7xl mx-auto"> {/* Container giới hạn chiều rộng và căn giữa */}
            <ul className="flex flex-wrap justify-center text-white text-[13px] py-2 gap-x-6"> {/* Danh sách các liên kết điều hướng */}
              {[
                { to: "/", label: "TRANG CHỦ" },
                { to: "/gioi-thieu", label: "GIỚI THIỆU" },
                { to: "/tin-tuc", label: "TIN TỨC" },
                { to: "/thuoc-dong-y", label: "THUỐC ĐÔNG Y" },
                { to: "/phuc-hung-duong", label: "PHÚC HƯNG ĐƯỜNG" },
                { to: "/cam-nang-suc-khoe", label: "CẨM NANG SỨC KHỎE" },
                { to: "/bai-thuoc-dong-y", label: "BÀI THUỐC ĐÔNG Y" },
                { to: "/duoc-lieu-quy", label: "DƯỢC LIỆU QUÝ" },
                { to: "/dong-y-phat-phap", label: "ĐÔNG Y & PHẬT PHÁP" },
              ].map((item) => (
                <li key={item.to}> {/* Mỗi mục trong danh sách là một NavLink */}
                  <NavLink
                    to={item.to}
                    // Sử dụng hàm để xác định class động dựa trên trạng thái active của NavLink
                    className={({ isActive }) =>
                      `whitespace-nowrap ${ // Ngăn chặn xuống dòng cho các mục menu
                        isActive ? "text-yellow-200 font-semibold" : "hover:text-gray-200" // Màu vàng và chữ đậm khi active, hover màu xám nhạt khi không active
                      }`
                    }
                    end={item.to === "/"} // `end` prop để đảm bảo chỉ khớp chính xác với đường dẫn gốc "/"
                  >
                    {item.label} {/* Hiển thị văn bản của liên kết */}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Các nút nổi và chat được render bởi component SidebarChat, không trực tiếp trong Header */}
      </header>
    </>
  );
}
