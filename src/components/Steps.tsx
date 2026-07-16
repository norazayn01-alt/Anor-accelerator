// src/components/Steps.tsx

interface StepItem {
  id: number;
  title: string;
  description: string;
}

const STEPS_DATA: StepItem[] = [
  {
    id: 1,
    title: "Mukammal kiyimni tanlang",
    description:
      "Keng assortimentdagi premium kiyimlarimiz orasidan o'zingizga yoqqanini va o'lchamingizni osongina tanlang.",
  },
  {
    id: 2,
    title: "Savatchaga qo'shing",
    description:
      "Tanlagan mahsulotlaringizni savatchaga to'plang va buyurtmani rasmiylashtirish tugmasini bosing.",
  },
  {
    id: 3,
    title: "To'lov va manzilni kiriting",
    description:
      "O'zingizga qulay to'lov turini tanlang hamda yetkazib berish manzilini aniq ko'rsating.",
  },
  {
    id: 4,
    title: "Buyurtmani qabul qiling",
    description:
      "Biz buyurtmangizni tez fursatda mutlaqo bepul qilib uyingizgacha yetkazib beramiz. Xariddan rohatlaning!",
  },
];

export default function Steps() {
  return (
    <section className="w-full pt-60px pb-60px lg:pl-158px lg:pr-72px px-6 mt-12">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Chap tomon: Chiroyli rasm bloki */}
        <div className="w-full md:w-1/2">
          <div className="w-full aspect-square max-w-450px mx-auto rounded-3xl overflow-hidden shadow-md bg-gray-100 relative group">
            <img src="/dress.png" alt="" />
            <div className="absolute inset-0 flex items-center justify-center font-mono text-sm  rounded-3xl m-4">
              
            </div>
          </div>
        </div>

        {/* O'ng tomon: Qadamlar ro'yxati */}
        <div className="w-full md:w-1/2 space-y-8">
          {STEPS_DATA.map((step) => (
            <div key={step.id} className="flex gap-4 items-start group">
              {/* Raqam aylanasi */}
              <div className="w-7 h-7 bg-[#A30041] text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-sm transition-transform group-hover:scale-110">
                {step.id}
              </div>

              {/* Matn qismi */}
              <div className="space-y-1">
                <h3 className="text-base font-bold text-gray-900 tracking-tight transition-colors group-hover:text-[#A30041]">
                  {step.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed max-w-md">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
