import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "15mb" }));

// Lazy initializer for Google GenAI client
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. API: JUSTITIA AI Chat Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    const ai = getGenAI();
    if (!ai) {
      // Elegant, high-fidelity offline simulation if GEMINI_API_KEY is not set or empty
      const lastUserMsg = messages[messages.length - 1]?.content || "";
      const simulatedResponse = getOfflineSimulatedAnswer(lastUserMsg);
      return res.json({
        text: simulatedResponse,
        simulated: true,
      });
    }

    // Prepare contents and system instruction
    const systemInstruction = 
      "Anda adalah JUSTITIA AI, asisten legal cerdas yang dikembangkan oleh JUSTITIA PARTNERS. " +
      "Tugas Anda adalah melayani dan mendampingi UMKMs, bisnis, dan konsultan hukum di Indonesia mengenai hukum positif Indonesia " +
      "(seperti UU Perseroan Terbatas, UU Cipta Kerja, hukum perikatan/kontrak KUHPerdata, pendaftaran Hak Kekayaan Intelektual HKI, " +
      "urusan ketenagakerjaan, perpajakan, dan perizinan OSS). " +
      "Berikan jawaban yang profesional, terstruktur dengan poin-poin yang mudah dipahami, memiliki rujukan hukum yang jelas (jika relevan), " +
      "dan selalu tambahkan peringatan/disclaimer umum legal di bagian akhir jawaban Anda bahwa konsultasi ini bersifat informatif.";

    // Match conversation format for @google/genai contents
    // Convert client message format to SDK contents schema
    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return res.json({
      text: response.text || "Mohon maaf, saya tidak menerima respons yang beralasan. Silakan coba kirim ulang.",
      simulated: false,
    });
  } catch (error: any) {
    console.error("Gemini API Error in /api/chat:", error);
    return res.status(500).json({
      error: "Gagal memproses permintaan AI.",
      details: error.message,
    });
  }
});

