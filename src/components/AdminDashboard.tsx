import React, { useState } from "react";
import { ConsultantVerification, SystemAuditLog, LegalProject } from "../types";
import { Scale, Users, ShieldAlert, DollarSign, Activity, FileCheck, Check, X, AlertCircle, FileText, Download, Calendar, ArrowRight, UserPlus, FileWarning, HelpCircle } from "lucide-react";

interface AdminDashboardProps {
  verifications: ConsultantVerification[];
  projects: LegalProject[];
  auditLogs: SystemAuditLog[];
  onApproveVerification: (id: string, notes: string) => void;
  onRejectVerification: (id: string, notes: string) => void;
  onLogout: () => void;
}

export default function AdminDashboard({
  verifications,
  projects,
  auditLogs,
  onApproveVerification,
  onRejectVerification,
  onLogout
}: AdminDashboardProps) {
  const [activeSubTab, setActiveSubTab] = useState<"overview" | "users" | "verifications">("overview");

  // Selected verification for deep-dive detail review modal/pane (Default to Marcus Rheim)
  const [selectedVerificationId, setSelectedVerificationId] = useState<string>("v-1");
  const [advisorNoteInput, setAdvisorNoteInput] = useState("");

  const activeVerificationCount = verifications.filter((v) => v.status === "Pending").length;
  const currentVerification = verifications.find((v) => v.id === selectedVerificationId) || verifications[0];

  const handleDecision = (id: string, action: "approve" | "reject") => {
    if (action === "approve") {
      onApproveVerification(id, advisorNoteInput || "Kualifikasi berkas lengkap dan terverifikasi secara sah.");
      alert(`Sukses MENSETUJUI verifikasi Advokat: ${currentVerification?.name}`);
    } else {
      onRejectVerification(id, advisorNoteInput || "Harap unggah ulang KTP dengan resolusi tinggi.");
      alert(`Sukses MENOLAK/REVISI verifikasi Advokat: ${currentVerification?.name}`);
    }
    setAdvisorNoteInput("");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex text-left">
      {/* Sidebar Admin Portal */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between shrink-0">
        <div>
          <div className="p-6 border-b border-slate-800 flex items-center gap-3">
            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center text-slate-950 font-bold">
              <Scale className="w-4.5 h-4.5" />
            </div>
            <div className="overflow-hidden">
              <span className="font-sans font-bold text-sm tracking-tight text-white block uppercase">JUSTITIA ADMIN</span>
              <p className="text-[9px] text-amber-500 font-bold tracking-widest uppercase">System Management</p>
            </div>
          </div>

          {/* Admin Avatar space */}
          <div className="p-4 border-b border-slate-800/80 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 font-bold text-sm">
              SA
            </div>
            <div>
              <p className="font-semibold text-xs text-white">System Administrator</p>
              <p className="text-[9px] text-slate-400">All Nodes Operational</p>
            </div>
          </div>

          {/* Nav links */}
          <nav className="p-4 space-y-1">
            <button
              onClick={() => setActiveSubTab("overview")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition ${
                activeSubTab === "overview" ? "bg-amber-500 text-slate-950 font-bold" : "text-slate-400 hover:bg-slate-800"
              }`}
            >
              <Activity className="w-4 h-4" /> Overview Analytics
            </button>
            <button
              onClick={() => setActiveSubTab("verifications")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition ${
                activeSubTab === "verifications" ? "bg-amber-500 text-slate-950 font-bold" : "text-slate-400 hover:bg-slate-800"
              }`}
            >
              <FileCheck className="w-4 h-4" /> Verifikasi Mitra ({activeVerificationCount})
            </button>
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-semibold uppercase text-rose-400 hover:bg-rose-950/20 hover:text-rose-300 transition cursor-pointer"
          >
            Keluar Portal Admin
          </button>
        </div>
      </aside>

      {/* Main Canvas Panels */}
      <main className="flex-1 overflow-y-auto p-8 mr-1">
        {/* Top header area */}
        <header className="flex justify-between items-center mb-8 border-b border-slate-800 pb-5 flex-wrap gap-4">
          <div>
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest block">Admin Console</span>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">Justitia Partners Admin Portal</h1>
          </div>
          <div className="flex gap-2">
            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 font-mono">
              ● All Systems Functional
            </span>
          </div>
        </header>

        {activeSubTab === "overview" && (
          <div className="space-y-8">
            {/* Stat Row metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Terdaftar</span>
                <p className="text-2xl font-black mt-2 text-white">14,289</p>
                <p className="text-[10px] text-emerald-400 mt-1 font-mono">+12% Bulan Lalu</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Projects</span>
                <p className="text-2xl font-black mt-2 text-white">{projects.length}</p>
                <p className="text-[10px] text-slate-400 mt-1">Dalam Mediasi Notaris</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Bulanan Revenue</span>
                <p className="text-2xl font-black mt-2 text-amber-400">Rp 4.28 M</p>
                <p className="text-[10px] text-slate-400 mt-1">Pajak & Konsultasi</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Verifikasi Tertunda</span>
                <p className="text-2xl font-black mt-2 text-rose-400">{activeVerificationCount}</p>
                <p className="text-[10px] text-rose-400 mt-1 font-bold">Terkait Advokat Baru</p>
              </div>
            </div>

            {/* Simulated Charts layout (Line vs Donut) using CSS Grid & SVGs */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* SVG Line Chart: Volume Proyek 30 Hari */}
              <div className="lg:col-span-7 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                <h3 className="text-sm font-bold text-white tracking-tight mb-4">Volume Proyek Aktif (30 Hari Terakhir)</h3>
                <div className="h-44 w-full flex items-end relative pt-4 border-l border-b border-slate-800">
                  {/* Backdrop lines */}
                  <div className="absolute top-0 left-0 w-full border-t border-slate-800/40 text-[9px] text-slate-600 pl-1">200 items</div>
                  <div className="absolute top-1/2 left-0 w-full border-t border-slate-800/40 text-[9px] text-slate-600 pl-1">100 items</div>
                  
                  {/* Real SVG chart line */}
                  <svg className="w-full h-full absolute inset-0 text-amber-500 overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path
                      d="M 0 90 Q 20 70 40 85 T 80 40 T 100 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M 0 90 Q 20 70 40 85 T 80 40 T 100 20 L 100 100 L 0 100 Z"
                      fill="url(#goldGrad)"
                      opacity="0.15"
                    />
                    <defs>
                      <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f59e0b" />
                        <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <div className="absolute bottom-2 right-2 text-[9px] text-slate-500 font-mono">Target Pertumbuhan: Linier</div>
                </div>
                <div className="flex justify-between text-[9px] text-slate-500 font-mono mt-2">
                  <span>Minggu 1</span>
                  <span>Minggu 2</span>
                  <span>Minggu 3</span>
                  <span>Minggu 4</span>
                </div>
              </div>

              {/* Service Distribution Pie Card */}
              <div className="lg:col-span-5 bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
                <h3 className="text-sm font-bold text-white tracking-tight">Kategori Layanan Paling Diminati</h3>
                <div className="space-y-3 my-4">
                  <div>
                    <div className="flex justify-between text-xs text-slate-300 font-medium mb-1">
                      <span>Pendirian PT/CV (Notaris)</span>
                      <span className="font-bold">60%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full rounded" style={{ width: "60%" }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-slate-300 font-medium mb-1">
                      <span>Pendaftaran HKI Merek</span>
                      <span className="font-bold">25%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded" style={{ width: "25%" }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-slate-300 font-medium mb-1">
                      <span>Drafting Kontrak Kerja Sama</span>
                      <span className="font-bold">15%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full rounded" style={{ width: "15%" }}></div>
                    </div>
                  </div>
                </div>
                <p className="text-[10px] text-slate-500 italic">Pasal 1320 penegakan asimilasi merek dagang tumbuh pesat.</p>
              </div>
            </div>

            {/* Recent Audit Timeline list */}
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
              <h3 className="text-sm font-bold text-white tracking-tight mb-4">Aktivitas Audit Keamanan Sistem</h3>
              <div className="space-y-4">
                {auditLogs.map((log) => (
                  <div key={log.id} className="flex justify-between items-center text-xs p-3 bg-slate-950/20 rounded-lg border border-slate-800/60">
                    <div className="flex items-center gap-3">
                      <span className={`w-2 h-2 rounded-full ${log.status === "success" ? "bg-emerald-500" : "bg-amber-500 animate-pulse"}`}></span>
                      <div>
                        <p className="font-bold text-white">{log.action}</p>
                        <p className="text-[10px] text-slate-400">Pengguna: {log.targetUser}</p>
                      </div>
                    </div>
                    <span className="font-mono text-slate-500 text-[10px]">{log.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeSubTab === "verifications" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* List left side of verifications */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider block">Mitra Advokat Menunggu Audit</h3>
              <div className="space-y-2">
                {verifications.map((v) => (
                  <div
                    key={v.id}
                    onClick={() => {
                      setSelectedVerificationId(v.id);
                      setAdvisorNoteInput(v.advisorNotes);
                    }}
                    className={`p-4 rounded-xl border transition cursor-pointer ${
                      selectedVerificationId === v.id
                        ? "bg-slate-900 border-amber-500/80"
                        : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img src={v.avatar} alt={v.name} className="w-10 h-10 rounded-full object-cover border border-slate-700" />
                      <div className="overflow-hidden">
                        <h4 className="font-bold text-white text-xs truncate">{v.name}, {v.degree}</h4>
                        <p className="text-[10px] text-slate-400 truncate">Pengalaman: {v.experienceYears} Tahun</p>
                        <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded font-bold ${
                          v.status === "Pending" ? "bg-rose-500/10 text-rose-400" : "bg-emerald-500/10 text-emerald-400"
                        }`}>
                          {v.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed Deep-Dive & Decision Node Pane */}
            <div className="lg:col-span-8 bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-6">
              {currentVerification ? (
                <>
                  <div className="flex justify-between items-start flex-wrap gap-3 border-b border-slate-850 pb-4">
                    <div>
                      <span className="text-[9px] text-slate-400 bg-slate-950 px-2 py-0.5 rounded font-mono border border-slate-800">
                        PENDING AUDIT: {currentVerification.id}
                      </span>
                      <h2 className="text-xl font-bold text-white mt-1.5">{currentVerification.name}, {currentVerification.degree}</h2>
                      <p className="text-xs text-slate-400 mt-1">Diajukan pada: {currentVerification.submittedAt} | Email: {currentVerification.email}</p>
                    </div>

                    <div className="text-right">
                      <span className="text-xs text-slate-400 block font-sans">Lisensi Peradi No:</span>
                      <span className="text-xs font-mono font-bold text-amber-500">{currentVerification.advocateLicenseNumber}</span>
                    </div>
                  </div>

                  {/* Document and license checklists */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-amber-500 uppercase tracking-widest block">Verifikasi Berkas Kuesioner (PERADI/Kemenkumham)</h3>
                    <div className="space-y-2.5">
                      {currentVerification.documents.map((doc) => (
                        <div key={doc.id} className="flex justify-between items-center text-xs p-3 bg-slate-950/40 border border-slate-850 rounded-xl">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-amber-500 shrink-0" />
                            <div>
                              <p className="font-bold text-white">{doc.name}</p>
                              <p className="text-[10px] text-slate-400">Tipe Dokumen: {doc.type}</p>
                            </div>
                          </div>
                          
                          {/* Checked indicator */}
                          <div className="flex items-center gap-2">
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${
                              doc.verified ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
                            }`}>
                              {doc.verified ? "Tersertifikasi Sah" : "Butuh Verifikasi"}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Internal decision writing & actions */}
                  <div className="space-y-3 pt-4 border-t border-slate-800/80">
                    <label className="text-xs text-slate-400 font-bold uppercase block tracking-wider">Catatan Internal Administrator (Internal Advisor Notes)</label>
                    <textarea
                      placeholder="Tulis alasan kelolosan berkas, rujukan lisensi Kemenkumham, atau instruksi revisi draf..."
                      value={advisorNoteInput}
                      onChange={(e) => setAdvisorNoteInput(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-slate-100 placeholder-slate-600 h-24 focus:outline-none focus:border-amber-500"
                    />

                    <div className="flex gap-3 justify-end pt-2">
                      <button
                        onClick={() => handleDecision(currentVerification.id, "reject")}
                        className="bg-slate-800 hover:bg-slate-700 text-rose-400 border border-slate-705 px-4 py-2.5 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                      >
                        <X className="w-4 h-4" /> Tolak / Minta Revisi Berkas
                      </button>
                      <button
                        onClick={() => handleDecision(currentVerification.id, "approve")}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer shadow-lg shadow-emerald-500/10"
                      >
                        <Check className="w-4 h-4" /> Setujui Mitra Advokat Resmi
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="p-12 text-center text-slate-500">
                  <AlertCircle className="w-8 h-8 mx-auto text-slate-600 mb-2" />
                  <p>Silakan pilih mitra hukum di daftar sebelah kiri untuk memproses verifikasi.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
