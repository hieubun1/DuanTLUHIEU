// Import React và các hook useState, useEffect để quản lý trạng thái và lifecycle của component
import React, { useState, useEffect } from "react";

/**
 * Component Admin cung cấp giao diện quản trị để quản lý các danh mục, sản phẩm, tin tức và Đông y Phật pháp.
 * Nó bao gồm các tab để chuyển đổi giữa các phần quản lý khác nhau, form để thêm/sửa dữ liệu và danh sách để hiển thị/xóa dữ liệu.
 */
export default function Admin() {
  // activeTab: Quản lý tab hiện tại đang được chọn (categories, products, news, dongYPhatPhap)
  const [activeTab, setActiveTab] = useState("categories");
  // categories: Lưu trữ danh sách các danh mục
  const [categories, setCategories] = useState([]);
  // products: Lưu trữ danh sách các sản phẩm
  const [products, setProducts] = useState([]);
  // news: Lưu trữ danh sách các bài viết tin tức
  const [news, setNews] = useState([]);
  // dongYPhatPhap: Lưu trữ danh sách các bài viết Đông y Phật pháp
  const [dongYPhatPhap, setDongYPhatPhap] = useState([]);
  // loading: Quản lý trạng thái tải dữ liệu, hiển thị spinner hoặc disable nút khi đang xử lý
  const [loading, setLoading] = useState(false);
  // editingCategory: Lưu trữ thông tin danh mục đang được chỉnh sửa (null nếu đang tạo mới)
  const [editingCategory, setEditingCategory] = useState(null);
  // editingProduct: Lưu trữ thông tin sản phẩm đang được chỉnh sửa (null nếu đang tạo mới)
  const [editingProduct, setEditingProduct] = useState(null);
  // editingNews: Lưu trữ thông tin tin tức đang được chỉnh sửa (null nếu đang tạo mới)
  const [editingNews, setEditingNews] = useState(null);
  // editingDongYPhatPhap: Lưu trữ thông tin Đông y Phật pháp đang được chỉnh sửa (null nếu đang tạo mới)
  const [editingDongYPhatPhap, setEditingDongYPhatPhap] = useState(null);
  // formData: Lưu trữ dữ liệu từ form khi thêm mới hoặc chỉnh sửa
  const [formData, setFormData] = useState({});

  // useEffect: Hook này chạy khi activeTab thay đổi để tải dữ liệu tương ứng
  useEffect(() => {
    fetchData(); // Gọi hàm fetchData để tải dữ liệu
  }, [activeTab]); // Dependency array: fetchData sẽ chạy lại khi activeTab thay đổi

  /**
   * Hàm fetchData: Tải dữ liệu từ API dựa trên activeTab hiện tại.
   * Đặt trạng thái loading để hiển thị UI tải và xử lý lỗi nếu có.
   */
  const fetchData = async () => {
    setLoading(true); // Bắt đầu tải, đặt loading = true
    try {
      // Dựa vào activeTab để gọi API phù hợp và cập nhật state
      if (activeTab === "categories") {
        const res = await fetch("/api/categories"); // Gọi API lấy danh mục
        const data = await res.json();
        setCategories(data); // Cập nhật state categories
      } else if (activeTab === "products") {
        // Nếu là tab sản phẩm, cần tải cả danh mục để hiển thị trong select box
        const [catRes, prodRes] = await Promise.all([
          fetch("/api/categories"), // Gọi API lấy danh mục
          fetch("/api/products"), // Gọi API lấy sản phẩm
        ]);
        const [catData, prodData] = await Promise.all([
          catRes.json(),
          prodRes.json(),
        ]);
        setCategories(catData); // Cập nhật state categories
        setProducts(prodData); // Cập nhật state products
      } else if (activeTab === "news") {
        const res = await fetch("/api/news"); // Gọi API lấy tin tức
        const data = await res.json();
        setNews(data); // Cập nhật state news
      } else if (activeTab === "dongYPhatPhap") {
        const res = await fetch("/api/dongYPhatPhap"); // Gọi API lấy Đông y Phật pháp
        const data = await res.json();
        setDongYPhatPhap(data); // Cập nhật state dongYPhatPhap
      }
    } catch (err) {
      console.error(err); // Ghi lỗi ra console
      alert("Lỗi khi tải dữ liệu"); // Thông báo lỗi cho người dùng
    } finally {
      setLoading(false); // Kết thúc tải, đặt loading = false
    }
  };

  /**
   * handleCategorySubmit: Xử lý sự kiện submit form thêm/sửa danh mục.
   * Gửi request POST hoặc PUT đến API, hiển thị thông báo và tải lại dữ liệu.
   * @param {Object} e - Đối tượng sự kiện form submit.
   */
  const handleCategorySubmit = async (e) => {
    e.preventDefault(); // Ngăn chặn hành vi submit mặc định của form
    setLoading(true); // Bắt đầu tải
    try {
      // Xác định URL và phương thức HTTP (POST cho tạo mới, PUT cho cập nhật)
      const url = editingCategory
        ? `/api/categories/${editingCategory.id}`
        : "/api/categories";
      const method = editingCategory ? "PUT" : "POST";

      // Gửi request đến API
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" }, // Định dạng dữ liệu gửi đi là JSON
        body: JSON.stringify(formData), // Chuyển đổi formData thành chuỗi JSON
      });

      if (res.ok) {
        // Nếu request thành công
        alert(editingCategory ? "Cập nhật thành công!" : "Tạo mới thành công!"); // Thông báo thành công
        setEditingCategory(null); // Reset trạng thái chỉnh sửa
        setFormData({}); // Xóa dữ liệu form
        fetchData(); // Tải lại dữ liệu để cập nhật danh sách
      } else {
        // Nếu có lỗi từ server
        const error = await res.json();
        alert(error.error || "Có lỗi xảy ra"); // Hiển thị lỗi từ server hoặc lỗi chung
      }
    } catch (err) {
      alert("Lỗi khi lưu dữ liệu"); // Thông báo lỗi khi có vấn đề trong quá trình gửi request
    } finally {
      setLoading(false); // Kết thúc tải
    }
  };

  /**
   * handleProductSubmit: Xử lý sự kiện submit form thêm/sửa sản phẩm.
   * Gửi request POST hoặc PUT đến API, hiển thị thông báo và tải lại dữ liệu.
   * @param {Object} e - Đối tượng sự kiện form submit.
   */
  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const url = editingProduct
        ? `/api/products/${editingProduct.id}`
        : "/api/products";
      const method = editingProduct ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert(editingProduct ? "Cập nhật thành công!" : "Tạo mới thành công!");
        setEditingProduct(null);
        setFormData({});
        fetchData();
      } else {
        const error = await res.json();
        alert(error.error || "Có lỗi xảy ra");
      }
    } catch (err) {
      alert("Lỗi khi lưu dữ liệu");
    } finally {
      setLoading(false);
    }
  };

  /**
   * handleNewsSubmit: Xử lý sự kiện submit form thêm/sửa tin tức.
   * Gửi request POST hoặc PUT đến API, hiển thị thông báo và tải lại dữ liệu.
   * @param {Object} e - Đối tượng sự kiện form submit.
   */
  const handleNewsSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const url = editingNews
        ? `/api/news/${editingNews.id}`
        : "/api/news";
      const method = editingNews ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert(editingNews ? "Cập nhật tin tức thành công!" : "Tạo tin tức mới thành công!");
        setEditingNews(null);
        setFormData({});
        fetchData();
      } else {
        const error = await res.json();
        alert(error.error || "Có lỗi xảy ra");
      }
    } catch (err) {
      alert("Lỗi khi lưu dữ liệu tin tức");
    } finally {
      setLoading(false);
    }
  };

  /**
   * handleDongYPhatPhapSubmit: Xử lý sự kiện submit form thêm/sửa mục Đông y Phật pháp.
   * Gửi request POST hoặc PUT đến API, hiển thị thông báo và tải lại dữ liệu.
   * @param {Object} e - Đối tượng sự kiện form submit.
   */
  const handleDongYPhatPhapSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const url = editingDongYPhatPhap
        ? `/api/dongYPhatPhap/${editingDongYPhatPhap.id}`
        : "/api/dongYPhatPhap";
      const method = editingDongYPhatPhap ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert(editingDongYPhatPhap ? "Cập nhật thành công!" : "Tạo mới thành công!");
        setEditingDongYPhatPhap(null);
        setFormData({});
        fetchData();
      } else {
        const error = await res.json();
        alert(error.error || "Có lỗi xảy ra");
      }
    } catch (err) {
      alert("Lỗi khi lưu dữ liệu");
    } finally {
      setLoading(false);
    }
  };

  /**
   * handleDelete: Xử lý yêu cầu xóa một bản ghi.
   * Hiển thị xác nhận, gửi request DELETE đến API và tải lại dữ liệu.
   * @param {string} type - Loại dữ liệu cần xóa (e.g., "categories", "products").
   * @param {number} id - ID của bản ghi cần xóa.
   */
  const handleDelete = async (type, id) => {
    // Yêu cầu xác nhận từ người dùng trước khi xóa
    if (!confirm("Bạn có chắc chắn muốn xóa?")) return;

    setLoading(true);
    try {
      const res = await fetch(`/api/${type}/${id}`, { method: "DELETE" }); // Gửi request DELETE
      if (res.ok) {
        alert("Xóa thành công!"); // Thông báo thành công
        fetchData(); // Tải lại dữ liệu
      } else {
        const error = await res.json();
        alert(error.error || "Có lỗi xảy ra");
      }
    } catch (err) {
      alert("Lỗi khi xóa");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8"> {/* Container chính của trang quản trị */}
      <div className="max-w-7xl mx-auto px-4"> {/* Container giới hạn chiều rộng và căn giữa */}
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Quản lý Admin</h1> {/* Tiêu đề trang */}

        {/* Các tab điều hướng giữa các phần quản lý */}
        <div className="flex gap-4 mb-6 border-b"> {/* Container cho các nút tab */}
          {/* Nút tab Danh mục */}
          <button
            onClick={() => {
              setActiveTab("categories"); // Đặt tab hiện tại là categories
              // Reset trạng thái chỉnh sửa và dữ liệu form khi chuyển tab
              setEditingCategory(null);
              setEditingProduct(null);
              setEditingNews(null);
              setEditingDongYPhatPhap(null);
              setFormData({});
            }}
            className={`px-4 py-2 font-semibold ${ // Style cho nút tab
              activeTab === "categories"
                ? "border-b-2 border-red-700 text-red-700" // Style khi tab active
                : "text-gray-600" // Style khi tab không active
            }`}
          >
            Danh mục
          </button>
          {/* Nút tab Sản phẩm */}
          <button
            onClick={() => {
              setActiveTab("products");
              setEditingCategory(null);
              setEditingProduct(null);
              setEditingNews(null);
              setEditingDongYPhatPhap(null);
              setFormData({});
            }}
            className={`px-4 py-2 font-semibold ${
              activeTab === "products"
                ? "border-b-2 border-red-700 text-red-700"
                : "text-gray-600"
            }`}
          >
            Sản phẩm
          </button>
          {/* Nút tab Tin tức */}
          <button
            onClick={() => {
              setActiveTab("news");
              setEditingCategory(null);
              setEditingProduct(null);
              setEditingNews(null);
              setEditingDongYPhatPhap(null);
              setFormData({});
            }}
            className={`px-4 py-2 font-semibold ${
              activeTab === "news"
                ? "border-b-2 border-red-700 text-red-700"
                : "text-gray-600"
            }`}
          >
            Tin tức
          </button>
          {/* Nút tab Đông y Phật pháp */}
          <button
            onClick={() => {
              setActiveTab("dongYPhatPhap");
              setEditingCategory(null);
              setEditingProduct(null);
              setEditingNews(null);
              setEditingDongYPhatPhap(null);
              setFormData({});
            }}
            className={`px-4 py-2 font-semibold ${
              activeTab === "dongYPhatPhap"
                ? "border-b-2 border-red-700 text-red-700"
                : "text-gray-600"
            }`}
          >
            Đông y Phật pháp
          </button>
        </div>

        {/* Nội dung của tab Danh mục */}
        {activeTab === "categories" && (
          <div className="grid md:grid-cols-2 gap-6"> {/* Layout grid 2 cột cho form và list */}
            {/* Form thêm/sửa danh mục */}
            <div className="bg-white rounded-lg shadow p-6"> {/* Style cho khung form */}
              <h2 className="text-xl font-bold mb-4">
                {editingCategory ? "Sửa danh mục" : "Thêm danh mục mới"} {/* Tiêu đề form động */}
              </h2>
              <form onSubmit={handleCategorySubmit} className="space-y-4"> {/* Form với các trường input */}
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Tên danh mục *
                  </label>
                  <input
                    type="text"
                    required // Trường bắt buộc
                    className="w-full border rounded px-3 py-2"
                    value={formData.name || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Slug</label>
                  <input
                    type="text"
                    className="w-full border rounded px-3 py-2"
                    value={formData.slug || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, slug: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Mô tả
                  </label>
                  <textarea
                    className="w-full border rounded px-3 py-2"
                    rows="3"
                    value={formData.description || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Hình ảnh
                  </label>
                  <input
                    type="text"
                    className="w-full border rounded px-3 py-2"
                    value={formData.image || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, image: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Thứ tự
                  </label>
                  <input
                    type="number"
                    className="w-full border rounded px-3 py-2"
                    value={formData.order_index || 0}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        order_index: parseInt(e.target.value, 10), // Chuyển đổi giá trị sang số nguyên
                      })
                    }
                  />
                </div>
                <div className="flex gap-2"> {/* Các nút hành động */}
                  <button
                    type="submit"
                    disabled={loading} // Disable nút khi đang tải
                    className="bg-red-700 text-white px-4 py-2 rounded hover:bg-red-800" // Style nút submit
                  >
                    {editingCategory ? "Cập nhật" : "Thêm mới"} {/* Text nút động */}
                  </button>
                  {editingCategory && ( // Hiển thị nút Hủy khi đang chỉnh sửa
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCategory(null);
                        setFormData({});
                      }}
                      className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600" // Style nút hủy
                    >
                      Hủy
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Danh sách danh mục */}
            <div className="bg-white rounded-lg shadow p-6"> {/* Style cho khung danh sách */}
              <h2 className="text-xl font-bold mb-4">Danh sách danh mục</h2> {/* Tiêu đề danh sách */}
              {loading ? (
                <div>Đang tải...</div> // Hiển thị trạng thái tải
              ) : (
                <div className="space-y-2"> {/* Danh sách các mục */}
                  {categories.map((cat) => ( // Render từng danh mục
                    <div
                      key={cat.id} // Key duy nhất cho mỗi mục list
                      className="flex justify-between items-center p-3 border rounded" // Style cho mỗi mục danh mục
                    >
                      <div>
                        <div className="font-semibold">{cat.name}</div>
                        <div className="text-sm text-gray-500">{cat.slug}</div>
                      </div>
                      <div className="flex gap-2"> {/* Các nút hành động cho mỗi mục */}
                        <button
                          onClick={() => {
                            setEditingCategory(cat);
                            setFormData(cat);
                          }}
                          className="text-blue-600 hover:underline text-sm" // Nút Sửa
                        >
                          Sửa
                        </button>
                        <button
                          onClick={() => handleDelete("categories", cat.id)} // Nút Xóa
                          className="text-red-600 hover:underline text-sm"
                        >
                          Xóa
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Nội dung của tab Sản phẩm */}
        {activeTab === "products" && (
          <div className="grid md:grid-cols-2 gap-6"> {/* Layout grid 2 cột cho form và list */}
            {/* Form thêm/sửa sản phẩm */}
            <div className="bg-white rounded-lg shadow p-6"> {/* Style cho khung form */}
              <h2 className="text-xl font-bold mb-4">
                {editingProduct ? "Sửa sản phẩm" : "Thêm sản phẩm mới"} {/* Tiêu đề form động */}
              </h2>
              <form onSubmit={handleProductSubmit} className="space-y-4"> {/* Form với các trường input */}
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Tên sản phẩm *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full border rounded px-3 py-2"
                    value={formData.name || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Slug</label>
                  <input
                    type="text"
                    className="w-full border rounded px-3 py-2"
                    value={formData.slug || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, slug: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Danh mục
                  </label>
                  <select
                    className="w-full border rounded px-3 py-2"
                    value={formData.category_id || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        category_id: e.target.value ? parseInt(e.target.value, 10) : null, // Chuyển đổi sang số nguyên hoặc null
                      })
                    }
                  >
                    <option value="">-- Chọn danh mục --</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Mô tả ngắn
                  </label>
                  <textarea
                    className="w-full border rounded px-3 py-2"
                    rows="2"
                    value={formData.description || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Nội dung
                  </label>
                  <textarea
                    className="w-full border rounded px-3 py-2"
                    rows="4"
                    value={formData.content || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, content: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Hình ảnh
                  </label>
                  <input
                    type="text"
                    className="w-full border rounded px-3 py-2"
                    value={formData.image || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, image: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2"> {/* Checkbox cho sản phẩm nổi bật */}
                    <input
                      type="checkbox"
                      checked={formData.featured || false} // Trạng thái checkbox
                      onChange={(e) =>
                        setFormData({ ...formData, featured: e.target.checked }) // Cập nhật trạng thái featured
                      }
                    />
                    <span>Sản phẩm nổi bật</span>
                  </label>
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-red-700 text-white px-4 py-2 rounded hover:bg-red-800"
                  >
                    {editingProduct ? "Cập nhật" : "Thêm mới"}
                  </button>
                  {editingProduct && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProduct(null);
                        setFormData({});
                      }}
                      className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                    >
                      Hủy
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Danh sách sản phẩm */}
            <div className="bg-white rounded-lg shadow p-6"> {/* Style cho khung danh sách */}
              <h2 className="text-xl font-bold mb-4">Danh sách sản phẩm</h2>
              {loading ? (
                <div>Đang tải...</div>
              ) : (
                <div className="space-y-2 max-h-[600px] overflow-y-auto"> {/* Danh sách sản phẩm có scroll */}
                  {products.map((prod) => ( // Render từng sản phẩm
                    <div
                      key={prod.id}
                      className="flex justify-between items-start p-3 border rounded"
                    >
                      <div className="flex-1">
                        <div className="font-semibold">{prod.title || prod.name}</div> {/* Hiển thị tiêu đề hoặc tên sản phẩm */}
                        <div className="text-sm text-gray-500">
                          {prod.category_name || "Chưa có danh mục"} {/* Hiển thị tên danh mục hoặc text mặc định */}
                        </div>
                        {prod.featured && ( // Hiển thị tag "Nổi bật" nếu sản phẩm nổi bật
                          <span className="text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded">
                            Nổi bật
                          </span>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditingProduct(prod);
                            setFormData({
                              name: prod.name || prod.title,
                              slug: prod.slug,
                              description: prod.description || prod.excerpt,
                              content: prod.content,
                              image: prod.image,
                              category_id: prod.category_id,
                              featured: prod.featured,
                            });
                          }}
                          className="text-blue-600 hover:underline text-sm"
                        >
                          Sửa
                        </button>
                        <button
                          onClick={() => handleDelete("products", prod.id)}
                          className="text-red-600 hover:underline text-sm"
                        >
                          Xóa
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Nội dung của tab Tin tức */}
        {activeTab === "news" && (
          <div className="grid md:grid-cols-2 gap-6"> {/* Layout grid 2 cột cho form và list */}
            {/* Form thêm/sửa tin tức */}
            <div className="bg-white rounded-lg shadow p-6"> {/* Style cho khung form */}
              <h2 className="text-xl font-bold mb-4">
                {editingNews ? "Sửa tin tức" : "Thêm tin tức mới"} {/* Tiêu đề form động */}
              </h2>
              <form onSubmit={handleNewsSubmit} className="space-y-4"> {/* Form với các trường input */}
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Tiêu đề *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full border rounded px-3 py-2"
                    value={formData.title || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Slug *</label>
                  <input
                    type="text"
                    required
                    className="w-full border rounded px-3 py-2"
                    value={formData.slug || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, slug: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Mô tả ngắn
                  </label>
                  <textarea
                    className="w-full border rounded px-3 py-2"
                    rows="2"
                    value={formData.excerpt || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, excerpt: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Nội dung *
                  </label>
                  <textarea
                    className="w-full border rounded px-3 py-2"
                    rows="4"
                    required
                    value={formData.content || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, content: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Hình ảnh
                  </label>
                  <input
                    type="text"
                    className="w-full border rounded px-3 py-2"
                    value={formData.image || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, image: e.target.value })
                    }
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-red-700 text-white px-4 py-2 rounded hover:bg-red-800"
                  >
                    {editingNews ? "Cập nhật" : "Thêm mới"}
                  </button>
                  {editingNews && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingNews(null);
                        setFormData({});
                      }}
                      className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                    >
                      Hủy
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Danh sách tin tức */}
            <div className="bg-white rounded-lg shadow p-6"> {/* Style cho khung danh sách */}
              <h2 className="text-xl font-bold mb-4">Danh sách tin tức</h2>
              {loading ? (
                <div>Đang tải...</div>
              ) : (
                <div className="space-y-2 max-h-[600px] overflow-y-auto"> {/* Danh sách tin tức có scroll */}
                  {news.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between items-start p-3 border rounded"
                    >
                      <div className="flex-1">
                        <div className="font-semibold">{item.title}</div>
                        <div className="text-sm text-gray-500">{item.slug}</div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditingNews(item);
                            setFormData(item);
                          }}
                          className="text-blue-600 hover:underline text-sm"
                        >
                          Sửa
                        </button>
                        <button
                          onClick={() => handleDelete("news", item.id)}
                          className="text-red-600 hover:underline text-sm"
                        >
                          Xóa
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Nội dung của tab Đông y Phật pháp */}
        {activeTab === "dongYPhatPhap" && (
          <div className="grid md:grid-cols-2 gap-6"> {/* Layout grid 2 cột cho form và list */}
            {/* Form thêm/sửa mục Đông y Phật pháp */}
            <div className="bg-white rounded-lg shadow p-6"> {/* Style cho khung form */}
              <h2 className="text-xl font-bold mb-4">
                {editingDongYPhatPhap ? "Sửa mục Đông y Phật pháp" : "Thêm mục Đông y Phật pháp mới"} {/* Tiêu đề form động */}
              </h2>
              <form onSubmit={handleDongYPhatPhapSubmit} className="space-y-4"> {/* Form với các trường input */}
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Tiêu đề *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full border rounded px-3 py-2"
                    value={formData.title || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Slug *</label>
                  <input
                    type="text"
                    required
                    className="w-full border rounded px-3 py-2"
                    value={formData.slug || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, slug: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Mô tả ngắn
                  </label>
                  <textarea
                    className="w-full border rounded px-3 py-2"
                    rows="2"
                    value={formData.excerpt || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, excerpt: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Nội dung *
                  </label>
                  <textarea
                    className="w-full border rounded px-3 py-2"
                    rows="4"
                    required
                    value={formData.content || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, content: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Hình ảnh
                  </label>
                  <input
                    type="text"
                    className="w-full border rounded px-3 py-2"
                    value={formData.image || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, image: e.target.value })
                    }
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-red-700 text-white px-4 py-2 rounded hover:bg-red-800"
                  >
                    {editingDongYPhatPhap ? "Cập nhật" : "Thêm mới"} {/* Text nút động */}
                  </button>
                  {editingDongYPhatPhap && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingDongYPhatPhap(null);
                        setFormData({});
                      }}
                      className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                    >
                      Hủy
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Danh sách Đông y Phật pháp */}
            <div className="bg-white rounded-lg shadow p-6"> {/* Style cho khung danh sách */}
              <h2 className="text-xl font-bold mb-4">Danh sách Đông y Phật pháp</h2>
              {loading ? (
                <div>Đang tải...</div>
              ) : (
                <div className="space-y-2 max-h-[600px] overflow-y-auto"> {/* Danh sách có scroll */}
                  {dongYPhatPhap.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between items-start p-3 border rounded"
                    >
                      <div className="flex-1">
                        <div className="font-semibold">{item.title}</div>
                        <div className="text-sm text-gray-500">{item.slug}</div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditingDongYPhatPhap(item);
                            setFormData(item);
                          }}
                          className="text-blue-600 hover:underline text-sm"
                        >
                          Sửa
                        </button>
                        <button
                          onClick={() => handleDelete("dongYPhatPhap", item.id)}
                          className="text-red-600 hover:underline text-sm"
                        >
                          Xóa
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

