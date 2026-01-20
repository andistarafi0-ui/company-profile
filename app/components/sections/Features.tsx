export default function Features() {
  const features = [
    {
      icon: "🔥",
      title: "Berstandar Nasional",
      description: "Pengisian tabung pemadam kebakaran sesuai standar SNI dan regulasi terkini",
      color: "from-red-500 to-orange-500",
    },
    {
      icon: "👨‍🔧",
      title: "Tim Profesional",
      description: "Teknisi bersertifikat dengan pengalaman lebih dari 10 tahun di industri",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: "⚙️",
      title: "Perawatan Mesin",
      description: "Service berkala dan perbaikan mesin produksi kelapa sawit yang andal",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: "✅",
      title: "Terpercaya & Aman",
      description: "Kepercayaan pabrik adalah aset terbesar kami, keselamatan kerja prioritas utama",
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="container-custom">
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-2 bg-blue-100 rounded-full mb-6">
            <span className="text-blue-600 text-sm font-semibold">✨ MENGAPA MEMILIH KAMI</span>
          </div>
          <h2 className="section-title">Komitmen Kami untuk Keunggulan</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Kami menawarkan solusi terbaik dengan standar internasional dan tim profesional
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl card-hover overflow-hidden border border-slate-100`}
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-all duration-300`}></div>

              <div className="relative z-10">
                <div className={`text-6xl mb-6 inline-block transform group-hover:scale-125 transition-transform duration-300`}>
                  {feature.icon}
                </div>

                <h3 className="text-2xl font-bold mb-3 text-slate-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all">
                  {feature.title}
                </h3>

                <p className="text-slate-600 group-hover:text-slate-700 transition-colors font-light leading-relaxed">
                  {feature.description}
                </p>

                <div className={`mt-6 h-1 w-12 bg-gradient-to-r ${feature.color} rounded-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
              </div>

              {/* Corner accent */}
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-full -mr-10 -mt-10 transition-all duration-300`}></div>
            </div>
          ))}
        </div>

        {/* Bottom accent */}
        <div className="mt-20 p-8 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-2xl border border-blue-200/30 backdrop-blur">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">SNI Certified</div>
              <p className="text-slate-600">Standar Nasional Indonesia</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">24/7 Ready</div>
              <p className="text-slate-600">Siap Melayani Kapan Saja</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-pink-600 mb-2">500+ Pabrik</div>
              <p className="text-slate-600">Kepercayaan Industri</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
