import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaImage, FaPencilAlt, FaSignOutAlt, FaTimes } from "react-icons/fa";
import { IoClose, IoEyeOutline, IoEyeOffOutline, IoCheckmarkCircle } from "react-icons/io5";
import { useAuth } from "../hooks/useAuth";
import { getInitials } from "../../../common/helpers/helpers";
import { ROUTES } from "../../../common/routes/routes";
import apiService, { USE_MOCK_DATA } from "../../../common/services/apiService";
import { notifyError, notifySuccess, notifyWarning } from "../../../common/helpers/toast";
import BaseModal from "../../../components/modal/BaseModal";
import logoUika from "../../../assets/logo-uika.png";
import bgKampus from "../../../assets/background-uika.jpg";
import damaskNavy from "../../../assets/damask-navy.png";

/** Ikon titik 3x3 untuk tombol "Daftar Modul" */
function IconModul() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
      {[1.5, 7, 12.5].flatMap((y) => [1.5, 7, 12.5].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.3" />))}
    </svg>
  );
}

export default function ProfilePage() {
  document.title = "Profil Pengguna - Sistem Informasi Keuangan UIKA";
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const userName = user?.nama || "Super Admin";
  const userEmail = user?.email || "-";
  const initials = getInitials(userName);
  const fotoKey = `simka_foto_profil_${user?.id || "default"}`;

  // Foto profil (disimpan di browser)
  const [foto, setFoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    try {
      setFoto(localStorage.getItem(fotoKey));
    } catch {
      setFoto(null);
    }
  }, [fotoKey]);

  // Ganti kata sandi
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPw, setShowPw] = useState({ lama: false, baru: false, ulang: false });
  const [passwordError, setPasswordError] = useState("");
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      notifyWarning("Format foto harus JPG, PNG, atau WEBP");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      notifyWarning("Ukuran foto maksimal 2MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const data = ev.target?.result as string | undefined;
      if (!data) return;
      setFoto(data);
      try {
        localStorage.setItem(fotoKey, data);
      } catch {
        /* penyimpanan browser penuh / diblokir: foto tetap tampil sampai halaman dimuat ulang */
      }
      notifySuccess("Foto profil berhasil diperbarui");
    };
    reader.readAsDataURL(file);
  };

  const handleHapusFoto = () => {
    setFoto(null);
    try {
      localStorage.removeItem(fotoKey);
    } catch {
      /* abaikan */
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
    notifySuccess("Foto profil dikembalikan ke inisial nama");
  };

  const tutupModal = () => {
    setShowPasswordModal(false);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordError("");
  };

  const handleSimpanPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword) return setPasswordError("Kata sandi saat ini wajib diisi");
    if (newPassword.length < 10 || !/[a-z]/.test(newPassword) || !/[A-Z]/.test(newPassword) || !/\d/.test(newPassword))
      return setPasswordError("Kata sandi baru minimal 10 karakter dan memuat huruf besar, huruf kecil, serta angka");
    if (newPassword === currentPassword) return setPasswordError("Kata sandi baru harus berbeda dari kata sandi saat ini");
    if (newPassword !== confirmPassword) return setPasswordError("Konfirmasi kata sandi baru tidak cocok");

    setSaving(true);
    try {
      if (!USE_MOCK_DATA) {
        await apiService.post("/auth/change-password", { password_lama: currentPassword, password_baru: newPassword });
      }
      tutupModal();
      notifySuccess("Kata sandi berhasil diperbarui");
    } catch (err) {
      const msg = (err as { message?: string })?.message || "Gagal mengganti kata sandi";
      setPasswordError(msg);
      notifyError(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      navigate(ROUTES.LOGIN);
    }
  };

  const kartu = "bg-white rounded-[3px] border-t-2 border-t-green-800 shadow-[0_1px_3px_rgba(0,0,0,0.12)]";
  const inputPw = "w-full px-3 py-2 pr-10 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-700";
  const pwField = (
    label: string,
    value: string,
    setValue: (v: string) => void,
    key: "lama" | "baru" | "ulang",
    placeholder: string,
    autoComplete: string,
  ) => (
    <div>
      <label className="block text-[13px] font-semibold text-blue-700 mb-1">
        {label}
        <span className="text-red-500">*</span>
      </label>
      <div className="relative">
        <input
          type={showPw[key] ? "text" : "password"}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={inputPw}
        />
        <button
          type="button"
          onClick={() => setShowPw((s) => ({ ...s, [key]: !s[key] }))}
          className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 cursor-pointer"
          aria-label={showPw[key] ? "Sembunyikan" : "Tampilkan"}
        >
          {showPw[key] ? <IoEyeOffOutline size={18} /> : <IoEyeOutline size={18} />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen w-full bg-emerald-900 bg-cover bg-center bg-fixed" style={{ backgroundImage: `url(${bgKampus})` }}>
      {/* lapisan garis diagonal tipis */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: "repeating-linear-gradient(135deg, rgba(255,255,255,0.14) 0 1px, transparent 1px 5px)" }}
      />

      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-gray-900 text-white px-4 py-3 rounded-lg shadow-xl text-sm flex items-center gap-2 border border-gray-700 animate-fade-in">
          <IoCheckmarkCircle className="text-emerald-400 text-lg shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="relative px-3 sm:px-6 py-6 sm:py-6">
        {/* bingkai kaca */}
        <div className="mx-auto max-w-[828px] rounded-[18px] bg-white/25 backdrop-blur-[1px] p-3 sm:p-[17px] shadow-[0_6px_30px_rgba(0,0,0,0.15)]">
          <div className="rounded-[14px] overflow-hidden bg-gray-100">
            {/* Kepala biru motif damask */}
            <header
              className="bg-navy px-5 sm:px-7 py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-3"
              style={{ backgroundImage: `url(${damaskNavy})`, backgroundSize: "120px 120px" }}
            >
              <div className="flex items-center gap-3.5 flex-1 min-w-0">
                <div className="w-[68px] h-[68px] shrink-0 rounded-[18px] bg-white flex items-center justify-center shadow-sm">
                  <img src={logoUika} alt="Logo UIKA" className="w-[52px] h-[52px] object-contain" />
                </div>
                <div className="min-w-0">
                  <p className="text-white/95 text-[13px] leading-tight">SIM Keuangan Mahasiswa</p>
                  <p className="text-white text-[15px] sm:text-[16px] font-semibold tracking-wide leading-tight mt-1 uppercase">Universitas Ibn Khaldun</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => navigate(ROUTES.DASHBOARD)}
                  className="h-[34px] px-3.5 rounded-[6px] bg-blue-900 hover:bg-blue-950 text-white text-[13px] flex items-center gap-2.5 transition cursor-pointer"
                >
                  <IconModul />
                  Daftar Modul
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="h-[34px] px-3.5 rounded-[6px] bg-blue-900 hover:bg-blue-950 text-white text-[13px] flex items-center gap-2.5 transition cursor-pointer"
                >
                  <FaSignOutAlt className="text-[12px]" />
                  Keluar
                </button>
              </div>
            </header>

            {/* Isi */}
            <div className="px-4 sm:px-[34px] pt-[17px] pb-8 grid grid-cols-1 md:grid-cols-[1fr_236px] gap-[25px]">
              <div className="space-y-[17px] min-w-0">
                {/* Verifikasi Email */}
                <section className={`${kartu} px-[9px] pt-3 pb-2`}>
                  <h2 className="text-[18px] font-semibold text-gray-800 mb-[22px]">Verifikasi Email</h2>
                  <p className="text-[13px] text-gray-800 leading-[1.35] mb-[22px]">
                    Jika ingin mengubah alamat email, silakan menghubungi admin Perguruan Tinggi.
                  </p>
                  <label className="block text-[13px] font-semibold text-blue-700 mb-1">
                    Email Pribadi<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={userEmail}
                    className="w-full h-[29px] px-2.5 bg-gray-100 border border-gray-300 text-[13px] text-gray-600 cursor-not-allowed outline-none"
                  />
                  <p className="text-[13px] text-emerald-600 mt-1">Email sudah diverifikasi</p>
                </section>

                {/* Keamanan Akun */}
                <section className={`${kartu} px-[9px] pt-3 pb-6`}>
                  <h2 className="text-[18px] font-semibold text-gray-800 mb-[22px]">Keamanan Akun</h2>
                  <div className="flex items-start justify-between gap-4 pb-10 border-b border-gray-200">
                    <div className="max-w-[340px]">
                      <p className="text-[13px] font-semibold text-blue-700 mb-1">Kata Sandi</p>
                      <p className="text-[13px] text-gray-800 leading-[1.35]">
                        Disarankan untuk mengganti kata sandi secara berkala untuk menjaga keamanan akun anda
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setPasswordError("");
                        setShowPasswordModal(true);
                      }}
                      className="mr-0 sm:mr-[35px] shrink-0 h-[25px] px-2.5 rounded-[2px] bg-amber-500 hover:bg-amber-500 border border-amber-500 text-white text-[11.5px] flex items-center gap-1 transition cursor-pointer"
                    >
                      <FaPencilAlt className="text-[9px]" />
                      Ganti
                    </button>
                  </div>
                </section>
              </div>

              {/* Foto Profil */}
              <aside className={`${kartu} self-start px-3 pt-3 pb-3`}>
                <h2 className="text-[18px] font-semibold text-gray-800 text-center mb-[22px]">Foto Profil</h2>
                <div className="mx-auto w-[190px] h-[134px] bg-gray-800 border border-gray-300 shadow-[0_1px_2px_rgba(0,0,0,0.25)] flex items-center justify-center overflow-hidden">
                  {foto ? (
                    <img src={foto} alt="Foto profil" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-white text-[52px] font-bold tracking-wide select-none">{initials}</span>
                  )}
                </div>
                <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFileChange} className="hidden" />
                <div className="mt-[26px] flex justify-center gap-[3px]">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="h-[29px] px-2.5 rounded-[2px] bg-blue-700 hover:bg-blue-800 text-white text-[12.5px] whitespace-nowrap flex items-center gap-1 transition cursor-pointer"
                  >
                    <FaImage className="text-[11px]" />
                    Ganti Foto
                  </button>
                  <button
                    type="button"
                    onClick={handleHapusFoto}
                    disabled={!foto}
                    className="h-[29px] px-2.5 rounded-[2px] bg-red-600 hover:bg-red-700 disabled:bg-red-300 disabled:cursor-not-allowed text-white text-[12.5px] whitespace-nowrap flex items-center gap-1 transition cursor-pointer"
                  >
                    <FaTimes className="text-[11px]" />
                    Hapus Foto
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Ganti Kata Sandi */}
      <BaseModal
        isOpen={showPasswordModal}
        onClose={tutupModal}
        showCloseButton={false}
        noPadding
        maxWidth="max-w-md"
        className="rounded-lg overflow-hidden border border-gray-200"
      >
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-800 text-base">Ganti Kata Sandi</h3>
          <button type="button" onClick={tutupModal} className="text-gray-400 hover:text-gray-600 p-1 cursor-pointer" aria-label="Tutup">
            <IoClose size={20} />
          </button>
        </div>
        <form onSubmit={handleSimpanPassword} className="p-6 space-y-4">
          {passwordError && <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded">{passwordError}</div>}
          {pwField("Kata Sandi Saat Ini", currentPassword, setCurrentPassword, "lama", "Masukkan kata sandi saat ini", "current-password")}
          {pwField("Kata Sandi Baru", newPassword, setNewPassword, "baru", "Min. 10 karakter, huruf besar, kecil & angka", "new-password")}
          {pwField("Konfirmasi Kata Sandi Baru", confirmPassword, setConfirmPassword, "ulang", "Ulangi kata sandi baru", "new-password")}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
            <button type="button" onClick={tutupModal} className="px-4 py-2 border border-gray-300 text-gray-700 text-xs font-semibold rounded hover:bg-gray-50 cursor-pointer">
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white text-xs font-semibold rounded shadow-sm cursor-pointer"
            >
              {saving ? "Menyimpan..." : "Simpan Kata Sandi"}
            </button>
          </div>
        </form>
      </BaseModal>
    </div>
  );
}
