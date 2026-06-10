import React from "react";
import { Scale, ShieldCheck, FileText, Landmark, Key, Users, ArrowRight, Bot, Star, Building2, HelpCircle } from "lucide-react";

interface LandingPageProps {
  onNavigate: (view: "client" | "consultant" | "admin" | "login" | "register" | "ai") => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white pt-24 pb-20 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/30 via-transparent to-transparent opacity-60"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/30 px-3 py-1.5 rounded-full text-emerald-300 text-sm font-medium">
              <Scale className="w-4 h-4" /> Solusi Hukum Terintegrasi untuk UMKM & Bisnis Indonesia
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold leading-tight tracking-tight">
              Kepatuhan Hukum Lebih <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-emerald-400">Mudah & Terpercaya</span>
            </h1>
            <p className="text-slate-300 text-lg md:text-xl max-w-xl">
              Kami mendampingi UMKMs dan korporasi di Indonesia dalam mendirikan PT, mengurus perizinan OSS, pendaftaran HKI/merek, review kontrak, hingga konsultasi pajak & hukum.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => onNavigate("login")}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-6 py-3.5 rounded-lg font-medium shadow-lg hover:shadow-amber-500/20 transition duration-200 flex items-center gap-2"
              >
                Mulai Konsultasi Gratis <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate("register")}
                className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-6 py-3.5 rounded-lg font-medium transition duration-200 flex items-center gap-2"
              >
                Daftar Sebagai Mitra Hukum
              </button>
            </div>

            {/* Testimonials snippet */}
            <div className="pt-8 border-t border-slate-800 grid grid-cols-3 gap-6">
              <div>
                <p className="text-2xl font-bold text-amber-400">10k+</p>
                <p className="text-slate-400 text-sm">UMKM Terdampingi</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-400">99.2%</p>
                <p className="text-slate-400 text-sm">Tingkat Kesuksesan</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-400">300+</p>
                <p className="text-slate-400 text-sm">Notaris & Advokat Mitra</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="bg-slate-900/80 border border-slate-700/50 p-6 rounded-2xl shadow-2xl backdrop-blur-md">
              <div className="absolute -top-3 -right-3 bg-amber-500 text-slate-950 text-xs px-2.5 py-1 rounded font-bold uppercase tracking-wider">
                Baru
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-400">
                  <Bot className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">JUSTITIA AI</h3>
                  <p className="text-xs text-slate-400">Legal Assistant 24/7 Pascasarjana & Hukum Indonesia</p>
                </div>
              </div>

              <div className="bg-slate-950/75 p-4 rounded-xl space-y-3 mb-4 border border-slate-800">
                <div className="flex gap-2">
                  <span className="text-xs text-amber-400 font-bold">Klien:</span>
                  <p className="text-xs text-slate-300">Bagaimana syarat minimal modal untuk mendirikan PT lokal?</p>
                </div>
                <div className="border-t border-slate-800/80 my-2 pt-2"></div>
                <div className="flex gap-2">
                  <span className="text-xs text-emerald-400 font-bold">JUSTITIA AI:</span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Berdasarkan UU Cipta Kerja No 6 Tahun 2023, tidak ada lagi batas minimum modal dasar Rp 50 juta. Besaran modal ditentukan kesepakatan pendiri. Hanya saja, 25% modal dasar tersebut wajib disetor penuh ke rekening bank...
                  </p>
                </div>
              </div>

              <button
                onClick={() => onNavigate("ai")}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-lg font-medium text-sm transition duration-200 flex items-center justify-center gap-2 shadow-lg"
              >
                Coba JUSTITIA AI Sekarang <Bot className="w-4 h-4 animate-bounce" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center space-y-3 mb-16">
          <p className="text-emerald-600 font-semibold tracking-widest uppercase text-sm">Layanan Unggulan Kami</p>
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight text-slate-900">
            Layanan legal terlengkap untuk setiap langkah bisnis Anda
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-base">
            Justitia Partners menyatukan notaris, konsultan hukum, dan asisten digital cerdas dalam satu ekosistem produktif.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition group duration-200 relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-600 mb-6">
                <Landmark className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold group-hover:text-amber-600 transition">Pendirian PT & CV</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Pengurusan akta notaris resmi, SK Kemenkumham, NPWP Badan, hingga pendaftaran NIB melalui sistem OSS-RBA.
              </p>
            </div>
            <button onClick={() => onNavigate("login")} className="mt-8 flex items-center text-sm font-semibold text-amber-600 gap-1 hover:gap-2 transition cursor-pointer">
              Pendirian Badan Hukum <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition group duration-200 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-600 mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold group-hover:text-emerald-600 transition">Pendaftaran HKI & Merek</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Lindungi identitas visual, logo, paten produk, dan hak cipta karya intelektual Anda langsung ke Dirjen Kekayaan Intelektual.
              </p>
            </div>
            <button onClick={() => onNavigate("login")} className="mt-8 flex items-center text-sm font-semibold text-emerald-600 gap-1 hover:gap-2 transition cursor-pointer">
              Lindungi Merek Anda <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition group duration-200 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-rose-500/10 rounded-xl flex items-center justify-center text-rose-600 mb-6">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold group-hover:text-rose-600 transition">Drafting & Review Kontrak</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Penyusunan NDA, kontrak investasi, review hubungan kerja sama, draf kemitraan yang aman dari celah sengketa.
              </p>
            </div>
            <button onClick={() => onNavigate("login")} className="mt-8 flex items-center text-sm font-semibold text-rose-600 gap-1 hover:gap-2 transition cursor-pointer">
              Review Dokumen <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition group duration-200 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-600 mb-6">
                <Landmark className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold group-hover:text-indigo-600 transition">Notaris & PPAT Indonesia</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Pengurusan sertifikasi akta tanah, hergistrasi, pembagian waris legal, dan legalisasi berkas perusahaan lokal.
              </p>
            </div>
            <button onClick={() => onNavigate("login")} className="mt-8 flex items-center text-sm font-semibold text-indigo-600 gap-1 hover:gap-2 transition cursor-pointer">
              Hubungi Notaris <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Advantage Section */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold">Kolaborasi Notaris Terverifikasi & AI Legal Handal</h2>
            <p className="text-slate-300 leading-relaxed">
              Kami merevolusi sistem hukum tradisional di Indonesia dengan mendigitalisasi proses verifikasi berkas, asisten pencocokan regulasi otomatis, hingga manajemen progres tugas tim yang sangat transparan.
            </p>
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-3">
                <div className="text-emerald-400">⚡</div>
                <p className="text-sm text-slate-200">Verifikasi dokumen kelar dalam 1x24 jam.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-emerald-400">⚡</div>
                <p className="text-sm text-slate-200">Keamanan data terenkripsi standar korporasi.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-emerald-400">⚡</div>
                <p className="text-sm text-slate-200">Pantau progres pendaftaran langsung via Kanban Board.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <h3 className="font-bold text-lg mb-4 text-amber-500">Alur Keanggotaan Terintegrasi</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div className="bg-slate-900/60 p-4 rounded-xl space-y-2">
                <div className="w-8 h-8 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center font-bold mx-auto mb-2">1</div>
                <h4 className="font-semibold text-white text-sm">Registrasi</h4>
                <p className="text-xs text-slate-400">Unduh data KTP & NPWP Badan/Perorangan Anda.</p>
              </div>
              <div className="bg-slate-900/60 p-4 rounded-xl space-y-2">
                <div className="w-8 h-8 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center font-bold mx-auto mb-2">2</div>
                <h4 className="font-semibold text-white text-sm">Review & Analisis</h4>
                <p className="text-xs text-slate-400">Tim Advokat & Notaris memverifikasi kesesuaian draf dokumen.</p>
              </div>
              <div className="bg-slate-900/60 p-4 rounded-xl space-y-2">
                <div className="w-8 h-8 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center font-bold mx-auto mb-2">3</div>
                <h4 className="font-semibold text-white text-sm">SK & Izin Terbit</h4>
                <p className="text-xs text-slate-400">Persetujuan Kemenkumham, akta otentik dikirim ke alamat Anda.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Scale className="w-6 h-6 text-amber-500" />
              <span className="font-sans font-bold text-lg text-white">JUSTITIA PARTNERS</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Platform advokasi teknologi hukum modern legal Indonesia. Membantu UMKM tumbuh aman dan patuh hukum positif Indonesia secara kredibel.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm mb-4">Layanan Legal</h4>
            <ul className="text-xs space-y-2">
              <li><a href="#" className="hover:text-white transition">Pendirian PT / CV / PT Perorangan</a></li>
              <li><a href="#" className="hover:text-white transition">Pendaftaran Hak Merek Logomark</a></li>
              <li><a href="#" className="hover:text-white transition">Drafting Perjanjian Usaha Lokal</a></li>
              <li><a href="#" className="hover:text-white transition">Konsultasi Kepatuhan Pajak Korporasi</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm mb-4">Mitra & Advokasi</h4>
            <ul className="text-xs space-y-2">
              <li><a href="#" className="hover:text-white transition">Portal Konsultan Advokat</a></li>
              <li><a href="#" className="hover:text-white transition">Program Rekomendasi UMKM</a></li>
              <li><a href="#" className="hover:text-white transition">Pendaftaran Notaris Mitra</a></li>
              <li><a href="#" className="hover:text-white transition">Syarat & Kebijakan Platform</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm mb-4">Kontak Kami</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Office Tower Kuningan Lt. 24, South Jakarta<br />
              Email: legal@justitiapartners.id<br />
              Telp: (021) 500-1122
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-8 mt-8 border-t border-slate-900 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Justitia Partners Legal Tech Platform. Dilindungi Undang-Undang. Disclaimer: Informasi legal yang disajikan oleh AI bersifat edukatif dan bukan pengganti saran hukum resmi Advokat berlisensi.
        </div>
      </footer>
    </div>
  );
}
