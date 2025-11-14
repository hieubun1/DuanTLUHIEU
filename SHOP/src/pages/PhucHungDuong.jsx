// Import React để sử dụng cú pháp JSX
import React from "react";

/**
 * Component PhucHungDuong hiển thị thông tin về Phúc Hưng Đường.
 * Trang này hiện chứa nội dung tĩnh về giới thiệu và địa chỉ.
 */
export default function PhucHungDuong() {
  return (
    <main className="bg-[#fff5eb] min-h-screen"> {/* Container chính với màu nền và chiều cao tối thiểu */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12"> {/* Container giới hạn chiều rộng, căn giữa, có padding */}
        <h1 className="text-4xl md:text-5xl font-bold text-red-700 text-center mb-10 md:mb-16"> {/* Tiêu đề trang */}
          Phúc Hưng Đường
        </h1>

        {/* Phần giới thiệu Phúc Hưng Đường */}
        <section className="bg-white rounded-xl shadow-lg p-6 md:p-10 mb-12 md:mb-16"> {/* Style section giới thiệu */}
          <h2 className="text-3xl font-bold text-red-700 mb-6"> {/* Tiêu đề phần giới thiệu */}
            Giới thiệu về Phúc Hưng Đường
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"> {/* Layout grid cho hình ảnh và nội dung */}
            <div className="relative overflow-hidden rounded-lg"> {/* Khung hình ảnh */}
              <img
                src="/images/phuchungduong-intro.jpg" // Hình ảnh giới thiệu Phúc Hưng Đường
                alt="Phúc Hưng Đường"
                className="w-full h-64 object-cover"
              />
            </div>
            <div>
              <p className="text-gray-700 leading-7 mb-4"> {/* Đoạn văn giới thiệu 1 */}
                Phúc Hưng Đường là một trong những thương hiệu Đông y uy tín hàng đầu tại Việt Nam, 
                với lịch sử phát triển lâu đời và cam kết mang đến những sản phẩm chất lượng cao, 
                giúp chăm sóc sức khỏe cộng đồng bằng tinh hoa y học cổ truyền.
              </p>
              <p className="text-gray-700 leading-7"> {/* Đoạn văn giới thiệu 2 */}
                Chúng tôi tự hào kế thừa và phát huy những bài thuốc quý, kết hợp với công nghệ 
                sản xuất hiện đại, để tạo ra các sản phẩm an toàn, hiệu quả và phù hợp với người Việt.
              </p>
            </div>
          </div>
        </section>

        {/* Phần địa chỉ Phúc Hưng Đường */}
        <section className="bg-white rounded-xl shadow-lg p-6 md:p-10"> {/* Style section địa chỉ */}
          <h2 className="text-3xl font-bold text-red-700 mb-6"> {/* Tiêu đề phần địa chỉ */}
            Địa chỉ và Liên hệ
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8"> {/* Layout grid cho thông tin liên hệ và bản đồ */}
            <div>
              <p className="text-gray-700 leading-7 mb-4"> {/* Thông tin địa chỉ chính */}
                <span className="font-semibold">Trụ sở chính:</span> Số 96 - 98 Nguyễn Viết Xuân, 
                phường Quang Trung, quận Hà Đông, TP. Hà Nội
              </p>
              <p className="text-gray-700 leading-7 mb-4"> {/* Thông tin điện thoại */}
                <span className="font-semibold">Điện thoại:</span> 1800 5454 35 (Miễn phí) - 0916.561.338
              </p>
              <p className="text-gray-700 leading-7 mb-4"> {/* Thông tin email */}
                <span className="font-semibold">Email:</span> cskh@dongduocphuchung.com.vn
              </p>
              <p className="text-gray-700 leading-7"> {/* Thời gian làm việc */}
                <span className="font-semibold">Giờ làm việc:</span> Thứ 2 - Thứ 7 (8:00 - 17:00)
              </p>
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-video"> {/* Khung bản đồ Google Maps */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3725.7952675753063!2d105.77662991494871!3d20.957591686036737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135cd29a1b1a7d1%3A0xe5a3c2b8b9a1a2b7!2zOTYgNgAgxMDEgTmd1eeG7h3QgVmnhur90IFh1w6JuLCBRdeG6o24gSMOgIMSQw7RuZywgSMOgIE7hu5lp!5e0!3m2!1svi!2svn!4v1638200000000!5m2!1svi!2svn"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Địa chỉ Phúc Hưng Đường"
              ></iframe>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
