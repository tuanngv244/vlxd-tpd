import { useEffect } from "react";
import SectionTitle from "../components/SectionTitle";
import { CheckCircle2, ShieldCheck, Truck, Users } from "lucide-react";

export default function About() {
  useEffect(() => {
    document.title = "Về Chúng Tôi - Tuấn Phương Đào";
  }, []);

  return (
    <div className="bg-white">
      {/* Hero About */}
      <div className="relative py-24 bg-gray-900 border-b-8 border-orange-600">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="https://bizweb.dktcdn.net/100/317/361/files/cua-hang-vat-lieu-xay-dung.jpg" 
            alt="Tuấn Phương Đào" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Kiến tạo nét vững bển cùng<br className="hidden md:block"/> <span className="text-orange-500">Tuấn Phương Đào</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Hơn 10 năm kinh nghiệm trong lĩnh vực phân phối vật liệu xây dựng tại Việt Nam, chúng tôi tự hào là đối tác tin cậy của hàng ngàn công trình.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <SectionTitle title="Câu chuyện của chúng tôi" />
            <div className="prose prose-lg text-gray-600 space-y-6">
              <p>
                Bắt đầu từ một cửa hàng vật liệu xây dựng quy mô nhỏ, <strong>Tuấn Phương Đào</strong> đã không ngừng nỗ lực và phát triển để trở thành một trong những nhà phân phối uy tín hàng đầu trong khu vực.
              </p>
              <p>
                Chúng tôi hiểu rằng, mỗi công trình xây dựng không chỉ là những khối bê tông, viên gạch, mà là tâm huyết, là tổ ấm, là nền tảng cho sự phát triển của mỗi cá nhân và doanh nghiệp. Do đó, chúng tôi luôn đặt <strong>chất lượng vật liệu</strong> lên hàng đầu.
              </p>
              <p>
                Với phương châm <em>"Chất lượng làm nên thương hiệu"</em>, Tuấn Phương Đào cam kết mang đến những sản phẩm chính hãng, được kiểm định nghiêm ngặt cùng mức giá cạnh tranh nhất.
              </p>
            </div>
            
            <div className="mt-12 grid sm:grid-cols-2 gap-6">
              <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100">
                <p className="text-4xl font-extrabold text-orange-600 mb-2">10+</p>
                <p className="text-gray-900 font-semibold">Năm kinh nghiệm</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <p className="text-4xl font-extrabold text-gray-900 mb-2">5000+</p>
                <p className="text-gray-600 font-semibold">Công trình hoàn thiện</p>
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="grid grid-cols-2 gap-4">
            <img 
              src="https://vlxdlongthinhphat.com/wp-content/uploads/2021/08/vlxd-binh-duong-1.jpg" 
              alt="Kho bãi Tuấn Phương Đào" 
              className="rounded-2xl w-full h-64 object-cover"
            />
            <img 
              src="https://chuyenlammaiton.com/wp-content/uploads/2020/07/ung-dung-ton-lanh-1-600x400.jpg" 
              alt="Xây dựng công trình" 
              className="rounded-2xl w-full h-64 object-cover mt-8"
            />
          </div>
        </div>
      </div>

      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Lý do chọn Tuấn Phương Đào" centered />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {[
              {
                icon: <ShieldCheck size={32} className="text-orange-600" />,
                title: "Chất lượng đảm bảo",
                desc: "100% sản phẩm có nguồn gốc rõ ràng, đạt tiêu chuẩn xây dựng quốc gia."
              },
              {
                icon: <Truck size={32} className="text-orange-600" />,
                title: "Giao hàng tận nơi",
                desc: "Hệ thống xe chuyên dụng phục vụ giao hàng nhanh chóng 24/7."
              },
              {
                icon: <CheckCircle2 size={32} className="text-orange-600" />,
                title: "Giá cả hợp lý",
                desc: "Giá gốc từ nhà máy, chiết khấu cao cho nhà thầu và công trình lớn."
              },
              {
                icon: <Users size={32} className="text-orange-600" />,
                title: "Tư vấn tận tâm",
                desc: "Đội ngũ nhân viên giàu kinh nghiệm, hỗ trợ khách hàng nhiệt tình."
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-orange-50 rounded-xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
