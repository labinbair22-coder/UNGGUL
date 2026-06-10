import React, { useState } from "react";
import { LegalProject, LegalTask, LegalDocument } from "../types";
import { Scale, Users, LayoutDashboard, FolderKanban, MessageSquare, FileSpreadsheet, CreditCard, Settings, LogOut, CheckCircle, Clock, AlertTriangle, ChevronRight, Upload, Plus, Download, Trash2, Calendar, FileText } from "lucide-react";

interface ClientDashboardProps {
  projects: LegalProject[];
  documents: LegalDocument[];
  onSelectProject: (p: LegalProject) => void;
  onNavigateAI: () => void;
  onToggleTaskStatus: (projectId: string, taskId: string) => void;
  onAddTask: (projectId: string, task: Omit<LegalTask, "id">) => void;
  onUploadDocument: (doc: Omit<LegalDocument, "id">) => void;
  onLogout: () => void;
}

export default function ClientDashboard({
  projects,
  documents,
  onSelectProject,
  onNavigateAI,
  onToggleTaskStatus,
  onAddTask,
  onUploadDocument,
  onLogout
}: ClientDashboardProps) {
  const [activeTab, setActiveTab] = useState<"dashboard" | "proyek" | "dokumen">("dashboard");
  const [selectedFolder, setSelectedFolder] = useState<string>("Semua");

  // Filter project for Budi Santoso (which matches client user)
  const myProjects = projects.filter(p => p.clientName === "Budi Santoso" || p.clientName === "Indra Gunawan");
  const activeProjectsCount = myProjects.filter(p => p.status === "BERJALAN").length;
  const completedProjectsCount = myProjects.filter(p => p.status === "SELESAI").length;

  // New task form state
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [taskPriority, setTaskPriority] = useState<"high" | "medium" | "low">("medium");
  const [taskCategory, setTaskCategory] = useState("Umum");
  const [targetProject, setTargetProject] = useState(projects[0]?.id || "");

  // Upload Doc state
  const [docFile, setDocFile] = useState<any>(null);
  const [docFolderName, setDocFolderName] = useState<"Utama" | "Akta" | "Perizinan" | "Pajak" | "Draft">("Utama");

  const handleAddNewTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle || !targetProject) return;
    onAddTask(targetProject, {
      title: taskTitle,
      description: taskDesc,
      status: "todo",
      dueDate: new Date(Date.now() + 86400000 * 7).toISOString().substring(0, 10), // 7 days from now
      priority: taskPriority,
      category: taskCategory
    });
    setTaskTitle("");
    setTaskDesc("");
    setShowTaskForm(false);
  };

  const handleFileDropUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onUploadDocument({
      name: file.name,
      folder: docFolderName,
      size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
      uploadedAt: new Date().toISOString().substring(0, 10),
      uploadedBy: "Budi Santoso",
      status: "Review"
    });
    alert(`File "${file.name}" berhasil diunggah dan sedang direview oleh Advokat.`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between shrink-0">
        <div>
          {/* Brand Logo */}
          <div className="p-6 border-b border-slate-800 flex items-center gap-3">
            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center text-slate-950 font-bold shadow-md">
              <Scale className="w-4.5 h-4.5" />
            </div>
            <span className="font-sans font-bold text-base tracking-tight text-white uppercase">Justitia Partners</span>
          </div>

          {/* User profile brief card */}
          <div className="p-5 border-b border-slate-800/80 flex items-center gap-3 bg-slate-950/40">
            <img
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150"
              alt="Budi Santoso avatar"
              className="w-10 h-10 rounded-full border border-slate-700 object-cover"
            />
            <div className="overflow-hidden">
              <h3 className="font-semibold text-sm text-white truncate">Budi Santoso</h3>
              <p className="text-slate-400 text-xs truncate">Direktur Utama - Klien</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                activeTab === "dashboard" ? "bg-amber-500 text-slate-950 font-bold" : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <LayoutDashboard className="w-5 h-5" /> Tab Overview
            </button>
            <button
              onClick={() => setActiveTab("proyek")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                activeTab === "proyek" ? "bg-amber-500 text-slate-950 font-bold" : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <FolderKanban className="w-5 h-5" /> Proyek Saya
            </button>
            <button
              onClick={() => setActiveTab("dokumen")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                activeTab === "dokumen" ? "bg-amber-500 text-slate-950 font-bold" : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <FileSpreadsheet className="w-5 h-5" /> Dokumen Legal
            </button>
            <button
              onClick={onNavigateAI}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-emerald-400 hover:bg-emerald-950/20 transition hover:text-emerald-300"
            >
              <MessageSquare className="w-5 h-5" /> JUSTITIA AI Assistant
            </button>
          </nav>
        </div>

        {/* Bottom actions */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
            <h4 className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">Konsultan Utama</h4>
            <p className="text-xs font-semibold text-white mt-1">Arif Rahman, S.H.</p>
            <p className="text-[10px] text-slate-400">Senior Notary, PPAT & Advocate</p>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-rose-400 hover:bg-rose-950/20 hover:text-rose-300 transition cursor-pointer"
          >
            <Settings className="w-4 h-4" /> Keluar Akun
          </button>
        </div>
      </aside>

      {/* Main Canvas Area */}
      <main className="flex-1 overflow-y-auto p-8 relative">
        {/* Top heading strip */}
        <header className="flex justify-between items-center mb-8 border-b border-slate-800 pb-5">
          <div>
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest block">Dashboard Klien</span>
            <h1 className="text-3xl font-extrabold text-white font-sans tracking-tight">Selamat Datang, Budi Santoso</h1>
          </div>
          <div className="flex gap-3">
            <button
              onClick={onNavigateAI}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-4 py-2.5 rounded-lg transition duration-200 flex items-center gap-2 shadow-lg"
            >
              Tanya JUSTITIA AI <MessageSquare className="w-4 h-4 animate-pulse" />
            </button>
            <button
              onClick={() => setActiveTab("dokumen")}
              className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-semibold text-xs px-4 py-2.5 rounded-lg transition"
            >
              Unggah Berkas Baru
            </button>
          </div>
        </header>

        {activeTab === "dashboard" && (
          <div className="space-y-8">
            {/* Stats Metrics Panels */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Proyek Terkontrak</p>
                  <p className="text-3xl font-black text-white mt-2">{myProjects.length}</p>
                </div>
                <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500">
                  <FolderKanban className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Proyek Berjalan (Aktif)</p>
                  <p className="text-3xl font-black text-emerald-400 mt-2">{activeProjectsCount}</p>
                </div>
                <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400">
                  <Clock className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Proyek Berhasil Selesai</p>
                  <p className="text-3xl font-black text-blue-400 mt-2">{completedProjectsCount}</p>
                </div>
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400">
                  <CheckCircle className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Principal Projects Progress */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Active Projects List */}
              <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 p-6 rounded-2xl space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-bold text-white tracking-tight">Progress Proyek Utama Klien</h2>
                  <span className="text-xs text-amber-500 font-semibold cursor-pointer" onClick={() => setActiveTab("proyek")}>Lihat Semua &rarr;</span>
                </div>

                <div className="space-y-4">
                  {myProjects.map((proj) => (
                    <div
                      key={proj.id}
                      className="bg-slate-950 p-5 rounded-xl border border-slate-800/80 hover:border-slate-700 transition cursor-pointer"
                      onClick={() => onSelectProject(proj)}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">{proj.id}</span>
                          <h3 className="font-bold text-white text-base hover:text-amber-400 transition">{proj.name}</h3>
                          <p className="text-xs text-slate-400 mt-0.5">Konsultan: {proj.consultantName}</p>
                        </div>
                        <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold tracking-wider ${
                          proj.status === "BERJALAN" ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30" : "bg-blue-500/15 text-blue-400 border border-blue-500/30"
                        }`}>
                          {proj.status}
                        </span>
                      </div>

                      {/* Progress bar info */}
                      <div className="space-y-1.5 pt-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">Kapasitas Progres Struktur</span>
                          <span className="text-white font-bold">{proj.overallProgress}%</span>
                        </div>
                        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                          <div className="bg-amber-500 h-full rounded-full transition-all duration-500" style={{ width: `${proj.overallProgress}%` }}></div>
                        </div>
                      </div>

                      <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-900 text-xs text-slate-400">
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                          Deadline: {proj.deadline}
                        </span>
                        <span className="text-amber-500 font-medium flex items-center gap-1">Pilih Proyek & Rekayasa <ChevronRight className="w-3.5 h-3.5" /></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Task Tracker Board Panel (Pengumpulan Data) */}
              <div className="lg:col-span-5 bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-bold text-white tracking-tight">Task Pengumpulan Data</h2>
                    <button
                      onClick={() => setShowTaskForm(true)}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-200 p-1.5 rounded-lg transition"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Task list with interactive toggles */}
                  <div className="space-y-3">
                    {myProjects[0]?.tasks.slice(0, 4).map((task) => (
                      <div
                        key={task.id}
                        className={`p-3.5 rounded-xl border transition ${
                          task.status === "completed" ? "bg-emerald-950/20 border-emerald-500/15 text-slate-300" : "bg-slate-950 border-slate-800"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <input
                            type="checkbox"
                            checked={task.status === "completed"}
                            onChange={() => onToggleTaskStatus(myProjects[0].id, task.id)}
                            className="mt-1 accent-amber-500 w-4 h-4 cursor-pointer"
                          />
                          <div className="flex-1">
                            <span className="text-[9px] font-bold text-amber-500 tracking-wider block">{task.category}</span>
                            <h4 className={`text-xs font-bold ${task.status === "completed" ? "line-through text-slate-500" : "text-white"}`}>
                              {task.title}
                            </h4>
                            <p className="text-[11px] text-slate-400 mt-1">{task.description}</p>
                          </div>
                          {task.priority === "high" && (
                            <span className="text-[8px] bg-rose-500/15 text-rose-400 px-1.5 py-0.5 rounded font-bold border border-rose-500/30">PENTING</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Add task modal if toggled */}
                {showTaskForm && (
                  <div className="mt-4 p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                    <h3 className="text-xs font-bold text-amber-500 uppercase tracking-widest">Tambah Tugas Baru</h3>
                    <input
                      type="text"
                      placeholder="Judul Tugas..."
                      value={taskTitle}
                      onChange={(e) => setTaskTitle(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-600 focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Maksud/Penjelasan..."
                      value={taskDesc}
                      onChange={(e) => setTaskDesc(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-600 focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <select
                        value={taskPriority}
                        onChange={(e: any) => setTaskPriority(e.target.value)}
                        className="bg-slate-900 border border-slate-800 text-slate-300 rounded p-1"
                      >
                        <option value="high">Penting</option>
                        <option value="medium">Sedang</option>
                        <option value="low">Rendah</option>
                      </select>
                      <select
                        value={taskCategory}
                        onChange={(e) => setTaskCategory(e.target.value)}
                        className="bg-slate-900 border border-slate-800 text-slate-300 rounded p-1"
                      >
                        <option value="Administrasi">Administrasi</option>
                        <option value="Drafting">Drafting Kontrak</option>
                        <option value="Pajak">Pajak</option>
                        <option value="HKI">Hak Merek</option>
                      </select>
                    </div>
                    <div className="flex justify-end gap-2 text-xs">
                      <button onClick={() => setShowTaskForm(false)} className="bg-slate-800 text-slate-400 px-3 py-1.5 rounded">Batal</button>
                      <button onClick={handleAddNewTaskSubmit} className="bg-amber-500 text-slate-950 px-3 py-1.5 rounded font-bold">Simpan</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "proyek" && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white tracking-tight">Rincian Proyek & Kemitraan Hukum</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {myProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between hover:border-amber-500/50 transition cursor-pointer"
                  onClick={() => onSelectProject(proj)}
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-amber-500 tracking-wider bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">{proj.id}</span>
                      <span className="text-xs text-slate-400">Dibuat: {proj.startDate}</span>
                    </div>
                    <h3 className="font-bold text-white text-lg">{proj.name}</h3>
                    <p className="text-xs text-slate-400">Layanan: Pendirian Perseroan Terbatas / Kemitraan Komersial</p>
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-slate-400">
                        <span>Penyelesaian Dokumen</span>
                        <span className="text-white font-bold">{proj.overallProgress}%</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-amber-500 h-full rounded-full transition-all duration-300" style={{ width: `${proj.overallProgress}%` }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-6 pt-4 border-t border-slate-800/80 text-xs">
                    <span className="text-slate-400">Notaris: {proj.consultantName}</span>
                    <button className="text-amber-500 font-bold hover:underline py-1 flex items-center gap-1">
                      Buka Papan Tugas &rarr;
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "dokumen" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">Brankas Dokumen Legal Saya</h2>
                <p className="text-xs text-slate-400">Kelola berkas identitas dan draf akta yang sah di bawah hukum.</p>
              </div>

              {/* Upload form trigger */}
              <div className="flex items-center gap-2">
                <select
                  value={docFolderName}
                  onChange={(e: any) => setDocFolderName(e.target.value)}
                  className="bg-slate-900 border border-slate-800 text-slate-300 rounded p-2 text-xs"
                >
                  <option value="Utama">Utama (Identitas)</option>
                  <option value="Akta">Akta Pendirian</option>
                  <option value="Perizinan">Izin OSS</option>
                  <option value="Draft">Draf Kontrak</option>
                </select>
                <label className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-lg transition duration-200 flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/10">
                  <Upload className="w-4 h-4" /> Unggah Berkas KTP/NPWP
                  <input type="file" onChange={handleFileDropUpload} className="hidden" accept=".pdf, .png, .jpg, .docx" />
                </label>
              </div>
            </div>

            {/* Folder Tabs selectors */}
            <div className="flex gap-2 border-b border-slate-800 pb-3 overflow-x-auto">
              {["Semua", "Utama", "Akta", "Perizinan", "Draft"].map((folder) => (
                <button
                  key={folder}
                  onClick={() => setSelectedFolder(folder)}
                  className={`text-xs px-3.5 py-1.5 rounded-lg border font-medium whitespace-nowrap transition ${
                    selectedFolder === folder ? "bg-amber-500 text-slate-950 border-amber-500 font-bold" : "text-slate-400 border-slate-800 hover:bg-slate-900"
                  }`}
                >
                  {folder === "Semua" ? "Semua Folder" : `Folder: ${folder}`}
                </button>
              ))}
            </div>

            {/* Files List Table */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-[10px] font-bold text-slate-400 tracking-wider bg-slate-950/40">
                    <th className="p-4 uppercase">Nama Berkas Dokumen</th>
                    <th className="p-4 uppercase">Folder</th>
                    <th className="p-4 uppercase">Kapasitas</th>
                    <th className="p-4 uppercase">Tanggal Unggah</th>
                    <th className="p-4 uppercase">Status Analisis</th>
                    <th className="p-4 uppercase text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-xs">
                  {documents
                    .filter((doc) => selectedFolder === "Semua" || doc.folder === selectedFolder)
                    .map((doc) => (
                      <tr key={doc.id} className="hover:bg-slate-950/30 transition">
                        <td className="p-4 font-bold text-white flex items-center gap-2">
                          <FileText className="w-4 h-4 text-amber-500 shrink-0" />
                          <span className="truncate max-w-xs">{doc.name}</span>
                        </td>
                        <td className="p-4 text-slate-300">{doc.folder}</td>
                        <td className="p-4 text-slate-400">{doc.size}</td>
                        <td className="p-4 text-slate-400">{doc.uploadedAt}</td>
                        <td className="p-4">
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${
                            doc.status === "Selesai" || doc.status === "Disetujui"
                              ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                              : doc.status === "Review"
                              ? "bg-amber-100/15 text-amber-400 border-amber-500/30"
                              : "bg-slate-800 text-slate-400 border-slate-700"
                          }`}>
                            {doc.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => alert(`Mengunduh berkas ${doc.name} (Simulasi)`)}
                            className="text-slate-400 hover:text-white transition p-1.5"
                            title="Unduh Berkas"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>

              {documents.filter((doc) => selectedFolder === "Semua" || doc.folder === selectedFolder).length === 0 && (
                <div className="p-12 text-center text-slate-500 space-y-2">
                  <FileText className="w-8 h-8 mx-auto text-slate-600" />
                  <p>Tidak ada berkas legal di folder ini.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
