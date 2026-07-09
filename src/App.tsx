import React, { useState, useEffect } from 'react';
import { 
  Sparkles, FileText, Settings, Play, ArrowUpRight, CheckCircle, 
  BookOpen, HelpCircle, GraduationCap, ChevronRight, Share2, Info, RefreshCw,
  Trash2, LayoutDashboard, Database, FileSpreadsheet, User
} from 'lucide-react';
import { ModulAjar, CurriculumConfig, TeachingTemplate } from './types';
import { CurriculumManager, SUBJECT_PRESETS } from './components/CurriculumManager';
import { TemplateLibrary, PRESET_TEMPLATES } from './components/TemplateLibrary';
import { ModulCreator } from './components/ModulCreator';
import { InteractiveMode } from './components/InteractiveMode';
import { WorkspaceSync } from './components/WorkspaceSync';
import { User as FirebaseUser } from 'firebase/auth';

export default function App() {
  const [activeTab, setActiveTab] = useState<'editor' | 'templates'>('editor');
  const [googleUser, setGoogleUser] = useState<FirebaseUser | null>(null);
  
  // Curriculum configuration state
  const [curriculumConfig, setCurriculumConfig] = useState<CurriculumConfig>({
    phase: 'D',
    grade: '7',
    profilPancasila: ['Bernalar Kritis', 'Mandiri'],
    capaianPembelajaran: SUBJECT_PRESETS['Matematika'].cp,
    tujuanPembelajaranPreset: [...SUBJECT_PRESETS['Matematika'].tp],
    selectedPresetSubject: 'Matematika'
  });

  // Current active teaching module state
  const [activeModule, setActiveModule] = useState<ModulAjar | null>(null);
  
  // Local history of saved modules
  const [savedModules, setSavedModules] = useState<ModulAjar[]>([]);

  // Is teaching/interactive presenter mode active
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Load saved modules from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('modul_ajar_saved');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSavedModules(parsed);
          setActiveModule(parsed[0]);
        }
      }
    } catch (e) {
      console.error('Failed to load local saved modules', e);
    }
  }, []);

  // Save module helper
  const handleSaveModule = (updatedModule: ModulAjar) => {
    setActiveModule(updatedModule);
    setSavedModules(prev => {
      const idx = prev.findIndex(m => m.id === updatedModule.id);
      let nextList = [...prev];
      if (idx >= 0) {
        nextList[idx] = updatedModule;
      } else {
        nextList.unshift(updatedModule);
      }
      localStorage.setItem('modul_ajar_saved', JSON.stringify(nextList));
      return nextList;
    });
  };

  const handleDeleteModule = (id: string) => {
    const confirmed = window.confirm('Apakah Anda yakin ingin menghapus modul ajar ini dari riwayat lokal?');
    if (!confirmed) return;

    setSavedModules(prev => {
      const nextList = prev.filter(m => m.id !== id);
      localStorage.setItem('modul_ajar_saved', JSON.stringify(nextList));
      if (activeModule?.id === id) {
        setActiveModule(nextList.length > 0 ? nextList[0] : null);
      }
      return nextList;
    });
  };

  const handleSelectModule = (selected: ModulAjar) => {
    setActiveModule(selected);
  };

  // When teacher clicks a template from the library
  const handleSelectTemplate = (template: TeachingTemplate) => {
    // Generate a fresh module based on the template's placeholder structure
    const newModule: ModulAjar = {
      id: 'template_' + template.id + '_' + Date.now(),
      title: `${template.name} - ${curriculumConfig.selectedPresetSubject || 'Topik Baru'}`,
      subject: curriculumConfig.selectedPresetSubject || 'Umum',
      grade: curriculumConfig.grade,
      phase: curriculumConfig.phase,
      school: '[Nama Sekolah]',
      year: '2026',
      timeAllocation: template.timeAllocationDefault,
      curriculumType: 'Kurikulum Merdeka',
      profilPancasila: [...curriculumConfig.profilPancasila],
      targetStudents: template.placeholderStructure.targetStudents || 'Reguler / Tipikal',
      learningModel: template.learningModel,
      capaianPembelajaran: curriculumConfig.capaianPembelajaran,
      tujuanPembelajaran: [...curriculumConfig.tujuanPembelajaranPreset],
      pemahamanBermakna: template.placeholderStructure.pemahamanBermakna || '',
      pertanyaanPemantik: template.placeholderStructure.pertanyaanPemantik || [],
      kegiatanPembelajaran: {
        opening: template.placeholderStructure.kegiatanPembelajaran?.opening || '',
        core: template.placeholderStructure.kegiatanPembelajaran?.core || '',
        closing: template.placeholderStructure.kegiatanPembelajaran?.closing || ''
      },
      asesmen: {
        diagnostic: template.placeholderStructure.asesmen?.diagnostic || '',
        formative: template.placeholderStructure.asesmen?.formative || '',
        summative: template.placeholderStructure.asesmen?.summative || ''
      },
      lampiran: {
        lkpd: template.placeholderStructure.lampiran?.lkpd || '',
        materials: template.placeholderStructure.lampiran?.materials || '',
        glossary: template.placeholderStructure.lampiran?.glossary || '',
        bibliography: template.placeholderStructure.lampiran?.bibliography || ''
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setActiveModule(newModule);
    handleSaveModule(newModule);
    setActiveTab('editor'); // automatically jump to the editor tab
    alert(`Kerangka "${template.name}" berhasil diterapkan ke form editor!`);
  };

  // Sync curriculum changes to current module if it exists
  const handleCurriculumConfigChange = (newConfig: CurriculumConfig) => {
    setCurriculumConfig(newConfig);
    if (activeModule) {
      const updated: ModulAjar = {
        ...activeModule,
        grade: newConfig.grade,
        phase: newConfig.phase,
        subject: newConfig.selectedPresetSubject || activeModule.subject,
        capaianPembelajaran: newConfig.capaianPembelajaran,
        profilPancasila: [...newConfig.profilPancasila],
        tujuanPembelajaran: newConfig.tujuanPembelajaranPreset.length > 0 
          ? [...newConfig.tujuanPembelajaranPreset] 
          : activeModule.tujuanPembelajaran,
        updatedAt: new Date().toISOString()
      };
      setActiveModule(updated);
      
      // Save instantly to persist changes
      setSavedModules(prev => {
        const idx = prev.findIndex(m => m.id === updated.id);
        if (idx >= 0) {
          const nextList = [...prev];
          nextList[idx] = updated;
          localStorage.setItem('modul_ajar_saved', JSON.stringify(nextList));
          return nextList;
        }
        return prev;
      });
    }
  };

  // Fullscreen Presentation View Trigger
  if (isPlaying && activeModule) {
    return (
      <InteractiveMode 
        module={activeModule} 
        onExit={() => setIsPlaying(false)} 
      />
    );
  }

  return (
    <div id="app-root" className="flex h-screen w-screen overflow-hidden bg-slate-50 font-sans antialiased">
      
      {/* Sidebar - Professional Polish Style */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-full shrink-0 text-slate-300 hidden md:flex">
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-800">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white shadow-sm shadow-blue-500/20">
            <GraduationCap className="w-4 h-4 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-black text-white tracking-tight">EduModul</span>
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Kurikulum Merdeka</span>
            <span className="text-[8px] text-blue-400 font-semibold tracking-wide">Karya: YOHAN NUNUMETE S.Pd</span>
          </div>
        </div>

        {/* Sidebar Nav Content */}
        <div className="flex-1 px-4 py-6 overflow-y-auto space-y-6">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider block mb-2 px-2">Aktivitas Utama</span>
            
            <button
              id="sidebar-editor-btn"
              type="button"
              onClick={() => setActiveTab('editor')}
              className={`flex items-center gap-3 w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'editor'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/15'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Form Pembuat Modul</span>
            </button>

            <button
              id="sidebar-templates-btn"
              type="button"
              onClick={() => setActiveTab('templates')}
              className={`flex items-center gap-3 w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'templates'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/15'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>Template Siap Pakai</span>
            </button>
          </div>

          {/* Draft History */}
          <div className="border-t border-slate-800/60 pt-5 space-y-2">
            <div className="flex items-center justify-between px-2 mb-1">
              <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider block">Draft Saya ({savedModules.length})</span>
              {savedModules.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('Mulai draf modul baru yang bersih?')) {
                      setActiveModule(null);
                      setActiveTab('editor');
                    }
                  }}
                  className="text-[9px] text-blue-400 hover:text-blue-300 font-bold uppercase cursor-pointer"
                >
                  + Baru
                </button>
              )}
            </div>
            
            {savedModules.length === 0 ? (
              <p className="text-[10px] text-slate-500 italic px-2">Belum ada modul tersimpan.</p>
            ) : (
              <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
                {savedModules.map(m => {
                  const isSelected = activeModule?.id === m.id;
                  return (
                    <div 
                      key={m.id} 
                      className={`group flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-all ${
                        isSelected
                          ? 'bg-slate-800 text-blue-400 font-semibold'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectModule(m)}
                        className="truncate text-left flex-1 cursor-pointer pr-1"
                        title={m.title}
                      >
                        {m.title}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteModule(m.id)}
                        className="opacity-0 group-hover:opacity-100 p-0.5 text-slate-500 hover:text-red-400 rounded-md transition-all ml-1.5 cursor-pointer shrink-0"
                        title="Hapus"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Capacity bar bottom of sidebar */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/20 shrink-0">
          <div className="p-3 bg-slate-800/40 border border-slate-800/60 rounded-xl">
            <p className="text-[10px] text-slate-400 uppercase font-extrabold mb-1 tracking-wider">Kapasitas Draft</p>
            <div className="w-full bg-slate-700 h-1.5 rounded-full mb-2 overflow-hidden">
              <div 
                className="bg-blue-500 h-1.5 rounded-full transition-all duration-300" 
                style={{ width: `${Math.min(100, (savedModules.length / 20) * 100)}%` }}
              ></div>
            </div>
            <p className="text-[10px] text-slate-300 font-semibold">{savedModules.length} / 20 Modul Aktif</p>
          </div>
        </div>
      </aside>

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-slate-400 hidden sm:inline">EduModul Workspace</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0 hidden sm:inline" />
            <span className="font-bold text-slate-800 truncate max-w-[200px] sm:max-w-none">
              {curriculumConfig.selectedPresetSubject || 'Umum'} (Fase {curriculumConfig.phase} - Kelas {curriculumConfig.grade})
            </span>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {googleUser && (
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200/80 px-2.5 py-1 rounded-full text-[10px] font-bold text-slate-600 shadow-2xs">
                {googleUser.photoURL ? (
                  <img src={googleUser.photoURL} alt="User" className="w-4.5 h-4.5 rounded-full" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-4.5 h-4.5 rounded-full bg-indigo-200 text-indigo-700 flex items-center justify-center font-extrabold text-[8px]">
                    U
                  </div>
                )}
                <span className="max-w-[100px] truncate">{googleUser.displayName || 'Google User'}</span>
              </div>
            )}

            {/* Mobile indicator or active presentation toggle */}
            {activeModule && (
              <button
                id="present-top-btn"
                type="button"
                onClick={() => setIsPlaying(true)}
                className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white rounded-lg text-xs font-bold transition-all shadow-sm shadow-blue-600/10 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>Mode Mengajar Aktif</span>
              </button>
            )}
          </div>
        </header>

        {/* Content Area - Scrollable */}
        <div className="flex-1 p-6 overflow-y-auto bg-slate-50/50">
          
          {/* Dashboard Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs flex flex-col justify-between">
              <div>
                <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Kurikulum Aktif</h3>
                <p className="text-lg font-black text-slate-800">Fase {curriculumConfig.phase} - Kelas {curriculumConfig.grade}</p>
              </div>
              <div className="mt-3.5 flex items-center gap-1.5">
                <span className="text-[10px] font-bold px-2 py-0.5 bg-green-50 border border-green-200 text-green-700 rounded-full">
                  {curriculumConfig.selectedPresetSubject || 'Mata Pelajaran'}
                </span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs flex flex-col justify-between">
              <div>
                <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Total Draft Modul</h3>
                <p className="text-lg font-black text-slate-800">{String(savedModules.length).padStart(2, '0')}</p>
              </div>
              <p className="text-[10px] text-slate-400 mt-3.5">
                {savedModules.length > 0 ? 'Tersimpan otomatis secara lokal' : 'Mulai menyusun draf baru'}
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs flex flex-col justify-between">
              <div>
                <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Integrasi Workspace</h3>
                <p className="text-lg font-black text-slate-800">
                  {googleUser ? 'Terhubung' : 'Offline'}
                </p>
              </div>
              <div className="mt-3.5 flex items-center gap-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${googleUser ? 'bg-green-500 animate-pulse' : 'bg-slate-300'}`} />
                <span className="text-[10px] text-slate-500 font-semibold">
                  {googleUser ? 'Drive & Sheets Sinkron' : 'Berjalan mandiri'}
                </span>
              </div>
            </div>
          </div>

          {/* Primary Layout Grid */}
          <div id="app-main-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* LEFT COLUMN: CURRICULUM CONFIGURATOR & SYNC PANEL (lg:col-span-4) */}
            <div id="left-column" className="lg:col-span-4 space-y-6 col-span-1">
              
              {/* Workspace Sync */}
              {activeModule && (
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
                  <h3 className="text-xs font-black text-slate-700 uppercase tracking-wider mb-3">Integrasi Cloud & Workspace</h3>
                  <WorkspaceSync module={activeModule} onLoggedStateChange={setGoogleUser} />
                </div>
              )}

              {/* Curriculum Config */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
                <CurriculumManager 
                  config={curriculumConfig} 
                  onChangeConfig={handleCurriculumConfigChange} 
                />
              </div>

              {/* FAQ / Guide */}
              <div className="bg-linear-to-br from-indigo-50/40 to-slate-50 border border-indigo-100 rounded-xl p-4 text-[11px] leading-relaxed text-slate-600 space-y-2">
                <div className="flex items-center space-x-1.5 text-indigo-700 font-bold">
                  <Info className="w-3.5 h-3.5 shrink-0" />
                  <span>Petunjuk Kerja Workspace:</span>
                </div>
                <ol className="list-decimal pl-4 space-y-1.5 font-medium text-slate-500">
                  <li>Sesuaikan <strong className="text-slate-700">Fase, Kelas, dan Mapel</strong> di panel kurikulum.</li>
                  <li>Terapkan layout terstruktur dari tab <strong className="text-slate-700">Template Siap Pakai</strong>.</li>
                  <li>Gunakan <strong className="text-slate-700">AI Modul Ajar Assistant</strong> untuk melengkapi bab materi secara otomatis dengan Gemini.</li>
                  <li>Edit dan kembangkan konten di tab rincian form.</li>
                  <li>Simpan berkas hasil karya ke Google Drive, Google Sheets, atau luncurkan proyektor kelas lewat <strong className="text-indigo-600">Mode Mengajar Aktif</strong>!</li>
                </ol>
              </div>
            </div>

            {/* RIGHT COLUMN: EDITOR & TEMPLATE TABS (lg:col-span-8) */}
            <div id="right-column" className="lg:col-span-8 space-y-6 col-span-1">
              
              {/* Tabs Container (Visible on Mobile) */}
              <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-2xs max-w-xs md:hidden">
                <button
                  id="tab-editor-btn"
                  type="button"
                  onClick={() => setActiveTab('editor')}
                  className={`flex-1 text-center py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'editor'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  Form Pembuat Modul
                </button>
                <button
                  id="tab-templates-btn"
                  type="button"
                  onClick={() => setActiveTab('templates')}
                  className={`flex-1 text-center py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'templates'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  Template Siap Pakai
                </button>
              </div>

              {/* Tab content */}
              {activeTab === 'editor' ? (
                <ModulCreator
                  curriculumConfig={curriculumConfig}
                  subjectPreset={curriculumConfig.selectedPresetSubject || 'Matematika'}
                  activeModule={activeModule}
                  onSaveModule={handleSaveModule}
                  onSelectModule={handleSelectModule}
                  savedModules={savedModules}
                  onDeleteModule={handleDeleteModule}
                />
              ) : (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
                  <TemplateLibrary
                    onSelectTemplate={handleSelectTemplate}
                    activeTemplateId={activeModule?.learningModel === 'Differentiated Learning' ? 'diferensiasi' : 
                                      activeModule?.learningModel === 'Inquiry-Based Learning' ? 'inquiry' : 
                                      activeModule?.learningModel === 'Project-Based Learning (PjBL)' ? 'pjbl' : 'sederhana'}
                  />
                </div>
              )}

            </div>
          </div>

        </div>

        {/* Footer */}
        <footer className="h-10 bg-white border-t border-slate-200 text-center flex items-center justify-center text-[10px] text-slate-400 font-bold shrink-0 gap-1 sm:gap-2">
          <span>&copy; 2026 EduModul Workspace</span>
          <span className="text-slate-300">✦</span>
          <span className="text-slate-500">Pencipta: <strong className="text-blue-600 font-extrabold">YOHAN NUNUMETE S.Pd</strong></span>
          <span className="text-slate-300">✦</span>
          <span>Didukung Google Gemini AI</span>
        </footer>
      </div>

    </div>
  );
}
