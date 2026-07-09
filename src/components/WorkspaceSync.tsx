import React, { useState, useEffect } from 'react';
import { 
  FileSpreadsheet, HardDrive, LogIn, LogOut, Check, AlertTriangle, 
  User, RefreshCw, Sparkles, FolderOpen, ArrowUpRight
} from 'lucide-react';
import { ModulAjar } from '../types';
import { initAuth, googleSignIn, logout, getAccessToken } from '../lib/firebase';
import { User as FirebaseUser } from 'firebase/auth';

interface WorkspaceSyncProps {
  module: ModulAjar;
  onLoggedStateChange?: (user: FirebaseUser | null) => void;
}

export const WorkspaceSync: React.FC<WorkspaceSyncProps> = ({
  module,
  onLoggedStateChange
}) => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [needsAuth, setNeedsAuth] = useState<boolean>(true);
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);
  const [syncStatus, setSyncStatus] = useState<{
    type: 'sheets' | 'drive' | null;
    status: 'idle' | 'syncing' | 'success' | 'error';
    message?: string;
    fileUrl?: string;
  }>({ type: null, status: 'idle' });

  useEffect(() => {
    // Listen to Firebase auth states
    const unsubscribe = initAuth(
      (currentUser, cachedToken) => {
        setUser(currentUser);
        setToken(cachedToken);
        setNeedsAuth(false);
        if (onLoggedStateChange) onLoggedStateChange(currentUser);
      },
      () => {
        setUser(null);
        setToken(null);
        setNeedsAuth(true);
        if (onLoggedStateChange) onLoggedStateChange(null);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setToken(result.accessToken);
        setUser(result.user);
        setNeedsAuth(false);
        if (onLoggedStateChange) onLoggedStateChange(result.user);
      }
    } catch (err) {
      console.error('Login failed:', err);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    const confirmed = window.confirm('Apakah Anda yakin ingin keluar dari akun Google Anda?');
    if (!confirmed) return;
    
    await logout();
    setUser(null);
    setToken(null);
    setNeedsAuth(true);
    if (onLoggedStateChange) onLoggedStateChange(null);
  };

  // 1. Export to Google Sheets
  const saveToGoogleSheets = async () => {
    const confirmed = window.confirm(
      `Apakah Anda memberikan izin kepada aplikasi untuk membuat Spreadsheet baru berjudul "Modul Ajar - ${module.title}" di Google Sheets Anda?`
    );
    if (!confirmed) return;

    setSyncStatus({ type: 'sheets', status: 'syncing', message: 'Membuat Spreadsheet baru...' });
    
    try {
      const accessToken = token || await getAccessToken();
      if (!accessToken) {
        throw new Error('Token akses Google tidak tersedia. Silakan masuk kembali.');
      }

      // Step A: Create Spreadsheet
      const createRes = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          properties: {
            title: `Modul Ajar - ${module.title}`
          }
        })
      });

      if (!createRes.ok) {
        throw new Error('Gagal membuat file spreadsheet baru di Google Sheets.');
      }

      const spreadsheet = await createRes.json();
      const spreadsheetId = spreadsheet.spreadsheetId;
      const sheetUrl = spreadsheet.spreadsheetUrl;

      // Step B: Prepare data arrays
      const rows = [
        ['MODUL AJAR INTERAKTIF (KURIKULUM MERDEKA)', ''],
        ['Generated via Modul Ajar Interaktif Web Assistant', ''],
        ['', ''],
        ['A. INFORMASI UMUM', ''],
        ['Judul Modul', module.title],
        ['Penyusun / Guru', module.compiler || 'YOHAN NUNUMETE S.Pd'],
        ['Mata Pelajaran', module.subject],
        ['Instansi / Sekolah', module.school],
        ['Tahun Pelajaran', module.year],
        ['Kelas / Fase', `Kelas ${module.grade} (Fase ${module.phase})`],
        ['Alokasi Waktu', module.timeAllocation],
        ['Target Peserta Didik', module.targetStudents],
        ['Model Pembelajaran', module.learningModel],
        ['', ''],
        ['B. KOMPETENSI INTI', ''],
        ['Capaian Pembelajaran (CP)', module.capaianPembelajaran],
        ['Tujuan Pembelajaran (TP)', module.tujuanPembelajaran.join('\n')],
        ['Profil Pelajar Pancasila', module.profilPancasila.join(', ')],
        ['Pemahaman Bermakna', module.pemahamanBermakna],
        ['Pertanyaan Pemantik', module.pertanyaanPemantik.map((q, i) => `${i+1}. ${q}`).join('\n')],
        ['', ''],
        ['C. KEGIATAN PEMBELAJARAN', ''],
        ['Kegiatan Pendahuluan', module.kegiatanPembelajaran.opening],
        ['Kegiatan Inti', module.kegiatanPembelajaran.core],
        ['Kegiatan Penutup', module.kegiatanPembelajaran.closing],
        ['', ''],
        ['D. ASESMEN & PENILAIAN', ''],
        ['Asesmen Diagnostik', module.asesmen.diagnostic],
        ['Asesmen Formatif', module.asesmen.formative],
        ['Asesmen Sumatif', module.asesmen.summative],
        ['', ''],
        ['E. LAMPIRAN', ''],
        ['Lembar Kerja Siswa (LKPD)', module.lampiran.lkpd],
        ['Bahan Bacaan', module.lampiran.materials],
        ['Glosarium', module.lampiran.glossary],
        ['Daftar Pustaka', module.lampiran.bibliography]
      ];

      // Step C: Append/Write values to the sheet
      const updateRes = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Sheet1!A1:B35?valueInputOption=USER_ENTERED`,
        {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            values: rows
          })
        }
      );

      if (!updateRes.ok) {
        throw new Error('Gagal mengisi baris data ke dalam Google Sheets.');
      }

      setSyncStatus({ 
        type: 'sheets', 
        status: 'success', 
        message: 'Modul Ajar berhasil diekspor ke Google Sheets!', 
        fileUrl: sheetUrl 
      });

    } catch (err: any) {
      console.error(err);
      setSyncStatus({ 
        type: 'sheets', 
        status: 'error', 
        message: err.message || 'Terjadi kegagalan koneksi Sheets.' 
      });
    }
  };

  // 2. Export to Google Drive (as descriptive text file)
  const saveToGoogleDrive = async () => {
    const confirmed = window.confirm(
      `Apakah Anda yakin ingin mengekspor file dokumen teks "Modul Ajar - ${module.title}.txt" langsung ke Google Drive Anda?`
    );
    if (!confirmed) return;

    setSyncStatus({ type: 'drive', status: 'syncing', message: 'Menghubungi Google Drive...' });

    try {
      const accessToken = token || await getAccessToken();
      if (!accessToken) {
        throw new Error('Token akses tidak valid. Silakan login ulang.');
      }

      // Step A: Create metadata file on Drive
      const metadataRes = await fetch('https://www.googleapis.com/drive/v3/files', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: `Modul Ajar - ${module.title}.txt`,
          mimeType: 'text/plain',
          description: 'Modul Ajar Interaktif yang disusun menggunakan AI Kurikulum Merdeka Assistant.'
        })
      });

      if (!metadataRes.ok) {
        throw new Error('Gagal membuat metadata dokumen di Google Drive.');
      }

      const fileMetadata = await metadataRes.json();
      const fileId = fileMetadata.id;

      // Construct a beautiful printed Markdown-style layout for the text file
      const docContent = `=======================================================
