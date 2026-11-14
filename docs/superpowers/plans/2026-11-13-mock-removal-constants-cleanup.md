# Migrasi Mock Server ke Constants In-Memory, Port 3000, & Pembersihan Nama File Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menghapus mock server (`mock/server.js` & `mock/db.json`), memindahkan seluruh data dummy ke `constants/` in-memory (maksimal 15 item per koleksi, tanpa `localStorage` data/cache), menyiapkan fallback/integrasi ke port `3000`, serta memperbaiki 4 nama file typo.

**Architecture:** Menggunakan flag `VITE_USE_MOCK_DATA=true` di `.env` dan helper terpusat di `src/common/services/apiService.ts` sehingga setiap `*.api.ts` (`auth`, `dashboard`, `operasional`, `transaksi`, `generate`) dan `referensiStore.ts` dapat mengembalikan `Promise<ApiResponse<T>>` dari array in-memory yang di-seed dari `constants/` saat mock mode aktif, atau langsung memanggil `apiService` ke `http://localhost:3000` saat `VITE_USE_MOCK_DATA=false`. Seluruh `localStorage` non-auth (`cached_*`, filter tersimpan, `tarifTagihanService`, `pengaturan`, `referensiStore` persist) dihapus agar state seragam in-memory.

**Tech Stack:** React 19, TypeScript 5.8 (`strict`, `erasableSyntaxOnly`), Vite 7, Zustand 5, Axios, Node 24 (`node --test` untuk verifikasi unit service).

**Spec:** [docs/superpowers/specs/2026-11-13-mock-removal-constants-cleanup-design.md](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/docs/superpowers/specs/2026-11-13-mock-removal-constants-cleanup-design.md)

## Global Constraints

- Maksimal **15 item** per koleksi array pada setiap file `constants/` mock.
- **Tidak ada `localStorage`** untuk data dummy, cache (`cached_*`), filter, atau pengaturan; hanya sesi login (`auth_token`, `refresh_token`, `user_data`, `auth-storage`) yang boleh memakai `localStorage`.
- `.env` memakai `VITE_API_BASE_URL=http://localhost:3000`, `VITE_API_TIMEOUT=10000`, `VITE_USE_MOCK_DATA=true`.
- `vite.config.ts` dan fallback `ApiService` memakai `http://localhost:3000` (tanpa sisa `3001`).
- Hapus folder `mock/`, serta script `"server"` dan `"dev:all"` di `package.json`.
- Perbaiki 4 file typo: `AturanPotongaPage.tsx` -> `AturanPotonganPage.tsx`, hapus `MonitoringTagihanfMahasiswaPage.tsx`, `FIlterDataTarifMataKuliahCard.tsx` -> `FilterDataTarifMataKuliahCard.tsx`, `FIlterDataTagihanCard.tsx` -> `FilterDataTagihanCard.tsx`.

## Review Focus

- Input `periode` di `dashboardApi.getDashboardData`: bernilai `"-- Semua Periode --"`, `"ALL"`, `"Semua"`, kosong/undefined, atau nama periode spesifik harus mengembalikan shape `DashboardData` yang valid.
- Operasi mutasi in-memory lintas halaman (`DataTagihanPage` -> `createTagihan` -> `TagihanPage` -> `getTagihan`, serta `updateUktMahasiswa` / `batchUpdateUktMahasiswa` / `updatePenerimaVoucher` / `cancelVirtualAccount`): harus mengembalikan salinan terbaru dan tidak merusak seed array asli secara tak terkendali.
- Filtering query `q` case-insensitive dan filter `"-- Semua ... --"` / `"Universitas Ibn Khaldun"` di `operasionalApi` & `generateApi`: string kosong atau placeholder `"-- Semua ..."` tidak boleh memfilter habis seluruh data.
- Pengubahan huruf kapital nama file di Windows (`FIlter...` -> `Filter...`): wajib dilakukan dengan rename dua tahap / `git mv -f` agar git dan filesystem benar-benar mengubah case-nya (mencegah error build di Linux/CI).
- Penghapusan `localStorage` di `TagihanPage`, `DataTagihanPage`, `KeuanganPage`, halaman monitoring `operasional`, `generate`, `tarifTagihanService`, `pengaturan`, dan `referensiStore`: tidak boleh memecahkan rendering awal atau menyebabkan infinite fetch loop.

