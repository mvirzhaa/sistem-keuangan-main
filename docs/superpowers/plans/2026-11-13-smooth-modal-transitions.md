# Smooth Modal Transitions Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menambahkan transisi buka–tutup modal yang halus (*Fade backdrop + Zoom & Slide-up*, ~200–220ms) secara terpusat di [`BaseModal.tsx`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/components/modal/BaseModal.tsx) dan [`src/index.css`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/index.css), dimulai dengan pilot di tombol **Ganti** pada [`ProfilePage.tsx`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/features/auth/pages/ProfilePage.tsx), lalu menyeragamkan 4 modal overlay kustom lainnya.

**Architecture:** Animasi enter (`220ms cubic-bezier(0.16, 1, 0.3, 1)`) dan exit (`180ms cubic-bezier(0.4, 0, 1, 1)`) didefinisikan di `src/index.css` beserta `@media (prefers-reduced-motion: reduce)`. `BaseModal` memakai helper murni [`modalTransition.ts`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/components/modal/modalTransition.ts) untuk mengelola siklus hidup render (`isRendered` + `isClosing`) sehingga DOM baru di-unmount setelah animasi keluar selesai (`MODAL_EXIT_DURATION_MS = 180`), lalu 5 dialog modal overlay kustom dimigrasikan ke `BaseModal`.

**Tech Stack:** React 19, TypeScript, Tailwind CSS v4 (`@import "tailwindcss"`), CSS `@keyframes`, Node 24 `--test`, Vite (`npm run build`).

**Spec:** [`docs/superpowers/specs/2026-11-13-smooth-modal-transitions-design.md`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/docs/superpowers/specs/2026-11-13-smooth-modal-transitions-design.md)

## Global Constraints

- **Animasi**: Backdrop fade `opacity 0 -> 1` (`220ms cubic-bezier(0.16, 1, 0.3, 1)`) dan `1 -> 0` (`180ms cubic-bezier(0.4, 0, 1, 1)`). Panel zoom & slide-up `translateY(10px) scale(0.96) -> translateY(0) scale(1)` saat enter dan `translateY(0) scale(1) -> translateY(6px) scale(0.97)` saat exit.
- **Durasi unmount**: Konstanta `MODAL_EXIT_DURATION_MS = 180`; pada `prefers-reduced-motion: reduce`, durasi transisi CSS minimal (`0.01ms`) dan timeout unmount `0ms`.
- **Tanpa dependency baru**: Tidak menambah `framer-motion` atau library animasi eksternal ke `package.json`.
- **Out of scope**: Dropdown/popover Navbar (`NavbarProfileModal.tsx`, help menu, notification menu) tidak diubah.
- **Eksekusi 2 fase**: Selesaikan Fase 1 (Task 1–3, pilot `ProfilePage.tsx`) dan berhenti untuk uji manual user di browser sebelum masuk Fase 2 (Task 4–5).

## Review Focus

- **Rapid close -> reopen mid-exit**: Jika modal ditutup lalu dibuka lagi sebelum `180ms`, timer unmount sebelumnya wajib dibatalkan (`clearTimeout`) agar modal yang baru dibuka tidak ikut tertutup.
- **Clicks during exit (`isClosing = true`)**: Backdrop & panel wajib memiliki `pointer-events-none` selama fase keluar supaya klik ganda tidak memicu `onClose` ulang atau submit form.
- **Scroll lock restoration**: `document.body.style.overflow` diset `"hidden"` selama `isRendered === true`, dan dikembalikan `"unset"` saat exit selesai atau komponen unmount.
- **Custom header full-width (`noPadding`)**: `ProfilePage` memakai header `bg-gray-50 border-b` full-width; `BaseModal` harus mendukung `noPadding?: boolean` agar kelas `p-6` tidak menimpa layout tanpa bergantung pada urutan CSS Tailwind.
- **Initial mount closed (`isOpen = false`)**: Render awal dalam keadaan tertutup tidak boleh memicu state `isClosing` atau memunculkan portal ke DOM.

---

### Task 1: Keyframes & Utility Animasi di `src/index.css` (Fase 1)

**Files:**
- Modify: `src/index.css`
- Test: `modal-task1.test.mjs` (di scratch directory)

**Interfaces:**
- Produces CSS classes di `src/index.css`: `.modal-backdrop-enter`, `.modal-backdrop-exit`, `.modal-panel-enter`, `.modal-panel-exit`, `.animate-fade-in`, `.animate-scale-up`, `.animate-slide-in`.

- [ ] **Step 1: Write the failing test**

