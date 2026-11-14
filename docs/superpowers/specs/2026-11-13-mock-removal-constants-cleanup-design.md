# Desain Migrasi Mock Server ke Constants In-Memory, Konfigurasi Port 3000, & Pembersihan Nama File

**Tanggal:** 2026-11-13  
**Status:** Menunggu review pengguna  

## 1. Tujuan & Ringkasan Keputusan

1. **Menghapus mock server (`mock/`)** agar development lebih ringan tanpa proses server tambahan (`npm run server` / `npm run dev:all`).
2. **Menggunakan `constants/` in-memory murni (maksimal 15 item per koleksi)** untuk seluruh data dummy, tanpa menyimpan data/cache/filter di `localStorage` kecuali sesi autentikasi (`auth_token`, `refresh_token`, `user_data`, `auth-storage`).
3. **Menyiapkan integrasi backend port `3000`** melalui toggle `VITE_USE_MOCK_DATA` di `.env` dan mengarahkan `VITE_API_BASE_URL=http://localhost:3000` serta proxy `vite.config.ts` ke `http://localhost:3000`.
4. **Menyeragamkan penghapusan `localStorage` data/cache** di modul yang sebelumnya sudah memakai `localStorage` (`tarif`, `operasional`, `transaksi`, `generate`, `pengaturan`, `referensiStore`).
5. **Memperbaiki 4 penamaan file typo** beserta seluruh import-nya.

---

## 2. Arsitektur Sumber Data (`VITE_USE_MOCK_DATA` + `constants` In-Memory)

### 2.1 Flag Konfigurasi Environment
- `.env`:
  ```env
  VITE_API_BASE_URL=http://localhost:3000
  VITE_API_TIMEOUT=10000
  VITE_USE_MOCK_DATA=true
  ```
- Helper flag bersama (mis. di `src/common/services/apiService.ts` atau `src/common/helpers/mockHelper.ts`):
  ```ts
  export const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === "true";
  ```
- Saat `USE_MOCK_DATA === true`, service mengembalikan `Promise<ApiResponse<T>>` dari store in-memory yang di-seed dari `constants/` tanpa memanggil jaringan HTTP.
- Saat backend di `http://localhost:3000` sudah siap, ubah `VITE_USE_MOCK_DATA=false` di `.env` agar semua panggilan kembali ke `apiService`.

### 2.2 Pemecahan Data `mock/db.json` ke `constants/` (Maks. 15 Item)
Setiap koleksi array dibatasi **maksimal 15 item** (`.slice(0, 15)` dari data `mock/db.json` yang ada):

1. **`src/features/auth/constants/mockAuth.ts`**
   - `MOCK_USERS` (1 user dari `db.json` + fallback super admin).
2. **`src/features/dashboard/constants/mockDashboard.ts`**
   - `MOCK_PERIODE` (6 item)
   - `MOCK_DASHBOARD_DEFAULT` & `MOCK_DASHBOARD_ALL_PERIODE` (statistik untuk filter periode spesifik maupun `-- Semua Periode --`).
3. **`src/features/operasional/constants/mockOperasional.ts`**
   - `MOCK_STUDENTS` (5 item)
   - `MOCK_PENDAFTAR` (9 item)
   - `MOCK_TAGIHAN_PEMBAYARAN` (2 item)
   - `MOCK_TAGIHAN_FORMULIR` (1 item)
   - `MOCK_UKT_MAHASISWA` (15 item)
   - `MOCK_MONITORING_TARIF` (dipotong dari 26 → 15 item)
   - `MOCK_DETAIL_MONITORING_TARIF` (8 item)
   - `MOCK_MONITORING_TAGIHAN_MAHASISWA` (dipotong dari 20 → 15 item)
   - `MOCK_DETAIL_MONITORING_TAGIHAN_MAHASISWA` (dipotong dari 30 → 15 item)
   - `MOCK_MONITORING_ATURAN_AKADEMIK` (dipotong dari 18 → 15 item)
   - `MOCK_DETAIL_MAHASISWA_TERCEKAL` (15 item)
   - `MOCK_MONITORING_UKT` (7 item)
   - `MOCK_DETAIL_MONITORING_UKT` (12 item)
   - `MOCK_MONITORING_TAGIHAN_SEMESTER` (7 item)