---

### Task 1: Konfigurasi Port `3000`, Flag `USE_MOCK_DATA`, & Pembersihan `mock/` + `package.json`

**Files:**
- Modify: `.env`
- Modify: `vite.config.ts`
- Modify: `package.json`
- Modify: `src/common/services/apiService.ts:10-20,370-376`
- Delete: `mock/server.js`, `mock/db.json` (sebelum dihapus, data sudah dipastikan siap dipakai atau diekstrak di Task 2-6; penghapusan `mock/` dilakukan di Task 7 setelah semua `constants/` selesai diekstrak agar tidak kehilangan sumber data!)

**Interfaces:**
- Produces in `src/common/services/apiService.ts`:
  - `export const USE_MOCK_DATA: boolean`
  - `export function mockResponse<T>(data: T, message?: string): Promise<ApiResponse<T>>`

- [ ] **Step 1: Update `.env` dan `vite.config.ts` ke port `3000`**
  - `.env`: set `VITE_API_BASE_URL=http://localhost:3000`, `VITE_API_TIMEOUT=10000`, `VITE_USE_MOCK_DATA=true`.
  - `vite.config.ts`: ganti seluruh target `"http://localhost:3001"` menjadi `"http://localhost:3000"`.
- [ ] **Step 2: Tambah helper `USE_MOCK_DATA` & `mockResponse<T>` di `src/common/services/apiService.ts` dan ubah fallback URL**
  - Tambah `export const USE_MOCK_DATA = import.meta.env?.VITE_USE_MOCK_DATA === "true";` (aman juga bila `import.meta.env` undefined di test Node).
  - Ubah fallback `this.baseURL` dari `"http://localhost:3001"` menjadi `"http://localhost:3000"`.
  - Tambah `export function mockResponse<T>(data: T, message = "Success"): Promise<ApiResponse<T>>` yang mengembalikan `Promise.resolve({ message, data })`.
- [ ] **Step 3: Hapus script `"server"` dan `"dev:all"` serta devDependencies `json-server` & `concurrently` di `package.json`**
- [ ] **Step 4: Verifikasi grep `3001` di `.env`, `vite.config.ts`, `src/common/services/apiService.ts` kosong dan `npm run build` lulus**
  - Run: `npm run build`
  - Expected: Exit code 0, tidak ada error TypeScript/Vite.

---

### Task 2: Migrasi Modul `auth` & `dashboard` ke `constants/` In-Memory + Update `referensiStore`

**Files:**
- Create: `src/features/auth/constants/mockAuth.ts`
- Create: `src/features/dashboard/constants/mockDashboard.ts`
- Modify: `src/features/auth/services/auth.api.ts`
- Modify: `src/features/dashboard/services/dashboard.api.ts`
- Modify: `src/common/stores/referensiStore.ts`
- Test: `tests/mockServices.authDashboard.test.mjs` (sementara atau permanen via `node --test` untuk verifikasi unit logika mock helper)

**Interfaces:**
- Consumes: `USE_MOCK_DATA`, `mockResponse` from `src/common/services/apiService.ts`.
- Produces:
  - `authApi.login(credentials)`, `authApi.logout()`, `authApi.refreshToken(refreshToken)`, `authApi.getProfile()` tetap dengan signature sama.
  - `dashboardApi.getDashboardData(periode?)`, `dashboardApi.getPeriodeList()` tetap dengan signature sama.
  - `useReferensiStore` tanpa `persist` middleware (`localStorage` dihapus).

- [ ] **Step 1: Buat `src/features/auth/constants/mockAuth.ts` & `src/features/dashboard/constants/mockDashboard.ts` (maks. 15 item)**
  - Ambil `users` (1 item) + `DEFAULT_MOCK_USER` ke `mockAuth.ts`.
  - Ambil `periode` (6 item) + `DEFAULT_DASHBOARD_DATA` + `ALL_PERIODE_DASHBOARD_DATA` ke `mockDashboard.ts`.
- [ ] **Step 2: Buat logic murni yang bisa diuji untuk auth & dashboard mock resolver**
  - Implementasikan cabang `if (USE_MOCK_DATA)` di `auth.api.ts` dan `dashboard.api.ts`.
  - Di `dashboard.api.ts`: handle `periode === "-- Semua Periode --" || periode === "ALL" || periode === "Semua"`.
