import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { categories } from "../constants/categories";
import { products } from "../constants/products";
import SectionTitle from "../components/SectionTitle";
import ProductCard from "../components/ProductCard";
import { ArrowLeft } from "lucide-react";

export default function CategoryDetail() {
  const { slug } = useParams<{ slug: string }>();
  
  const category = categories.find(c => c.slug === slug);
  const categoryProducts = products.filter(p => p.categorySlug === slug);

  useEffect(() => {
    if (category) {
      document.title = `${category.name} - Tuấn Phương Đào`;
    } else {
      document.title = "Không tìm thấy danh mục - Tuấn Phương Đào";
    }
  }, [category]);

  if (!category) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Không tìm thấy danh mục</h2>
        <p className="text-gray-500 mb-8 max-w-md">Rất tiếc, danh mục bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.</p>
        <Link to="/categories" className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
          Quay lại danh mục
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-20">
      {/* Category Banner */}
      <div className="relative h-[300px] md:h-[400px] hidden md:flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gray-900/60 z-10"></div>
        <img 
          src={category.image} 
          alt={category.name} 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center px-4 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            {category.name}
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
            {category.description}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 md:mt-12">
        <Link to="/categories" className="inline-flex items-center text-orange-600 font-semibold mb-6 md:mb-8 hover:text-orange-700 transition">
          <ArrowLeft size={20} className="mr-2" />
          Quay lại danh mục
        </Link>

        {/* Mobile Title */}
        <h1 className="md:hidden text-3xl font-extrabold text-gray-900 mb-8 border-b border-gray-100 pb-4">
          {category.name}
        </h1>

        {categoryProducts.length > 0 ? (
          <>
            <div className="hidden md:block">
              <SectionTitle title="Sản phẩm thuộc danh mục" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {categoryProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20 bg-gray-50 rounded-2xl border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Đang cập nhật sản phẩm</h3>
            <p className="text-gray-500">Chúng tôi đang cập nhật các sản phẩm cho danh mục này. Vui lòng quay lại sau.</p>
          </div>
        )}
      </div>
    </div>
  );
}
