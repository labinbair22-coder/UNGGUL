import React, { useState } from "react";
import { Scale, MessageSquare, Send, Upload, FileText, CheckCircle2, AlertTriangle, ShieldCheck, HelpCircle, Bot, Loader2, Sparkles, ChevronRight, CornerDownLeft } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIConsultPane() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init-1",
      role: "assistant",
      content: "Halo! Saya adalah **JUSTITIA AI**, asisten legal cerdas dari Justitia Partners.\n\nSaya siap membantu Anda memahami hukum positif Indonesia, menyusun draf dokumen komersial, mengidentifikasi risiko dalam kontrak bisnis Anda, atau mendalami regulasi terkini (seperti UU Cipta Kerja). Silakan pilih petunjuk cepat di bawah ini atau tulis pertanyaan Anda sendiri.",
      timestamp: "Baru saja"
    }
  ]);
  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Document review sandbox state
  const [docReviewText, setDocReviewText] = useState("");
  const [docReviewName, setDocReviewName] = useState("Draft_Perjanjian_Kemitraan_UMKM_Revisi.txt");
  const [reviewReport, setReviewReport] = useState<any | null>(null);
  const [loadingReview, setLoadingReview] = useState(false);

  // Preset prompts
  const suggestions = [
    "Persyaratan Pendirian PT Lokal & Modal Disetor",
    "Bagaimana aturan lembur menurut UU Cipta Kerja?",
    "Panduan mendaftarkan Hak Merek logo / brand UMK",
    "Analisis draf kontrak bisnis (Ganti Rugi)"
  ];

  const handleSendMessage = async (customPrompt?: string) => {
    const promptToSend = customPrompt || userInput;
    if (!promptToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `m-usr-${Date.now()}`,
      role: "user",
      content: promptToSend,
      timestamp: "Baru saja"
    };

    setMessages((prev) => [...prev, userMsg]);
    setUserInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content
          }))
        })
      });

      const data = await response.json();
      if (response.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `m-ast-${Date.now()}`,
            role: "assistant",
            content: data.text,
            timestamp: "Baru saja"
          }
        ]);
      } else {
        throw new Error(data.error || "Gagal memproses pesan.");
      }
    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `m-ast-${Date.now()}`,
          role: "assistant",
          content: "Mohon maaf, terjadi gangguan koneksi ke server Justitia AI. Silakan periksa kembali server Anda atau coba sesaat lagi.",
          timestamp: "error"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleReviewDocument = async () => {
    if (!docReviewText.trim() || loadingReview) return;
    setLoadingReview(true);
    setReviewReport(null);

    try {
      const response = await fetch("/api/documents/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          documentName: docReviewName,
          documentText: docReviewText,
          reviewType: "Kontrak Hukum Kemitraan"
        })
      });

      const data = await response.json();
      if (response.ok && data.report) {
        setReviewReport(data.report);
      } else {
        throw new Error(data.error || "Gagal melakukan legal review.");
      }
    } catch (err) {
      console.error(err);
      alert("Gagal memproses analisis dokumen hukum. Mohon periksa fungsionalitas Express.");
    } finally {
      setLoadingReview(false);
    }
  };

  const presetDocumentTemplate = () => {
    const defaultContract = 
      "PERJANJIAN KERJA SAMA KEMITRAAN USAHA\n\n" +
      "Antara Pihak Pertama (Penyedia Modal) dan Pihak Kedua (Pengelola Usaha Kopi Nusantara).\n\n" +
      "Pasal 1: Pihak Pertama menyetorkan modal Rp 50.000.000 kepada Pihak Kedua.\n" +
      "Pasal 2: Pihak Kedua berhak menggunakan modal sepenuhnya untuk operasional tanpa kewajiban melaporkan laporan pembukuan bulanan kepada Pihak Pertama.\n" +
      "Pasal 3: Apabila terjadi kegagalan usaha atau kebangkrutan, Pihak Kedua dibebaskan secara mutlak dari segala bentuk tuntutan pengembalian dana pinjaman modal ataupun pertanggungjawaban ganti rugi dalam bentuk apapun.\n" +
      "Pasal 4: Perjanjian ini tidak mencantumkan klausul mediasi ataupun pengadilan negeri karena diselesaikan secara adat sepihak.";
    setDocReviewText(defaultContract);
    setDocReviewName("Draf_Kontrak_Bagi_Hasil_UMKM_Bermasalah.txt");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex text-left">
      {/* Side segment: Recent history queries */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 p-5 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-4">
            <Bot className="w-5 h-5 text-emerald-400" />
            <h2 className="font-bold text-sm text-white uppercase tracking-wider">JUSTITIA AI Portal</h2>
          </div>

          <div className="space-y-2">
            <h3 className="text-[10px] text-slate-500 font-bold uppercase tracking-widest block">Pertanyaan Mutakhir</h3>
            <div className="space-y-1">
              <button
                onClick={() => handleSendMessage("Kriteria PT Perorangan UU Cipta Kerja")}
                className="w-full text-left text-xs text-slate-400 hover:bg-slate-800/80 p-2 rounded-lg transition truncate block"
              >
                🔎 Syarat PT Perorangan
              </button>
              <button
                onClick={() => handleSendMessage("Contoh klausul Mediasi Sengketa Bisnis")}
                className="w-full text-left text-xs text-slate-400 hover:bg-slate-800/80 p-2 rounded-lg transition truncate block"
              >
                🔎 Klausul Mediasi Sengketa
              </button>
              <button
                onClick={() => handleSendMessage("Tarif PNBP Merek DJKI UMKM")}
                className="w-full text-left text-xs text-slate-400 hover:bg-slate-800/80 p-2 rounded-lg transition truncate block"
              >
                🔎 Tarif PNBP Hak Merek
              </button>
            </div>
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-[10px] text-slate-400 leading-relaxed space-y-1">
          <p className="font-bold text-amber-500 text-[11px] uppercase tracking-widest">Informasi Legalitas</p>
          <p>Justitia AI merujuk hukum positif KUHPerdata, UU Ketenagakerjaan, UU Perseroan Terbatas & UU Cipta Kerja RI.</p>
        </div>
      </aside>

      {/* Main chat center pane divided into Chat on Left and Review sandbox on Right */}
      <main className="flex-1 grid grid-cols-1 xl:grid-cols-12 overflow-hidden h-screen">
        {/* Chat UI Panel - Left */}
        <section className="xl:col-span-7 flex flex-col justify-between h-full bg-slate-950 border-r border-slate-900">
          {/* Header */}
          <div className="p-4 border-b border-slate-900 bg-slate-900/40 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Bot className="w-5.5 h-5.5 animate-pulse" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-white">Konsultan Hukum AI (JUSTITIA AI)</h3>
                <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Online 24/7 - Legal Intelligence
                </p>
              </div>
            </div>
            <span className="text-[10px] text-slate-500 italic">Hukum Positif Indonesia</span>
          </div>

          {/* Messages scroll box */}
          <div className="flex-grow overflow-y-auto p-6 space-y-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3 max-w-xl ${m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
              >
                <div className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center font-bold text-xs ${
                  m.role === "user" ? "bg-amber-500 text-slate-950" : "bg-emerald-600 text-white"
                }`}>
                  {m.role === "user" ? "U" : "AI"}
                </div>
                <div className={`px-4 py-3 rounded-2xl text-xs leading-relaxed space-y-2 border ${
                  m.role === "user"
                    ? "bg-amber-500 text-slate-950 border-amber-400 font-medium rounded-tr-none"
                    : "bg-slate-900 text-slate-100 border-slate-800 rounded-tl-none"
                }`}>
                  <p className="whitespace-pre-line">{m.content}</p>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-3 max-w-sm">
                <div className="w-8 h-8 shrink-0 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
                  AI
                </div>
                <div className="bg-slate-900 border border-slate-800 px-4 py-3.5 rounded-2xl text-xs text-slate-300 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                  <span>JUSTITIA AI sedang menganalisis instrumen hukum terkait...</span>
                </div>
              </div>
            )}
          </div>

          {/* Send widget form */}
          <div className="p-4 border-t border-slate-900 bg-slate-900/20 shrink-0 space-y-3">
            {/* Quick Suggestions Cards */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 max-w-2xl no-scrollbar">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSendMessage(s)}
                  className="bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-[10px] font-medium px-2.5 py-1.5 rounded-lg whitespace-nowrap transition cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="relative">
              <textarea
                placeholder="Tulis pertanyaan hukum Anda di sini (misal regulasi pendirian PT, pajak usaha)..."
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-4 pr-12 py-3.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500/80 resize-none h-14"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={loading || !userInput.trim()}
                className="absolute right-3.5 top-3.5 p-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 disabled:bg-slate-850 disabled:text-slate-600 transition"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* Document Review Sandbox Panel - Right */}
        <section className="xl:col-span-5 h-full flex flex-col justify-between bg-slate-900 p-6 overflow-y-auto">
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <div className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded text-[10px] font-bold text-amber-500 uppercase tracking-widest">
                Legal Sandbox
              </div>
              <h2 className="text-base font-bold text-white mt-1.5">Peninjauan Dokumen Otomatis</h2>
              <p className="text-[11px] text-slate-400 mt-1">Tempel draf kontrak Anda untuk menganalisis risiko sepihak di bawah hukum Indonesia.</p>
            </div>

            {/* Contract pastebox */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Draf perjanjian (Text)</span>
                <button
                  onClick={presetDocumentTemplate}
                  className="text-[10px] text-amber-500 hover:underline font-bold"
                >
                  Gunakan Contoh Bermasalah
                </button>
              </div>

              <textarea
                placeholder="Pecah draf kontrak, atau tempel di sini..."
                value={docReviewText}
                onChange={(e) => setDocReviewText(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 rounded-xl p-3 text-[11px] text-slate-200 placeholder-slate-700 h-36 focus:outline-none"
              />

              <button
                onClick={handleReviewDocument}
                disabled={loadingReview || !docReviewText.trim()}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 rounded-lg text-xs transition duration-200 flex items-center justify-center gap-1.5"
              >
                {loadingReview ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Menganalisis Kepatuhan KUHPerdata...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    Analisis Risiko Kontrak & UU PT
                  </>
                )}
              </button>
            </div>

            {/* Results Review Output */}
            {reviewReport ? (
              <div className="bg-slate-950 border border-amber-500/20 p-4 rounded-xl space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-slate-850">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Hasil Analisis Justitia</h4>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block">Kepatuhan Kontrak</span>
                    <span className={`text-base font-bold font-mono ${reviewReport.score >= 70 ? "text-emerald-400" : "text-rose-400"}`}>
                      {reviewReport.score} / 100
                    </span>
                  </div>
                </div>

                {/* Risks found */}
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
                    <span className="text-[10px] font-bold text-rose-400 uppercase tracking-widest">Klausul Berisiko Tinggi ({reviewReport.risks?.length || 0})</span>
                  </div>
                  {reviewReport.risks?.map((risk: any, i: number) => (
                    <div key={i} className="p-3 bg-rose-500/5 rounded-lg border border-rose-500/10 space-y-1">
                      <p className="text-[11px] font-bold text-white">Risiko: {risk.severity}</p>
                      <p className="text-xs text-slate-300 leading-relaxed italic">"{risk.clause}"</p>
                      <p className="text-[10px] text-slate-400">{risk.issue}</p>
                      <p className="text-[9px] text-emerald-300 font-medium">Saran Perbaikan: {risk.recommendation}</p>
                    </div>
                  ))}
                </div>

                {/* Missing clauses */}
                <div className="space-y-3 pt-2 border-t border-slate-850">
                  <div className="flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-amber-500 shrink-0" />
                    <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">Klausul Esensial Yang Hilang ({reviewReport.missingClauses?.length || 0})</span>
                  </div>
                  {reviewReport.missingClauses?.map((item: any, i: number) => (
                    <div key={i} className="p-3 bg-slate-900 border border-slate-800 rounded-lg space-y-1">
                      <p className="text-[11px] font-bold text-white">{item.clauseName}</p>
                      <p className="text-[10px] text-slate-400">{item.impact}</p>
                      <div className="bg-slate-950 p-2 rounded text-[10px] text-slate-300 border border-slate-800 font-mono">
                        {item.suggestedText}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="text-[9px] text-slate-400 text-center font-mono border-t border-slate-850 pt-2">
                  Referensi UU RI: {reviewReport.indonesianLawReference || "KUHPerdata"}
                </div>
              </div>
            ) : (
              !loadingReview && (
                <div className="p-8 border border-dashed border-slate-800 text-center text-slate-500 rounded-xl space-y-2">
                  <FileText className="w-6 h-6 mx-auto text-slate-600" />
                  <p className="text-xs">Laporan peninjauan kontrak bisnis akan muncul di sini setelah dianalisis.</p>
                </div>
              )
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