MODUL AJAR INTERAKTIF (KURIKULUM MERDEKA)
=======================================================
Judul Modul: ${module.title}
Penyusun / Guru: ${module.compiler || 'YOHAN NUNUMETE S.Pd'}
Mata Pelajaran: ${module.subject}
Sekolah: ${module.school}
Kelas / Fase: Kelas ${module.grade} (Fase ${module.phase})
Tahun Pelajaran: ${module.year}
Alokasi Waktu: ${module.timeAllocation}

-------------------------------------------------------
1. INFORMASI UMUM
-------------------------------------------------------
Target Peserta Didik: ${module.targetStudents}
Model Pembelajaran: ${module.learningModel}

-------------------------------------------------------
2. KOMPETENSI INTI
-------------------------------------------------------
Capaian Pembelajaran (CP):
${module.capaianPembelajaran}

Tujuan Pembelajaran (TP):
${module.tujuanPembelajaran.map((tp, idx) => `${idx + 1}. ${tp}`).join('\n')}

Profil Pelajar Pancasila:
${module.profilPancasila.join(', ')}

Pemahaman Bermakna:
${module.pemahamanBermakna}

Pertanyaan Pemantik:
${module.pertanyaanPemantik.map((q, idx) => `- ${q}`).join('\n')}

-------------------------------------------------------
3. KEGIATAN PEMBELAJARAN
-------------------------------------------------------
A. Pendahuluan (Opening):
${module.kegiatanPembelajaran.opening}

B. Kegiatan Inti (Core Activities):
${module.kegiatanPembelajaran.core}

C. Penutup (Closing):
${module.kegiatanPembelajaran.closing}

-------------------------------------------------------
4. ASESMEN & RUBRIK PENILAIAN
-------------------------------------------------------
Asesmen Diagnostik:
${module.asesmen.diagnostic}

Asesmen Formatif:
${module.asesmen.formative}

Asesmen Sumatif:
${module.asesmen.summative}

-------------------------------------------------------
5. LAMPIRAN PEMBELAJARAN
-------------------------------------------------------
A. Lembar Kerja Peserta Didik (LKPD):
${module.lampiran.lkpd}

B. Bahan Bacaan Guru & Siswa:
${module.lampiran.materials}

C. Glosarium:
${module.lampiran.glossary}

D. Daftar Pustaka:
${module.lampiran.bibliography}

