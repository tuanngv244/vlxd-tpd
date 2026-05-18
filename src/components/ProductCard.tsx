import { Product } from "../types";
import { Download } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://bizweb.dktcdn.net/100/317/361/files/cua-hang-vat-lieu-xay-dung.jpg";
  };

  const handleDownload = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(product.image);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${product.name}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Lỗi khi tải ảnh:', error);
      window.open(product.image, '_blank');
    }
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full group">
      <div className="aspect-[4/3] bg-gray-100 overflow-hidden relative shrink-0">
        <img 
          src={product.image} 
          alt={product.name} 
          onError={handleImageError}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent"></div>
      </div>
      <div className="p-3 md:p-4 flex flex-col flex-grow">
        <h3 className="text-base font-bold text-gray-900 mb-2 leading-tight group-hover:text-orange-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4 flex-grow">
          {product.description}
        </p>
        <button 
          onClick={handleDownload}
          title="Tải ảnh sản phẩm"
          className="mt-auto w-full inline-flex items-center justify-center gap-2 bg-gray-50 hover:bg-orange-50 text-gray-700 hover:text-orange-600 border border-gray-200 hover:border-orange-200 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
        >
          <Download size={16} />
          Tải ảnh
        </button>
      </div>
    </div>
  );
}
