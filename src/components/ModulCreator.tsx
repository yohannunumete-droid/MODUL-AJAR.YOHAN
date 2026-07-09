import React, { useState } from 'react';
import { 
  Sparkles, Save, Trash2, ArrowUpRight, ArrowLeftRight, HelpCircle, 
  BookOpen, Edit3, ClipboardList, Paperclip, ChevronRight, Check, AlertCircle, FileText
} from 'lucide-react';
import { ModulAjar, CurriculumConfig } from '../types';

interface ModulCreatorProps {
  curriculumConfig: CurriculumConfig;
  subjectPreset: string;
  activeModule: ModulAjar | null;
  onSaveModule: (module: ModulAjar) => void;
  onSelectModule: (module: ModulAjar) => void;
  savedModules: ModulAjar[];
  onDeleteModule: (id: string) => void;
}

export const ModulCreator: React.FC<ModulCreatorProps> = ({
  curriculumConfig,
  subjectPreset,
  activeModule,
  onSaveModule,
  onSelectModule,
  savedModules,
  onDeleteModule
}) => {
  const [activeTab, setActiveTab] = useState<'info' | 'kompetensi' | 'kegiatan' | 'lampiran'>('info');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isRefining, setIsRefining] = useState<{ [key: string]: boolean }>({});
  const [refineInstructions, setRefineInstructions] = useState<{ [key: string]: string }>({});
  
  // Local state for topic to generate
  const [topic, setTopic] = useState<string>('');
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Default empty module
  const createEmptyModule = (): ModulAjar => {
    return {
      id: 'local_' + Date.now(),
      title: 'Modul Ajar Baru',
      subject: subjectPreset || 'Matematika',
      grade: curriculumConfig.grade || '7',
      phase: curriculumConfig.phase || 'D',
      school: '[Nama Sekolah]',
      compiler: 'YOHAN NUNUMETE S.Pd',
      year: '2026',
      timeAllocation: '2 JP (2 x 45 Menit)',
      curriculumType: 'Kurikulum Merdeka',
      profilPancasila: [...curriculumConfig.profilPancasila],
      targetStudents: 'Reguler / Tipikal',
      learningModel: 'Problem-Based Learning (PBL)',
      capaianPembelajaran: curriculumConfig.capaianPembelajaran || '',
      tujuanPembelajaran: [...curriculumConfig.tujuanPembelajaranPreset],
      pemahamanBermakna: 'Memahami relevansi konsep ini dalam menyelesaikan persoalan nyata.',
      pertanyaanPemantik: [
        'Mengapa kita perlu mempelajari materi ini?',
        'Di mana kita sering menjumpai contoh kasus materi ini di sekeliling kita?'
      ],
      kegiatanPembelajaran: {
        opening: '1. Guru menyapa siswa, berdoa bersama.\n2. Guru menyampaikan tujuan pembelajaran dan apersepsi.\n3. Guru melontarkan pertanyaan pemantik. (10 Menit)',
        core: '1. Siswa dibagi menjadi kelompok diskusi beranggotakan 4-5 orang.\n2. Guru membagikan LKPD.\n3. Siswa mengumpulkan informasi untuk memecahkan masalah di LKPD.\n4. Guru membimbing penyelidikan kelompok.\n5. Kelompok melakukan presentasi hasil kerja mereka. (65 Menit)',
        closing: '1. Guru bersama siswa merangkum hasil pelajaran.\n2. Melakukan refleksi bersama.\n3. Penugasan singkat dan doa penutup. (15 Menit)'
      },
      asesmen: {
        diagnostic: 'Asesmen lisan berupa tanya jawab pengetahuan prasyarat di awal pertemuan.',
        formative: 'Observasi sikap saat kerja kelompok dan ketepatan pengisian lembar LKPD.',
        summative: 'Tes tertulis mandiri berupa 5 soal uraian pendek di akhir pokok bahasan.'
      },
      lampiran: {
        lkpd: 'LEMBAR KERJA PESERTA DIDIK (LKPD)\n\nKelompok: ....\nAnggota: ....\n\nPetunjuk Belajar:\n1. Bacalah materi pengantar secara saksama.\n2. Diskusikan pertanyaan berikut secara kolaboratif.\n\n[TANTANGAN UTAMA DAN PERTANYAAN DISKUSI]',
        materials: 'Bahan bacaan teks rangkuman konsep teoretis utama beserta visualisasi skematis sederhana.',
        glossary: 'Glosarium:\n- Istilah 1: Arti atau definisi istilah.\n- Istilah 2: Arti atau definisi istilah.',
        bibliography: 'Daftar Pustaka:\n- Buku Panduan Guru Kurikulum Merdeka Kelas VII, Kemendikbudristek RI.'
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  };

  const [module, setModule] = useState<ModulAjar>(activeModule || createEmptyModule());

  // Sync module state when activeModule changes from parent
  React.useEffect(() => {
    if (activeModule) {
      setModule(activeModule);
    } else {
      setModule(createEmptyModule());
    }
  }, [activeModule]);

  const handleFieldChange = (field: keyof ModulAjar, value: any) => {
    const updated = { ...module, [field]: value, updatedAt: new Date().toISOString() };
    setModule(updated);
    onSaveModule(updated);
  };

  const handleNestedFieldChange = (parentField: 'kegiatanPembelajaran' | 'asesmen' | 'lampiran', subField: string, value: string) => {
    const updated = {
      ...module,
      [parentField]: {
        ...module[parentField],
        [subField]: value
      },
      updatedAt: new Date().toISOString()
    };
    setModule(updated);
    onSaveModule(updated);
  };

  const handleAddTP = () => {
    const newList = [...module.tujuanPembelajaran, ''];
    handleFieldChange('tujuanPembelajaran', newList);
  };

  const handleRemoveTP = (index: number) => {
    const newList = [...module.tujuanPembelajaran];
    newList.splice(index, 1);
    handleFieldChange('tujuanPembelajaran', newList);
  };

  const handleTPChange = (index: number, val: string) => {
    const newList = [...module.tujuanPembelajaran];
    newList[index] = val;
    handleFieldChange('tujuanPembelajaran', newList);
  };

  const handleAddPemantik = () => {
    const newList = [...module.pertanyaanPemantik, ''];
    handleFieldChange('pertanyaanPemantik', newList);
  };

  const handleRemovePemantik = (index: number) => {
    const newList = [...module.pertanyaanPemantik];
    newList.splice(index, 1);
    handleFieldChange('pertanyaanPemantik', newList);
  };

  const handlePemantikChange = (index: number, val: string) => {
    const newList = [...module.pertanyaanPemantik];
    newList[index] = val;
    handleFieldChange('pertanyaanPemantik', newList);
  };

  // AI Generate complete module
  const handleAIGenerate = async () => {
    if (!topic) {
      setErrorMsg('Harap masukkan topik/materi utama terlebih dahulu.');
      return;
    }
    setErrorMsg(null);
    setIsGenerating(true);

    try {
      const response = await fetch('/api/generate-module', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          subject: subjectPreset || module.subject,
          topic: topic,
          grade: curriculumConfig.grade,
          phase: curriculumConfig.phase,
          learningModel: module.learningModel,
          profilPancasila: curriculumConfig.profilPancasila,
          capaianPembelajaran: curriculumConfig.capaianPembelajaran,
          tujuanPembelajaran: curriculumConfig.tujuanPembelajaranPreset,
          customPrompt: customPrompt
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Terjadi kesalahan saat menghubungi API server.');
      }

      const generatedModule = await response.json();
      const updatedModule: ModulAjar = {
        ...generatedModule,
        id: 'module_' + Date.now(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      setModule(updatedModule);
      onSaveModule(updatedModule);
      alert('Modul Ajar berhasil disusun secara interaktif oleh Gemini!');
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error.message || 'Gagal menyusun modul dengan AI. Silakan periksa kunci API Anda.');
    } finally {
      setIsGenerating(false);
    }
  };

  // AI Refine a specific section
  const handleAIRefineSection = async (sectionKey: string, currentContent: string) => {
    const instruction = refineInstructions[sectionKey];
    if (!instruction) {
      alert('Silakan tulis instruksi perbaikan terlebih dahulu.');
      return;
    }

    setIsRefining(prev => ({ ...prev, [sectionKey]: true }));
    try {
      const response = await fetch('/api/refine-section', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sectionKey,
          currentContent,
          instruction,
          subject: module.subject,
          topic: topic || module.title,
          grade: module.grade,
          learningModel: module.learningModel
        }),
      });

      if (!response.ok) {
        throw new Error('Gagal merespons perbaikan.');
      }

      const data = await response.json();
      const refinedContent = data.content;

      // Update the local state based on the section key
      if (sectionKey.startsWith('kegiatanPembelajaran.')) {
        const subKey = sectionKey.split('.')[1];
        handleNestedFieldChange('kegiatanPembelajaran', subKey, refinedContent);
      } else if (sectionKey.startsWith('asesmen.')) {
        const subKey = sectionKey.split('.')[1];
        handleNestedFieldChange('asesmen', subKey, refinedContent);
      } else if (sectionKey.startsWith('lampiran.')) {
        const subKey = sectionKey.split('.')[1];
        handleNestedFieldChange('lampiran', subKey, refinedContent);
      } else if (sectionKey === 'pemahamanBermakna') {
        handleFieldChange('pemahamanBermakna', refinedContent);
      }

      // Clear instruction text
      setRefineInstructions(prev => ({ ...prev, [sectionKey]: '' }));
      alert('Bagian berhasil ditingkatkan oleh Gemini!');
    } catch (err: any) {
      console.error(err);
      alert('Gagal memperbaiki bagian ini: ' + err.message);
    } finally {
      setIsRefining(prev => ({ ...prev, [sectionKey]: false }));
    }
  };

  return (
    <div id="module-creator-container" className="space-y-6">
      
      {/* AI Modul Ajar Assistant Panel */}
      <div className="bg-linear-to-r from-indigo-900 to-slate-900 text-white rounded-2xl p-5 shadow-lg border border-indigo-800">
        <div className="flex items-center space-x-2 mb-3">
          <Sparkles className="w-5 h-5 text-indigo-300 animate-pulse" />
          <h2 className="text-base font-bold text-slate-100">AI Modul Ajar Assistant (Gemini)</h2>
        </div>

        <p className="text-xs text-indigo-200 mb-4 leading-relaxed">
          Tulis topik/materi dan tekan tombol generate untuk meminta kecerdasan buatan Gemini merumuskan rencana pembelajaran utuh sesuai parameter kurikulum di samping kiri secara otomatis.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-[10px] font-semibold text-indigo-200 mb-1">Topik/Materi Utama</label>
            <input
              id="ai-topic-input"
              type="text"
              placeholder="Contoh: Pecahan Senilai, Fotosintesis Tumbuhan, Proklamasi"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full text-xs bg-slate-800/80 text-white placeholder-slate-400 border border-slate-700 rounded-lg p-2.5 focus:outline-hidden focus:ring-1 focus:ring-indigo-400 focus:border-indigo-400"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-indigo-200 mb-1">Catatan Khusus AI (Opsional)</label>
            <input
              id="ai-prompt-input"
              type="text"
              placeholder="Contoh: Fokus pada kegiatan kelompok kecil / tambahkan eksperimen luar kelas"
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              className="w-full text-xs bg-slate-800/80 text-white placeholder-slate-400 border border-slate-700 rounded-lg p-2.5 focus:outline-hidden focus:ring-1 focus:ring-indigo-400 focus:border-indigo-400"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-slate-800">
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-indigo-300 bg-indigo-950 px-2.5 py-1 rounded-md border border-indigo-900/50">
              Mata Pelajaran: <strong className="text-white">{subjectPreset || module.subject}</strong>
            </span>
            <span className="text-[10px] text-indigo-300 bg-indigo-950 px-2.5 py-1 rounded-md border border-indigo-900/50">
              Kelas: <strong className="text-white">{curriculumConfig.grade}</strong>
            </span>
          </div>

          <button
            id="ai-generate-btn"
            type="button"
            disabled={isGenerating}
            onClick={handleAIGenerate}
            className="flex items-center space-x-1.5 text-xs font-semibold px-4 py-2 bg-indigo-500 hover:bg-indigo-400 active:bg-indigo-600 rounded-lg transition-all duration-150 disabled:opacity-50 cursor-pointer text-white shadow-xs"
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin -ml-1 mr-1.5 h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Menyusun...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Buat Lengkap dengan AI</span>
              </>
            )}
          </button>
        </div>

        {errorMsg && (
          <div className="mt-3 flex items-start space-x-1.5 p-3 bg-red-950/80 border border-red-900/50 text-red-200 text-xs rounded-lg">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">{errorMsg}</p>
          </div>
        )}
      </div>

      {/* Local Saved Modules List */}
      {savedModules.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-xs">
          <h3 className="text-xs font-semibold text-gray-500 mb-2">Riwayat Modul Disimpan</h3>
          <div className="flex flex-wrap gap-2">
            {savedModules.map((m) => {
              const isSelected = module.id === m.id;
              return (
                <div 
                  key={m.id}
                  id={`saved-item-${m.id}`}
                  className={`flex items-center space-x-1 pl-3 pr-1 py-1 rounded-lg border transition-all text-xs ${
                    isSelected 
                      ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-medium'
                      : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <button 
                    type="button"
                    onClick={() => onSelectModule(m)}
                    className="cursor-pointer text-left py-0.5 mr-2"
                  >
                    {m.title}
                  </button>
                  <button
                    id={`delete-saved-${m.id}`}
                    type="button"
                    onClick={() => onDeleteModule(m.id)}
                    className="p-1 text-gray-400 hover:text-red-500 rounded-md cursor-pointer"
                    title="Hapus Modul"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Editor Tabs Navigation */}
      <div className="flex border-b border-gray-200">
        {[
          { id: 'info', label: '1. Informasi Umum', icon: <BookOpen className="w-4 h-4" /> },
          { id: 'kompetensi', label: '2. Kompetensi Inti', icon: <Edit3 className="w-4 h-4" /> },
          { id: 'kegiatan', label: '3. Langkah & Asesmen', icon: <ClipboardList className="w-4 h-4" /> },
          { id: 'lampiran', label: '4. Lampiran & LKPD', icon: <Paperclip className="w-4 h-4" /> }
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`editor-tab-${tab.id}`}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-1.5 px-4 py-2.5 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
                isActive
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-200'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Editor Form */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-xs space-y-6">
        
        {/* TAB 1: INFORMASI UMUM */}
        {activeTab === 'info' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Judul Modul Ajar</label>
              <input
                id="form-title"
                type="text"
                value={module.title}
                onChange={(e) => handleFieldChange('title', e.target.value)}
                className="w-full text-xs font-medium border border-gray-200 rounded-lg p-2.5 bg-white focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-hidden"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Mata Pelajaran</label>
                <input
                  id="form-subject"
                  type="text"
                  value={module.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg p-2.5 bg-white focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Nama Instansi / Sekolah</label>
                <input
                  id="form-school"
                  type="text"
                  value={module.school}
                  onChange={(e) => handleFieldChange('school', e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg p-2.5 bg-white focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Nama Penyusun / Guru</label>
                <input
                  id="form-compiler"
                  type="text"
                  value={module.compiler || 'YOHAN NUNUMETE S.Pd'}
                  onChange={(e) => handleFieldChange('compiler', e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg p-2.5 bg-white focus:ring-1 focus:ring-indigo-500"
                  placeholder="YOHAN NUNUMETE S.Pd"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Kelas (Fase)</label>
                <div className="flex space-x-2">
                  <input
                    id="form-grade"
                    type="text"
                    value={module.grade}
                    onChange={(e) => handleFieldChange('grade', e.target.value)}
                    className="w-1/2 text-xs border border-gray-200 rounded-lg p-2.5 bg-white text-center"
                    placeholder="Kelas"
                  />
                  <input
                    id="form-phase"
                    type="text"
                    value={module.phase}
                    onChange={(e) => handleFieldChange('phase', e.target.value)}
                    className="w-1/2 text-xs border border-gray-200 rounded-lg p-2.5 bg-white text-center"
                    placeholder="Fase"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Tahun Penyusunan</label>
                <input
                  id="form-year"
                  type="text"
                  value={module.year}
                  onChange={(e) => handleFieldChange('year', e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg p-2.5 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Alokasi Waktu</label>
                <input
                  id="form-time"
                  type="text"
                  value={module.timeAllocation}
                  onChange={(e) => handleFieldChange('timeAllocation', e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg p-2.5 bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Target Peserta Didik</label>
                <input
                  id="form-target"
                  type="text"
                  value={module.targetStudents}
                  onChange={(e) => handleFieldChange('targetStudents', e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg p-2.5 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Model / Metode Belajar</label>
                <input
                  id="form-model"
                  type="text"
                  value={module.learningModel}
                  onChange={(e) => handleFieldChange('learningModel', e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg p-2.5 bg-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: KOMPETENSI INTI */}
        {activeTab === 'kompetensi' && (
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Capaian Pembelajaran (CP)</label>
              <textarea
                id="form-cp"
                rows={4}
                value={module.capaianPembelajaran}
                onChange={(e) => handleFieldChange('capaianPembelajaran', e.target.value)}
                className="w-full text-xs border border-gray-200 rounded-lg p-2.5 bg-white focus:ring-1 focus:ring-indigo-500 leading-relaxed"
                placeholder="Deskripsi CP teoretis umum..."
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-gray-600">Alur Tujuan Pembelajaran / Tujuan Pembelajaran (TP)</label>
                <button
                  id="add-tp-btn"
                  type="button"
                  onClick={handleAddTP}
                  className="text-[10px] font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
                >
                  + Tambah TP
                </button>
              </div>
              <div className="space-y-2">
                {module.tujuanPembelajaran.map((tp, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <span className="text-xs font-semibold text-gray-400 shrink-0 w-4">#{idx+1}</span>
                    <input
                      id={`form-tp-${idx}`}
                      type="text"
                      value={tp}
                      onChange={(e) => handleTPChange(idx, e.target.value)}
                      className="flex-1 text-xs border border-gray-200 rounded-lg p-2 bg-white"
                      placeholder="Masukkan tujuan pembelajaran operasional..."
                    />
                    <button
                      id={`remove-tp-${idx}`}
                      type="button"
                      onClick={() => handleRemoveTP(idx)}
                      className="p-1.5 text-gray-400 hover:text-red-500 rounded-md cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-gray-600">Pemahaman Bermakna</label>
                <span className="text-[10px] text-gray-400">Relevansi kontekstual jangka panjang</span>
              </div>
              <textarea
                id="form-meaningful"
                rows={2}
                value={module.pemahamanBermakna}
                onChange={(e) => handleFieldChange('pemahamanBermakna', e.target.value)}
                className="w-full text-xs border border-gray-200 rounded-lg p-2.5 bg-white focus:ring-1 focus:ring-indigo-500 leading-relaxed"
              />
              
              {/* Refinement widget for Pemahaman Bermakna */}
              <div className="mt-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 flex items-center space-x-2">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                <input
                  id="refine-meaningful-input"
                  type="text"
                  placeholder="Ketik instruksi perbaikan AI... (misal: buat kalimatnya lebih puitis & berkesan)"
                  value={refineInstructions['pemahamanBermakna'] || ''}
                  onChange={(e) => setRefineInstructions({ ...refineInstructions, pemahamanBermakna: e.target.value })}
                  className="flex-1 text-[11px] border border-gray-200 rounded-md p-1 bg-white focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                />
                <button
                  id="refine-meaningful-btn"
                  type="button"
                  disabled={isRefining['pemahamanBermakna']}
                  onClick={() => handleAIRefineSection('pemahamanBermakna', module.pemahamanBermakna)}
                  className="text-[11px] font-semibold text-white bg-indigo-600 hover:bg-indigo-500 px-3 py-1 rounded-md cursor-pointer disabled:opacity-50"
                >
                  {isRefining['pemahamanBermakna'] ? 'Proses...' : 'Tingkatkan'}
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-gray-600">Pertanyaan Pemantik</label>
                <button
                  id="add-pemantik-btn"
                  type="button"
                  onClick={handleAddPemantik}
                  className="text-[10px] font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
                >
                  + Tambah Pertanyaan
                </button>
              </div>
              <div className="space-y-2">
                {module.pertanyaanPemantik.map((qp, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <span className="text-xs font-semibold text-gray-400 shrink-0 w-4">?</span>
                    <input
                      id={`form-pemantik-${idx}`}
                      type="text"
                      value={qp}
                      onChange={(e) => handlePemantikChange(idx, e.target.value)}
                      className="flex-1 text-xs border border-gray-200 rounded-lg p-2 bg-white"
                      placeholder="Masukkan pertanyaan pemancing diskusi..."
                    />
                    <button
                      id={`remove-pemantik-${idx}`}
                      type="button"
                      onClick={() => handleRemovePemantik(idx)}
                      className="p-1.5 text-gray-400 hover:text-red-500 rounded-md cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: KEGIATAN & ASESMEN */}
        {activeTab === 'kegiatan' && (
          <div className="space-y-6">
            
            {/* Pembagian Langkah Kegiatan */}
            <div className="border-b border-gray-100 pb-4 space-y-4">
              <h3 className="text-sm font-bold text-gray-800">Langkah-langkah Kegiatan Pembelajaran</h3>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">A. Kegiatan Pendahuluan (Opening)</label>
                <textarea
                  id="form-kegiatan-opening"
                  rows={4}
                  value={module.kegiatanPembelajaran.opening}
                  onChange={(e) => handleNestedFieldChange('kegiatanPembelajaran', 'opening', e.target.value)}
                  className="w-full text-xs font-mono border border-gray-200 rounded-lg p-2.5 bg-white focus:ring-1 focus:ring-indigo-500 leading-relaxed"
                />
                <div className="mt-2 bg-gray-50 p-2 rounded-lg border border-gray-100 flex items-center space-x-2">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                  <input
                    id="refine-opening-input"
                    type="text"
                    placeholder="Minta AI kembangkan bagian pendahuluan ini..."
                    value={refineInstructions['kegiatanPembelajaran.opening'] || ''}
                    onChange={(e) => setRefineInstructions({ ...refineInstructions, 'kegiatanPembelajaran.opening': e.target.value })}
                    className="flex-1 text-[11px] border border-gray-200 rounded-md p-1 bg-white"
                  />
                  <button
                    id="refine-opening-btn"
                    type="button"
                    disabled={isRefining['kegiatanPembelajaran.opening']}
                    onClick={() => handleAIRefineSection('kegiatanPembelajaran.opening', module.kegiatanPembelajaran.opening)}
                    className="text-[11px] font-semibold text-white bg-indigo-600 hover:bg-indigo-500 px-3 py-1 rounded-md cursor-pointer disabled:opacity-50"
                  >
                    {isRefining['kegiatanPembelajaran.opening'] ? '...' : 'Revisi'}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">B. Kegiatan Inti (Core Activities)</label>
                <textarea
                  id="form-kegiatan-core"
                  rows={8}
                  value={module.kegiatanPembelajaran.core}
                  onChange={(e) => handleNestedFieldChange('kegiatanPembelajaran', 'core', e.target.value)}
                  className="w-full text-xs font-mono border border-gray-200 rounded-lg p-2.5 bg-white focus:ring-1 focus:ring-indigo-500 leading-relaxed"
                />
                <div className="mt-2 bg-gray-50 p-2 rounded-lg border border-gray-100 flex items-center space-x-2">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                  <input
                    id="refine-core-input"
                    type="text"
                    placeholder="Revisi Kegiatan Inti (contoh: tambahkan diskusi kelompok kecil atau roleplay)"
                    value={refineInstructions['kegiatanPembelajaran.core'] || ''}
                    onChange={(e) => setRefineInstructions({ ...refineInstructions, 'kegiatanPembelajaran.core': e.target.value })}
                    className="flex-1 text-[11px] border border-gray-200 rounded-md p-1 bg-white"
                  />
                  <button
                    id="refine-core-btn"
                    type="button"
                    disabled={isRefining['kegiatanPembelajaran.core']}
                    onClick={() => handleAIRefineSection('kegiatanPembelajaran.core', module.kegiatanPembelajaran.core)}
                    className="text-[11px] font-semibold text-white bg-indigo-600 hover:bg-indigo-500 px-3 py-1 rounded-md cursor-pointer disabled:opacity-50"
                  >
                    {isRefining['kegiatanPembelajaran.core'] ? '...' : 'Revisi'}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">C. Kegiatan Penutup (Closing & Reflection)</label>
                <textarea
                  id="form-kegiatan-closing"
                  rows={4}
                  value={module.kegiatanPembelajaran.closing}
                  onChange={(e) => handleNestedFieldChange('kegiatanPembelajaran', 'closing', e.target.value)}
                  className="w-full text-xs font-mono border border-gray-200 rounded-lg p-2.5 bg-white focus:ring-1 focus:ring-indigo-500 leading-relaxed"
                />
                <div className="mt-2 bg-gray-50 p-2 rounded-lg border border-gray-100 flex items-center space-x-2">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                  <input
                    id="refine-closing-input"
                    type="text"
                    placeholder="Kembangkan langkah penutup..."
                    value={refineInstructions['kegiatanPembelajaran.closing'] || ''}
                    onChange={(e) => setRefineInstructions({ ...refineInstructions, 'kegiatanPembelajaran.closing': e.target.value })}
                    className="flex-1 text-[11px] border border-gray-200 rounded-md p-1 bg-white"
                  />
                  <button
                    id="refine-closing-btn"
                    type="button"
                    disabled={isRefining['kegiatanPembelajaran.closing']}
                    onClick={() => handleAIRefineSection('kegiatanPembelajaran.closing', module.kegiatanPembelajaran.closing)}
                    className="text-[11px] font-semibold text-white bg-indigo-600 hover:bg-indigo-500 px-3 py-1 rounded-md cursor-pointer disabled:opacity-50"
                  >
                    {isRefining['kegiatanPembelajaran.closing'] ? '...' : 'Revisi'}
                  </button>
                </div>
              </div>
            </div>

            {/* Bagian Asesmen */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-800">Metode & Instrumen Asesmen</h3>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">1. Asesmen Diagnostik (Sebelum Belajar)</label>
                <textarea
                  id="form-asesmen-diagnostic"
                  rows={3}
                  value={module.asesmen.diagnostic}
                  onChange={(e) => handleNestedFieldChange('asesmen', 'diagnostic', e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg p-2.5 bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">2. Asesmen Formatif (Selama Proses Belajar)</label>
                <textarea
                  id="form-asesmen-formative"
                  rows={3}
                  value={module.asesmen.formative}
                  onChange={(e) => handleNestedFieldChange('asesmen', 'formative', e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg p-2.5 bg-white"
                />
                <div className="mt-2 bg-gray-50 p-2 rounded-lg border border-gray-100 flex items-center space-x-2">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                  <input
                    id="refine-formative-input"
                    type="text"
                    placeholder="Buatkan rubrik penilaian diskusi kelompok detail..."
                    value={refineInstructions['asesmen.formative'] || ''}
                    onChange={(e) => setRefineInstructions({ ...refineInstructions, 'asesmen.formative': e.target.value })}
                    className="flex-1 text-[11px] border border-gray-200 rounded-md p-1 bg-white"
                  />
                  <button
                    id="refine-formative-btn"
                    type="button"
                    disabled={isRefining['asesmen.formative']}
                    onClick={() => handleAIRefineSection('asesmen.formative', module.asesmen.formative)}
                    className="text-[11px] font-semibold text-white bg-indigo-600 hover:bg-indigo-500 px-3 py-1 rounded-md cursor-pointer disabled:opacity-50"
                  >
                    {isRefining['asesmen.formative'] ? '...' : 'Buat Rubrik'}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">3. Asesmen Sumatif (Akhir Pokok Bahasan)</label>
                <textarea
                  id="form-asesmen-summative"
                  rows={3}
                  value={module.asesmen.summative}
                  onChange={(e) => handleNestedFieldChange('asesmen', 'summative', e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg p-2.5 bg-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: LAMPIRAN */}
        {activeTab === 'lampiran' && (
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-gray-600">Lembar Kerja Peserta Didik (LKPD)</label>
                <span className="text-[10px] text-indigo-600 font-medium">Bisa di-print / dibagikan ke siswa</span>
              </div>
              <textarea
                id="form-lampiran-lkpd"
                rows={10}
                value={module.lampiran.lkpd}
                onChange={(e) => handleNestedFieldChange('lampiran', 'lkpd', e.target.value)}
                className="w-full text-xs font-mono border border-gray-200 rounded-lg p-3 bg-white focus:ring-1 focus:ring-indigo-500 leading-relaxed"
              />
              <div className="mt-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 flex items-center space-x-2">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                <input
                  id="refine-lkpd-input"
                  type="text"
                  placeholder="Instruksi AI (contoh: buat lembar LKPD berisi 5 soal latihan matematika yang asyik)"
                  value={refineInstructions['lampiran.lkpd'] || ''}
                  onChange={(e) => setRefineInstructions({ ...refineInstructions, 'lampiran.lkpd': e.target.value })}
                  className="flex-1 text-[11px] border border-gray-200 rounded-md p-1.5 bg-white focus:ring-1 focus:ring-indigo-500"
                />
                <button
                  id="refine-lkpd-btn"
                  type="button"
                  disabled={isRefining['lampiran.lkpd']}
                  onClick={() => handleAIRefineSection('lampiran.lkpd', module.lampiran.lkpd)}
                  className="text-[11px] font-semibold text-white bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 rounded-md cursor-pointer disabled:opacity-50"
                >
                  {isRefining['lampiran.lkpd'] ? 'Memproses...' : 'Tulis Soal'}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Bahan Bacaan Guru & Peserta Didik</label>
              <textarea
                id="form-lampiran-materials"
                rows={4}
                value={module.lampiran.materials}
                onChange={(e) => handleNestedFieldChange('lampiran', 'materials', e.target.value)}
                className="w-full text-xs border border-gray-200 rounded-lg p-2.5 bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Glosarium</label>
                <textarea
                  id="form-lampiran-glossary"
                  rows={3}
                  value={module.lampiran.glossary}
                  onChange={(e) => handleNestedFieldChange('lampiran', 'glossary', e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg p-2.5 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Daftar Pustaka</label>
                <textarea
                  id="form-lampiran-bibliography"
                  rows={3}
                  value={module.lampiran.bibliography}
                  onChange={(e) => handleNestedFieldChange('lampiran', 'bibliography', e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg p-2.5 bg-white"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
