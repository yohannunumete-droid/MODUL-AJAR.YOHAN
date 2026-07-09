import React, { useState } from 'react';
import { Settings, Shield, GraduationCap, CheckCircle, Info, RefreshCw } from 'lucide-react';
import { CurriculumConfig } from '../types';

interface CurriculumManagerProps {
  config: CurriculumConfig;
  onChangeConfig: (newConfig: CurriculumConfig) => void;
}

export const PROFIL_PANCASILA_PRESETS = [
  { id: 'iman_taqwa', label: 'Beriman & Bertakwa kepada Tuhan YME', desc: 'Berakhlak mulia, jujur, berempati, menghargai sesama.' },
  { id: 'kebinekaan_global', label: 'Berkebinekaan Global', desc: 'Menghargai keragaman budaya, toleran, bangga identitas bangsa.' },
  { id: 'gotong_royong', label: 'Gotong Royong', desc: 'Mampu berkolaborasi, peduli sesama, suka berbagi.' },
  { id: 'mandiri', label: 'Mandiri', desc: 'Bertanggung jawab atas proses dan hasil belajarnya, inisiatif.' },
  { id: 'bernalar_kritis', label: 'Bernalar Kritis', desc: 'Menganalisis info secara objektif, mengevaluasi fakta ilmiah.' },
  { id: 'kreatif', label: 'Kreatif', desc: 'Menghasilkan gagasan/karya orisinal yang bermanfaat.' }
];

