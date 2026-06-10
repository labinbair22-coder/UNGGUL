import React, { useState } from "react";
import { Scale, Lock, Mail, Phone, Building, User, LaptopMinimal, ShieldCheck, CheckSquare } from "lucide-react";

interface AuthPageProps {
  onLoginSuccess: (role: "client" | "consultant") => void;
  onNavigateHome: () => void;
}

export default function AuthPage({ onLoginSuccess, onNavigateHome }: AuthPageProps) {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [role, setRole] = useState<"client" | "consultant">("client");

  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === "login") {
      // Auto routing based on email or default
      if (email.toLowerCase().includes("admin")) {
        onLoginSuccess("client"); // handled at App level for admin
      } else if (email.toLowerCase().includes("sarah") || email.toLowerCase().includes("arif") || email.toLowerCase().includes("consultant")) {
        onLoginSuccess("consultant");
      } else {
        onLoginSuccess(role);
      }
    } else {
      // Simulate registering
      setActiveTab("login");
      alert("Pendaftaran Akun Berhasil! Silakan masuk dengan email & password Anda.");
    }
  };

  const handleDemoAccount = (demoRole: "client" | "consultant" | "admin") => {
    if (demoRole === "admin") {
      // Set to client then we override in App.tsx
      onLoginSuccess("client");
    } else {
      onLoginSuccess(demoRole);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex text-slate-100 font-sans">
      {/* Split Layout: Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 p-12 flex-col justify-between overflow-hidden border-r border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-emerald-900/30 via-transparent to-transparent opacity-80"></div>
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

        {/* Header brand */}
        <div className="relative z-10 flex items-center gap-3 cursor-pointer" onClick={onNavigateHome}>
          <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center text-slate-950 shadow-md">
            <Scale className="w-5 h-5 font-bold" />
          </div>
          <span className="font-sans font-bold text-xl tracking-tight text-white uppercase">Justitia Partners</span>
        </div>

        {/* Centered Pitch banner */}
        <div className="relative z-10 my-auto max-w-md space-y-6">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            Modern Legal Advocacy
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight leading-tight">
            Menyatukan Teknologi dengan <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-emerald-400">Kepastian Hukum RI</span>
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Akses ke akta otentik notaris, perlindungan hak merek produk UMKM, dan bantuan penulisan draf kontrak dengan JUSTITIA AI dalam genggaman Anda.
          </p>

          <div className="space-y-3 pt-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 text-xs">✓</div>
              <p className="text-xs text-slate-300">Pendirian PT & Badan Hukum Cepat</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 text-xs">✓</div>
              <p className="text-xs text-slate-300">Sertifikasi & Lisensi Advokat Hukum Terverifikasi Peradi</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 text-xs">✓</div>
              <p className="text-xs text-slate-300">Peninjauan Dokumen Berbasis Kekuatan Utama AI</p>
            </div>
          </div>
        </div>

        {/* Footer brand disclaimer */}
        <div className="relative z-10 text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Justitia Partners Platform Inc. Mematuhi Standar Kerangka Kerja Hukum Republik Indonesia.
        </div>
      </div>

      {/* Right Panel: Auth Forms */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-slate-900 relative">
        {/* Floating back home button */}
        <button
          onClick={onNavigateHome}
          className="absolute top-6 right-8 text-xs font-semibold text-slate-400 hover:text-white transition duration-200 cursor-pointer"
        >
          &larr; Kembali ke Landing Page
        </button>

        <div className="w-full max-w-md space-y-6">
          <div className="space-y-2 text-center lg:text-left">
            <h1 className="text-3xl font-bold tracking-tight text-white">Welcome to Justitia</h1>
            <p className="text-slate-400 text-sm">
              {activeTab === "login" ? "Masuk ke akun Anda untuk memonitor proyek legal Anda" : "Buka akun legal Anda dan sambungkan dengan legal profesional."}
            </p>
          </div>

          {/* Quick Demo Selector Card to ease evaluation */}
          <div className="bg-slate-950 p-4 rounded-xl border border-dashed border-amber-500/30 text-center space-y-2">
            <p className="text-xs font-semibold text-amber-400 uppercase tracking-widest">Simulator Akses Demo Cepat</p>
            <div className="flex flex-wrap gap-2 justify-center">
              <button
                onClick={() => {
                  setEmail("budi@santoso.com");
                  setPassword("budi123");
                  setRole("client");
                  setActiveTab("login");
                }}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-2.5 py-1.5 rounded font-medium border border-slate-700 active:bg-slate-900 transition"
              >
                Klien (Budi Santoso)
              </button>
              <button
                onClick={() => {
                  setEmail("arif.rahman@justitia.com");
                  setPassword("arif123");
                  setRole("consultant");
                  setActiveTab("login");
                }}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-2.5 py-1.5 rounded font-medium border border-slate-700 active:bg-slate-900 transition"
              >
                Konsultan (Arif Rahman)
              </button>
            </div>
            <p className="text-[10px] text-slate-500">Anda dapat mengisi form manual atau menggunakan tombol pintas di atas.</p>
          </div>

          {/* Navigation Tab masukan/daftar */}
          <div className="flex border-b border-slate-800">
            <button
              onClick={() => setActiveTab("login")}
              className={`flex-1 pb-3 text-center text-sm font-semibold transition ${
                activeTab === "login" ? "border-b-2 border-amber-500 text-amber-400" : "text-slate-400 hover:text-slate-300"
              }`}
            >
              Masuk
            </button>
            <button
              onClick={() => setActiveTab("register")}
              className={`flex-1 pb-3 text-center text-sm font-semibold transition ${
                activeTab === "register" ? "border-b-2 border-amber-500 text-amber-400" : "text-slate-400 hover:text-slate-300"
              }`}
            >
              Daftar
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {activeTab === "register" && (
              <>
                {/* Account Type selector */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">Tipe Akun</label>
                  <div className="grid grid-cols-2 gap-4">
                    <label
                      className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer transition ${
                        role === "client" ? "border-amber-500/50 bg-amber-500/5 text-amber-400" : "border-slate-800 hover:bg-slate-800/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name="registerRole"
                        checked={role === "client"}
                        onChange={() => setRole("client")}
                        className="accent-amber-500"
                      />
                      <span className="text-xs font-semibold whitespace-nowrap">Klien (Pemilik Usaha)</span>
                    </label>
                    <label
                      className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer transition ${
                        role === "consultant" ? "border-emerald-500/50 bg-emerald-500/5 text-emerald-400" : "border-slate-800 hover:bg-slate-800/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name="registerRole"
                        checked={role === "consultant"}
                        onChange={() => setRole("consultant")}
                        className="accent-emerald-500"
                      />
                      <span className="text-xs font-semibold whitespace-nowrap">Konsultan Hukum</span>
                    </label>
                  </div>
                </div>

                {/* Name */}
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 font-bold uppercase block tracking-wider">Nama Lengkap</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Budi Santoso, S.H."
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-600 focus:outline-none focus:border-amber-500/80 text-sm transition"
                    />
                  </div>
                </div>

                {/* Company Name */}
                {role === "client" && (
                  <div className="space-y-1">
                    <label className="text-[11px] text-slate-400 font-bold uppercase block tracking-wider">Nama Perusahaan / UMKM</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                        <Building className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Contoh: PT Teknologi Nusantara"
                        className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-600 focus:outline-none focus:border-amber-500/80 text-sm transition"
                      />
                    </div>
                  </div>
                )}

                {/* Phone */}
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 font-bold uppercase block tracking-wider font-sans">Nomor HP / WhatsApp</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                      <Phone className="w-4 h-4" />
                    </div>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Contoh: +62 812 3456 7890"
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-600 focus:outline-none focus:border-amber-500/80 text-sm transition"
                    />
                  </div>
                </div>
              </>
            )}

            {/* Email Address */}
            <div className="space-y-1">
              <label className="text-[11px] text-slate-400 font-bold uppercase block tracking-wider">Alamat Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Contoh: budi@santoso.com"
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-600 focus:outline-none focus:border-amber-500/80 text-sm transition"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-[11px] text-slate-400 font-bold uppercase block tracking-wider">Password</label>
                {activeTab === "login" && (
                  <a href="#" className="text-xs text-amber-500 hover:text-amber-400 transition">
                    Lupa Password?
                  </a>
                )}
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-600 focus:outline-none focus:border-amber-500/80 text-sm transition"
                />
              </div>
            </div>

            {/* Single Session selections (Ingat Saya) or (S&K) */}
            {activeTab === "login" ? (
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 text-slate-400 text-xs font-medium cursor-pointer">
                  <input type="checkbox" className="rounded bg-slate-950 border-slate-800 text-amber-500 accent-amber-500" />
                  <span>Ingat Saya</span>
                </label>
                <div className="text-xs text-slate-500">Persetujuan Terenkripsi</div>
              </div>
            ) : (
              <label className="flex items-start gap-2.5 text-slate-400 text-xs leading-relaxed pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="rounded mt-0.5 bg-slate-950 border-slate-800 text-amber-500 accent-amber-500"
                />
                <span>Saya menyetujui Ketentuan Dokumen Advokasi, Kebijakan Hukum, dan Kerahasiaan Data Klien Justitia.</span>
              </label>
            )}

            {/* Primary signin button */}
            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 py-3 rounded-lg font-bold text-sm tracking-tight hover:shadow-lg transition duration-200 cursor-pointer text-center"
            >
              {activeTab === "login" ? "Masuk ke Dashboard" : "Daftar Akun Sekarang"}
            </button>
          </form>

          {/* ATAU Divider */}
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-slate-800"></div>
            <span className="flex-shrink mx-4 text-[10px] text-slate-500 uppercase tracking-widest font-bold">ATAU</span>
            <div className="flex-grow border-t border-slate-800"></div>
          </div>

          {/* Social login Google */}
          <button
            onClick={() => {
              setEmail("budi@santoso.com");
              setPassword("budi123");
              setRole("client");
              onLoginSuccess("client");
            }}
            className="w-full bg-slate-950 hover:bg-slate-800 text-white border border-slate-800 py-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-3 transition cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            Masuk dengan Akun Google
          </button>
        </div>
      </div>
    </div>
  );
}
