import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, TruckIcon, ThumbsUp } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="relative bg-gray-50 overflow-hidden pt-8 lg:pt-16 pb-8 lg:pb-24">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[url('https://bizweb.dktcdn.net/100/317/361/files/cua-hang-vat-lieu-xay-dung.jpg')] bg-cover bg-center opacity-5 mix-blend-multiply"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100/80 text-orange-700 font-medium text-sm mb-6 border border-orange-200">
              <span className="flex h-2 w-2 rounded-full bg-orange-500"></span>
              Kinh nghiệm hơn 10 năm trong ngành
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight mb-6 leading-[1.1]">
              Tuấn Phương Đào <br/>
              <span className="text-orange-600">Kiến tạo nền móng</span> cho mọi công trình
            </h1>
            <p className="hidden md:block text-lg text-gray-600 mb-8 leading-relaxed max-w-xl">
              Đại lý chuyên cung cấp vật liệu xây dựng chất lượng cao. Chúng tôi mang đến giải pháp toàn diện từ gạch, cát, đá, xi măng đến sắt thép với giá cả cạnh tranh nhất khu vực.
            </p>
            
            <div className="hidden md:flex flex-col sm:flex-row gap-4 mb-12">
              <Link 
                to="/categories" 
                className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-orange-600/30 hover:shadow-orange-600/50 hover:-translate-y-0.5"
              >
                Xem danh mục
                <ArrowRight size={20} />
              </Link>
              <a 
                href="tel:0123456789" 
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-sm"
              >
                Nhận báo giá
              </a>
            </div>

            <div className="hidden md:grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-gray-200/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <span className="font-semibold text-gray-800 text-sm">Chất lượng<br/>đảm bảo</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                  <TruckIcon size={20} />
                </div>
                <span className="font-semibold text-gray-800 text-sm">Giao hàng<br/>nhanh chóng</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                  <ThumbsUp size={20} />
                </div>
                <span className="font-semibold text-gray-800 text-sm">Giá cả<br/>cạnh tranh</span>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-orange-600 translate-x-4 translate-y-4 rounded-3xl opacity-10"></div>
            <img 
              src="https://bizweb.dktcdn.net/100/317/361/files/cua-hang-vat-lieu-xay-dung.jpg" 
              alt="Vật liệu xây dựng Tuấn Phương Đào" 
              className="w-full h-[500px] object-cover rounded-3xl shadow-2xl relative z-10 border-4 border-white"
            />
            
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-4 border border-gray-100">
              <div className="w-14 h-14 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                10+
              </div>
              <div>
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Năm kinh nghiệm</p>
                <p className="text-gray-900 font-bold text-lg leading-none mt-1">Phục vụ khách hàng</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