export const SUBJECT_PRESETS: {
  [key: string]: {
    cp: string;
    tp: string[];
  };
} = {
  'Matematika': {
    cp: 'Peserta didik dapat mengidentifikasi, menganalisis, menyelesaikan masalah sehari-hari yang berkaitan dengan pola bilangan, pecahan, perhitungan aljabar, serta melakukan pengukuran bangun datar dan bangun ruang menggunakan penalaran logis.',
    tp: [
      'Menyelesaikan masalah kontekstual yang melibatkan operasi penjumlahan dan pengurangan pecahan berpenyebut berbeda.',
      'Menganalisis hubungan antar sudut pada dua garis sejajar yang dipotong oleh garis transversal.',
      'Menggambar jaring-jaring bangun ruang sederhana (kubus dan balok) serta menghitung luas permukaannya.'
    ]
  },
  'Ilmu Pengetahuan Alam (IPA)': {
    cp: 'Peserta didik memahami konsep keterkaitan antara struktur tubuh makhluk hidup dengan fungsinya, siklus materi dalam ekosistem, sifat cahaya dan bunyi, serta konsep kelistrikan dasar dalam kehidupan nyata.',
    tp: [
      'Mendeskripsikan sistem pencernaan manusia dan hubungannya dengan kesehatan tubuh.',
      'Menganalisis rantai makanan dan jaring-jaring makanan dalam ekosistem lokal serta dampaknya jika ada kepunahan komponen ekosistem.',
      'Melakukan percobaan mandiri untuk membuktikan sifat-sifat cahaya (merambat lurus, menembus benda bening, dipantulkan, dibiaskan).'
    ]
  },
  'Bahasa Indonesia': {
    cp: 'Peserta didik memiliki kemampuan berbahasa untuk berkomunikasi secara santun, membaca teks informatif/fiksi dengan pemahaman mendalam, menulis gagasan orisinal secara runtur, serta mempresentasikan ide secara lisan dengan artikulasi jelas.',
    tp: [
      'Mengidentifikasi unsur-unsur pembangun teks deskripsi yang dibaca atau didengar.',
      'Menulis karangan narasi pendek berdasarkan pengalaman pribadi dengan struktur bahasa Indonesia yang baik dan benar.',
      'Menyampaikan pendapat atau tanggapan kritis terhadap suatu berita aktual secara lisan dengan bahasa yang santun.'
    ]
  },
  'Pendidikan Pancasila': {
    cp: 'Peserta didik memahami peran Pancasila sebagai ideologi negara, mengaplikasikan nilai-nilai gotong royong dan keadilan dalam kehidupan bermasyarakat, serta mematuhi norma dan peraturan hukum yang berlaku di lingkungan terkecil.',
    tp: [
      'Menjelaskan makna dan contoh pengamalan sila-sila Pancasila dalam lingkungan sekolah dan rumah.',
      'Mengidentifikasi hak dan kewajiban sebagai anggota keluarga dan warga sekolah dalam kehidupan sehari-hari.',
      'Mendemonstrasikan kerja sama kelompok dalam memecahkan masalah kenyamanan di lingkungan kelas.'
    ]
  },
  'Bahasa Inggris': {
    cp: 'Students are able to express personal opinions, give simple descriptions of people, places or objects, and write basic communicative texts such as messages, emails, or short invitations in various everyday contexts.',
    tp: [
      'Presenting simple oral descriptions of a favorite public place or tourist attraction using correct descriptive adjectives.',
      'Writing a personal recount text describing a memorable holiday experience with chronological linking words.',
      'Demonstrating conversational skills to ask for and give directions in a polite English dialogue.'
    ]
  },
  'IPS (Sosial)': {
    cp: 'Peserta didik dapat menganalisis interaksi manusia dengan lingkungan fisik, sejarah perjuangan bangsa Indonesia, keragaman budaya lokal, serta peranan ekonomi dalam menyejahterakan masyarakat.',
    tp: [
      'Menjelaskan pengaruh kondisi geografis Indonesia sebagai negara kepulauan terhadap mata pencaharian penduduk setempat.',
      'Mengidentifikasi peninggalan kerajaan Hindu-Buddha di daerah asal dan maknanya bagi identitas sejarah lokal.',
      'Menganalisis rantai kegiatan ekonomi (produksi, distribusi, konsumsi) dalam penyediaan pangan pokok daerah.'
    ]
  },
  'Seni Musik': {
    cp: 'Peserta didik mampu menyimak, mendokumentasikan, mengeksplorasi, dan mengkolaborasikan bunyi-musik, serta menciptakan karya musik sederhana dengan mengekspresikan gagasan, perasaan, dan kepekaan estetiknya secara mandiri maupun berkelompok.',
    tp: [
      'Mengeksplorasi teknik bernyanyi vokal grup atau memainkan alat musik ritmis/melodis secara teratur.',
      'Menganalisis karakteristik bunyi musik tradisional nusantara berdasarkan ritme dan tangga nada.',
      'Mengembangkan komposisi musik sederhana menggunakan instrumen atau teknologi digital secara mandiri.'
    ]
  },
  'Seni Tari': {
    cp: 'Peserta didik mengeksplorasi dan membandingkan gerak tari tradisional dan modern, merangkai ragam gerak tari secara terstruktur dengan musik pengiring, serta mementaskan koreografi kelompok kecil yang komunikatif.',
    tp: [
      'Mengidentifikasi ragam gerak tari tradisi daerah setempat berdasarkan elemen ruang, waktu, dan tenaga.',
      'Merancang sinopsis pertunjukan tari berdurasi pendek berdasarkan nilai-nilai kearifan lokal.',
      'Mendemonstrasikan perpaduan gerak tari kreasi baru dengan ketukan irama musik iringan.'
    ]
  },
  'Prakarya': {
    cp: 'Peserta didik mampu mengeksplorasi bahan, alat, teknik, dan prosedur pembuatan produk kerajinan, rekayasa, budidaya, atau pengolahan pangan yang higienis, ramah lingkungan, serta bernilai ekonomis tinggi.',
    tp: [
      'Mengidentifikasi karakteristik bahan alam atau buatan untuk merancang produk kerajinan fungsional.',
      'Menerapkan prosedur pengolahan pangan khas daerah yang bersih, sehat, serta mengemasnya secara menarik.',
      'Menyusun rencana anggaran biaya produksi (RAB) sederhana untuk wirausaha produk kerajinan kreatif.'
    ]
  },
  'Seni Teater': {
    cp: 'Peserta didik memahami teknik olah rasa, olah tubuh, dan olah suara, menganalisis penokohan dan struktur naskah drama, serta berkolaborasi merancang pementasan teater berdurasi pendek secara mandiri maupun berkelompok.',
    tp: [
      'Mempraktikkan latihan dasar keaktoran (olah tubuh, vokal, artikulasi, dan ekspresi emosi wajah).',
      'Melakukan analisis penokohan pada naskah lakon sederhana berdasarkan latar belakang dan motivasi karakter.',
      'Mengkolaborasikan elemen artistik teater (panggung, kostum, tata suara) dalam pertunjukan drama kelas.'
    ]
  },
  'Teknologi Informatika': {
    cp: 'Peserta didik mampu memahami cara kerja sistem komputer, memproses data digital menggunakan perkakas analisis, menerapkan algoritma berpikir komputasional secara logis, serta menyadari dampak sosial informatika di masyarakat global.',
    tp: [
      'Mengidentifikasi fungsi komponen perangkat keras (hardware) dan sistem operasi komputer.',
      'Menerapkan logika berpikir komputasional dengan membuat algoritma pseudocode dan flowchart sederhana.',
      'Menganalisis validitas informasi digital serta menyadari bahaya penyebaran berita palsu (hoaks).'
    ]
  },
  'PJOK': {
    cp: 'Peserta didik menunjukkan kemampuan dalam mempraktikkan keterampilan gerak spesifik berbagai cabang olahraga, menganalisis konsep kebugaran jasmani, serta menerapkan pola hidup sehat, gizi seimbang, dan keselamatan diri.',
    tp: [
      'Mempraktikkan variasi gerak spesifik passing bawah dan passing atas dalam permainan bola voli.',
      'Mengukur komponen kebugaran jasmani dasar terkait daya tahan jantung-paru dan kelenturan tubuh.',
      'Menganalisis dampak merugikan dari penyalahgunaan zat berbahaya serta merancang pencegahannya.'
    ]
  },
  'Agama': {
    cp: 'Peserta didik memahami nilai-nilai spiritualitas keagamaan, memperkuat akhlak mulia dan budi pekerti luhur dalam interaksi sosial, serta menghargai toleransi antarumat beragama demi keharmonisan NKRI.',
    tp: [
      'Menjelaskan relevansi ajaran kitab suci dalam pembentukan karakter jujur, adil, dan peduli sesama.',
      'Menunjukkan contoh nyata sikap toleransi dan moderasi beragama di lingkungan sekolah multibudaya.',
      'Menyusun aksi sosial kolaboratif yang merefleksikan pengamalan nilai-nilai keagamaan di masyarakat.'
    ]
  },
  'Kimia': {
    cp: 'Peserta didik memahami struktur atom, sistem periodik unsur, ikatan kimia, hukum dasar kimia, persamaan reaksi kimia, serta menerapkan prinsip kimia hijau (green chemistry) untuk pelestarian lingkungan bumi.',
    tp: [
      'Menganalisis konfigurasi elektron atom unsur untuk menentukan letak golongan dan periode dalam tabel periodik.',
      'Mengaitkan jenis ikatan kimia (kovalen, ionik, logam) dengan sifat fisik senyawa di kehidupan sehari-hari.',
      'Merancang eksperimen sederhana pemanfaatan katalis ramah lingkungan berdasarkan pilar kimia hijau.'
    ]
  }
};

