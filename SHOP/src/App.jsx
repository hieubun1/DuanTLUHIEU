// Import React để sử dụng cú pháp JSX và các tính năng của React
import React from "react";
// Import Routes và Route từ react-router-dom để định tuyến các trang trong ứng dụng
import { Routes, Route } from "react-router-dom";

// Import các component dùng chung
import Header from "./components/Header";
import SidebarChat from "./components/SidebarChat";

// Import các trang (pages) của ứng dụng
import Home from "./pages/Home";
import Intro from "./pages/Intro";
import News from "./pages/News";
import DongY from "./pages/DongY";
import PhucHungDuong from "./pages/PhucHungDuong";
import CamNang from "./pages/CamNang";
import BaiThuoc from "./pages/BaiThuoc";
import DuocLieu from "./pages/DuocLieu";
import DongYPhatPhap from "./pages/DongYPhatPhap";
import Admin from "./pages/Admin";
import CategoryPage from "./pages/CategoryPage"; // Import trang CategoryPage để hiển thị sản phẩm theo danh mục

// Import file CSS toàn cục (global CSS)
import "./index.css";

/**
 * Component chính của ứng dụng - App.
 * Định nghĩa cấu trúc layout chung bao gồm Header, phần nội dung động (Routes) và Footer.
 */
function App() {
  return (
    // Container chính của ứng dụng, có chiều cao tối thiểu bằng màn hình và bố cục flex column
    <div className="min-h-screen flex flex-col">
      <Header /> {/* Render component Header */}

      {/* Phần nội dung chính của ứng dụng, chiếm hết không gian còn lại */}
      <div className="flex-1">
        {/* Định nghĩa các tuyến đường (routes) cho ứng dụng */}
        <Routes>
          {/* Route cho trang chủ */}
          <Route path="/" element={<Home />} />
          {/* Route cho trang giới thiệu */}
          <Route path="/gioi-thieu" element={<Intro />} />
          {/* Route cho trang tin tức */}
          <Route path="/tin-tuc" element={<News />} />
          {/* Route cho trang thuốc Đông y */}
          <Route path="/thuoc-dong-y" element={<DongY />} />
          {/* Route cho trang Phúc Hưng Đường */}
          <Route path="/phuc-hung-duong" element={<PhucHungDuong />} />
          {/* Route cho trang cẩm nang sức khỏe */}
          <Route path="/cam-nang-suc-khoe" element={<CamNang />} />
          {/* Route cho trang bài thuốc Đông y */}
          <Route path="/bai-thuoc-dong-y" element={<BaiThuoc />} />
          {/* Route cho trang dược liệu quý */}
          <Route path="/duoc-lieu-quy" element={<DuocLieu />} />
          {/* Route cho trang Đông y & Phật pháp */}
          <Route path="/dong-y-phat-phap" element={<DongYPhatPhap />} />
          {/* Route cho trang quản trị */}
          <Route path="/admin" element={<Admin />} />
          {/* Route động cho trang danh mục sản phẩm, với slug là tham số */}
          <Route path="/danh-muc/:slug" element={<CategoryPage />} /> {/* Thêm route mới */}
        </Routes>
      </div>

      <SidebarChat /> {/* Render component SidebarChat */}

      {/* Phần chân trang (Footer) của ứng dụng */}
      <footer className="bg-red-700 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Grid layout cho các cột thông tin trong footer */}
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            {/* Cột thông tin liên hệ công ty */}
            <div>
              <h4 className="font-bold text-lg mb-3">Công ty TNHH Đông dược Phúc Hưng</h4>
              <p className="text-sm text-gray-200">
                Số 96 - 98 Nguyễn Viết Xuân, phường Quang Trung, quận Hà Đông, TP. Hà Nội
              </p>
            </div>
            {/* Cột thông tin liên hệ khác */}
            <div>
              <h4 className="font-bold text-lg mb-3">Liên hệ</h4>
              <p className="text-sm text-gray-200">Email: cskh@dongduocphuchung.com.vn</p>
              <p className="text-sm text-gray-200">Điện thoại: 1800 5454 35</p>
            </div>
            {/* Cột liên kết nhanh */}
            <div>
              <h4 className="font-bold text-lg mb-3">Liên kết</h4>
              <div className="flex gap-4">
                <a href="#" className="text-gray-200 hover:text-white text-sm">Việc làm</a>
                <a href="#" className="text-gray-200 hover:text-white text-sm">Sơ đồ website</a>
                <a href="#" className="text-gray-200 hover:text-white text-sm">Liên hệ</a>
              </div>
            </div>
          </div>
          {/* Phần bản quyền */}
          <div className="border-t border-red-800 pt-4 text-center text-sm text-gray-200">
            Copyright © 2006 - 2025 PHUC HUNG
          </div>
        </div>
      </footer>
    </div>
  );
}

// Xuất component App để có thể sử dụng trong file main.jsx
export default App;
