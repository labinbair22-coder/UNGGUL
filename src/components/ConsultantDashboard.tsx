import React, { useState } from "react";
import { LegalProject, LegalTask, LegalDocument } from "../types";
import { Scale, Users, LayoutDashboard, Clock, FileSpreadsheet, CheckCircle2, ChevronRight, Search, Bell, HelpCircle, ArrowRight, UserCheck, Settings, BookOpen } from "lucide-react";

interface ConsultantDashboardProps {
  projects: LegalProject[];
  documents: LegalDocument[];
  onSelectProject: (p: LegalProject) => void;
  onLogout: () => void;
  onNavigateAI: () => void;
}

export default function ConsultantDashboard({
  projects,
  documents,
  onSelectProject,
  onLogout,
  onNavigateAI
}: ConsultantDashboardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>("Semua");

  // Filter projects where counselor is Arif Rahman
  const arifProjects = projects.filter(p => p.consultantName === "Arif Rahman");
  
  // Stats
  const activeCount = arifProjects.filter(p => p.status === "BERJALAN").length;
  const finishCount = arifProjects.filter(p => p.status === "SELESAI").length;
  
  // Custom checklist tasks for Advocate
  const [internalTasks, setInternalTasks] = useState([
    { id: "it-1", title: "Finalisasi Draft Anggaran Dasar PT Maju Bersama", done: false, priority: "Tinggi", date: "Hari Ini" },
    { id: "it-2", title: "Review Klausul Perjanjian Sewa Menyewa Ruko Kantor", done: true, priority: "Sedang", date: "Hari Ini" },
    { id: "it-3", title: "Konsultasi Pendirian PT Perorangan dengan Budi S.", done: false, priority: "Tinggi", date: "Besok" },
    { id: "it-4", title: "Pengecekan Sertifikasi Merek DJKI Kopi Nusantara", done: false, priority: "Rendah", date: "12 Juni" }
  ]);

  const toggleInternalTask = (id: string) => {
    setInternalTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const filteredProjects = arifProjects.filter((p) => {
    const matchesSearch = p.clientName.toLowerCase().includes(searchTerm.toLowerCase()) || p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatusFilter === "Semua" || p.status === selectedStatusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex text-left">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between shrink-0">
        <div>
          {/* Logo brand */}
          <div className="p-6 border-b border-slate-800 flex items-center gap-3">
            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center text-slate-950 font-bold shadow">
              <Scale className="w-4.5 h-4.5" />
            </div>
            <span className="font-sans font-bold text-base tracking-tight text-white uppercase">Justitia Partners</span>
          </div>

          {/* Consultant identity card */}
          <div className="p-5 border-b border-slate-800/80 flex items-center gap-3 bg-slate-950/40">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150"
              alt="Arif Rahman Avatar"
              className="w-10 h-10 rounded-full border border-slate-700 object-cover"
            />
            <div className="overflow-hidden">
              <h3 className="font-semibold text-sm text-white truncate">Arif Rahman, S.H.</h3>
              <p className="text-amber-500 text-[10px] font-bold tracking-wider truncate uppercase">Senior Advocate</p>
            </div>
          </div>

          <nav className="p-4 space-y-1">
            <button className="w-full bg-amber-500 text-slate-950 font-bold flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition">
              <LayoutDashboard className="w-5 h-5" /> Tab Overview
            </button>
            <button
              onClick={onNavigateAI}
              className="w-full text-emerald-400 hover:bg-emerald-950/15 flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition"
            >
              <BookOpen className="w-5 h-5" /> JUSTITIA AI Consult
            </button>
          </nav>
        </div>

        {/* Bottom stats details card */}
        <div className="p-4 border-t border-slate-800 space-y-4">
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1">
            <p className="text-[10px] text-slate-400">Jam Kerja Terbuku (Bulan Ini)</p>
            <p className="text-sm font-bold text-white">124.5 Jam</p>
            <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full" style={{ width: "75%" }}></div>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-rose-400 hover:bg-rose-950/20 hover:text-rose-300 transition cursor-pointer"
          >
            <Settings className="w-4 h-4" /> Keluar Portal
          </button>
        </div>
      </aside>

      {/* Main Canvas Panels */}
      <main className="flex-1 overflow-y-auto p-8">
        {/* Top bar with search and simple notifications */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 border-b border-slate-800 pb-5">
          <div>
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Portal Konsultan Advokat & Notaris
            </div>
            <h1 className="text-2xl font-extrabold text-white font-sans mt-1">Sistem Pemantauan Perkara - Arif Rahman</h1>
          </div>

          <div className="text-xs bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl text-slate-300 flex items-center gap-1.5 font-mono">
            Hari Ini: <span className="text-amber-400 font-bold">{new Date().toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</span>
          </div>
        </header>

        {/* Centered Widgets Container */}
        <div className="space-y-8">
          {/* Quick interactive stats widgets row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Pie donut-like simulated SVG display widget */}
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Breakdown Perkara Aktif</h3>
                <span className="text-[10px] text-amber-500 font-mono">Total: 12 Perkara</span>
              </div>
              
              {/* Visual simulated concentric circles Donut chart */}
              <div className="my-5 flex items-center justify-center gap-6">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="48" cy="48" r="40" stroke="#1e293b" strokeWidth="8" fill="transparent" />
                    <circle cx="48" cy="48" r="40" stroke="#f59e0b" strokeWidth="8" fill="transparent" strokeDasharray="251" strokeDashoffset="50" />
                    <circle cx="48" cy="48" r="40" stroke="#10b981" strokeWidth="8" fill="transparent" strokeDasharray="251" strokeDashoffset="180" />
                  </svg>
                  <div className="absolute font-black text-xl text-white">12</div>
                </div>
                <div className="text-xs space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                    <span className="text-slate-300 font-mono">PT Setup (8)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                    <span className="text-slate-300 font-mono">Contracts (3)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                    <span className="text-slate-300 font-mono">Sengketa (1)</span>
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 text-center">80% beban sengketa terfokus pada perolehan akta notaris Kemenkumham.</p>
            </div>

            {/* Task Checklist control widget */}
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-white tracking-tight mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span> Agenda Tindakan Advokat Hari Ini
                </h3>
                <div className="space-y-3">
                  {internalTasks.map((t) => (
                    <div
                      key={t.id}
                      onClick={() => toggleInternalTask(t.id)}
                      className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-slate-950/40 cursor-pointer border border-transparent hover:border-slate-800/80 transition"
                    >
                      <input
                        type="checkbox"
                        checked={t.done}
                        readOnly
                        className="mt-1 h-3.5 w-3.5 accent-amber-500 rounded bg-slate-950 border-slate-700"
                      />
                      <div className="flex-grow">
                        <p className={`text-xs font-semibold ${t.done ? "line-through text-slate-500" : "text-white"}`}>{t.title}</p>
                        <div className="flex gap-2 items-center mt-1">
                          <span className="text-[9px] text-slate-400">{t.date}</span>
                          <span className={`text-[8px] font-bold px-1.5 py-0.2 rounded ${
                            t.priority === "Tinggi" ? "bg-rose-500/10 text-rose-400" : t.priority === "Sedang" ? "bg-blue-500/10 text-blue-400" : "bg-slate-800 text-slate-400"
                          }`}>
                            {t.priority}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-[10px] text-slate-500 border-t border-slate-800 mt-4 pt-3 text-right">
                Klik baris tugas untuk menandai selesai.
              </div>
            </div>
          </div>

          {/* Client Table Section */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h2 className="text-lg font-bold text-white tracking-tight">Daftar Klien Terkini</h2>
                <p className="text-xs text-slate-400">Total {arifProjects.length} proyek aktif yang didelegasikan atas nama Anda.</p>
              </div>

              {/* Filters segment */}
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-grow sm:flex-grow-0">
                  <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Cari Klien / Layanan..."
                    className="bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-amber-500 w-full sm:w-48"
                  />
                </div>
                <select
                  value={selectedStatusFilter}
                  onChange={(e) => setSelectedStatusFilter(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg p-2 focus:outline-none"
                >
                  <option value="Semua">Semua Status</option>
                  <option value="BERJALAN">Berjalan</option>
                  <option value="SELESAI">Selesai</option>
                </select>
              </div>
            </div>

            {/* Client Lists Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-[10px] font-bold text-slate-400 tracking-wider bg-slate-950/20">
                    <th className="p-4 uppercase">Klien (Perusahaan)</th>
                    <th className="p-4 uppercase">Layanan Legal</th>
                    <th className="p-4 uppercase text-center">Progress</th>
                    <th className="p-4 uppercase">PIC Internal</th>
                    <th className="p-4 uppercase">Status Proyek</th>
                    <th className="p-4 uppercase text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredProjects.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-950/20 transition">
                      <td className="p-4">
                        <div>
                          <p className="font-bold text-white text-sm">{p.clientName}</p>
                          <p className="text-[10px] text-slate-500">ID: {p.id}</p>
                        </div>
                      </td>
                      <td className="p-4">
                        <p className="font-semibold text-slate-200">{p.name}</p>
                        <p className="text-[10px] text-slate-400">Dimulai: {p.startDate}</p>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-col items-center gap-1">
                          <span className="font-bold font-mono text-[11px] text-amber-500">{p.overallProgress}%</span>
                          <div className="w-24 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-amber-500 h-full rounded" style={{ width: `${p.overallProgress}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="text-slate-300 text-xs">Arif Rahman (Senior)</span>
                      </td>
                      <td className="p-4">
                        <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-bold ${
                          p.status === "BERJALAN" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                        }`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => onSelectProject(p)}
                          className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-3 py-1.5 rounded-lg font-bold text-xs transition duration-200 cursor-pointer"
                        >
                          Buka Detail
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredProjects.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-12 text-center text-slate-500">
                        Tidak ada klien terdaftar yang cocok dengan pencarian Anda.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
