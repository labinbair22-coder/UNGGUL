import { LegalProject, LegalDocument, ConsultantVerification, SystemAuditLog } from "./types";

export const initialProjects: LegalProject[] = [
  {
    id: "JP-2026-001",
    name: "Pendirian PT. Maju Bersama",
    clientName: "Budi Santoso",
    consultantName: "Arif Rahman",
    overallProgress: 80,
    status: "BERJALAN",
    startDate: "2026-05-10",
    deadline: "2026-07-15",
    tasks: [
      {
        id: "task-1",
        title: "Pemberian Surat Kuasa Notaris",
        status: "completed",
        description: "Menandatangani surat kuasa dari pendiri PT kepada Notaris Justitia.",
        category: "Administrasi",
        dueDate: "2026-05-15",
        priority: "high"
      },
      {
        id: "task-2",
        title: "Pengecekan dan Pemesanan Nama PT",
        status: "completed",
        description: "Pemesanan nama PT Maju Bersama di Kemenkumham (SABH).",
        category: "Kemenkumham",
        dueDate: "2026-05-20",
        priority: "high"
      },
      {
        id: "task-3",
        title: "Pembuatan Akta Pendirian oleh Notaris",
        status: "completed",
        description: "Penyusunan Anggaran Dasar PT dalam bentuk akta notaris resmi.",
        category: "Akta",
        dueDate: "2026-06-05",
        priority: "medium"
      },
      {
        id: "task-4",
        title: "Penyetoran Modal & Bukti Setor",
        status: "in_progress",
        description: "Klien mengunggah bukti penyetoran modal minimal 25% ke rekening PT.",
        category: "Keuangan",
        dueDate: "2026-06-25",
        priority: "high"
      },
      {
        id: "task-5",
        title: "Pengesahan SK Kemenkumham",
        status: "todo",
        description: "Pengajuan SK Pengesahan Badan Hukum PT Maju Bersama.",
         category: "Administrasi",
        dueDate: "2026-07-02",
        priority: "high"
      }
    ]
  },
  {
    id: "JP-2026-002",
    name: "Review Kontrak Karyawan & NDA",
    clientName: "Budi Santoso",
    consultantName: "Arif Rahman",
    overallProgress: 35,
    status: "BERJALAN",
    startDate: "2026-06-01",
    deadline: "2026-06-30",
    tasks: [
      {
        id: "task-2-1",
        title: "Analisis Draft Awal Perjanjian Kerja",
        status: "completed",
        description: "Menganalisis draf awal kontrak karyawan tetap (PKWTT) dan tidak tetap (PKWT).",
        category: "Drafting",
        dueDate: "2026-06-05",
        priority: "medium"
      },
      {
        id: "task-2-2",
        title: "Review Klausul Non-Disclosure Agreement (NDA)",
        status: "in_progress",
        description: "Memastikan klausul kerahasiaan mencakup kekayaan intelektual (IP) perusahaan.",
         category: "IP & NDA",
        dueDate: "2026-06-18",
        priority: "high"
      },
      {
        id: "task-2-3",
        title: "Persetujuan Klien & Finalisasi",
        status: "todo",
        description: "Tinjauan akhir oleh Klien Budi Santoso atas draf yang direvisi.",
        category: "Persetujuan",
        dueDate: "2026-06-28",
        priority: "medium"
      }
    ]
  },
  {
    id: "JP-2026-003",
    name: "Registrasi Merek Dagang Kopi Nusantara",
    clientName: "Indra Gunawan",
    consultantName: "Sarah Jenkins",
    overallProgress: 100,
    status: "SELESAI",
    startDate: "2026-04-01",
    deadline: "2026-05-15",
    tasks: [
      {
        id: "task-3-1",
        title: "Penelusuran Merek di DJKI",
        status: "completed",
        description: "Pemeriksaan kemiripan nama / logo merek 'Kopi Nusantara' pada Kelas 30.",
        category: "HKI",
        dueDate: "2026-04-05",
        priority: "high"
      },
      {
        id: "task-3-2",
        title: "Pengumpulan Berkas & Rekomendasi UMKM",
        status: "completed",
        description: "Melampirkan rekomendasi Dinas UMKM agar memperoleh tarif pendaftaran khusus.",
        category: "HKI",
        dueDate: "2026-04-12",
        priority: "medium"
      },
      {
        id: "task-3-3",
        title: "Pendaftaran Online & Pembayaran PNBP",
        status: "completed",
        description: "Pendaftaran resmi merek dagang via e-merek DJKI.",
        category: "HKI",
        dueDate: "2026-04-20",
        priority: "high"
      }
    ]
  },
  {
    id: "JP-2026-004",
    name: "Kepatuhan Pajak & Legalitas CV Makmur Jaya",
    clientName: "CV Makmur Jaya",
    consultantName: "Sarah Jenkins",
    overallProgress: 60,
    status: "BERJALAN",
    startDate: "2026-05-01",
    deadline: "2026-07-30",
    tasks: [
      {
        id: "task-4-1",
        title: "Audit Pajak Tahun Selesai",
        status: "completed",
        description: "Audit laporan keuangan dan kepatuhan faktur pajak perusahaan.",
        category: "Pajak",
        dueDate: "2026-05-20",
        priority: "medium"
      },
      {
        id: "task-4-2",
        title: "Penyusunan Dokumen KBLI 2020",
        status: "in_progress",
        description: "Pemberian kode KBLI perpajakan dan izin usaha tambahan.",
         category: "Legalitas",
        dueDate: "2026-06-22",
        priority: "medium"
      }
    ]
  }
];

