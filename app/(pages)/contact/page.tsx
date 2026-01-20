'use client';

import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-pink-900 to-slate-900 text-white overflow-hidden flex items-center">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 left-10 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute top-40 right-10 w-72 h-72 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
          </div>

          <div className="container-custom relative z-10 py-24">
            <div className="text-center">
              <div className="inline-block px-4 py-2 bg-pink-500/20 rounded-full border border-pink-400/30 mb-6">
                <span className="text-pink-200 text-sm font-semibold">📞 HUBUNGI KAMI</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Mari Berkomunikasi <span className="gradient-text">Bersama</span>
              </h1>

              <p className="text-xl md:text-2xl text-pink-100 max-w-3xl mx-auto font-light">
                Tim kami siap membantu Anda 24/7 untuk kebutuhan keselamatan dan layanan mesin industri
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-24 bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <div className="lg:col-span-1">
                <div className="text-center mb-20 lg:text-left">
                  <div className="inline-block px-4 py-2 bg-pink-100 rounded-full mb-6 lg:inline-block">
                    <span className="text-pink-600 text-sm font-semibold">ℹ️ INFORMASI</span>
                  </div>
                </div>

                <div className="space-y-8">
                  {[
                    {
                      icon: "📍",
                      title: "Lokasi",
                      content: "Perum. Damai Langgeng Blok 1-2 No 16, Pekanbaru, Riau",
                      color: "from-blue-500 to-cyan-500",
                    },
                    {
                      icon: "📞",
                      title: "Telepon",
                      content: "+62 811 760 107",
                      color: "from-green-500 to-emerald-500",
                    },
                    {
                      icon: "✉️",
                      title: "Email",
                      content: "alfitarajaya@yahoo.com",
                      color: "from-purple-500 to-pink-500",
                    },
                    {
                      icon: "🕐",
                      title: "Jam Operasional",
                      content: "24/7 - Layanan Darurat Tersedia",
                      color: "from-orange-500 to-red-500",
                    },
                  ].map((contact, index) => (
                    <div key={index} className="group">
                      <div className="flex items-start gap-4">
                        <div className={`inline-flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br ${contact.color} text-white text-xl flex-shrink-0`}>
                          {contact.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 mb-1">{contact.title}</h3>
                          <p className="text-slate-600 font-light">{contact.content}</p>
                        </div>
                      </div>
                      <div className={`mt-4 h-0.5 w-full bg-gradient-to-r ${contact.color} rounded-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
                    </div>
                  ))}
                </div>

                {/* Payment Info */}
                <div className="mt-12 pt-8 border-t border-slate-200">
                  <p className="text-sm font-semibold text-slate-900 mb-4">Metode Pembayaran</p>
                  <div className="space-y-2 text-sm text-slate-600 font-light">
                    <p>🏦 Bank SinarMas</p>
                    <p>🏦 Bank Mandiri</p>
                  </div>
                </div>

                {/* Area Cakupan */}
                <div className="mt-8">
                  <p className="text-sm font-semibold text-slate-900 mb-3">Area Cakupan Layanan</p>
                  <p className="text-sm text-slate-600 font-light">Pekanbaru dan sekitarnya</p>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl shadow-xl p-12 border border-slate-100">
                  <h2 className="text-3xl font-bold text-slate-900 mb-2">Kirim Pesan</h2>
                  <p className="text-slate-600 font-light mb-8">Isi form di bawah dan tim kami akan segera menghubungi Anda</p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-slate-900 mb-2">
                          Nama Lengkap
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all font-light"
                          placeholder="Nama Anda"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all font-light"
                          placeholder="email@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-slate-900 mb-2">
                          Nomor Telepon
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all font-light"
                          placeholder="+62 8xx xxxx xxxx"
                        />
                      </div>

                      <div>
                        <label htmlFor="company" className="block text-sm font-semibold text-slate-900 mb-2">
                          Nama Perusahaan
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all font-light"
                          placeholder="Nama Perusahaan"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-sm font-semibold text-slate-900 mb-2">
                        Layanan yang Dibutuhkan
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all font-light"
                      >
                        <option value="">Pilih Layanan</option>
                        <option value="isi-ulang">Isi Ulang Tabung Pemadam (Foam, Powder, CO2)</option>
                        <option value="tabung-baru">Tabung Baru & Ganti Selang</option>
                        <option value="service-mesin">Service Mesin Industri (Butterfly Valve, Compressor, Pneumatic)</option>
                        <option value="peralatan-keselamatan">Peralatan Keselamatan</option>
                        <option value="maintenance">Maintenance & Inspeksi Berkala</option>
                        <option value="konsultasi">Konsultasi Teknis</option>
                        <option value="lainnya">Layanan Lainnya</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-slate-900 mb-2">
                        Pesan
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all font-light resize-none"
                        placeholder="Jelaskan kebutuhan Anda dengan detail..."
                      ></textarea>
                    </div>

                    <div className="flex items-center gap-3 pt-4">
                      <input type="checkbox" id="agree" required className="w-4 h-4 rounded border-slate-300" />
                      <label htmlFor="agree" className="text-sm text-slate-600 font-light">
                        Saya setuju dengan kebijakan privasi dan syarat layanan
                      </label>
                    </div>

                    <button type="submit" className="btn-primary w-full justify-center">
                      Kirim Pesan
                    </button>

                    {submitted && (
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-center font-semibold">
                        ✓ Pesan berhasil dikirim! Tim kami akan segera menghubungi Anda.
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
          <div className="container-custom">
            <div className="text-center mb-20">
              <div className="inline-block px-4 py-2 bg-pink-100 rounded-full mb-6">
                <span className="text-pink-600 text-sm font-semibold">❓ FAQ</span>
              </div>
              <h2 className="section-title">Pertanyaan Umum</h2>
              <p className="section-subtitle max-w-2xl mx-auto">
                Jawaban atas pertanyaan yang sering diajukan klien kami
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              {[
                {
                  q: "Berapa lama waktu pengisian tabung pemadam?",
                  a: "Proses pengisian tabung pemadam biasanya membutuhkan waktu 1-2 jam tergantung jumlah tabung. Kami juga menyediakan layanan darurat dengan response time kurang dari 1 jam.",
                },
                {
                  q: "Apakah Anda melayani area seluruh Indonesia?",
                  a: "Pusat layanan kami berada di Riau. Untuk area luar Riau, kami melayani dengan koordinasi khusus. Silakan hubungi tim kami untuk detail lebih lanjut.",
                },
                {
                  q: "Berapa biaya untuk service mesin industri?",
                  a: "Biaya service bergantung pada jenis dan kondisi mesin. Kami menawarkan konsultasi gratis untuk memberikan penawaran yang sesuai dengan kebutuhan Anda.",
                },
                {
                  q: "Apakah ada paket maintenance bulanan?",
                  a: "Ya, kami menawarkan paket maintenance berkala dengan harga kompetitif. Hubungi kami untuk informasi lengkap tentang paket berlangganan.",
                },
              ].map((faq, index) => (
                <details
                  key={index}
                  className="group border border-slate-200 rounded-xl p-6 cursor-pointer hover:border-pink-300 transition-all duration-300"
                >
                  <summary className="flex items-center justify-between font-semibold text-slate-900">
                    {faq.q}
                    <span className="inline-block transform group-open:rotate-180 transition-transform">
                      ▼
                    </span>
                  </summary>
                  <p className="mt-4 text-slate-600 font-light leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-24 bg-white">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="section-title">Lokasi Kami</h2>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="text-6xl mb-6">📍</div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Perum. Damai Langgeng</h3>
                  <div className="space-y-3 text-slate-600 font-light leading-relaxed">
                    <p><strong className="text-slate-900">Alamat Lengkap:</strong><br />Blok 1-2 No 16, Pekanbaru, Riau</p>
                    <p><strong className="text-slate-900">Telepon:</strong><br /><a href="tel:+62811760107" className="text-pink-600 hover:text-pink-700">+62 811 760 107</a></p>
                    <p><strong className="text-slate-900">Email:</strong><br /><a href="mailto:alfitarajaya@yahoo.com" className="text-pink-600 hover:text-pink-700">alfitarajaya@yahoo.com</a></p>
                    <p><strong className="text-slate-900">Area Layanan:</strong><br />Pekanbaru dan sekitarnya</p>
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-lg h-96 bg-gradient-to-br from-blue-200 to-purple-200 flex items-center justify-center border border-slate-300">
                  <div className="text-center">
                    <p className="text-xl font-semibold text-slate-700">Google Maps</p>
                    <p className="text-sm text-slate-600 mt-2">Kunjungi lokasi kami atau hubungi untuk petunjuk arah</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
