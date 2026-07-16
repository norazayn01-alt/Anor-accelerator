// src/components/Advantages.tsx
import { Truck, ShieldCheck, Headphones } from "lucide-react";

interface AdvantageItem {
  id: number;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ADVANTAGES_DATA: AdvantageItem[] = [
  {
    id: 1,
    title: "Bepul Yetkazib Berish",
    description:
      "Barcha shahar va viloyatlar bo'ylab mutlaqo bepul va tezkor yetkazib berish xizmati.",
    icon: Truck,
  },
  {
    id: 2,
    title: "Sifat Kafolati",
    description:
      "Faqat premium va brend mahsulotlar. 100% xavfsiz va kafolatlangan xarid.",
    icon: ShieldCheck,
  },
  {
    id: 3,
    title: "24/7 Qo'llab-quvvatlash",
    description:
      "Sizda savollar bormi? Istalgan vaqtda yordam ko'rsatishga tayyor mutaxassislar.",
    icon: Headphones,
  },
];

export default function Advantages() {
  return (
    <section className="h-78 py-16 rounded-3xl mt-12 gap-7">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-7">
        {ADVANTAGES_DATA.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-gray-50/80 transition-all duration-300 group"
            >
              {/* Ikonka aylanasi */}
              <div className="w-16 h-16 text-[#A30041] flex items-center justify-center mb-3 transition-all duration-30">
                <Icon className="w-16 h-16" />
              </div>

              {/* Sarlavha va Matn */}
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
