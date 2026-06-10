import React, { useState } from "react";
import { LegalProject, LegalTask, LegalDocument } from "../types";
import { Scale, ArrowLeft, Plus, Trash2, Download, Search, FileText, ChevronRight, ChevronLeft, Folder, CheckSquare, Upload, Calendar, AlertCircle } from "lucide-react";

interface ProjectDetailViewProps {
  project: LegalProject;
  documents: LegalDocument[];
  onBack: () => void;
  onAddTask: (projectId: string, task: Omit<LegalTask, "id">) => void;
  onDeleteTask: (projectId: string, taskId: string) => void;
  onAdvanceTaskStatus: (projectId: string, taskId: string, direction: "forward" | "backward") => void;
  onUploadDocument: (doc: Omit<LegalDocument, "id">) => void;
}

export default function ProjectDetailView({
  project,
  documents,
  onBack,
  onAddTask,
  onDeleteTask,
  onAdvanceTaskStatus,
  onUploadDocument
}: ProjectDetailViewProps) {
  // Task form state
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [taskPriority, setTaskPriority] = useState<"high" | "medium" | "low">("medium");
  const [taskCategory, setTaskCategory] = useState("Akta");

  // Document states
  const [docSearch, setDocSearch] = useState("");
  const [selectedFolder, setSelectedFolder] = useState<string>("Semua");

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle) return;
    onAddTask(project.id, {
      title: taskTitle,
      description: taskDesc,
      status: "todo",
      dueDate: new Date(Date.now() + 86400000 * 5).toISOString().substring(0, 10),
      priority: taskPriority,
      category: taskCategory
    });
    setTaskTitle("");
    setTaskDesc("");
    setShowTaskForm(false);
  };

  const handleSimulateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onUploadDocument({
      name: file.name,
      folder: "Draft",
      size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
      uploadedAt: new Date().toISOString().substring(0, 10),
      uploadedBy: "Budi Santoso",
      status: "Review"
    });
    alert(`Sukses mengunggah ${file.name}. Tim Konsultan hukum Anda akan memeriksa akurasi berkas.`);
  };

  const tasksTodo = project.tasks.filter((t) => t.status === "todo");
  const tasksInProgress = project.tasks.filter((t) => t.status === "in_progress");
  const tasksCompleted = project.tasks.filter((t) => t.status === "completed");

  const filteredDocs = documents.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(docSearch.toLowerCase());
    const matchesFolder = selectedFolder === "Semua" || doc.folder === selectedFolder;
    return matchesSearch && matchesFolder;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-8 text-left">
      {/* Breadcrumb row & Back button */}
      <div className="flex items-center justify-between mb-6 border-b border-slate-800 pb-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Dasbor utama
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Status Proyek:</span>
          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-bold tracking-wider">
            {project.status}
          </span>
        </div>
      </div>

      {/* Main Stats Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <span className="text-[10px] text-amber-500 font-mono block">PROJECT ID: {project.id}</span>
          <h1 className="text-xl font-bold text-white mt-1">{project.name}</h1>
          <p className="text-xs text-slate-400 mt-1">Klien: {project.clientName} | Advokat: {project.consultantName}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
          <div className="flex justify-between items-center text-xs text-slate-400">
            <span>Sisa Waktu Hingga Lisensi Terbit</span>
            <span>Est. Deadline: {project.deadline}</span>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Calendar className="w-5 h-5 text-amber-500" />
            <span className="text-white font-mono text-base font-bold">14 Hari Kerja</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
          <div className="flex justify-between text-xs text-slate-400 mb-2">
            <span>Keseluruhan Progres Dokumen</span>
            <span className="text-white font-bold">{project.overallProgress}%</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="bg-amber-500 h-full rounded-full transition-all duration-300" style={{ width: `${project.overallProgress}%` }}></div>
          </div>
        </div>
      </div>

      {/* Kanban Board Columns */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-lg font-bold text-white uppercase tracking-wider font-sans">Kebutuhan Berkas & Task-List (Kanban)</h2>
            <p className="text-xs text-slate-400">Kelola dan selesaikan tugas-tugas hukum secara runut.</p>
          </div>
          <button
            onClick={() => setShowTaskForm(!showTaskForm)}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-3.5 py-2 rounded-lg flex items-center gap-1 transition"
          >
            <Plus className="w-4 h-4" /> Tambah Sub-Tugas Pendirian
          </button>
        </div>

        {/* Task Form Modal-like inline component */}
        {showTaskForm && (
          <form onSubmit={handleCreateTask} className="mb-8 p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-4 max-w-xl">
            <h3 className="font-bold text-sm text-white">Buat Tugas Baru</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Judul Tugas..."
                required
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-100 placeholder-slate-600 focus:outline-none"
              />
              <select
                value={taskCategory}
                onChange={(e) => setTaskCategory(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-300 focus:outline-none"
              >
                <option value="Akta">Akta Pendirian</option>
                <option value="Perizinan">Izin OSS</option>
                <option value="Pajak">Administrasi Pajak</option>
                <option value="HKI">Merek/Logo HKI</option>
              </select>
            </div>
            <textarea
              placeholder="Deskripsi singkat mengenai kebutuhan dokumen atau langkah peninjauan..."
              value={taskDesc}
              onChange={(e) => setTaskDesc(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-100 placeholder-slate-600 h-20 focus:outline-none"
            />
            <div className="flex justify-between items-center text-xs">
              <div className="flex gap-2 items-center">
                <span className="text-slate-400">Prioritas:</span>
                <select
                  value={taskPriority}
                  onChange={(e: any) => setTaskPriority(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-slate-300 rounded p-1"
                >
                  <option value="high">Tinggi</option>
                  <option value="medium">Sedang</option>
                  <option value="low">Rendah</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setShowTaskForm(false)} className="bg-slate-800 text-slate-400 px-3 py-1.5 rounded">
                  Batal
                </button>
                <button type="submit" className="bg-amber-500 text-slate-950 font-bold px-4 py-1.5 rounded">
                  Simpan Tugas
                </button>
              </div>
            </div>
          </form>
        )}

        {/* The 3 Column Kanban Board */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Column TO DO */}
          <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 flex flex-col space-y-4">
            <div className="flex justify-between items-center bg-slate-950/60 p-2 rounded-lg border border-slate-800">
              <span className="font-bold text-xs text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span> Belum Mulai (To Do)
              </span>
              <span className="bg-slate-800 text-slate-200 text-xs px-2 py-0.5 rounded-full font-bold">{tasksTodo.length}</span>
            </div>

            <div className="space-y-3 flex-1 min-h-[250px]">
              {tasksTodo.map((task) => (
                <div key={task.id} className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-3 relative group hover:border-slate-700 transition">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] bg-slate-900 text-amber-500 font-bold px-1.5 py-0.5 rounded border border-slate-800 uppercase">
                      {task.category}
                    </span>
                    <button
                      onClick={() => onDeleteTask(project.id, task.id)}
                      className="text-slate-600 hover:text-rose-400 p-1 rounded opacity-0 group-hover:opacity-100 transition"
                      title="Hapus"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-white">{task.title}</h4>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{task.description}</p>
                  </div>
                  <div className="flex justify-between items-center text-[10px] pt-3 border-t border-slate-900">
                    <span className="text-slate-500 italic">Due: {task.dueDate}</span>
                    <button
                      onClick={() => onAdvanceTaskStatus(project.id, task.id, "forward")}
                      className="bg-amber-500 text-slate-950 font-bold px-2 py-1 rounded flex items-center gap-0.5"
                      title="Mulai"
                    >
                      Proses <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column IN PROGRESS */}
          <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 flex flex-col space-y-4">
            <div className="flex justify-between items-center bg-slate-950/60 p-2 rounded-lg border border-slate-800">
              <span className="font-bold text-xs text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse"></span> Sedang Berjalan (In Progress)
              </span>
              <span className="bg-slate-800 text-slate-200 text-xs px-2 py-0.5 rounded-full font-bold">{tasksInProgress.length}</span>
            </div>

            <div className="space-y-3 flex-1 min-h-[250px]">
              {tasksInProgress.map((task) => (
                <div key={task.id} className="bg-slate-950 border border-amber-500/30 p-4 rounded-xl space-y-3 relative group hover:border-amber-500/60 transition">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] bg-slate-900 text-amber-400 font-bold px-1.5 py-0.5 rounded border border-slate-800 uppercase">
                      {task.category}
                    </span>
                    <button
                      onClick={() => onDeleteTask(project.id, task.id)}
                      className="text-slate-600 hover:text-rose-400 p-1 rounded opacity-0 group-hover:opacity-100 transition"
                      title="Hapus"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-white">{task.title}</h4>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{task.description}</p>
                  </div>
                  <div className="flex justify-between items-center text-[10px] pt-3 border-t border-slate-900">
                    <button
                      onClick={() => onAdvanceTaskStatus(project.id, task.id, "backward")}
                      className="bg-slate-800 text-slate-300 px-2 py-1 rounded flex items-center gap-0.5"
                    >
                      <ChevronLeft className="w-3 h-3" /> Undur
                    </button>
                    <button
                      onClick={() => onAdvanceTaskStatus(project.id, task.id, "forward")}
                      className="bg-emerald-600 text-white font-bold px-2 py-1 rounded flex items-center gap-0.5"
                    >
                      Selesai &rarr;
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column COMPLETED */}
          <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 flex flex-col space-y-4">
            <div className="flex justify-between items-center bg-slate-950/60 p-2 rounded-lg border border-slate-800">
              <span className="font-bold text-xs text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span> Rampung (Completed)
              </span>
              <span className="bg-slate-800 text-slate-200 text-xs px-2 py-0.5 rounded-full font-bold">{tasksCompleted.length}</span>
            </div>

            <div className="space-y-3 flex-1 min-h-[250px]">
              {tasksCompleted.map((task) => (
                <div key={task.id} className="bg-slate-950 border border-slate-800/80 p-4 rounded-xl space-y-3 opacity-75 hover:opacity-100 transition">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] bg-slate-900 text-emerald-400 font-bold px-1.5 py-0.5 rounded border border-slate-800 uppercase">
                      {task.category}
                    </span>
                    <button
                      onClick={() => onDeleteTask(project.id, task.id)}
                      className="text-slate-600 hover:text-rose-400 p-1 rounded"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-slate-400 line-through">{task.title}</h4>
                    <p className="text-[11px] text-slate-500 mt-1">{task.description}</p>
                  </div>
                  <div className="flex justify-between items-center text-[10px] pt-3 border-t border-slate-900">
                    <span className="text-emerald-400 font-bold flex items-center gap-1">✓ Berkas Siap</span>
                    <button
                      onClick={() => onAdvanceTaskStatus(project.id, task.id, "backward")}
                      className="bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded"
                    >
                      Buka Kembali
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Document Browser Segment (Indonesian Legal Format) */}
      <section className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div className="flex justify-between items-center flex-wrap gap-4 mb-6">
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">E-Dokumen & Berkas Persyaratan PT</h3>
            <p className="text-xs text-slate-400">Seluruh dokumen tertata aman dalam format digital legal Justitia.</p>
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            <div className="relative flex-grow">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Cari draf/dokumen..."
                value={docSearch}
                onChange={(e) => setDocSearch(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-amber-500 w-full"
              />
            </div>
            <label className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 text-xs px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1 cursor-pointer">
              <Upload className="w-3.5 h-3.5" /> Unggah Syarat
              <input type="file" onChange={handleSimulateUpload} className="hidden" />
            </label>
          </div>
        </div>

        {/* Directory Folder chips */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {["Semua", "Utama", "Akta", "Perizinan", "Draft"].map((folder) => (
            <button
              key={folder}
              onClick={() => setSelectedFolder(folder)}
              className={`text-xs px-3 py-1 rounded-full border transition ${
                selectedFolder === folder ? "bg-amber-500 text-slate-950 font-bold border-amber-500" : "text-slate-400 border-slate-800 hover:bg-slate-800"
              }`}
            >
              <Folder className="w-3.5 h-3.5 inline mr-1 pr-0.5" /> Folder: {folder}
            </button>
          ))}
        </div>

        {/* Table of list */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
          <table className="w-full text-left font-sans text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/60 font-bold uppercase text-[9px] tracking-widest text-slate-400">
                <th className="p-3">Nama Berkas</th>
                <th className="p-3">Folder</th>
                <th className="p-3">Kapasitas</th>
                <th className="p-3">Tanggal Unggah</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Ambil</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocs.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-900/30 border-b border-slate-800/55">
                  <td className="p-3 font-bold text-white flex items-center gap-2">
                    <FileText className="w-4 h-4 text-amber-500 shrink-0" />
                    <span className="truncate max-w-sm">{doc.name}</span>
                  </td>
                  <td className="p-3 text-slate-300">{doc.folder}</td>
                  <td className="p-3 text-slate-400">{doc.size}</td>
                  <td className="p-3 text-slate-400">{doc.uploadedAt}</td>
                  <td className="p-3">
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
                  <td className="p-3 text-right">
                    <button
                      onClick={() => alert(`Mengunduh draf Dokumen "${doc.name}" secara simulasi.`)}
                      className="text-slate-400 hover:text-white transition p-1"
                      title="Download"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredDocs.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    Tidak ditemukan berkas legal yang sesuai.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
