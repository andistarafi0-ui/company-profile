import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";

export default function Services() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden flex items-center">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute top-40 right-10 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
          </div>

          <div className="container-custom relative z-10 py-24">
            <div className="text-center">
              <div className="inline-block px-4 py-2 bg-purple-500/20 rounded-full border border-purple-400/30 mb-6">
                <span className="text-purple-200 text-sm font-semibold">🔧 LAYANAN KAMI</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Solusi Keselamatan <span className="gradient-text">Profesional</span>
              </h1>

              <p className="text-xl md:text-2xl text-purple-100 max-w-3xl mx-auto font-light">
                Layanan pengisian tabung pemadam kebakaran dan service mesin dengan standar keselamatan internasional
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-24 bg-white">
          <div className="container-custom">
            <div className="text-center mb-20">
              <div className="inline-block px-4 py-2 bg-purple-100 rounded-full mb-6">
                <span className="text-purple-600 text-sm font-semibold">✨ LAYANAN UTAMA</span>
              </div>
              <h2 className="section-title">Kami Siap Melayani Kebutuhan Anda</h2>
              <p className="section-subtitle max-w-2xl mx-auto">
                Berbagai layanan profesional untuk memastikan keselamatan dan efisiensi pabrik Anda
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/pricing"
                  className="inline-block px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-shadow font-semibold"
                >
                  📊 Lihat Harga & Paket
                </a>
                <a
                  href="/files/price-list.pdf"
                  download
                  className="inline-block px-6 py-2 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-semibold"
                >
                  📥 Download Price List
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Isi Ulang Tabung Pemadam",
                  icon: "🧯",
                  color: "from-red-500 to-orange-500",
                  features: [
                    "Foam, Powder, CO2",
                    "Tabung berbagai ukuran",
                    "Pengisian standar SNI",
                    "Pemeriksaan tekanan",
                  ],
                  duration: "2 minggu sejak PO diterima",
                },
                {
                  title: "Tabung Baru & Ganti Selang",
                  icon: "🔧",
                  color: "from-amber-500 to-orange-500",
                  features: [
                    "Tabung pemadam baru",
                    "Ganti selang berkualitas",
                    "Ampere dan aksesori",
                    "Instalasi profesional",
                  ],
                  duration: "2 minggu sejak PO diterima",
                },
                {
                  title: "Service Mesin Industri",
                  icon: "⚙️",
                  color: "from-blue-500 to-cyan-500",
                  features: [
                    "Butterfly Valve service",
                    "Compressor maintenance",
                    "Actuator Pneumatic repair",
                    "Troubleshooting teknis",
                  ],
                  duration: "2 minggu sejak PO diterima",
                },
                {
                  title: "Peralatan Keselamatan",
                  icon: "🛡️",
                  color: "from-green-500 to-emerald-500",
                  features: [
                    "Perlengkapan safety",
                    "Standar internasional",
                    "Konsultasi keselamatan",
                    "Inspeksi berkala",
                  ],
                  duration: "2 minggu sejak PO diterima",
                },
                {
                  title: "Maintenance Berkala",
                  icon: "🔍",
                  color: "from-purple-500 to-pink-500",
                  features: [
                    "Maintenance preventif",
                    "Inspeksi rutin",
                    "Laporan detail",
                    "Solusi darurat 24/7",
                  ],
                  duration: "2 minggu sejak PO diterima",
                },
                {
                  title: "Konsultasi Teknis",
                  icon: "💡",
                  color: "from-indigo-500 to-purple-500",
                  features: [
                    "Konsultasi gratis",
                    "Rekomendasi sistem",
                    "Solusi custom",
                    "Dukungan teknis",
                  ],
                  duration: "2 minggu sejak PO diterima",
                },
              ].map((service, index) => (
                <div
                  key={index}
                  className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-slate-100 overflow-hidden card-hover"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-all duration-300`}></div>

                  <div className="relative z-10">
                    <div className="text-6xl mb-6 inline-block transform group-hover:scale-125 transition-transform duration-300">
                      {service.icon}
                    </div>

                    <h3 className="text-2xl font-bold mb-6 text-slate-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all">
                      {service.title}
                    </h3>

                    <ul className="space-y-3 mb-6">
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-start gap-3 text-slate-600 group-hover:text-slate-700 font-light">
                          <span className={`inline-block w-2 h-2 rounded-full mt-2 bg-gradient-to-r ${service.color} flex-shrink-0`}></span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mb-6 p-3 bg-amber-50 rounded-lg border border-amber-200">
                      <p className="text-sm text-amber-900 font-semibold">⏱️ Durasi: {service.duration}</p>
                    </div>

                    <div className={`h-1 w-full bg-gradient-to-r ${service.color} rounded-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
                  </div>

                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 rounded-full -mr-12 -mt-12 transition-all duration-300`}></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
          <div className="container-custom">
            <div className="text-center mb-20">
              <div className="inline-block px-4 py-2 bg-blue-100 rounded-full mb-6">
                <span className="text-blue-600 text-sm font-semibold">⭐ KEUNGGULAN KAMI</span>
              </div>
              <h2 className="section-title">Mengapa Memilih Alfitara Jaya?</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-blue-100">
                    <span className="text-2xl">✓</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Bersertifikat SNI</h3>
                  <p className="text-slate-600 font-light">Semua layanan sesuai dengan standar nasional Indonesia dan internasional</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-purple-100">
                    <span className="text-2xl">✓</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Tim Profesional</h3>
                  <p className="text-slate-600 font-light">Teknisi berpengalaman lebih dari 10 tahun di industri kelapa sawit</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-green-100">
                    <span className="text-2xl">✓</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Harga Kompetitif</h3>
                  <p className="text-slate-600 font-light">Tarif terjangkau tanpa mengorbankan kualitas layanan profesional</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-pink-100">
                    <span className="text-2xl">✓</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Response Cepat</h3>
                  <p className="text-slate-600 font-light">Layanan emergency 24/7 dengan waktu respons kurang dari 1 jam</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-r from-blue-600 to-purple-600 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          </div>

          <div className="container-custom relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Siap untuk Layanan Terbaik?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto font-light">
              Hubungi kami hari ini untuk konsultasi gratis dan penawaran khusus
            </p>
            <a href="/contact" className="btn-primary inline-block">
              Hubungi Kami Sekarang →
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
