import { Link } from "react-router-dom";
import { Category } from "../types";
import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://bizweb.dktcdn.net/100/317/361/files/cua-hang-vat-lieu-xay-dung.jpg";
  };

  return (
    <Link 
      to={`/categories/${category.slug}`}
      className="group block rounded-xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-orange-900/5 transition-all duration-300 flex flex-col h-full"
    >
      <div className="relative aspect-video overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-gray-900/10 group-hover:bg-transparent transition-colors z-10"></div>
        <img 
          src={category.image} 
          alt={category.name} 
          onError={handleImageError}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-3 md:p-4 flex flex-col flex-grow">
        <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2 truncate group-hover:text-orange-600 transition-colors">
          {category.name}
        </h3>
        <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed mb-4 flex-grow">
          {category.description}
        </p>
        <div className="flex items-center text-orange-600 font-semibold text-sm mt-auto">
          <span>Xem chi tiết</span>
          <ArrowRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
