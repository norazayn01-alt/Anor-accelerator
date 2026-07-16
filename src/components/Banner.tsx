// src/components/banner.tsx
import { ArrowRight } from 'lucide-react';

export default function Banner() {
  return (
    <section className="w-full h-112 bg-[#A30041] text-white pt-60px pb-60px lg:pl-72px lg:pr-72px md:px-8 px-4 mt-12 rounded-[20px] relative overflow-hidden shadow-lg">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
        
        <div className="w-full md:w-2/3 flex flex-col items-start gap-10px text-left">
          <h2 className="pt-10 text-3xl md:text-5xl font-black tracking-tight max-w-xl leading-tight">
            Kolleksiyamizdan bahramand bo'ling va chegirmalarni o'tkazib yubormang.
          </h2>
          <p className="text-gray-200 text-xs md:text-sm max-w-lg font-light leading-relaxed opacity-90">
            E-pochtangizni kiriting va birinchilardan bo'lib maxsus takliflar hamda 20% gacha bo'lgan eksklyuziv chegirmalardan xabardor bo'ling.
          </p>

          <div className="w-full max-w-md bg-white p-2 rounded-full flex items-center justify-between shadow-md border border-gray-100 mt-4">
            <input 
              type="email" 
              placeholder="E-pochtangizni kiriting..." 
              className="w-full bg-transparent pl-4 pr-2 text-gray-900 text-sm focus:outline-none placeholder-gray-400"
            />
            <button className="bg-[#FF9E0C] hover:bg-[#FF9E0C]/90 text-gray-900 font-bold text-xs px-6 py-3 rounded-full flex items-center gap-1 shrink-0 transition-all active:scale-95">
              Obuna bo'lish
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="w-full md:w-1/3 flex justify-center md:justify-end relative min-h-180px md:min-h-240px">
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <span className="text-white text-[150px] font-black select-none tracking-tighter">ANOR</span>
          </div>
        </div>

      </div>
      <div className="absolute inset-0 bg-black/5 pointer-events-none mix-blend-overlay"></div>
    </section>
  );
}