Verifikasi bahwa `src/index.css` memuat `@keyframes modalBackdropIn`, `modalBackdropOut`, `modalPanelIn`, `modalPanelOut`, kelas `.modal-backdrop-enter`, `.modal-backdrop-exit`, `.modal-panel-enter`, `.modal-panel-exit`, kelas kompatibilitas `.animate-fade-in`, `.animate-scale-up`, `.animate-slide-in`, dan blok `@media (prefers-reduced-motion: reduce)`.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test "<scratch>/modal-task1.test.mjs"`
Expected: FAIL karena `src/index.css` belum memiliki keyframes & kelas animasi tersebut.

- [ ] **Step 3: Implement `@keyframes`, animation utility classes, dan `prefers-reduced-motion` di `src/index.css`**

Tambahkan keyframes enter/exit dengan timing `220ms cubic-bezier(0.16, 1, 0.3, 1)` (enter) dan `180ms cubic-bezier(0.4, 0, 1, 1)` (exit) di akhir [`src/index.css`](file:///c:/engineer/projects/sistem-keuangan/sistem-keuangan-main/src/index.css), beserta `.animate-fade-in`, `.animate-scale-up`, dan `.animate-slide-in`.

- [ ] **Step 4: Run test & verify build**

Run: `node --test "<scratch>/modal-task1.test.mjs"` dan `npm run build`
Expected: PASS & build exit 0.

---

### Task 2: Lifecycle Enter/Exit di `modalTransition.ts` & `BaseModal.tsx` (Fase 1)

**Files:**
- Create: `src/components/modal/modalTransition.ts`
- Modify: `src/components/modal/BaseModal.tsx`
- Test: `modal-task2.test.mjs` (di scratch directory)

**Interfaces:**
- Consumes CSS classes dari Task 1 (`.modal-backdrop-enter`, `.modal-backdrop-exit`, `.modal-panel-enter`, `.modal-panel-exit`).
- Produces dari `modalTransition.ts`:
  - `export const MODAL_EXIT_DURATION_MS = 180`
  - `export function getModalAnimationClasses(isClosing: boolean): { backdropClass: string; panelClass: string }`
  - `export function createModalLifecycleController(...)` atau helper murni `getExitDelayMs(reducedMotion: boolean): number` dan transisi state `resolveNextModalState(...)`.
- Produces dari `BaseModal.tsx`:
  - `BaseModalProps` dengan tambahan `noPadding?: boolean`.
  - Delayed unmount (`MODAL_EXIT_DURATION_MS`), cancel timeout saat re-open cepat, `pointer-events-none` selama `isClosing`, `Escape` handling, dan cleanup `document.body.style.overflow`.

- [ ] **Step 1: Write the failing test**

Uji:
1. `MODAL_EXIT_DURATION_MS === 180`.
2. `getModalAnimationClasses(false)` mengembalikan kelas enter; `getModalAnimationClasses(true)` mengembalikan kelas exit + `pointer-events-none`.
3. `getExitDelayMs(false) === 180` dan `getExitDelayMs(true) === 0`.
4. `BaseModal.tsx` menggunakan `modalTransition`, mengelola `isRendered` & `isClosing`, membatalkan `clearTimeout` saat re-open, mendukung `noPadding`, tidak langsung `if (!isOpen) return null;` sebelum exit selesai, serta menutup pada tombol `Escape`.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test "<scratch>/modal-task2.test.mjs"`
Expected: FAIL karena `modalTransition.ts` belum ada dan `BaseModal.tsx` masih langsung `if (!isOpen) return null;`.

- [ ] **Step 3: Implement `modalTransition.ts` dan perbarui `BaseModal.tsx`**

Buat `src/components/modal/modalTransition.ts` lalu perbarui `src/components/modal/BaseModal.tsx` menggunakan `isRendered`, `isClosing`, `closeTimerRef`, `getModalAnimationClasses`, `getExitDelayMs`, dan `noPadding = false`.

- [ ] **Step 4: Run test & verify build**

Run: `node --test "<scratch>/modal-task2.test.mjs"` dan `npm run build`
Expected: PASS & build exit 0.

---

### Task 3: Pilot Migrasi Modal "Ganti Kata Sandi" di `ProfilePage.tsx` (Akhir Fase 1 — Pause untuk Preview User)

**Files:**
- Modify: `src/features/auth/pages/ProfilePage.tsx:216-325`
- Test: `modal-task3.test.mjs` (di scratch directory)

**Interfaces:**
- Consumes `BaseModal` dari Task 2 (`isOpen`, `onClose`, `showCloseButton={false}`, `noPadding`, `maxWidth="max-w-md"`, `className="rounded-lg overflow-hidden border border-gray-200"`).

- [ ] **Step 1: Write the failing test**

