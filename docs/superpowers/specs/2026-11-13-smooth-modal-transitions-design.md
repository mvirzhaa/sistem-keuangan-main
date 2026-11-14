# Smooth Modal Transitions Design Specification

## Goal
Memberikan transisi buka dan tutup yang halus (**Fade backdrop + Zoom & Slide-up, ~200–220ms**) secara seragam ke seluruh dialog modal aplikasi, dimulai dengan contoh (*pilot*) di [`ProfilePage.tsx`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/features/auth/pages/ProfilePage.tsx) saat tombol **Ganti** diklik sebelum diterapkan ke sisa modal kustom lainnya.

## Scope
- **Termasuk**:
  - Definisi animasi CSS & keyframes di [`src/index.css`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/index.css).
  - Refactor lifecycle buka–tutup terpusat di [`BaseModal.tsx`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/components/modal/BaseModal.tsx) sehingga seluruh modal berbasis `BaseModal` otomatis mendapatkan transisi masuk dan keluar yang halus.
  - Migrasi 5 dialog modal overlay (`fixed inset-0`) yang sebelumnya ditulis manual ke `BaseModal`:
    1. Modal **Ganti Kata Sandi** di [`ProfilePage.tsx`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/features/auth/pages/ProfilePage.tsx) (**Fase 1 — Pilot**)
    2. [`ValidationModal.tsx`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/features/laporan/tagihan/components/ValidationModal.tsx) (**Fase 2**)
    3. [`UnggahExcelUktModal.tsx`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/features/operasional/components/UnggahExcelUktModal.tsx) (**Fase 2**)
    4. [`SalinDataTarifFormulirModal.tsx`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/features/tarif/components/SalinDataTarifFormulirModal.tsx) (**Fase 2**)
    5. [`SalinDataTarifUktModal.tsx`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/features/tarif/components/SalinDataTarifUktModal.tsx) (**Fase 2**)
- **Tidak termasuk (Out of Scope)**:
  - Dropdown/popover menu seperti [`NavbarProfileModal.tsx`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/components/navigation/NavbarProfileModal.tsx), notification menu, dan help menu di Navbar.

## Architecture & Approach
Menggunakan **CSS `@keyframes` + Managed Mount/Exit State** di [`BaseModal.tsx`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/components/modal/BaseModal.tsx) tanpa library eksternal (`framer-motion` tidak diperlukan).

### 1. Animasi CSS di `src/index.css`
Tambahkan `@keyframes` dan kelas utilitas berikut di [`src/index.css`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/index.css):
- **Modal Overlay / Backdrop**:
  - `.modal-backdrop-enter`: `modalBackdropIn 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards` (`opacity: 0` → `1`)
  - `.modal-backdrop-exit`: `modalBackdropOut 180ms cubic-bezier(0.4, 0, 1, 1) forwards` (`opacity: 1` → `0`)
- **Modal Dialog Panel**:
  - `.modal-panel-enter`: `modalPanelIn 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards` (`opacity: 0; transform: translateY(10px) scale(0.96)` → `opacity: 1; transform: translateY(0) scale(1)`)
  - `.modal-panel-exit`: `modalPanelOut 180ms cubic-bezier(0.4, 0, 1, 1) forwards` (`opacity: 1; transform: translateY(0) scale(1)` → `opacity: 0; transform: translateY(6px) scale(0.97)`)
- **Utilitas Kompatibilitas** (memperbaiki kelas yang sudah direferensikan di UI lain agar tidak menjadi kelas kosong):
  - `.animate-fade-in`, `.animate-scale-up`, `.animate-slide-in`
- **Aksesibilitas (`prefers-reduced-motion`)**:
  - Di dalam `@media (prefers-reduced-motion: reduce)`, durasi animasi modal dipersingkat (`0.01ms`) atau dinonaktifkan agar pengguna sensitif gerak tidak terganggu.

### 2. Siklus Hidup & Props `BaseModal.tsx`
- Export konstanta `MODAL_EXIT_DURATION_MS = 180`.
- Tambahkan state internal pada [`BaseModal`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/components/modal/BaseModal.tsx):
  - `isRendered` (`boolean`): menentukan apakah portal dirender ke `document.body`.
  - `isClosing` (`boolean`): menentukan kelas animasi yang aktif (`enter` vs `exit`).
