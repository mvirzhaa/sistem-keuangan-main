import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import { useAuth } from "../hooks/useAuth";
import { notifyError, notifySuccess } from "../../../common/helpers/toast";
import { validateLoginForm } from "../utils/validation";
import logoUika from "../../../assets/logo-uika.png";
import bgImage from "../../../assets/campus-uika.jpg";
import damask from "../../../assets/damask-light.png";

export default function LoginPage() {
  document.title = "Login - Sistem Keuangan";
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget =
    (location.state as { from?: { pathname?: string; search?: string } } | null)
      ?.from;
  const redirectPath = redirectTarget?.pathname
    ? `${redirectTarget.pathname}${redirectTarget.search || ""}`
    : "/dashboard";

  // Auth Hook
  const { isLoginLoading, error, isAuthenticated, login, clearError } = useAuth();

  // Local state
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  // Redirect jika sudah login
  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectPath, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectPath]);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Clear API error when user starts typing
    if (error) {
      clearError();
    }

    // Clear field error when user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const validation = validateLoginForm(
      formData.email,
      formData.password,
    );

    setErrors({
      email: validation.email,
      password: validation.password,
    });

    return validation.isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const result = await login({
      email: formData.email,
      password: formData.password,
    });

    if (result.success) {
      notifySuccess("Login berhasil", "Selamat datang di Sistem Informasi Keuangan.");
      navigate(redirectPath, { replace: true });
    } else {
      notifyError("Login gagal", result.error || "Periksa kembali email dan kata sandi Anda.");
    }
  };


  const handleEnter = (field: string) => {
    if (field === "email") {
      document.getElementById("password")?.focus();
    } else if (field === "password") {
      handleSubmit(new Event("submit") as any);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 bg-gray-100 bg-repeat"
      style={{ backgroundImage: `url(${damask})`, backgroundSize: "60px 60px" }}
    >
      <div className="w-full max-w-[1010px] min-h-[640px] grid grid-cols-1 lg:grid-cols-[1.37fr_1fr] bg-white rounded-[10px] overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.12)]">
        {/* Kiri: foto kampus */}
        <div
          className="relative hidden lg:block bg-emerald-900 bg-cover bg-top"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent from-45% to-black/55" />
          <div className="absolute left-[30px] right-5 bottom-[34px] text-white z-10">
            <div className="inline-block text-lime-300 text-base tracking-wide pb-2 mb-3.5 border-b-2 border-lime-300">
              SELAMAT DATANG
            </div>
            <div className="text-[30px] font-light leading-tight">Sistem Informasi Keuangan</div>
            <div className="text-[25px] font-bold">Universitas Ibn Khaldun Bogor</div>
          </div>
        </div>

        {/* Kanan: form login */}
        <div className="flex flex-col px-8 pt-[30px] pb-[22px]">
          <img src={logoUika} alt="Logo Universitas Ibn Khaldun Bogor" className="w-[100px] h-[100px] object-contain self-center mb-3.5" />
          <h1 className="text-center text-xl font-bold text-gray-800 mb-1">Masuk dan Verifikasi</h1>
          <p className="text-center text-[13px] text-gray-800 mb-[18px] leading-relaxed">
            Silakan masuk menggunakan akun petugas keuangan yang terdaftar.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col" noValidate>
            <label htmlFor="email" className="text-[13.5px] text-gray-800 font-medium mt-3.5">
              Email<span className="text-red-600">*</span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              placeholder="Masukkan email yang terdaftar"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleEnter("email"))}
              disabled={isLoginLoading}
              className="w-full border-0 border-b border-gray-300 px-0.5 py-[9px] outline-none text-[13.5px] bg-transparent focus:border-blue-700"
            />
            {errors.email && <span className="text-xs text-red-600 mt-1">{errors.email}</span>}

            <label htmlFor="password" className="text-[13.5px] text-gray-800 font-medium mt-3.5">
              Password<span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Masukkan password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                disabled={isLoginLoading}
                className="w-full border-0 border-b border-gray-300 px-0.5 py-[9px] pr-8 outline-none text-[13.5px] bg-transparent focus:border-blue-700"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Tampilkan password"
                className="absolute right-1.5 top-2.5 text-gray-600 cursor-pointer"
              >
                {showPassword ? <IoEyeOutline size={17} /> : <IoEyeOffOutline size={17} />}
              </button>
            </div>
            {errors.password && <span className="text-xs text-red-600 mt-1">{errors.password}</span>}

            {error && (
              <div
                role="alert"
                className="mt-3 p-2.5 bg-red-50 border border-red-200 rounded text-xs text-red-600 font-medium"
              >
                {error}
              </div>
            )}

            <div className="flex items-center justify-between mt-2.5 text-[12.5px]">
              <label htmlFor="rememberMe" className="flex items-center gap-1.5 cursor-pointer select-none text-gray-600">
                <input
                  id="rememberMe"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={isLoginLoading}
                  className="w-3.5 h-3.5 accent-blue-700"
                />
                Ingat saya
              </label>
              <a href="#" onClick={(e) => e.preventDefault()} className="text-blue-700 underline">
                Lupa kata sandi?
              </a>
            </div>

            <button
              type="submit"
              disabled={isLoginLoading}
              className="mt-[22px] h-[38px] rounded bg-blue-700 hover:bg-blue-800 disabled:opacity-70 text-white text-sm cursor-pointer flex items-center justify-center gap-2"
            >
              {isLoginLoading ? (
                <>
                  <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  Memproses...
                </>
              ) : (
                "Masuk"
              )}
            </button>
          </form>

          <div className="mt-auto pt-[18px] text-center text-xs text-gray-600">
            Powered By <b className="text-green-800">UCL</b>
          </div>
        </div>
      </div>
    </div>
  );
}
