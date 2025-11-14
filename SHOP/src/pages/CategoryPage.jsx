// Import React và các hook useState, useEffect để quản lý trạng thái và lifecycle của component
import React, { useState, useEffect } from "react";
// Import useParams để lấy các tham số từ URL và Link để tạo các liên kết điều hướng trong ứng dụng
import { useParams, Link } from "react-router-dom";
// Import component ProductCard để hiển thị thông tin sản phẩm
import ProductCard from "../components/ProductCard";

/**
 * Component CategoryPage hiển thị các sản phẩm thuộc một danh mục cụ thể.
 * Nó lấy `slug` của danh mục từ URL, fetch thông tin danh mục và các sản phẩm liên quan từ API,
 * sau đó hiển thị chúng trên trang.
 */
export default function CategoryPage() {
  // Lấy slug từ URL để xác định danh mục cần hiển thị
  const { slug } = useParams();
  // category: Lưu trữ thông tin chi tiết của danh mục hiện tại
  const [category, setCategory] = useState(null);
  // products: Lưu trữ danh sách các sản phẩm thuộc danh mục này
  const [products, setProducts] = useState([]);
  // loading: Quản lý trạng thái tải dữ liệu, hiển thị spinner khi true
  const [loading, setLoading] = useState(true);
  // error: Lưu trữ thông báo lỗi nếu có bất kỳ lỗi nào xảy ra trong quá trình fetch dữ liệu
  const [error, setError] = useState(null);

  // useEffect: Hook này chạy khi `slug` thay đổi để fetch dữ liệu danh mục và sản phẩm
  useEffect(() => {
    /**
     * Hàm fetchData: Thực hiện fetch thông tin danh mục và các sản phẩm liên quan từ API.
     * Xử lý trạng thái loading, error và cập nhật state tương ứng.
     */
    const fetchData = async () => {
      try {
        // Fetch thông tin chi tiết danh mục bằng slug
        const categoryRes = await fetch(`/api/categories/slug/${slug}`);
        if (!categoryRes.ok) {
          throw new Error("Không tìm thấy danh mục"); // Ném lỗi nếu không tìm thấy danh mục
        }
        const categoryData = await categoryRes.json();
        setCategory(categoryData); // Cập nhật state category

        // Fetch các sản phẩm theo category_id của danh mục vừa tìm được
        const productsRes = await fetch(`/api/products?category_id=${categoryData.id}`);
        if (!productsRes.ok) {
          throw new Error("Không thể tải sản phẩm"); // Ném lỗi nếu không tải được sản phẩm
        }
        const productsData = await productsRes.json();
        setProducts(productsData); // Cập nhật state products
      } catch (err) {
        console.error("Error fetching category data:", err); // Ghi lỗi ra console
        setError(err.message); // Cập nhật state error
      } finally {
        setLoading(false); // Kết thúc tải, đặt loading = false
      }
    };

    fetchData(); // Gọi hàm fetchData khi component mount hoặc slug thay đổi
  }, [slug]); // Dependency array: fetchData sẽ chạy lại khi slug thay đổi

  // Hiển thị trạng thái tải khi dữ liệu đang được fetch
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100"> {/* Container hiển thị loading spinner */}
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-700"></div> {/* Loading spinner */}
      </div>
    );
  }

  // Hiển thị thông báo lỗi nếu có lỗi xảy ra
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 text-red-700 text-xl"> {/* Container hiển thị lỗi */}
        Lỗi: {error}
      </div>
    );
  }

  // Hiển thị thông báo nếu không tìm thấy danh mục
  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-700 text-xl"> {/* Container thông báo không tìm thấy */}
        Không tìm thấy danh mục này.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fff5eb] py-8"> {/* Container chính của trang danh mục */}
      <div className="max-w-7xl mx-auto px-4"> {/* Container giới hạn chiều rộng, căn giữa, có padding */}
        {/* Thanh điều hướng (Breadcrumbs) */}
        <nav className="text-sm text-gray-500 mb-4">
          <Link to="/" className="hover:underline">Trang chủ</Link> {/* Liên kết về trang chủ */}
          <span className="mx-2">/</span> {/* Dấu phân cách */}
          <span className="font-semibold">{category.name}</span> {/* Tên danh mục hiện tại */}
        </nav>

        {/* Tiêu đề danh mục */}
        <h1 className="text-4xl font-bold text-red-700 mb-6"> {/* Tiêu đề chính của danh mục */}
          {category.name}
        </h1>
        {category.description && ( // Hiển thị mô tả danh mục nếu có
          <p className="text-gray-700 mb-8 max-w-3xl"> {/* Mô tả danh mục */}
            {category.description}
          </p>
        )}

        {/* Danh sách sản phẩm trong danh mục */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"> {/* Grid layout cho danh sách sản phẩm */}
          {products.length > 0 ? ( // Kiểm tra nếu có sản phẩm để hiển thị
            products.map((product) => ( // Lặp qua và render từng ProductCard
              <ProductCard key={product.id} product={product} />
            ))
          ) : ( // Hiển thị thông báo nếu không có sản phẩm nào
            <div className="lg:col-span-4 text-center py-12 text-gray-600 text-lg"> {/* Thông báo không có sản phẩm */}
              Chưa có sản phẩm nào trong danh mục này.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
