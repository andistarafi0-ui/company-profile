import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden flex items-center">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container-custom relative z-10 py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="fade-in">
            <div className="inline-block px-4 py-2 bg-blue-500/20 rounded-full border border-blue-400/30 mb-6">
              <span className="text-blue-200 text-sm font-semibold">🔥 Solusi Keselamatan Kerja</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              CV Alfitara <span className="gradient-text">Jaya</span>
            </h1>

            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed font-light">
              Layanan profesional pengisian tabung pemadam kebakaran dan service mesin untuk industri kelapa sawit dengan standar SNI
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/about" className="btn-primary">
                Pelajari Lebih Lanjut
              </Link>
              <Link href="/contact" className="btn-secondary">
                Hubungi Kami
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
              <div>
                <div className="text-3xl font-bold text-blue-300">10+</div>
                <div className="text-sm text-slate-300">Tahun Pengalaman</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-300">500+</div>
                <div className="text-sm text-slate-300">Pabrik Terlayani</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-300">24/7</div>
                <div className="text-sm text-slate-300">Layanan Darurat</div>
              </div>
            </div>
          </div>

          {/* Right side - Visual element */}
          <div className="hidden md:block relative h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-3xl backdrop-blur-xl border border-white/10 flex items-center justify-center">
              <div className="text-center">
                <div className="text-7xl mb-4 animate-bounce">🔥</div>
                <p className="text-2xl font-bold text-blue-100">Keselamatan Utama</p>
                <p className="text-slate-300 mt-2">Standar Internasional</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-sm text-slate-300">Scroll untuk lanjut</span>
          <svg className="w-6 h-6 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