Verifikasi `ProfilePage.tsx` mengimpor `BaseModal`, merender modal Ganti Kata Sandi dengan `<BaseModal ... noPadding showCloseButton={false} ...>`, dan tidak lagi memiliki wrapper overlay manual `fixed inset-0 z-50 bg-black/50`.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test "<scratch>/modal-task3.test.mjs"`
Expected: FAIL karena `ProfilePage.tsx` masih memakai `<div className="fixed inset-0 ...">` manual.

- [ ] **Step 3: Update `ProfilePage.tsx` menggunakan `BaseModal`**

Ganti blok conditional `{showPasswordModal && (<div className="fixed inset-0 ..."> ... </div>)}` dengan `<BaseModal isOpen={showPasswordModal} onClose={() => setShowPasswordModal(false)} showCloseButton={false} noPadding maxWidth="max-w-md" className="rounded-lg overflow-hidden border border-gray-200">` dengan isi header & form yang persis sama.

- [ ] **Step 4: Run test, `npx tsc --noEmit`, & `npm run build`**

Run: `node --test "<scratch>/modal-task3.test.mjs"` dan `npx tsc --noEmit` dan `npm run build`
Expected: PASS, 0 TS error, & build exit 0.
**Gate Fase 1:** Berhenti sementara dan minta user menguji klik tombol **Ganti** di `/profil` (buka, tutup lewat `X`, `Batal`, backdrop, `ESC`, dan submit) sebelum melanjutkan ke Fase 2.

---

### Task 4: Migrasi 4 Modal Overlay Kustom Lainnya ke `BaseModal` (Fase 2)

**Files:**
- Modify: `src/features/laporan/tagihan/components/ValidationModal.tsx`
- Modify: `src/features/operasional/components/UnggahExcelUktModal.tsx`
- Modify: `src/features/tarif/components/SalinDataTarifFormulirModal.tsx`
- Modify: `src/features/tarif/components/SalinDataTarifUktModal.tsx`
- Test: `modal-task4.test.mjs` (di scratch directory)

**Interfaces:**
- Consumes `BaseModal` dari Task 2 (menghapus duplikasi `createPortal`, `useEffect` Escape/scroll lock, dan `fixed inset-0` overlay di keempat file).

- [ ] **Step 1: Write the failing test**

Verifikasi keempat komponen (`ValidationModal.tsx`, `UnggahExcelUktModal.tsx`, `SalinDataTarifFormulirModal.tsx`, `SalinDataTarifUktModal.tsx`) mengimpor & menggunakan `BaseModal`, tidak mengandung `fixed inset-0` manual, dan tidak menduplikasi `createPortal` atau listener `Escape` sendiri.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test "<scratch>/modal-task4.test.mjs"`
Expected: FAIL karena keempat file masih memakai overlay manual `fixed inset-0`.

- [ ] **Step 3: Migrasikan 4 modal kustom ke `BaseModal`**

- `ValidationModal.tsx`: wrap isi dengan `<BaseModal isOpen={isOpen} onClose={onClose} showCloseButton={false} noPadding maxWidth="max-w-sm" className="rounded-lg p-6 sm:p-7">`.
- `UnggahExcelUktModal.tsx`: hapus `createPortal`, `useEffect` Escape, dan `if (!isOpen) return null;`, lalu wrap isi dengan `<BaseModal isOpen={isOpen} onClose={onClose} showCloseButton={false} noPadding maxWidth="max-w-[620px]" className="rounded-lg p-6 sm:p-7">`.
- `SalinDataTarifFormulirModal.tsx`: hapus `createPortal`, `useEffect` Escape/scroll lock, dan `if (!isOpen) return null;`, lalu wrap isi dengan `<BaseModal isOpen={isOpen} onClose={onClose} showCloseButton={false} noPadding maxWidth="max-w-4xl" className="rounded-2xl p-8">`.
- `SalinDataTarifUktModal.tsx`: hapus `createPortal`, `useEffect` Escape/scroll lock, dan `if (!isOpen) return null;`, lalu wrap isi dengan `<BaseModal isOpen={isOpen} onClose={onClose} showCloseButton={false} noPadding maxWidth="max-w-4xl" className="rounded-2xl p-8">`.

- [ ] **Step 4: Run test & `npm run build`**

Run: `node --test "<scratch>/modal-task4.test.mjs"` dan `npm run build`
Expected: PASS & build exit 0.

---

### Task 5: Audit Menyeluruh Seluruh Modal & Final Build Verification (Fase 2)

**Files:**
- Check all `src/**/*.{ts,tsx,css}`
- Test: run all `modal-task1`..`modal-task4` + repo audit (`fixed inset-0` hanya boleh ada di `BaseModal.tsx`)

- [ ] **Step 1: Audit seluruh `src/`**

Pastikan `fixed inset-0` di seluruh `src/` hanya muncul di `src/components/modal/BaseModal.tsx` (tidak ada dialog modal terpisah yang terlewat).

- [ ] **Step 2: Verifikasi akhir**

Run seluruh test `modal-task1.test.mjs` .. `modal-task4.test.mjs`, `npx tsc --noEmit`, dan `npm run build`.
Expected: seluruh test PASS, 0 error TypeScript, `vite build` exit 0.