- [ ] **Step 3: Hapus `persist` middleware di `src/common/stores/referensiStore.ts` dan tambahkan cabang `if (USE_MOCK_DATA)` di `fetchReferensi`**
  - Saat `USE_MOCK_DATA === true`, `fetchReferensi` langsung memakai `defaultReferensiData` tanpa memanggil `apiService.get("/referensi")`.
- [ ] **Step 4: Verifikasi dengan `npm run build` & test Node untuk logika resolver auth/dashboard**
  - Run: `npm run build`
  - Expected: Exit code 0.

---

### Task 3: Migrasi Modul `operasional` ke `constants/` In-Memory (Maks. 15 Item) & Hapus `cached_*`

**Files:**
- Create: `src/features/operasional/constants/mockOperasional.ts`
- Modify: `src/features/operasional/services/operasional.api.ts`
- Modify: `src/features/operasional/pages/DetailMonitoringMahasiswaTercekalAturanAkademikPage.tsx`
- Modify: `src/features/operasional/pages/DetailMonitoringTagihanMahasiswaPage.tsx`
- Modify: `src/features/operasional/pages/DetailMonitoringTarifPage.tsx`
- Modify: `src/features/operasional/pages/DetailMonitoringUktPage.tsx`
- Modify: `src/features/operasional/pages/MonitoringAturanAkademikPage.tsx`
- Modify: `src/features/operasional/pages/MonitoringTagihanMahasiswaPage.tsx`
- Modify: `src/features/operasional/pages/MonitoringTagihanSemesterPage.tsx`
- Modify: `src/features/operasional/pages/MonitoringTarifPage.tsx`
- Modify: `src/features/operasional/pages/MonitoringUktPage.tsx`

**Interfaces:**
- Consumes: `USE_MOCK_DATA`, `mockResponse` from `src/common/services/apiService.ts`.
- Produces: Seluruh method di `operasionalApi` (`getUktMahasiswa`, `updateUktMahasiswa`, `batchUpdateUktMahasiswa`, `getStudents`, `getPendaftar`, `getTagihanPembayaran`, `getTagihanFormulir`, `getMonitoringTarif`, `getDetailMonitoringTarif`, `getMonitoringTagihanMahasiswa`, `getDetailMonitoringTagihanMahasiswa`, `getMonitoringAturanAkademik`, `getDetailMonitoringMahasiswaTercekal`, `getMonitoringUkt`, `getDetailMonitoringUkt`, `getMonitoringTagihanSemester`) mempertahankan signature dan tipe return `Promise<ApiResponse<...>>`.

- [ ] **Step 1: Ekstrak seluruh data operasional dari `mock/db.json` ke `src/features/operasional/constants/mockOperasional.ts` dengan batas `.slice(0, 15)` (maks. 15 item per koleksi)**
- [ ] **Step 2: Implementasikan cabang `if (USE_MOCK_DATA)` di `operasional.api.ts`**
  - Simpan working state in-memory `uktMahasiswaState = [...MOCK_UKT_MAHASISWA]` untuk `updateUktMahasiswa` dan `batchUpdateUktMahasiswa`.
  - Terapkan filter `q`, `nim`, `idPendaftar`, `monitoringTarifId`, `unit`, `periode`/`angkatan`/`aturan`, `kodeProdi`, `kelompokUkt` sesuai logika `mock/server.js`.
- [ ] **Step 3: Hapus seluruh `localStorage` (`cached_*`) dari 9 halaman monitoring `operasional`**
  - Inisialisasi state dengan `[]` lalu fetch langsung dari `operasionalApi`.
- [ ] **Step 4: Verifikasi `npm run build` dan cek tidak ada `cached_` tersisa di `src/features/operasional/`**
  - Run: `npm run build`
  - Expected: Exit code 0.

---

### Task 4: Migrasi Modul `transaksi` & `generate` ke `constants/` In-Memory (Maks. 15 Item) & Hapus `localStorage`

