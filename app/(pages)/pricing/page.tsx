import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";

export default function Pricing() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-slate-900 text-white overflow-hidden flex items-center">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 left-10 w-72 h-72 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute top-40 right-10 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
          </div>

          <div className="container-custom relative z-10 py-24">
            <div className="text-center">
              <div className="inline-block px-4 py-2 bg-green-500/20 rounded-full border border-green-400/30 mb-6">
                <span className="text-green-200 text-sm font-semibold">💰 HARGA & PAKET</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Harga Kompetitif <span className="gradient-text">Terjangkau</span>
              </h1>

              <p className="text-xl md:text-2xl text-green-100 max-w-3xl mx-auto font-light">
                Paket profesional dengan harga terbaik untuk kebutuhan keselamatan dan layanan mesin pabrik Anda
              </p>
            </div>
          </div>
        </section>

        {/* Price List Section */}
        <section className="py-24 bg-white">
          <div className="container-custom">
            <div className="text-center mb-20">
              <div className="inline-block px-4 py-2 bg-green-100 rounded-full mb-6">
                <span className="text-green-600 text-sm font-semibold">📋 DAFTAR HARGA LENGKAP</span>
              </div>
              <h2 className="section-title">Paket Layanan & Harga</h2>
              <p className="section-subtitle max-w-2xl mx-auto">
                Informasi harga lengkap untuk semua layanan kami. Silakan download dokumen resmi untuk detail spesifikasi dan persyaratan.
              </p>
            </div>

            {/* Price Download Card */}
            <div className="max-w-3xl mx-auto mb-16">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl shadow-xl p-12 border border-green-200">
                <div className="flex items-center gap-6 mb-8">
                  <div className="text-6xl">📄</div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Price List Resmi</h3>
                    <p className="text-slate-600 font-light">Periode: 1 Agustus 2025 - 30 September 2026</p>
                  </div>
                </div>

                <p className="text-slate-600 font-light mb-8 leading-relaxed">
                  Download dokumen harga lengkap yang berisi daftar paket untuk:
                </p>

                <ul className="space-y-3 mb-8 text-slate-700">
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 font-bold text-lg">✓</span>
                    <span className="font-light">Isi ulang tabung pemadam (Foam, Powder, CO2)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 font-bold text-lg">✓</span>
                    <span className="font-light">Tabung baru dan ganti selang</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 font-bold text-lg">✓</span>
                    <span className="font-light">Service mesin industri</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 font-bold text-lg">✓</span>
                    <span className="font-light">Peralatan keselamatan dan aksesori</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 font-bold text-lg">✓</span>
                    <span className="font-light">Maintenance berkala dan konsultasi teknis</span>
                  </li>
                </ul>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="/files/price-list.pdf"
                    download
                    className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-shadow font-semibold"
                  >
                    📥 Download Price List PDF
                  </a>
                  <a
                    href="/contact"
                    className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors font-semibold"
                  >
                    📞 Hubungi untuk Info Lebih Lanjut
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Info */}
        <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Informasi Tambahan</h2>

              <div className="space-y-8">
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
                  <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                    <span className="text-2xl">💳</span>
                    Metode Pembayaran
                  </h3>
                  <p className="text-slate-600 font-light mb-4">Kami menerima pembayaran melalui:</p>
                  <ul className="space-y-2 text-slate-600 font-light">
                    <li>✓ Bank SinarMas</li>
                    <li>✓ Bank Mandiri</li>
                    <li>✓ Transfer langsung (pembayaran atas dasar tagihan)</li>
                  </ul>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
                  <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                    <span className="text-2xl">📍</span>
                    Area Cakupan & Pengiriman
                  </h3>
                  <p className="text-slate-600 font-light">
                    Layanan utama di Pekanbaru dan sekitarnya. Untuk area luar Pekanbaru, hubungi kami untuk koordinasi pengiriman dan estimasi biaya tambahan.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
                  <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                    <span className="text-2xl">⏱️</span>
                    Response Time & Garansi
                  </h3>
                  <p className="text-slate-600 font-light mb-4">
                    <strong className="text-slate-900">Response Time:</strong> Kurang dari 1 jam untuk emergency support
                  </p>
                  <p className="text-slate-600 font-light">
                    <strong className="text-slate-900">Garansi:</strong> Semua pekerjaan dijamin dengan standar kualitas internasional
                  </p>
                </div>
              </div>

              <div className="mt-12 p-8 bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl border-2 border-green-300 text-center">
                <p className="text-slate-700 font-light mb-6">
                  Harga di atas dapat berubah sesuai kondisi pasar. Untuk penawaran terbaik dan konsultasi gratis, silakan hubungi kami.
                </p>
                <a
                  href="/contact"
                  className="inline-block px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-shadow font-semibold"
                >
                  Hubungi Untuk Konsultasi Gratis
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
