import { Link } from "react-router-dom";
import { Truck, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center text-white">
                <Truck size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold leading-tight">Tuấn Phương Đào</h2>
                <p className="text-sm text-orange-500 uppercase tracking-wider">Vật Liệu Xây Dựng</p>
              </div>
            </Link>
            <p className="text-gray-400 leading-relaxed max-w-sm mb-6">
              Chúng tôi tự hào là đơn vị cung cấp vật liệu xây dựng uy tín, chất lượng hàng đầu. Cam kết mang đến cho công trình của bạn sự vững chắc và bền bỉ theo thời gian.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Liên kết nhanh</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/" className="text-gray-400 hover:text-orange-500 transition-colors">Trang chủ</Link>
              </li>
              <li>
                <Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors">Danh mục sản phẩm</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-orange-500 transition-colors">Về chúng tôi</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Thông tin liên hệ</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-orange-500 shrink-0 mt-1" size={20} />
                <span className="text-gray-400">123 Đường Số 1, Quận Bình Tân, TP. Hồ Chí Minh</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-orange-500 shrink-0" size={20} />
                <a href="tel:0123456789" className="text-gray-400 hover:text-orange-500 transition-colors">0123 456 789</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-orange-500 shrink-0" size={20} />
                <a href="mailto:thongtin@tuanphuongdao.vn" className="text-gray-400 hover:text-orange-500 transition-colors">thongtin@tuanphuongdao.vn</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 text-center md:flex md:justify-between md:text-left">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Tuấn Phương Đào. Tất cả quyền được bảo lưu.
          </p>
          <p className="text-gray-500 text-sm mt-2 md:mt-0">
            Thiết kế bằng tâm huyết.
          </p>
        </div>
      </div>
    </footer>
  );
}
