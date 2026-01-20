"use client";

import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import Image from "next/image";
import { useState } from "react";

export default function About() {
  const galleryImages = [
    { src: "/images/WhatsApp Image 2021-09-27 at 12.46.42.jpeg", alt: "Workshop Mesin Press" },
    { src: "/images/WhatsApp Image 2021-09-27 at 13.35.56.jpeg", alt: "Sistem Pengisian" },
    { src: "/images/WhatsApp Image 2021-09-27 at 13.39.37.jpeg", alt: "Testing Equipment" },
    { src: "/images/WhatsApp Image 2021-09-27 at 13.39.38(1).jpeg", alt: "Fasilitas Workshop" },
    { src: "/images/WhatsApp Image 2021-09-27 at 13.39.38.jpeg", alt: "Peralatan Profesional" },
    { src: "/images/WhatsApp Image 2021-09-27 at 13.47.23.jpeg", alt: "Tabung Pemadam" },
    { src: "/images/WhatsApp Image 2021-09-27 at 13.48.23.jpeg", alt: "Service Mesin" },
    { src: "/images/WhatsApp Image 2021-09-27 at 13.56.11.jpeg", alt: "Teknisi Bekerja" },
    { src: "/images/WhatsApp Image 2021-10-27 at 14.04.44.jpeg", alt: "Spare Parts" },
  ];

  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden flex items-center">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
          </div>

          <div className="container-custom relative z-10 py-24">
            <div className="text-center">
              <div className="inline-block px-4 py-2 bg-blue-500/20 rounded-full border border-blue-400/30 mb-6">
                <span className="text-blue-200 text-sm font-semibold">📖 TENTANG KAMI</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                CV Alfitara <span className="gradient-text">Jaya</span>
              </h1>

              <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto font-light">
                Mitra terpercaya dalam menjaga keselamatan kerja dan efisiensi operasional industri kelapa sawit Indonesia
              </p>
            </div>
          </div>
        </section>

        {/* Visi Section */}
        <section className="py-24 bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-block px-4 py-2 bg-blue-100 rounded-full mb-6">
                  <span className="text-blue-600 text-sm font-semibold">✨ VISI KAMI</span>
                </div>
                <h2 className="section-title">Menjadi Mitra Terpercaya</h2>
                <p className="text-slate-600 text-lg leading-relaxed mb-6 font-light">
                  Menjadi mitra terpercaya dalam menjaga keselamatan kerja dan efisiensi operasional pabrik kelapa sawit di Indonesia dengan solusi profesional dan terjangkau.
                </p>
                <p className="text-slate-600 text-lg leading-relaxed font-light">
                  Kami berkomitmen memberikan layanan isi ulang tabung pemadam (Foam, Powder, CO2), peralatan keselamatan, dan service mesin industri (Butterfly Valve, Compressor, Pneumatic) berkualitas tinggi untuk kebutuhan pabrik kelapa sawit.
                </p>
              </div>
              <div className="relative h-96">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-3xl backdrop-blur-xl border border-white/10 flex items-center justify-center overflow-hidden">
                  <div className="text-center">
                    <div className="text-7xl mb-4">🎯</div>
                    <p className="text-2xl font-bold text-blue-900">Visi Jangka Panjang</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Misi Section */}
        <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div className="relative h-96 order-last md:order-first">
                <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-3xl backdrop-blur-xl border border-white/10 flex items-center justify-center overflow-hidden">
                  <div className="text-center">
                    <div className="text-7xl mb-4">🚀</div>
                    <p className="text-2xl font-bold text-green-900">Misi Operasional</p>
                  </div>
                </div>
              </div>
              <div>
                <div className="inline-block px-4 py-2 bg-green-100 rounded-full mb-6">
                  <span className="text-green-600 text-sm font-semibold">🎯 MISI KAMI</span>
                </div>
                <h2 className="section-title">Layanan Berkualitas Terjangkau</h2>
                <p className="text-slate-600 text-lg leading-relaxed mb-6 font-light">
                  Menyediakan layanan profesional isi ulang tabung pemadam, peralatan keselamatan, dan service mesin yang berkualitas, terjangkau, dan dapat diandalkan.
                </p>
                <p className="text-slate-600 text-lg leading-relaxed font-light">
                  Kami fokus pada keselamatan kerja, kepuasan pelanggan, dan kontinuitas produksi pabrik mitra kami dengan layanan maintenance berkala, konsultasi teknis, dan emergency support 24/7.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 bg-white">
          <div className="container-custom">
            <div className="text-center mb-20">
              <div className="inline-block px-4 py-2 bg-blue-100 rounded-full mb-6">
                <span className="text-blue-600 text-sm font-semibold">💎 NILAI-NILAI KAMI</span>
              </div>
              <h2 className="section-title">Fondasi Bisnis Kami</h2>
              <p className="section-subtitle max-w-2xl mx-auto">
                Nilai-nilai ini memandu setiap keputusan dan tindakan kami
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: "🛡️",
                  title: "Keselamatan",
                  description: "Keselamatan kerja adalah prioritas utama dalam setiap layanan isi ulang pemadam dan service mesin kami",
                  color: "from-red-500 to-orange-500",
                },
                {
                  icon: "👥",
                  title: "Profesionalisme",
                  description: "Tim 2 teknisi berpengalaman lebih dari 10 tahun di industri kelapa sawit dengan dedikasi tinggi",
                  color: "from-blue-500 to-cyan-500",
                },
                {
                  icon: "🤝",
                  title: "Kepercayaan",
                  description: "Dipercaya oleh klien besar seperti SMART Tbk (Sinarmas Agro) dengan layanan konsisten dan berkualitas",
                  color: "from-purple-500 to-pink-500",
                },
              ].map((value, index) => (
                <div
                  key={index}
                  className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl card-hover overflow-hidden border border-slate-100"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-10 transition-all duration-300`}></div>

                  <div className="relative z-10">
                    <div className="text-6xl mb-6 inline-block transform group-hover:scale-125 transition-transform duration-300">
                      {value.icon}
                    </div>

                    <h3 className="text-2xl font-bold mb-3 text-slate-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all">
                      {value.title}
                    </h3>

                    <p className="text-slate-600 group-hover:text-slate-700 transition-colors font-light leading-relaxed">
                      {value.description}
                    </p>

                    <div className={`mt-6 h-1 w-12 bg-gradient-to-r ${value.color} rounded-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
                  </div>

                  <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-5 rounded-full -mr-10 -mt-10 transition-all duration-300`}></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-24 bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-y border-blue-200/30">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div className="p-8">
                <div className="text-5xl font-bold text-blue-600 mb-2">10+</div>
                <p className="text-slate-600 font-light">Tahun Pengalaman</p>
              </div>
              <div className="p-8">
                <div className="text-5xl font-bold text-purple-600 mb-2">500+</div>
                <p className="text-slate-600 font-light">Pabrik Terlayani</p>
              </div>
              <div className="p-8">
                <div className="text-5xl font-bold text-pink-600 mb-2">100%</div>
                <p className="text-slate-600 font-light">Kepuasan Klien</p>
              </div>
              <div className="p-8">
                <div className="text-5xl font-bold text-green-600 mb-2">24/7</div>
                <p className="text-slate-600 font-light">Layanan Darurat</p>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-24 bg-white">
          <div className="container-custom">
            <div className="text-center mb-20">
              <div className="inline-block px-4 py-2 bg-blue-100 rounded-full mb-6">
                <span className="text-blue-600 text-sm font-semibold">📸 GALERI KAMI</span>
              </div>
              <h2 className="section-title">Fasilitas & Workshop Profesional</h2>
              <p className="section-subtitle max-w-2xl mx-auto">
                Peralatan modern dan fasilitas profesional kami siap melayani kebutuhan keselamatan dan service mesin pabrik Anda
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((image, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-slate-200 transition-all duration-300 cursor-pointer h-64"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                    <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                      <p className="text-sm font-semibold mb-2">Klik untuk lihat</p>
                      <p className="text-xs">{image.alt}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Lightbox Modal */}
            {selectedImage !== null && (
              <div
                className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
                onClick={() => setSelectedImage(null)}
              >
                <div
                  className="relative w-full max-w-4xl max-h-[90vh]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-4 right-4 text-white bg-black/50 hover:bg-black/80 rounded-full w-10 h-10 flex items-center justify-center z-10 transition-colors"
                  >
                    ✕
                  </button>

                  <Image
                    src={galleryImages[selectedImage].src}
                    alt={galleryImages[selectedImage].alt}
                    width={1200}
                    height={800}
                    className="w-full h-auto rounded-lg"
                    priority
                  />

                  <p className="text-white text-center mt-4 font-light">
                    {galleryImages[selectedImage].alt}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-16 text-center">
              <p className="text-slate-600 font-light mb-6 max-w-2xl mx-auto">
                Galeri di atas menampilkan sebagian dari fasilitas dan peralatan profesional kami. Untuk kunjungan atau demo langsung, silakan hubungi kami.
              </p>
              <a
                href="/contact"
                className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-shadow font-semibold"
              >
                Hubungi untuk Tur Workshop →
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
