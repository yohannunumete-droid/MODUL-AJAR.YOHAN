import React from 'react';
import { BookOpen, Users, Compass, Layers, Zap, ArrowRight } from 'lucide-react';
import { TeachingTemplate, ModulAjar } from '../types';

interface TemplateLibraryProps {
  onSelectTemplate: (template: TeachingTemplate) => void;
  activeTemplateId?: string;
}

export const PRESET_TEMPLATES: TeachingTemplate[] = [
  {
    id: 'diferensiasi',
    name: 'Template Pembelajaran Diferensiasi',
    description: 'Fokus pada penyesuaian konten, proses belajar, dan produk akhir berdasarkan tingkat kesiapan, minat, dan profil belajar peserta didik.',
    pedagogicalFramework: 'Differentiated Instruction (Kesiapan, Minat & Profil Belajar)',
    learningModel: 'Differentiated Learning',
    timeAllocationDefault: '2 JP (2 x 45 Menit)',
    placeholderStructure: {
      title: 'Modul Ajar Pembelajaran Diferensiasi',
      learningModel: 'Pembelajaran Diferensiasi (Proses, Konten, dan Produk)',
      targetStudents: 'Reguler (dengan diferensiasi untuk kelompok Cepat, Sedang, dan Perlu Bimbingan)',
      pemahamanBermakna: 'Setiap individu memiliki keunikan kekuatan dan gaya belajar sendiri. Memahami materi ini membantu kita memecahkan masalah dalam kehidupan nyata secara adaptif.',
      pertanyaanPemantik: [
        'Mengapa setiap orang memiliki cara yang berbeda dalam menyelesaikan masalah?',
        'Bagaimana kita bisa berkolaborasi dengan memanfaatkan kelebihan masing-masing?'
      ],
      kegiatanPembelajaran: {
        opening: `1. Guru membuka dengan salam, doa, dan presensi.
2. Apersepsi: Guru menampilkan media visual/audio berbeda untuk menarik minat berbagai gaya belajar.
3. Guru melakukan asesmen diagnostik cepat menggunakan kartu warna (Hijau: Mengerti, Kuning: Ragu, Merah: Bingung) untuk membagi siswa menjadi 3 kelompok kesiapan belajar.
4. Menyampaikan tujuan pembelajaran (10 Menit)`,
        core: `1. **Diferensiasi Konten**:
   - Kelompok Rintisan (Perlu bimbingan): Diberikan bahan bacaan bergambar, infografis sederhana, dan ringkasan istilah.
   - Kelompok Cakap (Sedang): Diberikan teks artikel standar dan video penjelasan singkat.
   - Kelompok Mahir (Cepat): Diberikan studi kasus riil yang kompleks dan dokumen analisis mendalam.

2. **Diferensiasi Proses**:
   - Guru mendampingi secara intensif Kelompok Rintisan untuk menjelaskan konsep dasar secara bertahap (scaffolding).
   - Kelompok Cakap bekerja secara mandiri dalam kelompok berpasangan dibantu lembar panduan pertanyaan terarah.
   - Kelompok Mahir bekerja secara mandiri penuh memecahkan tantangan studi kasus dan menjadi tutor sebaya jika selesai lebih cepat.

3. **Diferensiasi Produk**:
   - Siswa diberikan kebebasan menyajikan hasil analisis/pemecahan masalah dalam bentuk: Poster/Infografis, Rekaman Audio/Video Penjelasan, atau Laporan Tertulis Ringkas. (55 Menit)`,
        closing: `1. Refleksi: Perwakilan dari masing-masing kelompok kesiapan menyampaikan apa yang dipelajari dan bagaimana proses belajarnya.
2. Guru memberikan umpan balik penguatan terhadap semua produk yang dihasilkan.
3. Doa penutup dan salam. (15 Menit)`
      },
      asesmen: {
        diagnostic: 'Asesmen diagnostik non-kognitif (angket gaya belajar siswa) dan asesmen diagnostik kognitif singkat (3 pertanyaan pemahaman prasyarat menggunakan kartu warna sebelum mulai kelas).',
        formative: 'Rubrik penilaian proses diskusi kelompok, lembar observasi partisipasi siswa, serta umpan balik sebaya (peer-feedback) saat presentasi produk.',
        summative: 'Penilaian produk akhir (Poster/Video/Laporan) disesuaikan dengan kriteria rubrik diferensiasi yang adil namun menantang.'
      }
    }
  },
  {
    id: 'inquiry',
    name: 'Template Penemuan (Inquiry-Based)',
    description: 'Menuntun peserta didik untuk mengamati, mengajukan pertanyaan, merancang penyelidikan mandiri, menganalisis data, dan menarik kesimpulan sendiri.',
    pedagogicalFramework: 'Inquiry & Discovery Learning (Bimbingan Terbimbing)',
    learningModel: 'Inquiry-Based Learning',
    timeAllocationDefault: '2 JP (2 x 45 Menit)',
    placeholderStructure: {
      title: 'Modul Ajar Penemuan (Inquiry)',
      learningModel: 'Inquiry / Discovery Learning',
      targetStudents: 'Reguler / Tipikal',
      pemahamanBermakna: 'Menemukan kebenaran ilmiah melalui proses investigasi mandiri melatih cara berpikir kritis, skeptis sehat, dan objektif.',
      pertanyaanPemantik: [
        'Bagaimana kita tahu bahwa sesuatu itu benar tanpa hanya mendengar kata orang?',
        'Apa yang terjadi jika kita mengubah salah satu variabel dalam fenomena ini?'
      ],
      kegiatanPembelajaran: {
        opening: `1. Kondisi kelas: Guru menyapa hangat dan mengajak siswa berdoa.
2. Orientasi: Guru menunjukkan fenomena aneh/kejutan (discrepant event) yang memicu tanda tanya besar di benak siswa.
3. Guru merangsang siswa merumuskan pertanyaan awal terkait fenomena tersebut. (15 Menit)`,
        core: `1. **Rumusan Masalah**: Siswa merumuskan pertanyaan penelitian dan hipotesis sementara secara berkolompok.
2. **Pengumpulan Data**: Siswa melakukan eksperimen mandiri, membaca literatur, atau melakukan simulasi digital menggunakan LKPD panduan penyelidikan.
3. **Pengolahan Data**: Siswa menganalisis data hasil temuan, membandingkannya dengan hipotesis awal.
4. **Pembuktian**: Siswa melakukan verifikasi hasil dengan teori ilmiah tepercaya.
5. **Menarik Kesimpulan**: Setiap kelompok memformulasikan kesimpulan akhir mereka secara lisan dan tertulis. (55 Menit)`,
        closing: `1. Presentasi singkat perwakilan kelompok mengenai kesimpulan baru yang mereka temukan.
2. Klarifikasi Guru: Guru memberikan konfirmasi ilmiah untuk meluruskan miskonsepsi jika ada.
3. Penugasan exit-ticket reflektif. (10 Menit)`
      },
      asesmen: {
        diagnostic: 'Kuis kognitif singkat terkait pengetahuan dasar fenomena sains/sosial yang akan diselidiki.',
        formative: 'Lembar observasi keterampilan proses penyelidikan (cara mengambil data, ketelitian, kolaborasi kelompok).',
        summative: 'Laporan praktikum ilmiah terstruktur atau mind-map alur penemuan yang dihasilkan siswa.'
      }
    }
  },
  {
    id: 'pjbl',
    name: 'Template Berbasis Proyek (STEM / PjBL)',
    description: 'Peserta didik merancang, menjadwalkan, mengeksekusi, dan memamerkan proyek nyata yang memecahkan masalah kontekstual di lingkungan sekitar.',
    pedagogicalFramework: 'Project-Based Learning (PjBL) / STEM Integration',
    learningModel: 'Project-Based Learning (PjBL)',
    timeAllocationDefault: '4 JP (2 Pertemuan x 2 JP)',
    placeholderStructure: {
      title: 'Modul Ajar Berbasis Proyek (PjBL)',
      learningModel: 'Project-Based Learning (PjBL)',
      targetStudents: 'Reguler / Heterogen',
      pemahamanBermakna: 'Solusi nyata terhadap masalah di lingkungan sekitar dapat dirancang melalui integrasi ilmu pengetahuan, teknologi, rekayasa, dan matematika.',
      pertanyaanPemantik: [
        'Masalah apa yang paling mengganggu di lingkungan sekitar kita saat ini?',
        'Bagaimana kita bisa merancang produk ramah lingkungan berbiaya rendah untuk mengatasinya?'
      ],
      kegiatanPembelajaran: {
        opening: `Pertemuan 1:
1. Pembukaan religius dan pemeriksaan kerapihan kelas.
2. Tantangan Nyata: Guru menyajikan video klip berita tentang permasalahan nyata di sekitar sekolah/rumah.
3. Pengenalan Proyek: Guru memaparkan tujuan proyek pembuatan produk inovatif dan rubrik penilaiannya. (20 Menit)`,
        core: `1. **Pertanyaan Mendasar**: Siswa mengidentifikasi masalah spesifik dan menentukan fokus desain proyek kelompok.
2. **Mendesain Perencanaan Proyek**: Siswa merancang desain produk (sketsa gambar, daftar bahan bekas/murah yang diperlukan, dan pembagian tugas kerja).
3. **Menyusun Jadwal Kerja**: Kelompok menyusun lini masa pengerjaan proyek dari tahap pengumpulan bahan hingga perakitan.
4. **Memonitor Keaktifan & Perkembangan Proyek**: Siswa mulai merakit/membuat purwarupa proyek di kelas dengan pemantauan dan konsultasi dari guru.
5. **Menguji Hasil**: Siswa menguji kekuatan/efektivitas purwarupa dan melakukan perbaikan cepat (iterasi desain).
6. **Evaluasi Pengalaman (Pameran Proyek)**: Setiap kelompok melakukan pameran galeri (Gallery Walk) memamerkan produk dan menjelaskan cara kerjanya kepada kelompok lain. (130 Menit total)`,
        closing: `1. Refleksi Bersama: Siswa mengungkapkan kendala terbesar selama proyek dan bagaimana mereka menyelesaikannya.
2. Guru memberikan penghargaan bagi "Rancangan Paling Efisien" dan "Presentasi Terbaik".
3. Penutupan kelas dengan motivasi menjaga lingkungan hidup. (10 Menit)`
      },
      asesmen: {
        diagnostic: 'Pemetaan minat siswa terhadap fokus peran proyek (perancang gambar, perakit, penyusun teks, presenter).',
        formative: 'Jurnal harian perkembangan proyek (logbook) dan rubrik kolaborasi kelompok.',
        summative: 'Penilaian produk purwarupa akhir menggunakan rubrik penilaian fungsionalitas, estetika, kreativitas, dan efisiensi bahan.'
      }
    }
  },
  {
    id: 'sederhana',
    name: 'Template Praktis (1 Halaman)',
    description: 'Format ringkas yang padat informasi, berfokus langsung pada esensi tujuan pembelajaran, aktivitas inti, dan penilaian praktis kelas.',
    pedagogicalFramework: 'Essential Teaching Blueprint (Format Efisien)',
    learningModel: 'Direct & Collaborative Learning',
    timeAllocationDefault: '1 JP (1 x 45 Menit)',
    placeholderStructure: {
      title: 'Modul Ajar Ringkas (1 Halaman)',
      learningModel: 'Pembelajaran Langsung Berbantuan Media',
      targetStudents: 'Reguler',
      pemahamanBermakna: 'Materi esensial yang dipelajari hari ini adalah fondasi penting untuk memahami fenomena sehari-hari secara rasional.',
      pertanyaanPemantik: [
        'Apa yang paling penting dari topik ini yang akan Anda gunakan nanti?',
        'Bagaimana cara kerja hal sederhana ini?'
      ],
      kegiatanPembelajaran: {
        opening: `1. Sapa, doa, dan apersepsi singkat mengaitkan dengan pelajaran minggu lalu.
2. Menyampaikan target belajar hari ini. (5 Menit)`,
        core: `1. **Konsep Esensial (15 Menit)**: Guru memaparkan konsep inti menggunakan infografis/tayangan interaktif selama 15 menit secara fokus.
2. **Praktik Kolaboratif (20 Menit)**: Siswa berpasangan mengerjakan tantangan singkat di LKPD untuk menerapkan konsep yang baru diterangkan. Guru berkeliling memberikan umpan balik langsung (just-in-time feedback).`,
        closing: `1. Satu menit kuis penutup di kertas lembar.
2. Kesimpulan kunci bersama-sama dan doa penutup. (5 Menit)`
      },
      asesmen: {
        diagnostic: 'Pertanyaan pembuka lisan untuk mengukur pemahaman materi prasyarat.',
        formative: 'Pemeriksaan cepat hasil latihan berpasangan selama kegiatan inti berlangsung.',
        summative: 'Kuis singkat (exit ticket) 3 soal pilihan ganda di akhir kelas.'
      }
    }
  }
];

