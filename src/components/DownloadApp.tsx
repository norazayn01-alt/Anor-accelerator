// src/components/DownloadApp.tsx

export default function DownloadApp() {
  return (
    /* Asosiy konteyner: Figmadagi paddinglarni aniq px qiymatlarda beramiz, fon oq */
    <section className="w-full pt-45px pb-45px lg:pl-158px lg:pr-72px md:px-8 px-4 mt-12  overflow-hidden">
      {/* Flow: Horizontal va Gap: 110px mantiqi shu yerda */}
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between lg:gap-110px md:gap-12 gap-8">
        {/* Chap tomon: Matnlar va Yuklab olish tugmalari */}
        <div className="w-full md:w-1/2 flex flex-col gap-6 text-center md:text-left">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-black text-gray-950 tracking-tight leading-none">
              Download <br className="hidden md:inline" /> mobile app
            </h2>
            <p className="text-gray-500 text-xs md:text-sm max-w-md leading-relaxed">
              Bizning mobil ilovamiz orqali ANOR.SHOP do'konidan xarid qilish
              yanada osonroq! Yangi kolleksiyalar, eksklyuziv chegirmalar va
              tezkor buyurtma berish imkoniyati doimo yoningizda.
            </p>
          </div>

          {/* App Store & Google Play tugmalari */}
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 pt-2">
            {/* App Store */}
            <a
              href="#"
              className="hover:opacity-90 transition-opacity shrink-0"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/app-store.png"
                alt="Download on the App Store"
                className="h-10 md:h-12 object-contain"
                // Agar rasmingiz bo'lmasa, vaqtincha mock qilib oq/qora tugma ko'rinishida tursin
                onError={(e) => {
                  e.currentTarget.src =
                    "https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg";
                }}
              />
            </a>

            {/* Google Play */}
            <a
              href="#"
              className="hover:opacity-90 transition-opacity shrink-0"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/google-play.png"
                alt="Get it on Google Play"
                className="h-10 md:h-12 object-contain"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg";
                }}
              />
            </a>
          </div>
        </div>

        {/* O'ng tomon: Telefon maketlari */}
        <div className="w-full md:w-1/2 h-158 flex justify-center md:justify-end relative min-h-300px md:min-h-400px">
          <div className="relative w-full h-158 max-w-400px md:max-w-none flex justify-center md:justify-end">
            {/* Haqiqiy rasm tegi — o'lchamlari va joylashuvi Figma stilida */}
            <img
              src="/component1.png"
              alt="ANORSHOP Mobile App Mockup"
              className="w-full max-w-420px h-auto object-contain bottom--45px relative z-10"
            />

            {/* Orqa fondagi nafis oq/kulrang aylana dekoratsiya */}
            <div className="w-340px h-340px flex items-center justify-center absolute md:right-10 top-6 z-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
