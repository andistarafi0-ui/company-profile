import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-white">
      {/* Top section */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-400 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold">A</span>
              </div>
              <div>
                <div className="font-bold">Alfitara</div>
                <div className="text-xs text-blue-300">Jaya</div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-3">
              Mitra terpercaya dalam keselamatan kerja dan efisiensi operasional pabrik kelapa sawit. Kami menyediakan isi ulang tabung pemadam api, peralatan keselamatan, dan jasa service mesin industri.
            </p>
            <p className="text-slate-500 text-xs">© 2024 CV Alfitara Jaya. All rights reserved.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Menu</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-slate-400 hover:text-blue-300 transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-400 hover:text-blue-300 transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-slate-400 hover:text-blue-300 transition-colors">
                  Layanan
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-blue-300 transition-colors">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Layanan</h3>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li className="hover:text-blue-300 transition-colors cursor-pointer">Pengisian Pemadam</li>
              <li className="hover:text-blue-300 transition-colors cursor-pointer">Service Mesin</li>
              <li className="hover:text-blue-300 transition-colors cursor-pointer">Inspeksi Keselamatan</li>
              <li className="hover:text-blue-300 transition-colors cursor-pointer">Emergency 24/7</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Hubungi Kami</h3>
            <div className="space-y-4 text-slate-400 text-sm">
              <div className="flex items-start gap-3">
                <span className="text-blue-400 mt-1 flex-shrink-0">📍</span>
                <div>
                  <div className="font-semibold text-white">Alamat</div>
                  <p>Perum. Damai Langgeng Blok 1-2 No 16, Pekanbaru, Riau</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-400 mt-1 flex-shrink-0">📞</span>
                <div>
                  <div className="font-semibold text-white">Telepon</div>
                  <a href="tel:+62811760107" className="hover:text-blue-300 transition-colors">
                    +62 811 760 107
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-400 mt-1 flex-shrink-0">📧</span>
                <div>
                  <div className="font-semibold text-white">Email</div>
                  <a href="mailto:alfitarajaya@yahoo.com" className="hover:text-blue-300 transition-colors">
                    alfitarajaya@yahoo.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-400 mt-1 flex-shrink-0">🕐</span>
                <div>
                  <div className="font-semibold text-white\">Jam Operasional</div>
                  <p>24/7 - Layanan Darurat</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-400 text-sm">
              &copy; {currentYear} CV Alfitara Jaya. Hak Cipta Dilindungi.
            </p>
            <div className="flex gap-8">
              <a href="#" className="text-slate-400 hover:text-blue-300 transition-colors text-sm font-semibold">
                Privacy
              </a>
              <a href="#" className="text-slate-400 hover:text-blue-300 transition-colors text-sm font-semibold">
                Terms
              </a>
              <div className="flex gap-4">
                <a href="#" className="text-slate-400 hover:text-blue-300 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20v-7.21H5.73V9.25h2.56V7.69c0-2.54 1.55-3.93 3.83-3.93 1.09 0 2.02.08 2.29.12v2.65h-1.57c-1.23 0-1.47.58-1.47 1.43v1.87h2.94l-.38 3.54h-2.56V20"/></svg>
                </a>
                <a href="#" className="text-slate-400 hover:text-blue-300 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 1.5h-5v3.5h5v-3.5m-6 0H8v10h3.5v-5.5h1.5V12h-1.5v2h-3.5V4.5m6 0v3.5h3.5V4.5h-3.5m0 5.5v5.5h3.5v-5.5h-3.5"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient accent */}
      <div className="h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"></div>
    </footer>
  );
}
