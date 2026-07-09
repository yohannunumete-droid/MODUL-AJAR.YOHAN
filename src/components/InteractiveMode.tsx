import React, { useState, useEffect } from 'react';
import { 
  Tv, Play, Pause, RotateCcw, UserCheck, AlertCircle, ArrowLeft, ArrowRight, CheckCircle, 
  Sparkles, HelpCircle, List, Award, Volume2, Timer, FileText
} from 'lucide-react';
import { ModulAjar } from '../types';

interface InteractiveModeProps {
  module: ModulAjar;
  onExit: () => void;
}

export const InteractiveMode: React.FC<InteractiveModeProps> = ({
  module,
  onExit
}) => {
  const [activeSlide, setActiveSlide] = useState<number>(0);
  
  // Timer State
  const [timeLeft, setTimeLeft] = useState<number>(600); // 10 minutes default
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [timerDuration, setTimerDuration] = useState<number>(600);

  // Student Picker State
  const [students, setStudents] = useState<string>(
    'Aditya, Bella, Candra, Dania, Elang, Farida, Guntur, Hani, Indra, Julia, Kevin, Lestari, Malik, Nova, Okta, Putri, Rama, Shinta, Taufik, Vira'
  );
  const [pickedStudent, setPickedStudent] = useState<string | null>(null);
  const [isPicking, setIsPicking] = useState<boolean>(false);
  const [shuffledName, setShuffledName] = useState<string>('');

  // Timer Effect
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsTimerRunning(false);
      // Play a soft beep in browser (safe synthesis)
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(440, audioCtx.currentTime); // A4
        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.5);
      } catch (e) {
        console.log('Audio Context not allowed yet');
      }
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft]);

  // Format Timer
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const setTimerMinutes = (mins: number) => {
    setIsTimerRunning(false);
    setTimeLeft(mins * 60);
    setTimerDuration(mins * 60);
  };

  // Student Picker Shuffle Animation
  const startPickStudent = () => {
    if (isPicking) return;
    setIsPicking(true);
    setPickedStudent(null);
    
    const nameList = students.split(',').map(n => n.trim()).filter(n => n.length > 0);
    if (nameList.length === 0) {
      alert('Masukkan nama siswa terlebih dahulu.');
      setIsPicking(false);
      return;
    }

    let iterations = 0;
    const maxIterations = 20;
    const interval = setInterval(() => {
      const tempIdx = Math.floor(Math.random() * nameList.length);
      setShuffledName(nameList[tempIdx]);
      iterations++;

      if (iterations >= maxIterations) {
        clearInterval(interval);
        const finalIdx = Math.floor(Math.random() * nameList.length);
        const finalName = nameList[finalIdx];
        setPickedStudent(finalName);
        setIsPicking(false);
      }
    }, 100);
  };

  // Interactive slide deck pages
  const slides = [
    {
      title: 'Judul Pelajaran & Tujuan',
      subtitle: module.title,
      type: 'info',
      content: (
        <div className="space-y-6 text-center max-w-2xl mx-auto py-8">
          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100 uppercase tracking-widest">
            Fase {module.phase} - Kelas {module.grade}
          </span>
          <h2 className="text-4xl font-extrabold text-slate-800 leading-tight">
            {module.title}
          </h2>
          <p className="text-sm font-semibold text-gray-500 italic">
            Penyusun: <span className="text-indigo-600 font-bold">{module.compiler || 'YOHAN NUNUMETE S.Pd'}</span> | Mata Pelajaran: {module.subject} | Model: {module.learningModel}
          </p>

          <div className="bg-slate-50 border border-gray-100 rounded-2xl p-5 text-left mt-8 space-y-3 shadow-xs">
            <h3 className="text-sm font-bold text-gray-700 flex items-center gap-1.5 border-b border-gray-200 pb-1.5">
              <CheckCircle className="w-4 h-4 text-indigo-600" /> Target Pembelajaran Kita Hari Ini:
            </h3>
            <ul className="list-decimal pl-5 space-y-2 text-xs font-medium text-gray-600 leading-relaxed">
              {module.tujuanPembelajaran.map((tp, idx) => (
                <li key={idx}>{tp}</li>
              ))}
            </ul>
          </div>
        </div>
      )
    },
    {
      title: 'Pertanyaan Pemantik',
      subtitle: 'Mari Berpikir & Berdiskusi',
      type: 'pemantik',
      content: (
        <div className="space-y-6 max-w-3xl mx-auto py-4">
          <div className="text-center">
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 uppercase tracking-widest">
              Apersepsi Awal
            </span>
            <h2 className="text-2xl font-bold text-slate-800 mt-2">Diskusikan Bersama Teman Sebangku:</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 mt-6">
            {module.pertanyaanPemantik.map((qp, idx) => (
              <div 
                key={idx} 
                className="flex items-start space-x-3 bg-linear-to-r from-emerald-50/50 to-white border border-emerald-100 rounded-xl p-5 shadow-xs"
              >
                <div className="bg-emerald-500 text-white font-bold rounded-lg w-7 h-7 flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  {idx + 1}
                </div>
                <p className="text-sm font-semibold text-gray-700 leading-relaxed pt-0.5">
                  {qp}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-gray-200 text-xs text-gray-600 leading-relaxed flex items-start space-x-2">
            <Sparkles className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-800">Pemahaman Bermakna:</strong> {module.pemahamanBermakna}
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Langkah Kegiatan Belajar',
      subtitle: 'Ikuti Langkah Pembelajaran Berikut',
      type: 'kegiatan',
      content: (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 py-2">
          {/* Pendahuluan Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs flex flex-col">
            <div className="border-b border-gray-100 pb-2 mb-3">
              <span className="text-[10px] font-bold text-gray-500 uppercase">Tahap 1</span>
              <h3 className="text-xs font-bold text-indigo-700">Pendahuluan (Opening)</h3>
            </div>
            <p className="text-[11px] text-gray-600 whitespace-pre-line leading-relaxed font-mono bg-gray-50/80 p-3 rounded-lg border border-gray-50 flex-1">
              {module.kegiatanPembelajaran.opening}
            </p>
          </div>

          {/* Inti Card */}
          <div className="bg-white border-2 border-indigo-200 rounded-xl p-4 shadow-sm flex flex-col scale-[1.02] relative">
            <span className="absolute -top-2.5 right-4 bg-indigo-600 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full">
              FOKUS UTAMA
            </span>
            <div className="border-b border-indigo-50 pb-2 mb-3">
              <span className="text-[10px] font-bold text-indigo-600 uppercase">Tahap 2</span>
              <h3 className="text-xs font-bold text-indigo-900">Kegiatan Inti (Core Lesson)</h3>
            </div>
            <p className="text-[11px] text-gray-700 whitespace-pre-line leading-relaxed font-mono bg-indigo-50/20 p-3 rounded-lg border border-indigo-50/30 flex-1">
              {module.kegiatanPembelajaran.core}
            </p>
          </div>

          {/* Penutup Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs flex flex-col">
            <div className="border-b border-gray-100 pb-2 mb-3">
              <span className="text-[10px] font-bold text-gray-500 uppercase">Tahap 3</span>
              <h3 className="text-xs font-bold text-indigo-700">Penutup (Closing)</h3>
            </div>
            <p className="text-[11px] text-gray-600 whitespace-pre-line leading-relaxed font-mono bg-gray-50/80 p-3 rounded-lg border border-gray-50 flex-1">
              {module.kegiatanPembelajaran.closing}
            </p>
          </div>
        </div>
      )
    },
    {
      title: 'Lembar LKPD Siswa',
      subtitle: 'Tugas & Tantangan Diskusi',
      type: 'lkpd',
      content: (
        <div className="space-y-4 py-2">
          <div className="bg-slate-800 text-white p-3 rounded-xl flex items-center justify-between shadow-xs">
            <div className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-indigo-300" />
              <div>
                <h3 className="text-xs font-bold">Lembar Kerja Peserta Didik (LKPD)</h3>
                <p className="text-[10px] text-slate-300">Tampilkan halaman ini di layar proyektor kelas agar siswa dapat menyalin tantangan.</p>
              </div>
            </div>
          </div>

          <div className="bg-amber-50/30 border border-amber-200/55 rounded-xl p-5 font-mono text-xs text-slate-700 leading-relaxed whitespace-pre-line shadow-xs max-h-96 overflow-y-auto">
            {module.lampiran.lkpd}
          </div>
        </div>
      )
    },
    {
      title: 'Asesmen & Refleksi Kelas',
      subtitle: 'Tiket Keluar (Exit Ticket) Akhir Pembelajaran',
      type: 'refleksi',
      content: (
        <div className="space-y-6 max-w-2xl mx-auto py-4">
          <div className="text-center">
            <span className="text-xs font-bold text-purple-600 bg-purple-50 px-3 py-1 rounded-full border border-purple-100 uppercase tracking-widest">
              Exit Ticket Reflektif
            </span>
            <h2 className="text-2xl font-bold text-slate-800 mt-2">Sebelum Kelas Berakhir, Tuliskan Jawaban:</h2>
          </div>

          <div className="grid grid-cols-1 gap-3.5 mt-4">
            {[
              'Satu konsep baru terpenting apa yang baru saja Anda pahami hari ini?',
              'Tuliskan satu pertanyaan kritis yang masih membuat Anda penasaran terkait materi tadi.',
              'Bagaimana Anda akan menerapkan ilmu yang didapat hari ini dalam kehidupan sehari-hari?'
            ].map((q, idx) => (
              <div key={idx} className="bg-purple-50/30 border border-purple-100 rounded-xl p-4 flex items-start space-x-3 shadow-xs">
                <span className="font-bold text-purple-700 bg-purple-100 rounded-full w-6 h-6 flex items-center justify-center text-xs shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <p className="text-xs font-bold text-gray-700 leading-relaxed pt-0.5">
                  {q}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center pt-3">
            <p className="text-[10px] text-gray-400">Silakan tuliskan jawaban Anda di selembar kertas / jurnal refleksi sebelum meninggalkan kelas.</p>
          </div>
        </div>
      )
    }
  ];

  return (
    <div id="interactive-mode-root" className="fixed inset-0 z-50 bg-slate-100 flex flex-col overflow-hidden">
      
      {/* Active Presenter Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-3">
          <button
            id="exit-presentation-btn"
            type="button"
            onClick={onExit}
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 hover:text-gray-900 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <span className="text-[10px] font-bold text-indigo-600 uppercase flex items-center gap-1">
              <Tv className="w-3.5 h-3.5" /> Mode Mengajar Interaktif (Projector-Ready)
            </span>
            <h1 className="text-sm font-extrabold text-gray-800 line-clamp-1">{module.title}</h1>
          </div>
        </div>

        {/* Dynamic Classroom Timer Toolbar */}
        <div className="flex items-center space-x-3 bg-gray-50 border border-gray-200 p-1.5 rounded-xl">
          <div className="flex items-center space-x-1 pl-1.5">
            <Timer className="w-4 h-4 text-gray-500" />
            <span id="timer-display" className={`text-sm font-mono font-bold ${timeLeft < 60 ? 'text-red-600 animate-pulse' : 'text-gray-700'}`}>
              {formatTime(timeLeft)}
            </span>
          </div>

          <div className="flex space-x-1">
            <button
              id="timer-play-btn"
              type="button"
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="p-1.5 hover:bg-gray-200 rounded-md text-gray-700 cursor-pointer"
              title={isTimerRunning ? 'Pause' : 'Start'}
            >
              {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              id="timer-reset-btn"
              type="button"
              onClick={() => { setIsTimerRunning(false); setTimeLeft(timerDuration); }}
              className="p-1.5 hover:bg-gray-200 rounded-md text-gray-500 cursor-pointer"
              title="Reset"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex space-x-1 border-l border-gray-200 pl-1.5">
            {[5, 10, 15, 20].map((m) => (
              <button
                key={m}
                id={`timer-preset-${m}`}
                type="button"
                onClick={() => setTimerMinutes(m)}
                className={`px-1.5 py-0.5 text-[10px] font-bold rounded-sm ${
                  timerDuration === m * 60 ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:bg-gray-200'
                }`}
              >
                {m}m
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Container splits Slide & Widget bar */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* LEFT: SLIDE CANVAS */}
        <div className="flex-1 flex flex-col p-6 overflow-y-auto justify-center bg-radial from-white to-slate-50/50">
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-md max-w-4xl mx-auto w-full min-h-[420px] flex flex-col justify-between">
            <div className="flex justify-between items-center text-xs text-gray-400 border-b border-gray-100 pb-3 mb-4">
              <span>Bagian: <strong>{slides[activeSlide].title}</strong></span>
              <span>{activeSlide + 1} dari {slides.length}</span>
            </div>

            <div className="flex-1 flex flex-col justify-center">
              {slides[activeSlide].content}
            </div>

            {/* Slide Navigation */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-100 mt-6 shrink-0">
              <button
                id="prev-slide-btn"
                type="button"
                disabled={activeSlide === 0}
                onClick={() => setActiveSlide(prev => Math.max(0, prev - 1))}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold hover:bg-gray-50 disabled:opacity-30 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> <span>Kembali</span>
              </button>

              <div className="flex space-x-1">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    id={`dot-slide-${idx}`}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      idx === activeSlide ? 'bg-indigo-600 w-4' : 'bg-gray-200 hover:bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              <button
                id="next-slide-btn"
                type="button"
                disabled={activeSlide === slides.length - 1}
                onClick={() => setActiveSlide(prev => Math.min(slides.length - 1, prev + 1))}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold disabled:opacity-30 cursor-pointer"
              >
                <span>Lanjut</span> <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: LIVE CLASSROOM WIDGETS (Sidebar) */}
        <div className="w-80 border-l border-gray-200 bg-white p-4 flex flex-col overflow-y-auto gap-4 shrink-0">
          
          {/* Student Picker Widget */}
          <div className="bg-gray-50/80 rounded-xl p-4 border border-gray-200 space-y-3">
            <h3 className="text-xs font-extrabold text-gray-700 flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-emerald-600" /> Pengacak Nama Siswa
            </h3>
            <p className="text-[10px] text-gray-500">Gunakan widget ini untuk memanggil siswa secara acak agar menjawab pertanyaan pemantik atau berdiskusi.</p>

            <textarea
              id="student-picker-input"
              rows={2}
              value={students}
              onChange={(e) => setStudents(e.target.value)}
              className="w-full text-[10px] font-semibold border border-gray-200 rounded-lg p-2 bg-white leading-normal"
              placeholder="Pisahkan nama siswa dengan koma..."
            />

            <button
              id="spin-student-btn"
              type="button"
              disabled={isPicking}
              onClick={startPickStudent}
              className="w-full flex items-center justify-center space-x-1.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-all disabled:opacity-50 cursor-pointer shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isPicking ? 'Memutar Roda...' : 'Pilih Nama Acak'}</span>
            </button>

            {/* Display Picker Result */}
            {(isPicking || pickedStudent) && (
              <div className="bg-white border border-emerald-100 rounded-lg p-3 text-center shadow-xs animate-fade-in">
                {isPicking ? (
                  <span className="text-xs font-mono font-bold text-gray-400">
                    Shuffling: <strong className="text-emerald-600">{shuffledName}</strong>
                  </span>
                ) : (
                  <div>
                    <span className="text-[9px] font-extrabold text-gray-400 block uppercase tracking-wider">Siswa Terpilih</span>
                    <h4 className="text-base font-extrabold text-emerald-700 animate-bounce">{pickedStudent}</h4>
                    <span className="text-[9px] text-gray-400">Silakan berikan jawabanmu!</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Quick Classroom Rules */}
          <div className="bg-gray-50/50 rounded-xl p-4 border border-gray-100 space-y-2">
            <h3 className="text-xs font-extrabold text-gray-700 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-purple-600" /> Tips Mengajar Interaktif
            </h3>
            <ul className="text-[10px] text-gray-500 space-y-1.5 leading-normal">
              <li>• Mulailah dengan menunjukkan slide 2 (Pertanyaan Pemantik) selama 3-5 menit.</li>
              <li>• Bagi murid menjadi kelompok berpasangan untuk melatih gotong royong dan bernalar kritis.</li>
              <li>• Gunakan Timer 20 menit saat murid melakukan eksperimen atau pengerjaan LKPD.</li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};