**Files:**
- Create: `src/features/transaksi/constants/mockTransaksi.ts`
- Create: `src/features/generate/constants/mockGenerate.ts`
- Modify: `src/features/transaksi/services/transaksi.api.ts`
- Modify: `src/features/generate/services/generate.api.ts`
- Modify: `src/features/transaksi/components/DataTransaksiVAForm.tsx:81-95`
- Modify: `src/features/transaksi/components/DetailDepositForm.tsx:113-130`
- Modify: `src/features/transaksi/pages/DataTagihanPage.tsx`
- Modify: `src/features/transaksi/pages/KeuanganPage.tsx`
- Modify: `src/features/transaksi/pages/TagihanPage.tsx`
- Modify: `src/features/generate/components/FilterDataGenerateTagihanCard.tsx`
- Modify: `src/features/generate/pages/DetailMonitoringGenerateTagihanMahasiswaPage.tsx`
- Modify: `src/features/generate/pages/DetailMonitoringGenerateTagihanPendaftarPage.tsx`
- Modify: `src/features/generate/pages/TagihanMahasiswaPage.tsx`
- Modify: `src/features/generate/pages/TagihanPendaftarPage.tsx`

**Interfaces:**
- Consumes: `USE_MOCK_DATA`, `mockResponse` from `src/common/services/apiService.ts`; `operasionalApi.getStudents` from `src/features/operasional/services/operasional.api.ts`.
- Produces: Seluruh method di `transaksiApi` dan `generateApi` dengan signature sama.

- [ ] **Step 1: Ekstrak data `transaksi` dan `generate` dari `mock/db.json` ke `mockTransaksi.ts` dan `mockGenerate.ts` (maks. 15 item per koleksi)**
- [ ] **Step 2: Implementasikan cabang `if (USE_MOCK_DATA)` in-memory di `transaksi.api.ts` dan `generate.api.ts`**
  - `transaksi.api.ts`: working arrays in-memory untuk `tagihan`, `deposit`, `virtualAccount`, `potonganDanBeasiswa`, `penerimaVoucher`, serta read/filter untuk `transaksiKeuangan`, `pembayaran`, `saldoDepositMahasiswa`.
  - Pastikan `createTagihan` membentuk objek `TagihanItemData` lengkap dan menaruhnya di awal array `tagihanState` (seperti `handleCreateTagihan` di `mock/server.js`).
  - Pastikan `deleteTagihan` / `deleteDeposit` / `deleteVirtualAccount` / `deletePotonganDanBeasiswa` / `deletePenerimaVoucher` menghapus dari state in-memory.
  - `generate.api.ts`: filter in-memory untuk mahasiswa & pendaftar + mock response sukses untuk `generateTagihanMahasiswa` dan `batalkanTagihanMahasiswa`.
- [ ] **Step 3: Alihkan `DataTransaksiVAForm.tsx` dan `DetailDepositForm.tsx` agar memakai `operasionalApi.getStudents()`**
- [ ] **Step 4: Hapus semua `localStorage` dari `DataTagihanPage.tsx`, `KeuanganPage.tsx`, `TagihanPage.tsx`, dan 5 file `src/features/generate/`**
  - Di `TagihanPage.tsx`, pastikan aksi hapus juga memanggil `transaksiApi.deleteTagihan` atau mengupdate state React tanpa menulis `localStorage`.
  - Di `DataTagihanPage.tsx`, setelah `transaksiApi.createTagihan` selesai, navigasi ke `ROUTES.TRANSAKSI.TAGIHAN` (karena `TagihanPage` fetch dari `transaksiApi.getTagihan()`, data baru otomatis tampil).
- [ ] **Step 5: Verifikasi `npm run build` lulus**

---

### Task 5: Penyeragaman Penghapusan `localStorage` di Modul `tarif` & `pengaturan`

**Files:**
- Modify: `src/features/tarif/services/tarifTagihanService.ts`
- Modify: `src/features/pengaturan/components/DanacitaSection.tsx`
- Modify: `src/features/pengaturan/components/InformasiKeuanganSection.tsx`
- Modify: `src/features/pengaturan/components/PengaturanJenisTagihanTable.tsx`
- Modify: `src/features/pengaturan/components/PengaturanPeriodePembayaranTable.tsx`
- Modify: `src/features/pengaturan/components/SistemPembayaranSection.tsx`
- Modify: `src/features/pengaturan/pages/PengaturanJenisTagihanPage.tsx`