export const initialDocuments: LegalDocument[] = [
  {
    id: "doc-1",
    name: "Akta_Notaris_Pendirian_Maju_Bersama_Draft.pdf",
    folder: "Akta",
    size: "2.4 MB",
    uploadedAt: "2026-06-04",
    uploadedBy: "Notaris Arif Rahman",
    status: "Review"
  },
  {
    id: "doc-2",
    name: "KTP_Pendiri_Budi_Santoso.pdf",
    folder: "Utama",
    size: "820 KB",
    uploadedAt: "2026-05-11",
    uploadedBy: "Budi Santoso",
    status: "Disetujui"
  },
  {
    id: "doc-3",
    name: "NPWP_Pendiri_Budi_Santoso.png",
    folder: "Utama",
    size: "450 KB",
    uploadedAt: "2026-05-11",
    uploadedBy: "Budi Santoso",
    status: "Disetujui"
  },
  {
    id: "doc-4",
    name: "Surat_Rekomendasi_Dinas_Koperasi_UMKM.pdf",
    folder: "Perizinan",
    size: "1.2 MB",
    uploadedAt: "2026-04-05",
    uploadedBy: "Indra Gunawan",
    status: "Selesai"
  },
  {
    id: "doc-5",
    name: "Draft_NDA_Kemitraan_Dagang_v1.docx",
    folder: "Draft",
    size: "310 KB",
    uploadedAt: "2026-06-08",
    uploadedBy: "Arif Rahman",
    status: "Draft"
  }
];

export const initialVerifications: ConsultantVerification[] = [
  {
    id: "v-1",
    name: "Marcus Rheim",
    degree: "S.H., M.H.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    specialization: ["Hukum Korporasi", "Hukum Ketenagakerjaan", "Arbitrase"],
    status: "Pending",
    email: "marcus.rheim@justitia.com",
    phone: "+62 812-7744-8899",
    experienceYears: 8,
    advocateLicenseNumber: "B/2018/PERADI-009122",
    submittedAt: "2026-06-09",
    advisorNotes: "Ijazah dan Lisensi Advokat tampak sah secara visual. Diperlukan peninjauan akhir atas nomor induk PERADI untuk konfirmasi final.",
    documents: [
      { id: "vdoc-1", name: "Surat_Izin_Advokat_Marcus.pdf", type: "Lisensi Advokat", verified: true },
      { id: "vdoc-2", name: "Ijazah_S2_Hukum_Universitas_Indonesia.pdf", type: "Ijazah Hukum", verified: true },
      { id: "vdoc-3", name: "KTP_Marcus_Rheim.pdf", type: "Kartu Identitas", verified: false }
    ]
  },
  {
    id: "v-2",
    name: "Sarah Jenkins",
    degree: "S.H., LL.M.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    specialization: ["Kekayaan Intelektual", "Hukum Pajak Bisnis"],
    status: "Disetujui",
    email: "sarah.jenkins@justitia.com",
    phone: "+62 821-4433-2211",
    experienceYears: 6,
    advocateLicenseNumber: "A/2020/PERADI-012845",
    submittedAt: "2026-05-20",
    advisorNotes: "Semua kualifikasi memenuhi syarat. Dokumen lengkap dan terbukti sah di tingkat keanggotaan nasional.",
    documents: [
      { id: "vdoc-4", name: "Surat_Keputusan_Pengangkatan_Sarah.pdf", type: "Lisensi Advokat", verified: true },
      { id: "vdoc-5", name: "Ijazah_Master_Laws_Melbourne.pdf", type: "Ijazah Hukum", verified: true }
    ]
  }
];

export const initialAuditLogs: SystemAuditLog[] = [
  {
    id: "log-1",
    action: "Persetujuan Klien Baru",
    targetUser: "Budi Santoso (Client)",
    timestamp: "2026-06-10 10:24",
    status: "success"
  },
  {
    id: "log-2",
    action: "Verifikasi Berkas Notaris",
    targetUser: "Sarah Jenkins (Consultant)",
    timestamp: "2026-06-10 09:12",
    status: "success"
  },
  {
    id: "log-3",
    action: "Laporan Aktivitas Berisiko",
    targetUser: "Sistem Eksternal OSS",
    timestamp: "2026-06-10 08:00",
    status: "warning"
  },
  {
    id: "log-4",
    action: "Perubahan Struktur Portal",
    targetUser: "System Admin",
    timestamp: "2026-06-09 21:40",
    status: "success"
  }
];
