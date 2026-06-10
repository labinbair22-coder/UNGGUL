import React, { useState } from "react";
import { UserRole, LegalProject, LegalDocument, ConsultantVerification, SystemAuditLog, LegalTask } from "./types";
import {
  initialProjects,
  initialDocuments,
  initialVerifications,
  initialAuditLogs
} from "./data";

// Component imports
import LandingPage from "./components/LandingPage";
import AuthPage from "./components/AuthPage";
import ClientDashboard from "./components/ClientDashboard";
import ConsultantDashboard from "./components/ConsultantDashboard";
import ProjectDetailView from "./components/ProjectDetailView";
import AdminDashboard from "./components/AdminDashboard";
import AIConsultPane from "./components/AIConsultPane";

// Icons
import { Scale, Users, LayoutDashboard, ShieldAlert, ArrowLeftRight, HelpCircle, Eye } from "lucide-react";

export default function App() {
  const [currentView, setCurrentView] = useState<UserRole | "login" | "register" | "ai" | "project-detail">("guest");

  // Global Interactive persistent simulated states
  const [projects, setProjects] = useState<LegalProject[]>(initialProjects);
  const [documents, setDocuments] = useState<LegalDocument[]>(initialDocuments);
  const [verifications, setVerifications] = useState<ConsultantVerification[]>(initialVerifications);
  const [auditLogs, setAuditLogs] = useState<SystemAuditLog[]>(initialAuditLogs);

  // Selected project for deep-dive detail
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  // Helper: Recalculate progress of a project based on completed tasks
  const recalculateProgress = (proj: LegalProject): number => {
    if (proj.tasks.length === 0) return 0;
    const completed = proj.tasks.filter((t) => t.status === "completed").length;
    return Math.round((completed / proj.tasks.length) * 100);
  };

  // Helper Log Append
  const appendAuditLog = (action: string, target: string, status: "success" | "warning") => {
    const newLog: SystemAuditLog = {
      id: `log-${Date.now()}`,
      action,
      targetUser: target,
      timestamp: new Date().toLocaleDateString("id-ID") + " " + new Date().toTimeString().substring(0, 5),
      status
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // HANDLER: Toggle task completeness
  const handleToggleTaskStatus = (projectId: string, taskId: string) => {
    setProjects((prevProjects) =>
      prevProjects.map((p) => {
        if (p.id === projectId) {
          const updatedTasks = p.tasks.map((t) => {
            if (t.id === taskId) {
              const nextStatus = t.status === "completed" ? "todo" as const : "completed" as const;
              return { ...t, status: nextStatus };
            }
            return t;
          });
          const updatedProj = { ...p, tasks: updatedTasks };
          updatedProj.overallProgress = recalculateProgress(updatedProj);
          return updatedProj;
        }
        return p;
      })
    );
  };

  // HANDLER: Add subtask
  const handleAddTask = (projectId: string, taskInput: Omit<LegalTask, "id">) => {
    const newTask: LegalTask = {
      ...taskInput,
      id: `task-${Date.now()}`
    };

    setProjects((prevProjects) =>
      prevProjects.map((p) => {
        if (p.id === projectId) {
          const updatedProj = { ...p, tasks: [...p.tasks, newTask] };
          updatedProj.overallProgress = recalculateProgress(updatedProj);
          appendAuditLog(`Tugas baru dibuat: ${taskInput.title}`, p.clientName, "success");
          return updatedProj;
        }
        return p;
      })
    );
  };

  // HANDLER: Delete subtask
  const handleDeleteTask = (projectId: string, taskId: string) => {
    setProjects((prevProjects) =>
      prevProjects.map((p) => {
        if (p.id === projectId) {
          const updatedTasks = p.tasks.filter((t) => t.id !== taskId);
          const updatedProj = { ...p, tasks: updatedTasks };
          updatedProj.overallProgress = recalculateProgress(updatedProj);
          return updatedProj;
        }
        return p;
      })
    );
  };

  // HANDLER: Drag cycle / click advance column
  const handleAdvanceTaskStatus = (
    projectId: string,
    taskId: string,
    direction: "forward" | "backward"
  ) => {
    setProjects((prevProjects) =>
      prevProjects.map((p) => {
        if (p.id === projectId) {
          const updatedTasks = p.tasks.map((t) => {
            if (t.id === taskId) {
              let nextStatus = t.status;
              if (direction === "forward") {
                if (t.status === "todo") nextStatus = "in_progress";
                else if (t.status === "in_progress") nextStatus = "completed";
              } else {
                if (t.status === "completed") nextStatus = "in_progress";
                else if (t.status === "in_progress") nextStatus = "todo";
              }
              return { ...t, status: nextStatus };
            }
            return t;
          });
          const updatedProj = { ...p, tasks: updatedTasks };
          updatedProj.overallProgress = recalculateProgress(updatedProj);
          return updatedProj;
        }
        return p;
      })
    );
  };

  // HANDLER: Document upload simulated
  const handleUploadDocument = (docInput: Omit<LegalDocument, "id">) => {
    const newDoc: LegalDocument = {
      ...docInput,
      id: `doc-${Date.now()}`
    };
    setDocuments((prev) => [newDoc, ...prev]);
    appendAuditLog(`Unggah Berkas: ${docInput.name}`, docInput.uploadedBy, "success");
  };

  // HANDLER: Verifikasi consultant approve
  const handleApproveVerification = (id: string, notes: string) => {
    setVerifications((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status: "Disetujui" as const, advisorNotes: notes } : v))
    );
    const audited = verifications.find((v) => v.id === id);
    if (audited) {
      appendAuditLog(`Verifikasi Lisensi Disetujui`, `${audited.name} (Mitra)`, "success");
    }
  };

  // HANDLER: Verifikasi consultant reject
  const handleRejectVerification = (id: string, notes: string) => {
    setVerifications((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status: "Revisi" as const, advisorNotes: notes } : v))
    );
    const audited = verifications.find((v) => v.id === id);
    if (audited) {
      appendAuditLog(`Permintaan Revisi Berkas Lisensi`, `${audited.name} (Mitra)`, "warning");
    }
  };

  // Detail view helper
  const activeSelectedProject = projects.find((p) => p.id === selectedProjectId);

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 flex flex-col font-sans select-none relative">
      
      {/* PERSISTENT VIEW SIMULATOR NAVIGATION FLOATER STRIP (Incredibly useful for prototype evaluation) */}
      <div className="bg-slate-900 border-b border-amber-500/20 px-6 py-2.5 flex items-center justify-between text-xs flex-wrap gap-3 z-50">
        <div className="flex items-center gap-2">
          <Scale className="w-4.5 h-4.5 text-amber-500" />
          <span className="font-bold text-white tracking-widest uppercase">Justitia Prototype Simulator</span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] text-slate-400 mr-2 font-bold uppercase tracking-wider flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" /> Pilih Tampilan Layar:
          </span>
          <button
            onClick={() => {
              setCurrentView("guest");
              setSelectedProjectId(null);
            }}
            className={`px-3 py-1 rounded transition font-bold font-sans text-[10px] uppercase ${
              currentView === "guest" ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            Landing Page
          </button>
          <button
            onClick={() => {
              setCurrentView("login");
              setSelectedProjectId(null);
            }}
            className={`px-3 py-1 rounded transition font-bold font-sans text-[10px] uppercase ${
              currentView === "login" || currentView === "register" ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            Sign-In / Sign-Up
          </button>
          <button
            onClick={() => {
              setCurrentView("client");
              setSelectedProjectId(null);
            }}
            className={`px-3 py-1 rounded transition font-bold font-sans text-[10px] uppercase ${
              currentView === "client" ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            Dashboard Klien (Budi Santoso)
          </button>
          <button
            onClick={() => {
              setCurrentView("consultant");
              setSelectedProjectId(null);
            }}
            className={`px-3 py-1 rounded transition font-bold font-sans text-[10px] uppercase ${
              currentView === "consultant" ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            Layar Advokat (Arif Rahman)
          </button>
          <button
            onClick={() => {
              setCurrentView("admin");
              setSelectedProjectId(null);
            }}
            className={`px-3 py-1 rounded transition font-bold font-sans text-[10px] uppercase ${
              currentView === "admin" ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            Dashboard Admin
          </button>
          <button
            onClick={() => {
              setCurrentView("ai");
              setSelectedProjectId(null);
            }}
            className={`px-3 py-1 rounded transition font-bold font-sans text-[10px] uppercase bg-emerald-700 hover:bg-emerald-600 text-white ${
              currentView === "ai" ? "ring-2 ring-emerald-400 text-white" : ""
            }`}
          >
            JUSTITIA AI Chatbot
          </button>
        </div>
      </div>

      {/* Main Dynamic View Router rendering panel */}
      <div className="flex-grow flex flex-col justify-start">
        {currentView === "guest" && (
          <LandingPage
            onNavigate={(view) => {
              if (view === "ai") setCurrentView("ai");
              else if (view === "login") setCurrentView("login");
              else if (view === "register") setCurrentView("register");
              else setCurrentView("guest");
            }}
          />
        )}

        {(currentView === "login" || currentView === "register") && (
          <AuthPage
            onLoginSuccess={(role) => setCurrentView(role)}
            onNavigateHome={() => setCurrentView("guest")}
          />
        )}

        {currentView === "client" && (
          <ClientDashboard
            projects={projects}
            documents={documents}
            onSelectProject={(p) => {
              setSelectedProjectId(p.id);
              setCurrentView("project-detail");
            }}
            onNavigateAI={() => setCurrentView("ai")}
            onToggleTaskStatus={handleToggleTaskStatus}
            onAddTask={handleAddTask}
            onUploadDocument={handleUploadDocument}
            onLogout={() => setCurrentView("guest")}
          />
        )}

        {currentView === "consultant" && (
          <ConsultantDashboard
            projects={projects}
            documents={documents}
            onSelectProject={(p) => {
              setSelectedProjectId(p.id);
              setCurrentView("project-detail");
            }}
            onLogout={() => setCurrentView("guest")}
            onNavigateAI={() => setCurrentView("ai")}
          />
        )}

        {currentView === "project-detail" && activeSelectedProject && (
          <ProjectDetailView
            project={activeSelectedProject}
            documents={documents}
            onBack={() => {
              // Direct back to whatever dashboard made sense
              if (activeSelectedProject.clientName === "Budi Santoso") {
                setCurrentView("client");
              } else {
                setCurrentView("consultant");
              }
              setSelectedProjectId(null);
            }}
            onAddTask={handleAddTask}
            onDeleteTask={handleDeleteTask}
            onAdvanceTaskStatus={handleAdvanceTaskStatus}
            onUploadDocument={handleUploadDocument}
          />
        )}

        {currentView === "admin" && (
          <AdminDashboard
            verifications={verifications}
            projects={projects}
            auditLogs={auditLogs}
            onApproveVerification={handleApproveVerification}
            onRejectVerification={handleRejectVerification}
            onLogout={() => setCurrentView("guest")}
          />
        )}

        {currentView === "ai" && <AIConsultPane />}
      </div>
    </div>
  );
}
