// src/components/Navbar.tsx
import { ShoppingCart, Heart, Search } from "lucide-react";

export default function Navbar() {
  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* 1. Logotip */}
        <div className="text-2xl font-black tracking-wider text-gray-900 cursor-pointer">
          <span className="text-[#A30041]">ANOR</span>SHOP
        </div>

        {/* 2. Navigatsiya menyusi */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-gray-600">
          <a
            href="#"
            className="text-[#A30041] border-b-2 border-[#A30041] pb-1"
          >
            Home
          </a>
          <a href="#" className="hover:text-[#A30041] transition-colors pb-1">
            Shop
          </a>
          <a href="#" className="hover:text-[#A30041] transition-colors pb-1">
            About Us
          </a>
          <a href="#" className="hover:text-[#A30041] transition-colors pb-1">
            Contact Us
          </a>
        </nav>

        {/* 3. O'ng tomon: Qidiruv va Ikonkalar */}
        <div className="flex items-center gap-6">
          <Search className="w-6 h-6" />
          {/* Qidiruv inputi (Faqat kattaroq ekranlarda) */}
          <div className="hidden lg:block relative">
            <input
              type="text"
              placeholder="Kiyimlarni qidirish..."
              className="w-64 bg-gray-55 px-4 py-2 rounded-full text-sm border border-gray-200 focus:outline-none focus:border-[#A30041] transition-all"
            />
          </div>

          {/* Saralanganlar (Wishlist) */}
          <button className="relative p-2 text-gray-700 hover:text-[#A30041] transition-colors">
            {/* like icon joylashgan */}
            <Heart className="w-6 h-6" />
            <span className="absolute top-0 right-0 bg-[#A30041] text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
              0
            </span>
          </button>

          {/* Savatcha (Cart) */}
          <button className="relative p-2 text-gray-700 hover:text-[#A30041] transition-colors">
            <ShoppingCart className="w-6 h-6" />
            <span className="absolute top-0 right-0 bg-[#A30041] text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
              0
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