=======================================================
Disusun secara otomatis di web Modul Ajar Interaktif
=======================================================`;

      // Step B: Upload file media payload
      const mediaRes = await fetch(`https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=media`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'text/plain'
        },
        body: docContent
      });

      if (!mediaRes.ok) {
        throw new Error('Gagal mengupload konten Modul Ajar ke Google Drive.');
      }

      setSyncStatus({
        type: 'drive',
        status: 'success',
        message: 'Modul Ajar berhasil disimpan di Google Drive Anda!',
        fileUrl: `https://drive.google.com/open?id=${fileId}`
      });

    } catch (err: any) {
      console.error(err);
      setSyncStatus({
        type: 'drive',
        status: 'error',
        message: err.message || 'Gagal mengekspor berkas ke Google Drive.'
      });
    }
  };

  return (
    <div id="workspace-sync-container" className="space-y-4">
      {needsAuth ? (
        <div className="bg-white rounded-xl border border-gray-200 p-5 text-center space-y-4 shadow-xs">
          <div className="bg-amber-50 rounded-full w-10 h-10 flex items-center justify-center mx-auto text-amber-600">
            <HardDrive className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-gray-800">Hubungkan dengan Google Workspace</h3>
            <p className="text-[10px] text-gray-500 leading-normal mt-1 max-w-xs mx-auto">
              Simpan draf Modul Ajar Anda secara langsung ke dalam Google Drive atau buat draf Spreadsheet rapi di Google Sheets dengan sekali klik.
            </p>
          </div>

          <button
            id="workspace-login-btn"
            type="button"
            disabled={isLoggingIn}
            onClick={handleLogin}
            className="gsi-material-button w-full flex justify-center py-2.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 transition-all cursor-pointer font-medium text-xs text-gray-700"
          >
            <div className="gsi-material-button-content-wrapper flex items-center space-x-2">
              <div className="gsi-material-button-icon">
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: 'block', width: '18px', height: '18px' }}>
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                </svg>
              </div>
              <span className="gsi-material-button-contents font-semibold text-gray-700">Hubungkan Akun Google</span>
            </div>
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-4 shadow-xs">
          
          {/* User profile header */}
          <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
            <div className="flex items-center space-x-2">
              <div className="bg-indigo-50 rounded-full w-8 h-8 flex items-center justify-center border border-indigo-100">
                {user?.photoURL ? (
                  <img src={user.photoURL} alt="Avatar" className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" />
                ) : (
                  <User className="w-4 h-4 text-indigo-600" />
                )}
              </div>
              <div>
                <h4 className="text-[11px] font-bold text-gray-800 leading-tight">{user?.displayName || 'Pengguna Google'}</h4>
                <p className="text-[9px] text-gray-400 leading-none mt-0.5">{user?.email}</p>
              </div>
            </div>

            <button
              id="workspace-logout-btn"
              type="button"
              onClick={handleLogout}
              className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg cursor-pointer"
              title="Keluar"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Sync actions */}
          <div className="space-y-2">
            <span className="text-[9px] font-extrabold text-gray-400 block uppercase tracking-wider">Simpan & Integrasi</span>
            
            <div className="grid grid-cols-2 gap-2">
              <button
                id="export-sheets-btn"
                type="button"
                disabled={syncStatus.status === 'syncing'}
                onClick={saveToGoogleSheets}
                className="flex flex-col items-center justify-center p-3 border border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/20 rounded-xl text-center transition-all cursor-pointer group"
              >
                <FileSpreadsheet className="w-5 h-5 text-emerald-600 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold text-gray-700 mt-1.5">Ekspor ke Sheets</span>
              </button>

              <button
                id="export-drive-btn"
                type="button"
                disabled={syncStatus.status === 'syncing'}
                onClick={saveToGoogleDrive}
                className="flex flex-col items-center justify-center p-3 border border-gray-200 hover:border-blue-300 hover:bg-blue-50/20 rounded-xl text-center transition-all cursor-pointer group"
              >
                <HardDrive className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold text-gray-700 mt-1.5">Simpan ke Drive</span>
              </button>
            </div>
          </div>

          {/* Integration feedback message */}
          {syncStatus.status !== 'idle' && (
            <div className={`p-3 rounded-lg text-xs leading-normal flex items-start space-x-2 ${
              syncStatus.status === 'syncing' ? 'bg-gray-50 text-gray-600 border border-gray-100' :
              syncStatus.status === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
              'bg-red-50 text-red-700 border border-red-100'
            }`}>
              <div className="mt-0.5 shrink-0">
                {syncStatus.status === 'syncing' ? (
                  <RefreshCw className="w-4 h-4 text-indigo-500 animate-spin" />
                ) : syncStatus.status === 'success' ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-red-500" />
                )}
              </div>
              <div className="flex-1">
                <p className="font-semibold">{syncStatus.message}</p>
                {syncStatus.status === 'success' && syncStatus.fileUrl && (
                  <a
                    id="exported-file-link"
                    href={syncStatus.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 text-[10px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-0.5"
                  >
                    Buka Berkas Hasil Ekspor <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