export const TemplateLibrary: React.FC<TemplateLibraryProps> = ({
  onSelectTemplate,
  activeTemplateId
}) => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'diferensiasi':
        return <Layers className="w-5 h-5 text-indigo-600" />;
      case 'inquiry':
        return <Compass className="w-5 h-5 text-emerald-600" />;
      case 'pjbl':
        return <Users className="w-5 h-5 text-orange-600" />;
      default:
        return <Zap className="w-5 h-5 text-blue-600" />;
    }
  };

  const getBadgeColor = (id: string) => {
    switch (id) {
      case 'diferensiasi':
        return 'bg-indigo-50 text-indigo-700 border-indigo-100';
      case 'inquiry':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'pjbl':
        return 'bg-orange-50 text-orange-700 border-orange-100';
      default:
        return 'bg-blue-50 text-blue-700 border-blue-100';
    }
  };

  return (
    <div id="template-library-container" className="space-y-6">
      <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
        <BookOpen className="w-5 h-5 text-gray-700" />
        <h2 className="text-lg font-semibold text-gray-800">Template Siap Pakai</h2>
      </div>
      
      <p className="text-sm text-gray-500">
        Pilih kerangka pedagogis di bawah ini sebagai dasar modul Anda. Struktur modul Anda akan disesuaikan secara otomatis sesuai metode pengajaran yang dipilih.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PRESET_TEMPLATES.map((template) => {
          const isActive = activeTemplateId === template.id;
          return (
            <button
              id={`template-btn-${template.id}`}
              key={template.id}
              onClick={() => onSelectTemplate(template)}
              className={`flex flex-col text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-indigo-50/50 border-indigo-500 shadow-sm ring-1 ring-indigo-500/30'
                  : 'bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50/50 shadow-xs'
              }`}
            >
              <div className="flex items-start justify-between w-full mb-3">
                <div className="flex items-center space-x-2">
                  <div className={`p-2 rounded-lg bg-gray-50 ${isActive ? 'bg-indigo-100/50' : ''}`}>
                    {getIcon(template.id)}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800 leading-tight">
                      {template.name}
                    </h3>
                  </div>
                </div>
                {isActive && (
                  <span className="text-xs font-semibold text-indigo-600 bg-indigo-100/70 px-2 py-0.5 rounded-full">
                    Terpilih
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-600 line-clamp-3 mb-4 leading-relaxed flex-1">
                {template.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto pt-2 border-t border-gray-100 w-full">
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-md border ${getBadgeColor(template.id)}`}>
                  {template.pedagogicalFramework}
                </span>
                <span className="text-[10px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded-md">
                  Waktu: {template.timeAllocationDefault}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