- **Alur Transisi**:
  1. Saat `isOpen` berubah dari `false` → `true`: batalkan timer exit yang tertunda (jika ada), set `isRendered = true`, set `isClosing = false`. Backdrop memakai `.modal-backdrop-enter` dan panel memakai `.modal-panel-enter`.
  2. Saat `isOpen` berubah dari `true` → `false`: jika `isRendered` masih `true`, set `isClosing = true`. Backdrop memakai `.modal-backdrop-exit` dan panel memakai `.modal-panel-exit` (`pointer-events-none` selama exit agar tidak terjadi klik ganda saat menutup). Setelah `MODAL_EXIT_DURATION_MS` (atau `0ms` bila `prefers-reduced-motion`), set `isRendered = false` dan `isClosing = false`.
  3. Cleanup `document.body.style.overflow` dan listener `keydown` (`Escape`) tetap menjaga scroll lock selama `isRendered` aktif, dan dilepas bersih saat modal benar-benar selesai tertutup atau unmount.
- **Prop tambahan**:
  - `noPadding?: boolean` (default `false`): bila `true`, menghilangkan kelas default `p-6` pada container panel agar modal dengan header/footer full-width seperti modal Ganti Kata Sandi di [`ProfilePage.tsx`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/features/auth/pages/ProfilePage.tsx) mempertahankan layout aslinya tanpa bentrok padding Tailwind.

### 3. Alur Bertahap (2 Fase)
- **Fase 1 — Foundation + Pilot `ProfilePage`**:
  1. Tambah keyframes & utility animasi di [`src/index.css`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/index.css).
  2. Perbarui [`BaseModal.tsx`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/components/modal/BaseModal.tsx) dengan logika enter/exit lifecycle + `noPadding`.
  3. Migrasikan modal **Ganti Kata Sandi** di [`ProfilePage.tsx`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/features/auth/pages/ProfilePage.tsx) ke `<BaseModal isOpen={showPasswordModal} onClose={() => setShowPasswordModal(false)} showCloseButton={false} noPadding maxWidth="max-w-md" className="rounded-lg overflow-hidden border border-gray-200">`.
  4. **Verification Gate User**: User menguji tombol **Ganti** di Page Profil (buka, batal, close `X`, klik backdrop, `ESC`, dan submit) sebelum melanjutkan ke Fase 2.
- **Fase 2 — Rollout ke 4 Modal Kustom Lainnya**:
  1. Migrasikan [`ValidationModal.tsx`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/features/laporan/tagihan/components/ValidationModal.tsx) ke `BaseModal`.
  2. Migrasikan [`UnggahExcelUktModal.tsx`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/features/operasional/components/UnggahExcelUktModal.tsx) ke `BaseModal`.
  3. Migrasikan [`SalinDataTarifFormulirModal.tsx`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/features/tarif/components/SalinDataTarifFormulirModal.tsx) ke `BaseModal`.
  4. Migrasikan [`SalinDataTarifUktModal.tsx`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/features/tarif/components/SalinDataTarifUktModal.tsx) ke `BaseModal`.
  5. Audit seluruh `src/` untuk memastikan tidak ada overlay dialog `fixed inset-0` terpisah yang tertinggal tanpa transisi `BaseModal`.

## Testing & Verification Strategy
- **Unit/DOM Verification** (Node test + pemeriksaan CSS/komponen):
  - Memverifikasi definisi keyframes & utility animasi di `src/index.css`.
  - Memverifikasi logika state enter/exit `BaseModal` (tunda unmount selama `MODAL_EXIT_DURATION_MS`, cancel timeout saat dibuka ulang cepat, `pointer-events-none` saat closing, support `noPadding` & `Escape`).
  - Memverifikasi semua target modal memakai `BaseModal` dan tidak ada lagi `fixed inset-0` manual di 5 modal target.
- **Build & Type Check**:
  - `npx tsc --noEmit` dan `npm run build` harus lolos (`exit 0`) setelah Fase 1 dan Fase 2.
- **Manual Check oleh User (Akhir Fase 1)**:
  - Mengetes langsung interaksi tombol **Ganti** di halaman `/profil` melalui dev server (`npm run dev`).