4. **`src/features/transaksi/constants/mockTransaksi.ts`**
   - `MOCK_TRANSAKSI_KEUANGAN` (10 item)
   - `MOCK_TAGIHAN` (9 item)
   - `MOCK_PEMBAYARAN` (5 item)
   - `MOCK_DEPOSIT` (5 item)
   - `MOCK_SALDO_DEPOSIT_MAHASISWA` (dipotong dari 16 → 15 item)
   - `MOCK_VIRTUAL_ACCOUNT` (11 item)
   - `MOCK_POTONGAN_DAN_BEASISWA` (2 item)
   - `MOCK_PENERIMA_VOUCHER` (2 item)
5. **`src/features/generate/constants/mockGenerate.ts`**
   - `MOCK_DETAIL_GENERATE_MAHASISWA` (10 item)
   - `MOCK_DETAIL_GENERATE_PENDAFTAR` (12 item)

### 2.3 Perilaku Service Layer Saat `USE_MOCK_DATA === true`
- **`auth.api.ts`**: `login`, `logout`, `refreshToken`, `getProfile` memproses `MOCK_USERS` secara in-memory dan mengembalikan struktur `ApiResponse` yang sama seperti `mock/server.js`.
- **`dashboard.api.ts`**: `getDashboardData(periode)` mengembalikan `MOCK_DASHBOARD_ALL_PERIODE` jika `periode` bernilai `-- Semua Periode --` / `ALL` / `Semua`, selain itu `MOCK_DASHBOARD_DEFAULT` dengan `periode` aktif. `getPeriodeList()` mengembalikan `MOCK_PERIODE`.
- **`operasional.api.ts`**: Menyimpan working copy in-memory dari `MOCK_UKT_MAHASISWA` agar `updateUktMahasiswa` dan `batchUpdateUktMahasiswa` memutasi data selama sesi berjalan; endpoint pencarian (`getStudents`, `getPendaftar`, `getTagihanPembayaran`, `getTagihanFormulir`, serta filter monitoring) melakukan filtering in-memory yang setara dengan logika `mock/server.js`.
- **`transaksi.api.ts`**: Menyimpan working copy in-memory untuk `tagihan`, `deposit`, `virtualAccount`, `potonganDanBeasiswa`, dan `penerimaVoucher` agar operasi `create`, `patch`, dan `delete` (termasuk tambah tagihan dari `DataTagihanPage` → `TagihanPage`, ubah status VA, update voucher/potongan) tetap sinkron di halaman lain selama satu sesi tanpa refresh.
- **`generate.api.ts`**: Filtering in-memory untuk mahasiswa & pendaftar, serta handler sukses in-memory untuk `generateTagihanMahasiswa` dan `batalkanTagihanMahasiswa`.
- **`referensiStore.ts`**: Saat `USE_MOCK_DATA === true`, `fetchReferensi` langsung memakai `defaultReferensiData` tanpa hit `/referensi`.
- **Komponen yang memanggil `apiService` langsung**:
  - `src/features/transaksi/components/DataTransaksiVAForm.tsx` dan `src/features/transaksi/components/DetailDepositForm.tsx` dialihkan memanggil `operasionalApi.getStudents()` agar tidak langsung memanggil `apiService.get("/students")`.

---

## 3. Penyeragaman Penghapusan `localStorage` Non-Auth

Untuk menyeragamkan pengelolaan state agar bebas dari cache/data `localStorage` yang berat dan tidak konsisten:

1. **Data & Service**:
   - `src/features/tarif/services/tarifTagihanService.ts`: Ganti baca/tulis `localStorage` (`tarif_tagihan_data`) dengan array in-memory yang di-seed dari `DEFAULT_TARIF_TAGIHAN`.
   - `src/common/stores/referensiStore.ts`: Hapus middleware `persist` (`referensi-store`) agar murni in-memory.
2. **Cache `cached_*` di Halaman `operasional` & `transaksi`**:
   - Hapus seluruh `localStorage.getItem` / `setItem` / `removeItem` untuk key `cached_*` dan `active_filter_periode_tagihan` di:
     - `DetailMonitoringMahasiswaTercekalAturanAkademikPage.tsx`
     - `DetailMonitoringTagihanMahasiswaPage.tsx`
     - `DetailMonitoringTarifPage.tsx`
     - `DetailMonitoringUktPage.tsx`
     - `MonitoringAturanAkademikPage.tsx`
     - `MonitoringTagihanMahasiswaPage.tsx`
     - `MonitoringTagihanSemesterPage.tsx`
     - `MonitoringTarifPage.tsx`
     - `MonitoringUktPage.tsx`
     - `DataTagihanPage.tsx`, `KeuanganPage.tsx`, `TagihanPage.tsx`
