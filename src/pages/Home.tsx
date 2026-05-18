import { useEffect } from "react";
import HeroSection from "../components/HeroSection";
import SectionTitle from "../components/SectionTitle";
import CategoryCard from "../components/CategoryCard";
import { categories } from "../constants/categories";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

export default function Home() {
  useEffect(() => {
    document.title = "Tuấn Phương Đào - Vật Liệu Xây Dựng Chất Lượng";
  }, []);

  return (
    <div>
      <HeroSection />

      {/* Categories Section */}
      <section className="py-8 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="Sản phẩm nổi bật" 
            subtitle="Khám phá các dòng sản phẩm vật liệu xây dựng chất lượng cao từ Tuấn Phương Đào, đáp ứng mọi nhu cầu thi công."
            centered
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="hidden md:block py-20 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 lg:p-16 shadow-xl shadow-orange-900/5 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-orange-600 font-bold tracking-wider uppercase text-sm mb-4">
                Về chúng tôi
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                Đồng hành cùng mọi công trình Việt
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                Với sứ mệnh mang đến sự vững chắc cho mỗi ngôi nhà, Tuấn Phương Đào tự hào là đơn vị phân phối vật liệu xây dựng uy tín bậc nhất, được hàng ngàn chủ thầu tin chọn.
              </p>
              
              <div className="space-y-4 mb-10">
                {[
                  "Sản phẩm chính hãng, chất lượng tuyệt đối",
                  "Giá gốc từ nhà máy, tiết kiệm tối đa",
                  "Hệ thống kho bãi lớn, mẫu mã đa dạng",
                  "Đội xe chuyên nghiệp, giao hàng tận chân công trình"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="text-orange-600 mt-1 shrink-0" size={20} />
                    <span className="text-gray-800 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <Link 
                to="/about"
                className="inline-block bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-xl font-bold text-base transition-colors shadow-sm"
              >
                Tìm hiểu thêm
              </Link>
            </div>
            
            <div className="relative">
              <div className="aspect-w-4 aspect-h-5 lg:aspect-h-4 rounded-2xl overflow-hidden">
                <img 
                  src="https://vlxdlongthinhphat.com/wp-content/uploads/2021/08/vlxd-binh-duong-1.jpg" 
                  alt="Kho vật liệu xây dựng" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl max-w-[200px] border border-gray-100 hidden md:block">
                <p className="text-4xl font-extrabold text-orange-600 mb-1">100%</p>
                <p className="text-sm font-semibold text-gray-800">Khách hàng hài lòng với chất lượng dịch vụ.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