**Interfaces:**
- Produces: Semua export publik (`tarifTagihanService`, komponen pengaturan) tetap memiliki signature & perilaku dalam satu sesi yang sama persis, namun memakai state in-memory (module-level variable yang di-seed dari `constants`/default) tanpa `localStorage`.

- [ ] **Step 1: Ubah `tarifTagihanService.ts` dari `localStorage` menjadi array in-memory `tarifTagihanState = [...DEFAULT_TARIF_TAGIHAN]`**
- [ ] **Step 2: Ganti `localStorage` pada 6 file di `src/features/pengaturan/` menjadi module-level in-memory state yang di-seed dari default constants**
- [ ] **Step 3: Verifikasi dengan grep `localStorage` di `src/` bahwa hanya `apiService.ts` dan `authStore.ts` yang masih menggunakan `localStorage`**
- [ ] **Step 4: Verifikasi `npm run build` lulus**

---

### Task 6: Perbaikan 4 Penamaan File Typo & Penghapusan Folder `mock/`

**Files:**
- Rename: `src/features/referensi/potongan/pages/AturanPotongaPage.tsx` -> `src/features/referensi/potongan/pages/AturanPotonganPage.tsx`
- Modify: `src/common/routes/routeConfig.tsx:456`
- Delete: `src/features/operasional/pages/MonitoringTagihanfMahasiswaPage.tsx`
- Rename (2-step case rename): `src/features/tarif/components/FIlterDataTarifMataKuliahCard.tsx` -> `src/features/tarif/components/FilterDataTarifMataKuliahCard.tsx`
- Modify: `src/features/tarif/pages/TarifMataKuliahPage.tsx:8`
- Rename (2-step case rename): `src/features/transaksi/components/FIlterDataTagihanCard.tsx` -> `src/features/transaksi/components/FilterDataTagihanCard.tsx`
- Modify: `src/features/transaksi/pages/TagihanPage.tsx:16`
- Delete: `mock/server.js`, `mock/db.json` (folder `mock/`)

- [ ] **Step 1: Rename `AturanPotongaPage.tsx` -> `AturanPotonganPage.tsx`, update nama function export `AturanPotonganPage`, update import di `routeConfig.tsx`**
- [ ] **Step 2: Hapus `MonitoringTagihanfMahasiswaPage.tsx`**
- [ ] **Step 3: Rename `FIlterDataTarifMataKuliahCard.tsx` -> `FilterDataTarifMataKuliahCard.tsx` via file temp agar case berubah di Windows, update import di `TarifMataKuliahPage.tsx`**
- [ ] **Step 4: Rename `FIlterDataTagihanCard.tsx` -> `FilterDataTagihanCard.tsx` via file temp agar case berubah di Windows, update import di `TagihanPage.tsx`**
- [ ] **Step 5: Hapus folder `mock/` (`mock/server.js` dan `mock/db.json`)**
- [ ] **Step 6: Verifikasi case nama file aktual di disk, pastikan 0 match untuk nama typo lama dan `mock/`, serta jalankan `npm run build` & `npm run lint`**

---

### Task 7: Verifikasi Menyeluruh & Pengujian Unit + Runtime

**Files:**
- Test: Jalankan unit test logika mock resolver (`auth`, `dashboard`, `operasional`, `transaksi`, `generate`, `tarifTagihanService`), full `npm run build`, `npm run lint`, dan cek seluruh constraint spec.

- [ ] **Step 1: Tulis & jalankan test Node (`node --test`) memverifikasi semua edge case di Review Focus (dashboard `"-- Semua Periode --"`, create/delete tagihan in-memory, filter placeholder `"-- Semua --"`, batas <= 15 item pada seluruh `MOCK_*` constants)**
- [ ] **Step 2: Jalankan `npm run build` (`tsc -b && vite build`) dan `npm run lint` dan periksa output lengkapnya**
- [ ] **Step 3: Jalankan audit grep untuk `3001`, `mock/`, `localStorage` di luar `auth`, serta 4 nama file typo**
- [ ] **Step 4: Hapus file test sementara jika tidak diinginkan di repo (atau simpan jika bermanfaat), pastikan `npm run build` final bersih**