3. **Filter & Konfigurasi di `generate` & `pengaturan`**:
   - `src/features/generate/`: Hapus persistensi `localStorage` di `FilterDataGenerateTagihanCard.tsx`, `DetailMonitoringGenerateTagihanMahasiswaPage.tsx`, `DetailMonitoringGenerateTagihanPendaftarPage.tsx`, `TagihanMahasiswaPage.tsx`, dan `TagihanPendaftarPage.tsx` (gunakan state React/router state biasa).
   - `src/features/pengaturan/`: Hapus `localStorage` di `DanacitaSection.tsx`, `InformasiKeuanganSection.tsx`, `PengaturanJenisTagihanTable.tsx`, `PengaturanPeriodePembayaranTable.tsx`, `SistemPembayaranSection.tsx`, dan `PengaturanJenisTagihanPage.tsx`; ganti dengan module-level in-memory store/constants per sesi.
4. **Yang tetap memakai `localStorage`**:
   - Hanya sesi login: `auth_token`, `refresh_token`, `user_data` di `apiService.ts` dan `auth-storage` di `authStore.ts` agar user tidak ter-logout saat berpindah/refresh halaman.

---

## 4. Penghapusan Mock Server & Update Port `3000`

1. Hapus folder `mock/` (`mock/server.js`, `mock/db.json`).
2. `package.json`: Hapus script `"server"` dan `"dev:all"`; hapus `json-server` dan `concurrently` dari `devDependencies` (serta jalankan sinkronisasi lockfile jika perlu, atau bersihkan secara rapi tanpa merusak build).
3. `.env`: Set `VITE_API_BASE_URL=http://localhost:3000`, `VITE_API_TIMEOUT=10000`, `VITE_USE_MOCK_DATA=true`.
4. `vite.config.ts`: Ubah seluruh target proxy dari `http://localhost:3001` menjadi `http://localhost:3000` (atau `"/api": "http://localhost:3000"` beserta route proxy yang ada diarahkan ke `http://localhost:3000`).
5. `src/common/services/apiService.ts`: Ubah fallback `this.baseURL` dari `"http://localhost:3001"` menjadi `"http://localhost:3000"`.

---

## 5. Perbaikan 4 Penamaan File Typo

1. **`src/features/referensi/potongan/pages/AturanPotongaPage.tsx`** → rename ke `AturanPotonganPage.tsx`, ubah nama fungsi `AturanPotongaPage` → `AturanPotonganPage`, dan perbarui import di `src/common/routes/routeConfig.tsx`.
2. **`src/features/operasional/pages/MonitoringTagihanfMahasiswaPage.tsx`** → hapus file ini karena `MonitoringTagihanMahasiswaPage.tsx` yang benar sudah ada, sudah dipakai di `routeConfig.tsx`, dan file typo hanya berisi 1 baris re-export yang tidak di-import di mana pun.
3. **`src/features/tarif/components/FIlterDataTarifMataKuliahCard.tsx`** → rename ke `FilterDataTarifMataKuliahCard.tsx` (2-step rename untuk mengubah case di Windows) + perbarui import di `src/features/tarif/pages/TarifMataKuliahPage.tsx`.
4. **`src/features/transaksi/components/FIlterDataTagihanCard.tsx`** → rename ke `FilterDataTagihanCard.tsx` (2-step rename untuk mengubah case di Windows) + perbarui import di `src/features/transaksi/pages/TagihanPage.tsx`.

---

## 6. Verifikasi

Setelah seluruh implementasi selesai:
1. Pastikan tidak ada referensi tersisa ke `3001`, `mock/`, `AturanPotongaPage`, `MonitoringTagihanfMahasiswaPage`, `FIlterDataTarifMataKuliahCard`, `FIlterDataTagihanCard`, maupun `localStorage` di luar `auth`.
2. Jalankan `npm run build` (`tsc -b && vite build`) dan `npm run lint` dan pastikan bersih tanpa error.
3. Uji alur aplikasi di dev server (`npm run dev`) dengan `VITE_USE_MOCK_DATA=true` (atau verifikasi route & fungsi utama berjalan tanpa server mock).