export const CurriculumManager: React.FC<CurriculumManagerProps> = ({
  config,
  onChangeConfig
}) => {
  const [selectedSubject, setSelectedSubject] = useState<string>(config.selectedPresetSubject || 'Matematika');

  const handlePhaseChange = (phase: string) => {
    let grade = '1';
    switch (phase) {
      case 'A': grade = '1'; break;
      case 'B': grade = '3'; break;
      case 'C': grade = '5'; break;
      case 'D': grade = '7'; break;
      case 'E': grade = '10'; break;
      case 'F': grade = '11'; break;
    }
    onChangeConfig({
      ...config,
      phase,
      grade
    });
  };

  const handleGradeChange = (grade: string) => {
    let phase = 'A';
    const gNum = parseInt(grade);
    if (gNum <= 2) phase = 'A';
    else if (gNum <= 4) phase = 'B';
    else if (gNum <= 6) phase = 'C';
    else if (gNum <= 9) phase = 'D';
    else if (gNum === 10) phase = 'E';
    else phase = 'F';

    onChangeConfig({
      ...config,
      grade,
      phase
    });
  };

  const togglePancasila = (itemLabel: string) => {
    const list = [...config.profilPancasila];
    const index = list.indexOf(itemLabel);
    if (index >= 0) {
      list.splice(index, 1);
    } else {
      list.push(itemLabel);
    }
    onChangeConfig({
      ...config,
      profilPancasila: list
    });
  };

  const loadPreset = (subj: string) => {
    setSelectedSubject(subj);
    const preset = SUBJECT_PRESETS[subj];
    if (preset) {
      onChangeConfig({
        ...config,
        selectedPresetSubject: subj,
        capaianPembelajaran: preset.cp,
        tujuanPembelajaranPreset: preset.tp
      });
    }
  };

  return (
    <div id="curriculum-manager-container" className="space-y-6">
      <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
        <Settings className="w-5 h-5 text-gray-700" />
        <h2 className="text-lg font-semibold text-gray-800">Pengatur Kurikulum Merdeka</h2>
      </div>

      {/* Fase & Kelas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1.5">Pilih Fase</label>
          <div className="flex flex-wrap gap-1.5">
            {['A', 'B', 'C', 'D', 'E', 'F'].map((ph) => {
              const isSelected = config.phase === ph;
              return (
                <button
                  key={ph}
                  id={`phase-btn-${ph}`}
                  type="button"
                  onClick={() => handlePhaseChange(ph)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  Fase {ph}
                </button>
              );
            })}
          </div>
          <p className="text-[10px] text-gray-400 mt-1">
            {config.phase === 'A' && 'Fase A: SD/MI Kelas 1-2'}
            {config.phase === 'B' && 'Fase B: SD/MI Kelas 3-4'}
            {config.phase === 'C' && 'Fase C: SD/MI Kelas 5-6'}
            {config.phase === 'D' && 'Fase D: SMP/MTs Kelas 7-9'}
            {config.phase === 'E' && 'Fase E: SMA/MA Kelas 10'}
            {config.phase === 'F' && 'Fase F: SMA/MA/SMK Kelas 11-12'}
          </p>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1.5">Pilih Kelas</label>
          <select
            id="grade-select"
            value={config.grade}
            onChange={(e) => handleGradeChange(e.target.value)}
            className="w-full text-xs font-medium border border-gray-200 rounded-lg p-2 bg-white focus:outline-hidden focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
          >
            {Array.from({ length: 12 }, (_, i) => String(i + 1)).map((gr) => (
              <option key={gr} value={gr}>Kelas {gr}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Preset Mata Pelajaran */}
      <div className="bg-gray-50/50 rounded-xl p-4 border border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-1.5">
            <GraduationCap className="w-4 h-4 text-indigo-600" />
            <h3 className="text-xs font-semibold text-gray-800">Muat Preset CP & TP Pembelajaran</h3>
          </div>
          <span className="text-[10px] text-gray-500 flex items-center gap-1">
            <Info className="w-3 h-3 text-gray-400" /> Kurikulum Merdeka
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {Object.keys(SUBJECT_PRESETS).map((subj) => {
            const isSelected = selectedSubject === subj;
            return (
              <button
                key={subj}
                id={`subject-preset-btn-${subj.replace(/\s+/g, '-')}`}
                type="button"
                onClick={() => loadPreset(subj)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-md border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {subj}
              </button>
            );
          })}
        </div>

        {/* CP & TP Preview */}
        <div className="space-y-3 bg-white p-3 rounded-lg border border-gray-100 text-xs">
          <div>
            <span className="font-semibold text-gray-700 block mb-1">Draf Capaian Pembelajaran (CP):</span>
            <p className="text-gray-600 leading-relaxed italic bg-gray-50 p-2 rounded-md border border-gray-50">
              "{config.capaianPembelajaran || 'Silakan pilih preset mata pelajaran atau ketik langsung di form editor.'}"
            </p>
          </div>
          <div>
            <span className="font-semibold text-gray-700 block mb-1">Usulan Tujuan Pembelajaran (TP):</span>
            {config.tujuanPembelajaranPreset.length === 0 ? (
              <p className="text-gray-400">Belum ada TP terpilih.</p>
            ) : (
              <ul className="list-disc pl-4 space-y-1 text-gray-600">
                {config.tujuanPembelajaranPreset.map((tp, idx) => (
                  <li key={idx} className="leading-relaxed">{tp}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Profil Pelajar Pancasila */}
      <div>
        <div className="flex items-center space-x-1.5 mb-2">
          <Shield className="w-4 h-4 text-indigo-600" />
          <h3 className="text-xs font-semibold text-gray-800">Profil Pelajar Pancasila (Pilih yang relevan)</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {PROFIL_PANCASILA_PRESETS.map((p) => {
            const isSelected = config.profilPancasila.includes(p.label);
            return (
              <button
                key={p.id}
                id={`ppp-${p.id}`}
                type="button"
                onClick={() => togglePancasila(p.label)}
                className={`flex text-left p-2.5 rounded-lg border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-50/50 border-indigo-400 ring-1 ring-indigo-400/20'
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="mr-2 mt-0.5 shrink-0">
                  <CheckCircle className={`w-4 h-4 ${isSelected ? 'text-indigo-600 fill-indigo-50' : 'text-gray-300'}`} />
                </div>
                <div>
                  <h4 className="text-[11px] font-semibold text-gray-800 leading-snug">{p.label}</h4>
                  <p className="text-[10px] text-gray-500 leading-normal mt-0.5">{p.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
