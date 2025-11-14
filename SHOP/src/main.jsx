// Import React để sử dụng cú pháp JSX
import React from "react";
// Import ReactDOM để render ứng dụng React vào DOM
import ReactDOM from "react-dom/client";
// Import BrowserRouter từ react-router-dom để cung cấp chức năng định tuyến cho ứng dụng
import { BrowserRouter } from "react-router-dom";
// Import component App là component gốc của ứng dụng
import App from "./App";
// Import file CSS toàn cục, rất quan trọng để áp dụng các style chung cho toàn bộ ứng dụng
import "./index.css"; 

// Sử dụng ReactDOM.createRoot để tạo một root React và render ứng dụng vào phần tử DOM có id là 'root'
ReactDOM.createRoot(document.getElementById("root")).render(
  // React.StrictMode là một công cụ hữu ích để làm nổi bật các vấn đề tiềm ẩn trong ứng dụng.
  // Nó không render bất kỳ UI nào và chỉ kích hoạt các cảnh báo và kiểm tra bổ sung cho các con của nó.
  <React.StrictMode>
    {/* BrowserRouter giúp đồng bộ hóa UI của bạn với URL. */}
    <BrowserRouter>
      <App /> {/* Component App được render bên trong BrowserRouter để có thể sử dụng các route */}
    </BrowserRouter>
  </React.StrictMode>
);
