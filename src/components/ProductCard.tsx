// src/components/ProductCard.tsx
import { type Product } from "../constants/products";
import { Star } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-[#F8F9FA] rounded-2xl p-4 flex flex-col justify-between hover:shadow-md transition-all duration-300 group border border-gray-100 ">
      {/* 1. Mahsulot Rasmi */}
      <div className="w-full aspect-4/3 rounded-xl overflow-hidden bg-gray-200 relative mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* 2. Kategoriya, Nomi va Narxi */}
      <div className="space-y-1">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="text-base font-bold text-gray-900 tracking-tight">
              {product.name}
            </h4>
            <p className="text-xs text-gray-400 font-medium">
              {product.category}
            </p>
          </div>
          <div className="text-right">
            <span className="text-lg font-black text-[#A30041]">
              ${product.price}
            </span>
            <p className="text-[10px] text-gray-400">dona</p>
          </div>
        </div>

        {/* 3. Kiyim Xususiyatlari (Figmadagi ikonkalik qism o'rniga) */}
        <div className="grid grid-cols-2 gap-2 pt-3 pb-4 text-[11px] text-gray-500 border-t border-b border-gray-200/60 my-3">
          <div className="flex items-center gap-1.5">
            <span>Size</span> <span>{product.size}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span></span> <span>{product.fabric}</span>
          </div>
          <div className="flex items-center gap-1.5 col-span-2">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{product.rating} (Sharhlar)</span>
          </div>
        </div>
      </div>

      {/* 4. Tugma */}
      <button className="w-full bg-[#A30041] hover:bg-[#A30041] text-white font-bold text-xs py-3 rounded-xl transition-all shadow-sm active:scale-[0.98]">
        Batafsil ko'rish
      </button>
    </div>
  );
}
