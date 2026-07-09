export interface ModulAjar {
  id: string;
  title: string;
  subject: string;
  grade: string;
  phase: string;
  school: string;
  compiler?: string;
  year: string;
  timeAllocation: string;
  curriculumType: 'Kurikulum Merdeka' | 'Kurikulum KTSP' | 'K-13' | 'Custom';
  profilPancasila: string[];
  targetStudents: string;
  learningModel: string; // e.g., Project-Based Learning, Discovery Learning, Diferensiasi
  capaianPembelajaran: string;
  tujuanPembelajaran: string[];
  pemahamanBermakna: string;
  pertanyaanPemantik: string[];
  kegiatanPembelajaran: {
    opening: string;
    core: string;
    closing: string;
  };
  asesmen: {
    diagnostic: string;
    formative: string;
    summative: string;
  };
  lampiran: {
    lkpd: string; // Lembar Kerja Peserta Didik
    materials: string; // Bahan bacaan guru & peserta didik
    glossary: string;
    bibliography: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CurriculumConfig {
  phase: string;
  grade: string;
  profilPancasila: string[];
  capaianPembelajaran: string;
  tujuanPembelajaranPreset: string[];
  selectedPresetSubject?: string;
}

export interface TeachingTemplate {
  id: string;
  name: string;
  description: string;
  pedagogicalFramework: string;
  learningModel: string;
  timeAllocationDefault: string;
  placeholderStructure: Partial<ModulAjar>;
}
