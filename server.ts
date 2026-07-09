import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK lazily to prevent crashing on boot if key is missing
let aiClient: GoogleGenAI | null = null;

function getAiClient() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is missing. Silakan tambahkan kunci API Gemini Anda di menu Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API Route: Generate complete teaching module (Modul Ajar)
app.post("/api/generate-module", async (req, res) => {
  try {
    const {
      subject,
      topic,
      grade,
      phase,
      learningModel,
      profilPancasila,
      capaianPembelajaran,
      tujuanPembelajaran,
      customPrompt,
    } = req.body;

    const ai = getAiClient();

    const promptText = `
Anda adalah asisten AI ahli kurikulum pendidikan Indonesia, khususnya Kurikulum Merdeka.
Tugas Anda adalah membuat satu draf lengkap "Modul Ajar" (Rencana Pelaksanaan Pembelajaran / RPP Interaktif) yang sangat mendalam, detail, terstruktur, dan siap pakai.

INFORMASI MASUKAN:
- Mata Pelajaran: ${subject || "Umum"}
- Topik/Materi Utama: ${topic || "Materi Baru"}
- Kelas: ${grade || "Umum"} (Fase ${phase || "Umum"})
- Model Pembelajaran: ${learningModel || "Pembelajaran Aktif"}
- Profil Pelajar Pancasila yang disasar: ${Array.isArray(profilPancasila) ? profilPancasila.join(", ") : "Mandiri, Bernalar Kritis"}
- Capaian Pembelajaran (CP): ${capaianPembelajaran || "Disesuaikan"}
- Alur Tujuan Pembelajaran / Tujuan Pembelajaran (TP): ${Array.isArray(tujuanPembelajaran) ? tujuanPembelajaran.join("; ") : "Disesuaikan"}
- Catatan Tambahan Pengguna: ${customPrompt || "Tidak ada"}

Anda WAJIB memberikan respons dalam format JSON murni yang valid, sesuai dengan struktur objek berikut (tulis dalam Bahasa Indonesia yang formal, inspiratif, dan ramah guru):

{
  "title": "Judul modul ajar yang menarik dan representatif",
  "subject": "Mata pelajaran",
  "grade": "Kelas",
  "phase": "Fase",
  "school": "Nama Sekolah (isi dengan placeholder [Nama Sekolah])",
  "year": "2026",
  "timeAllocation": "Isi dengan alokasi waktu ideal, misal: 2 JP (2 x 45 Menit)",
  "curriculumType": "Kurikulum Merdeka",
  "profilPancasila": ["Daftar Profil Pelajar Pancasila yang terpilih secara relevan"],
  "targetStudents": "Uraian target peserta didik, misal: Reguler/Tipikal (maksimal 30 siswa)",
  "learningModel": "Uraian rinci model pembelajaran yang diterapkan",
  "capaianPembelajaran": "Deskripsi Capaian Pembelajaran lengkap",
  "tujuanPembelajaran": ["Daftar rincian Tujuan Pembelajaran yang operasional (minimal 2)"],
  "pemahamanBermakna": "Deskripsi pemahaman bermakna yang akan didapatkan siswa setelah belajar topik ini",
  "pertanyaanPemantik": ["Minimal 3 pertanyaan pemantik pemicu rasa ingin tahu siswa"],
  "kegiatanPembelajaran": {
    "opening": "Langkah detail Kegiatan Pendahuluan (misal: salam, doa, apersepsi, penyampaian tujuan) disertai estimasi waktu",
    "core": "Langkah detail Kegiatan Inti yang mencerminkan fase-fase dari model pembelajaran '${learningModel}' secara runtut dan interaktif disertai estimasi waktu",
    "closing": "Langkah detail Kegiatan Penutup (misal: refleksi bersama, kesimpulan, tindak lanjut/asesmen) disertai estimasi waktu"
  },
  "asesmen": {
    "diagnostic": "Rancangan instrumen/pertanyaan asesmen diagnostik sebelum pembelajaran",
    "formative": "Rancangan metode/rubrik asesmen formatif selama proses pembelajaran berlangsung",
    "summative": "Rancangan instrumen asesmen sumatif di akhir materi berupa tes, portofolio, atau produk"
  },
  "lampiran": {
    "lkpd": "Draf Lembar Kerja Peserta Didik (LKPD) terstruktur yang bisa langsung diisi oleh siswa (berisi petunjuk, tugas kelompok/individu, dan pertanyaan diskusi)",
    "materials": "Bahan bacaan singkat dan informatif untuk guru dan siswa mengenai topik ini",
    "glossary": "Glosarium (istilah-istilah penting beserta definisinya)",
    "bibliography": "Daftar pustaka atau referensi sumber belajar tepercaya"
  }
}

PENTING: Jangan menyertakan tanda kutip markdown (\`\`\`json) atau teks pengantar apa pun di luar JSON tersebut. Berikan respon berupa string JSON valid yang dapat langsung di-parse dengan JSON.parse(). Isi setiap bagian secara kaya dan berbobot akademis tinggi (hindari penjelasan satu kalimat yang terlalu umum).
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptText,
    });

    let resultText = response.text || "";
    // Clean markdown wrappers if any
    resultText = resultText.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();

    try {
      const parsedData = JSON.parse(resultText);
      res.json(parsedData);
    } catch (parseError) {
      console.error("Failed to parse JSON response from Gemini:", resultText);
      res.status(500).json({
        error: "Gagal menghasilkan modul dengan format terstruktur. Silakan coba lagi.",
        rawResponse: resultText
      });
    }

  } catch (error: any) {
    console.error("API generate-module error:", error);
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
});

// API Route: Refine or rewrite a specific section of a teaching module
app.post("/api/refine-section", async (req, res) => {
  try {
    const {
      sectionKey, // e.g. "kegiatanPembelajaran.core", "asesmen.formative", "lampiran.lkpd", etc.
      currentContent,
      instruction,
      subject,
      topic,
      grade,
      learningModel
    } = req.body;

    const ai = getAiClient();

    const promptText = `
Anda adalah asisten AI pendidikan yang membantu guru meningkatkan bagian tertentu dari Modul Ajar mereka.

KONTEKS MODUL AJAR:
- Mata Pelajaran: ${subject}
- Materi: ${topic}
- Kelas: ${grade}
- Model Pembelajaran: ${learningModel}

BAGIAN YANG AKAN DIPERBAIKI/DIBUAT ULANG:
- Kunci Bagian: ${sectionKey}
- Konten Saat Ini:
"${currentContent || "(Belum ada konten)"}"

INSTRUKSI PERBAIKAN DARI GURU:
"${instruction}"

TUGAS ANDA:
Tulis ulang atau tingkatkan bagian tersebut sesuai instruksi guru di atas. Berikan teks hasil peningkatan tersebut secara mendalam, praktis untuk dipraktikkan di kelas, kreatif, dan kaya konten. 

Format keluaran: Tuliskan HANYA konten hasil peningkatan tersebut tanpa kata pengantar (seperti "Berikut adalah...", "Tentu saja...", dll) atau penjelasan tambahan. Konten Anda harus langsung bisa menggantikan teks konten saat ini.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptText,
    });

    res.json({ content: response.text?.trim() || "" });

  } catch (error: any) {
    console.error("API refine-section error:", error);
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", port: PORT });
});

// Serve frontend assets based on environment
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Started in DEVELOPMENT mode using Vite middleware.");
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Started in PRODUCTION mode. Serving static assets from /dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server running on http://localhost:${PORT}`);
  });
}

startServer();
