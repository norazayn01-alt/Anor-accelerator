// src/components/Facts.tsx
import { Users, Briefcase, MapPin, Award } from 'lucide-react';

interface FactItem {
  id: number;
  value: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const FACTS_DATA: FactItem[] = [
  { id: 1, value: '10k+', label: 'Happy Clients', icon: Users },
  { id: 2, value: '50+', label: 'Premium Brands', icon: Briefcase },
  { id: 3, value: '5+', label: 'Physical Stores', icon: MapPin },
  { id: 4, value: '99%', label: 'Satisfied', icon: Award },
];

export default function Facts() {
  return (
    /* Asosiy qizil banner: Figmadagi paddinglar aynan px o'lchamida berildi */
    <section className="w-full h-117 bg-[#A30041] text-white pt-60px pb-60px lg:pl-72px lg:pr-72px md:px-8 px-4 mt-12 rounded-3xl relative overflow-hidden shadow-lg">
      
      {/* Flow: Vertical va Gap: 10px mantiqi */}
      <div className="container mx-auto flex flex-col items-center text-center gap-10px relative z-10">
        
        {/* Sarlavha va Kichik matn */}
        <h2 className="text-3xl md:text-5xl font-black tracking-tight pt-14">
          Facts In Numbers
        </h2>
        <p className="text-gray-200 text-xs md:text-sm max-w-2xl font-light leading-relaxed pt-12">
          Biz mijozlarimizga faqatgina eng sifatli kiyimlarni taqdim etib kelmoqdamiz. 
          Raqamlarimiz bizning sifatimiz va ishonchliligimizdan dalolat beradi.
        </p>

        {/* Oq kartochkalar qismi (Grid): Orasidagi masofa chiroyli chiqishi uchun gap-6 qo'llandi */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full h-40 mt-8 pt-8">
          {FACTS_DATA.map((fact) => {
            const Icon = fact.icon;
            return (
              <div 
                key={fact.id} 
                className="bg-white text-gray-900 rounded-2xl p-5 flex items-center gap-4 border border-gray-100 shadow-sm transition-transform duration-300 hover:-translate-y-1"
              >
                {/* Sariq/To'q sariq fonli ikonka wrapperi */}
                <div className="w-12 h-12 bg-[#FF9E0C] text-white rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                
                {/* Raqam va Yozuv */}
                <div className="text-left space-y-0.5">
                  <h3 className="text-xl font-black text-gray-950 tracking-tight leading-none">
                    {fact.value}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium">
                    {fact.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Orqa fondagi chiziqli tekstura (Figma dizaynidagidek) */}
      <div className="absolute inset-0 bg-black/5 pointer-events-none mix-blend-overlay"></div>
    </section>
  );
}