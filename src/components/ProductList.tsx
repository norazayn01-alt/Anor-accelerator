// src/components/ProductList.tsx
import { ArrowRight } from 'lucide-react';
import { PRODUCTS_DATA } from '../constants/products';
import ProductCard from './ProductCard';

export default function ProductList() {
  return (
    /* Asosiy konteyner: Figmadagi paddinglarni aniq px qiymatda beramiz */
    <section className="w-full pt-60px pb-60px lg:pl-72px lg:pr-72px md:px-8 px-4 mt-12">
      
      {/* Flow: Vertical va Gap: 40px mantiqi shu yerda — sarlavha va grid o'rtasi 40px bo'ladi */}
      <div className="flex flex-col gap-40px">
        
        {/* 1. Sarlavha qismi */}
        <div className="flex justify-between items-center w-full">
          <h2 className="text-2xl md:text-4xl font-black text-gray-950 tracking-tight max-w-md leading-tight">
            O'zingizga mos mukammal kiyimni tanlang
          </h2>
          <button className="flex items-center gap-1 text-sm font-bold text-gray-900 hover:text-[#A30041] transition-colors group shrink-0">
            Barchasi
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 2. Mahsulotlar Grid panjarasi */}
        {/* Cardlar bir-biriga yopishmasligi uchun Tailwind-ning standart gap-8 (32px) yoki gap-6 klassidan foydalanamiz */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {PRODUCTS_DATA.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
}