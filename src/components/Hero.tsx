// src/components/Hero.tsx
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-[#A30041] text-white rounded-3xl overflow-hidden mt-6 relative">
      <div className="container mx-auto px-8 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Chap tomon: Matnlar va CTA (Call to Action) */}
        <div className="max-w-xl space-y-6 text-center md:text-left z-10">
          <span className="bg-white/20 text-white text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
            Yangi Kolleksiya 2026
          </span>
          <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight ">
            Uslubingizni yangi bosqichga olib chiqing
          </h1>
          <p className="text-gray-200 text-sm md:text-base font-light max-w-md">
            Eng so'nggi urfdagi, sifatli va qulay kiyimlar to'plami allaqachon
            sotuvda. O'zingizga mos mukammal obrazni bugunoq toping.
          </p>
          <div className="pt-2">
            <button className="bg-[#FF9E0C] hover:bg-[#FF9E0C] text-sm text-gray-900 font-bold w-39 h-10 px-7 py-4 rounded-full inline-flex items-center shadow-lg hover:shadow-xl transition-all group">
              Xarid qilish
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* O'ng tomon: Rasm joylashadigan joy */}
        <div className="w-full md:w-1/2 flex justify-center relative min-h-300px md:min-h-450px pr-30px ">
          {/* Hozircha joy ajratib turamiz, keyinchalik kiyim/model rasmini 'src'ga qo'yasiz */}
        </div>
        <div className="border-[#A30041] rounded-3xl">
          <img className="border-[#A30041] rounded-3xl"
            src="https://images.unsplash.com/photo-1748761751254-2f53ebe9bd21?q=80&w=1360&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
          />
        </div>
      </div>

      {/* Orqa fondagi chiziqlar (Figma stilida elementlar) */}
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
    </section>
  );
}