// 2. API: Legal Document and Contract Analyzer
app.post("/api/documents/review", async (req, res) => {
  try {
    const { documentName, documentText, reviewType } = req.body;
    if (!documentName || !documentText) {
      return res.status(400).json({ error: "Document name and content are required." });
    }

    const ai = getGenAI();
    if (!ai) {
      // Simulate offline high-fidelity contract review
      const offlineReview = getOfflineProjectReview(documentName, documentText, reviewType || "general");
      return res.json({
        report: offlineReview,
        simulated: true,
      });
    }

    const prompt = `Lakukan peninjauan hukum (legal review) yang mendalam terhadap dokumen berikut ini berdasarkan hukum Indonesia:
Nama Dokumen: ${documentName}
Tipe Dokumen: ${reviewType || "Kontrak/Perjanjian"}
Isi Dokumen:
${documentText}

Harap berikan laporan peninjauan hukum terperinci dengan format JSON yang rapi dan terstruktur, dengan skema berikut:
{
  "summary": "Ringkasan ringkas mengenai dokumen ini",
  "score": 75, // Nilai kepatuhan & keamanan kontrak (0-100)
  "risks": [
    {
      "clause": "Klausul yang berisiko atau bermasalah",
      "severity": "Tinggi" | "Sedang" | "Rendah",
      "issue": "Penjelasan mengenai risiko hukumnya berdasarkan regulasi di Indonesia",
      "recommendation": "Saran perbaikan redaksional atau tambahan perlindungan hukum"
    }
  ],
  "missingClauses": [
    {
      "clauseName": "Nama klausul penting yang hilang (contoh: Force Majeure, Pilihan Hukum, Penyelesaian Sengketa)",
      "impact": "Dampak kerugian jika klausul ini tidak ada",
      "suggestedText": "Draft usulan kalimat hukum untuk dimasukkan"
    }
  ],
  "indonesianLawReference": "Referensi UU atau Peraturan Pemerintah yang terkait dengan dokumen ini di Indonesia (misal KUHPerdata, UU Cipta Kerja, UU No. 40 Tahun 2007 dll)"
}

Pastikan output HANYA berupa valid JSON text saja tanpa markdown blocks (seperti \`\`\`json) atau teks tambahan lain.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    });

    const outputText = response.text || "{}";
    try {
      const parsedJson = JSON.parse(outputText.trim());
      return res.json({ report: parsedJson, simulated: false });
    } catch (parseErr) {
      console.warn("Fails to parse response as JSON directly, trying to clean up backticks...");
      const cleanText = outputText
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();
      const parsedJson = JSON.parse(cleanText);
      return res.json({ report: parsedJson, simulated: false });
    }
  } catch (error: any) {
    console.error("Gemini API Error in /api/documents/review:", error);
    return res.status(500).json({
      error: "Gagal menganalisis dokumen legal.",
      details: error.message,
    });
  }
});

// Helper offline simulators for elegant fallback when API Key is pending
function getOfflineSimulatedAnswer(query: string): string {
  const qClean = query.toLowerCase();
  
  if (qClean.includes("pt") || qClean.includes("pendirian") || qClean.includes("syarat pt")) {
    return `### Panduan Pendirian Perseroan Terbatas (PT) Persekutuan Modal - Hukum Indonesia

Berdasarkan **UU No. 40 Tahun 2007 tentang Perseroan Terbatas** yang telah diubah dengan **UU No. 6 Tahun 2023 tentang Penetapan Perpu Cipta Kerja**, berikut adalah rincian persyaratan pendirian PT di Indonesia:

1. **Pendiri & Pemegang Saham**: Minimal didirikan oleh **2 orang atau lebih** (bisa perorangan WNI/Asing atau badan hukum), masing-masing wajib mengambil bagian saham. Kecuali untuk **PT Perorangan** yang memenuhi kriteria UMK yang dapat didirikan oleh 1 orang pendiri.
2. **Modal Dasar**: Tidak ada batas minimum modal dasar nominal Rp 50 juta lagi (dihapus oleh UU Cipta Kerja). Besaran modal ditentukan sepenuhnya berdasarkan kesepakatan para pendiri. Namun, minimal **25% dari modal dasar harus ditempatkan dan disetor penuh** dibuktikan dengan bukti penyetoran sah.
3. **Akta Pendirian**: Harus dibuat oleh Notaris berwenang dalam Bahasa Indonesia dan disahkan oleh Keputusan Menteri Hukum dan HAM (Kemenkumham).
4. **Struktur Organ**: Harus memiliki minimal **1 Direktur** dan **1 Komisaris**. Jika pemegang saham lebih dari dua dan ada modal asing, strukturnya dapat disesuaikan.
5. **Dokumen Persyaratan Kerja**:
   - KTP & NPWP para pendiri/pemegang saham.
   - Pilihan nama PT (minimal 3 kata, tidak boleh menggunakan bahasa asing untuk PT lokal).
   - Penentuan alamat kedudukan PT.
   - Penentuan maksud dan tujuan serta kegiatan usaha sesuai KBLI 2020 (Klasifikasi Baku Lapangan Usaha Indonesia).

*Catatan: Ini adalah simulasi respons legal untuk membantu peninjauan interface Anda. Harap konfigurasikan GEMINI_API_KEY di panel Secrets untuk mengaktifkan AI interaktif penuh.*`;
  }

  if (qClean.includes("kontrak") || qClean.includes("perjanjian") || qClean.includes("hukum perikatan")) {
    return `### Analisis Hukum Perikatan & Kontrak (Pasal 1320 KUHPerdata)

Di Indonesia, keabsahan suatu perjanjian diatur dalam **Pasal 1320 Kitab Undang-Undang Hukum Perdata (KUHPerdata)**. Agar suatu kontrak sah dan mengikat secara hukum bagi para pihak, wajib memenuhi 4 syarat objektif & subjektif:

1. **Kesepakatan para pihak** (tidak boleh ada paksaan, kekeliruan, atau penipuan).
2. **Kecakapan untuk membuat perikatan** (dewasa berusia min. 21 tahun atau sudah menikah, serta tidak di bawah pengampuan).
3. **Suatu hal tertentu** (objek perjanjian harus jelas, dapat ditentukan, dan eksis).
4. **Suatu sebab yang halal/legal** (isi dan tujuan perjanjian tidak boleh bertentangan dengan undang-undang kesusilaan, maupun ketertiban umum).

**Rekomendasi Penting Kontrak Pembagian Hasil/UMKM:**
- Pastikan klausul penyelesaian sengketa dirinci jelas (apakah lewat mediasi, Pengadilan Negeri, atau Arbitrase seperti BANI).
- Cantumkan klausul *Force Majeure* (Keadaan Memaksa) yang menyesuaikan dengan kondisi regulasi pasca-pandemi.

*Catatan: Ini adalah simulasi respons legal untuk membantu peninjauan interface Anda. Harap konfigurasikan GEMINI_API_KEY di panel Secrets untuk mengaktifkan AI interaktif penuh.*`;
  }

  if (qClean.includes("hki") || qClean.includes("merek") || qClean.includes("paten") || qClean.includes("hak cipta")) {
    return `### Perlindungan Hak Kekayaan Intelektual (HKI) bagi UMKM

Mendaftarkan merek dagang atau logo usaha Anda sangat penting untuk perlindungan bisnis jangka panjang di bawah Direktorat Jenderal Kekayaan Intelektual (DJKI) Kemenkumham RI:

1. **Prinsip Pendaftaran Merek (*First-to-File*)**: Barangsiapa mendaftarkan mereknya terlebih dahulu, dialah yang berhak mendapatkan perlindungan hukum. Jangan menunda pendaftaran merek karena pihak lain bisa mendahului Anda.
2. **Prosedur**:
   - Lakukan **Penelusuran Merek** lebih awal untuk memastikan logo/nama Anda tidak memiliki kesamaan pada pokoknya dengan merek terdaftar lain pada kelas barang yang sama.
   - Ajukan permohonan melalui portal online DJKI dengan melampirkan etiket merek, tanda tangan pemohon, serta surat pernyataan kepemilikan.
3. **Tarif UMKM**: Pemerintah memberikan tarif subsidi khusus yang jauh lebih murah bagi pelaku UMK dengan melampirkan Surat Rekomendasi Dinas Koperasi & UMKM atau Surat Keterangan UMK.

*Catatan: Ini adalah simulasi respons legal untuk membantu peninjauan interface Anda. Harap konfigurasikan GEMINI_API_KEY di panel Secrets untuk mengaktifkan AI interaktif penuh.*`;
  }

  return `### Halo, saya JUSTITIA AI!

Saya asisten legal cerdas Anda yang siap membantu menjawab pertanyaan hukum seputar bisnis di Indonesia. Dari pertanyaan Anda, berikut adalah pointers umum yang patut diperhatikan:

- **Aspek Legalitas**: Menyiapkan izin legal formal sebelum operasional (NIB via OSS RBA) memitigasi risiko sanksi administratif dan meningkatkan kredibilitas bisnis Anda di mata investor.
- **Kepatuhan Kontrak**: Selalu buat kontrak tertulis dengan pihak ketiga (mitra, vendor, pekerja) untuk menghindari sengketa bisnis yang merugikan di masa mendatang.
- **Konsultasi Profesional**: Jika Anda membutuhkan analisis dokumen hukum yang sah secara otentik, Anda dapat menjadwalkan konsultasi dengan salah satu Advokat/Notaris Mitra terverifikasi kami melalui menu **Mitra Hukum**.

Bagaimana ada hal spesifik lainnya seputar perseroan, merek dagang, sengketa sewa, atau ketenagakerjaan yang ingin Anda tanyakan?

*Catatan: Ini adalah simulasi respons legal untuk membantu peninjauan interface Anda. Harap konfigurasikan GEMINI_API_KEY di panel Secrets untuk mengaktifkan AI interaktif penuh.*`;
}

function getOfflineProjectReview(docName: string, docText: string, reviewType: string): any {
  return {
    summary: `Dokumen "${docName}" dideteksi sebagai jenis ${reviewType}. Dilakukan analisis kepatuhan hukum standar KUHPerdata dan regulasi ketenagakerjaan/komersial Indonesia.`,
    score: 68,
    risks: [
      {
        clause: docText.length > 100 ? docText.substring(0, 100) + "..." : "Klausul pembatasan kewajiban / ganti rugi sepihak",
        severity: "Tinggi",
        issue: "Membatasi tanggung jawab ganti rugi maksimal secara ekstrem tanpa memperhitungkan kelalaian berat (gross negligence) dapat dinyatakan batal demi hukum oleh hakim berdasarkan asas kepatutan dalam Pasal 1338 KUHPerdata.",
        recommendation: "Sesuaikan klausul pembatasan tanggung jawab sehingga mencakup ganti rugi wajar maksimal setara dengan nilai transaksi riil, serta kecualikan pembatasan jika terjadi fraud atau pelanggaran hukum pidana."
      },
      {
        clause: "Klausul Pemutusan Hubungan Sepihak tanpa Ganti Rugi",
        severity: "Sedang",
        issue: "Pemutusan sepihak tanpa menyebutkan periode pemberitahuan tertulis awal (minimal 14 atau 30 hari) berpotensi melanggar ketentuan iktikad baik dan menimbulkan tuntutan ganti rugi kerugian nyata rekanan bisnis.",
        recommendation: "Tambahkan ketentuan pemutusan kontrak secara tertulis dengan masa tenggang minimal 30 hari kalender, serta kewajiban menyelesaikan hak dan kewajiban yang telah berjalan."
      }
    ],
    missingClauses: [
      {
        clauseName: "Penyelesaian Sengketa (Dispute Resolution)",
        impact: "Tanpa pilihan forum yang eksplisit, perselisihan otomatis harus diselesaikan melalui Pengadilan Negeri domisili tergugat yang memakan waktu lama dan biaya tinggi.",
        suggestedText: "Setiap sengketa yang timbul dari Perjanjian ini akan diselesaikan secara musyawarah. Apabila tidak tercapai mufakat dalam waktu 30 hari, para pihak sepakat untuk menyerahkan penyelesaian sengketa melalui Badan Arbitrase Nasional Indonesia (BANI) di Jakarta menggunakan peraturan arbitrase BANI."
      },
      {
        clauseName: "Keadaan Memaksa (Force Majeure)",
        impact: "Para pihak tetap dituntut memenuhi kewajiban dalam kondisi bencana alam, huru-hara, atau kebijakan mendadak pemerintah tanpa perlindungan hukum yang adil.",
        suggestedText: "Kewajiban salah satu Pihak dalam Perjanjian ini dapat ditangguhkan apabila terjadi keadaan di luar kendali para pihak yang meliputi gempa bumi, banjir, kebakaran, perang, revolusi, pemogokan massal, serta kebijakan resmi Pemerintah RI yang secara langsung menghalangi pemenuhan kewajiban."
      }
    ],
    indonesianLawReference: "Pasal 1320, 1338 Kitab Undang-Undang Hukum Perdata (KUHPerdata) tentang asas kebebasan berkontrak dan syarat sah perjanjian komersial."
  };
}

// 3. Vite Server Setup (dev vs prod mode)
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development mode with Vite config
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite dev server middleware mounted.");
  } else {
    // Production static serving of dist files
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving production static files from /dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`JUSTITIA PARTNERS server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
