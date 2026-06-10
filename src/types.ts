/**
 * Types & Interfaces for JUSTITIA PARTNERS Legal Technology Platform
 */

export type UserRole = "guest" | "client" | "consultant" | "admin";

export interface LegalTask {
  id: string;
  title: string;
  status: "todo" | "in_progress" | "completed";
  description: string;
  category: string;
  assignedTo?: string;
  dueDate: string;
  priority: "high" | "medium" | "low";
}

export interface LegalProject {
  id: string;
  name: string;
  clientName: string;
  consultantName: string;
  overallProgress: number;
  status: "PERSIAPAN" | "BERJALAN" | "SELESAI" | "DITANGGUHKAN";
  startDate: string;
  deadline: string;
  tasks: LegalTask[];
}

export interface LegalDocument {
  id: string;
  name: string;
  folder: "Utama" | "Akta" | "Perizinan" | "Pajak" | "Draft";
  size: string;
  uploadedAt: string;
  uploadedBy: string;
  status: "Draft" | "Review" | "Disetujui" | "Selesai";
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface ConsultantVerification {
  id: string;
  name: string;
  degree: string;
  avatar: string;
  specialization: string[];
  status: "Pending" | "Disetujui" | "Ditolak" | "Revisi";
  email: string;
  phone: string;
  experienceYears: number;
  advocateLicenseNumber: string;
  submittedAt: string;
  advisorNotes: string;
  documents: {
    id: string;
    name: string;
    type: string;
    verified: boolean;
  }[];
}

export interface SystemAuditLog {
  id: string;
  action: string;
  targetUser: string;
  timestamp: string;
  status: "success" | "warning";
}
