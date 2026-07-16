// src/components/Footer.tsx
import { Send, MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    /* Asosiy konteyner: Figmadagi paddinglar pikselma-piksel berildi */
    <footer className="w-full text-gray-900 pt-60px pb-40px lg:pl-72px lg:pr-72px md:px-8 px-4 mt-12 ">
      {/* Flow: Vertical va Gap: 80px mantiqi */}
      <div className="container mx-auto flex flex-col gap-80px">
        {/* 1. Yuqori qism: Bloklar panjarasi */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* 1-Ustun: Brend va Ijtimoiy tarmoqlar */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              {/* Do'kon logotipi va nomi */}
              <div className="text-xl font-black tracking-wider text-gray-950">
                <span className="text-[#A30041]">ANOR</span>SHOP
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Faucibus faucibus pellentesque dictum turpis. Id pellentesque
              turpis massa a id iaculis lorem t...
            </p>
            {/* Ijtimoiy tarmoq doiralari (Figmadagidek tekis ketma-ketlikda) */}
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-700 hover:text-white hover:bg-[#A30041] transition-all border border-gray-200/60 shadow-sm"
              >
                {/* <Facebook className="w-4 h-4 fill-current" /> */}
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-700 hover:text-white hover:bg-[#A30041] transition-all border border-gray-200/60 shadow-sm"
              >
                {/* <Instagram className="w-4 h-4" /> */}
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-700 hover:text-white hover:bg-[#A30041] transition-all border border-gray-200/60 shadow-sm"
              >
                <Send className="w-4 h-4 fill-current" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-700 hover:text-white hover:bg-[#A30041] transition-all border border-gray-200/60 shadow-sm"
              >
                {/* <Youtube className="w-4 h-4" /> */}
              </a>
            </div>
          </div>

          {/* 2-Ustun: Useful Links va Address */}
          <div className="flex flex-col gap-6">
            {/* Figmadagi tepa qism: Address */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FF9E0C] text-white flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 " />
              </div>
              <div className="text-sm">
                <p className="text-gray-400 font-medium">Address</p>
                <p className="text-gray-900 font-bold">
                  Oxford Ave. Cary, NC 27511
                </p>
              </div>
            </div>

            {/* Pastki qism: Useful Links */}
            <div className="space-y-3 pt-2">
              <h4 className="text-base font-bold text-gray-950">
                Useful links
              </h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>
                  <a
                    href="#"
                    className="hover:text-[#A30041] transition-colors"
                  >
                    About us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#A30041] transition-colors"
                  >
                    Contact us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#A30041] transition-colors"
                  >
                    Gallery
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#A30041] transition-colors"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#A30041] transition-colors"
                  >
                    F.A.Q
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* 3-Ustun: Vehicles (Kategoriyalar) va Email */}
          <div className="flex flex-col gap-6">
            {/* Figmadagi tepa qism: Email */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FF9E0C] text-white flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-sm">
                <p className="text-gray-400 font-medium">Email</p>
                <p className="text-gray-900 font-bold truncate max-w-180px">
                  nwiger@yahoo.com
                </p>
              </div>
            </div>

            {/* Pastki qism: Kategoriyalar */}
            <div className="space-y-3 pt-2">
              <h4 className="text-base font-bold text-gray-950">Katalog</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>
                  <a
                    href="#"
                    className="hover:text-[#A30041] transition-colors"
                  >
                    Futbolkalar
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#A30041] transition-colors"
                  >
                    Jinsi Shimlar
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#A30041] transition-colors"
                  >
                    Kurtkalar
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#A30041] transition-colors"
                  >
                    Hudi & Sviterlar
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#A30041] transition-colors"
                  >
                    Klassik kiyimlar
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* 4-Ustun: Download App va Phone */}
          <div className="flex flex-col gap-6">
            {/* Figmadagi tepa qism: Phone */}
            <div className="flex items-start gap-3 ">
              <div className="w-10 h-10 rounded-full bg-[#FF9E0C] text-white flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-sm">
                <p className="text-gray-400 font-medium">Phone</p>
                <p className="text-gray-900 font-bold">+537 547-6401</p>
              </div>
            </div>

            {/* Pastki qism: Download App Market nishonlari */}
            <div className="space-y-3 pt-2">
              <h4 className="text-base font-bold text-gray-950">
                Download App
              </h4>
              <div className="flex flex-col gap-2.5 max-w-140px">
                <a href="#" className="hover:opacity-95 transition-opacity">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                    alt="App Store"
                    className="w-43 h-12 object-contain"
                  />
                </a>
                <a href="#" className="hover:opacity-95 transition-opacity">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                    alt="Google Play"
                    className="w-43 h-12 object-contain"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Quyidagi qism: Mualliflik huquqi matni (Gap: 80px hisobiga uzoqlashdi) */}
        <div className="text-center text-xs text-gray-400 font-medium tracking-wide mt-15">
          © AnorShop {new Date().getFullYear()}. Design by Shi0n
        </div>
      </div>
    </footer>
  );
}
