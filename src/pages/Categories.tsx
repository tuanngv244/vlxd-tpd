import { useEffect } from "react";
import SectionTitle from "../components/SectionTitle";
import CategoryCard from "../components/CategoryCard";
import { categories } from "../constants/categories";

export default function Categories() {
  useEffect(() => {
    document.title = "Danh Mục Sản Phẩm - Tuấn Phương Đào";
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Tất Cả Danh Mục" 
          subtitle="Khám phá đầy đủ các dòng vật liệu xây dựng mà Tuấn Phương Đào cung cấp. Chúng tôi đa dạng hóa sản phẩm để đáp ứng trọn vẹn nhu cầu của bạn."
          centered
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </div>
  );
}
