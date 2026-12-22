import { FaUser, FaThLarge, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/hooks/useAuth";
import { formatRoleName, getInitials } from "../../common/helpers/helpers";
import { ROUTES } from "../../common/routes/routes";
import damaskGreen from "../../assets/damask-green.png";

interface NavbarProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NavbarProfileModal({ isOpen, onClose }: NavbarProfileModalProps) {
  const navigate = useNavigate();
  const { user, activeRole, logout } = useAuth();

  if (!isOpen) return null;

  const userName = user?.nama || "Super Admin";
  const userInitials = getInitials(userName);
  const jabatan = (user as { jabatan?: string } | null)?.jabatan || formatRoleName(activeRole) || "Super Admin";

  const go = (path: string) => {
    onClose();
    navigate(path);
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      onClose();
      navigate(ROUTES.LOGIN);
    }
  };

  const tombol =
    "flex-1 flex items-center justify-center gap-1.5 h-[34px] px-2 bg-white border border-gray-300 rounded-[5px] text-[13px] text-gray-600 hover:bg-gray-100 hover:border-gray-400 active:scale-[0.98] transition cursor-pointer";

  return (
    <div className="relative w-[280px]">
      {/* segitiga penunjuk ke tombol pengguna */}
      <span className="absolute -top-[7px] right-[18px] w-0 h-0 border-l-[8px] border-r-[8px] border-b-[8px] border-l-transparent border-r-transparent border-b-white" />

      <div className="rounded-[10px] overflow-hidden bg-white border border-white shadow-[0_8px_28px_rgba(0,0,0,0.22)]">
        {/* Kepala: motif damask hijau */}
        <div
          className="px-5 pt-5 pb-6 text-center bg-green-800"
          style={{ backgroundImage: `url(${damaskGreen})`, backgroundSize: "120px 120px" }}
        >
          <div className="mx-auto mb-3 w-[90px] h-[90px] rounded-full bg-gray-600 p-[8px] shadow-sm">
            <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center">
              <span className="text-[30px] font-bold text-white tracking-wide select-none">{userInitials}</span>
            </div>
          </div>
          <h3 className="text-[15px] font-bold text-white/95 uppercase leading-snug">{userName}</h3>
          <p className="mt-2 text-[13px] text-white/90 leading-snug">{jabatan}</p>
          <p className="text-[13px] text-white/90 leading-snug">Universitas Ibn Khaldun</p>
        </div>

        {/* Kaki: tiga tombol */}
        <div className="flex gap-1 px-3 py-2.5 bg-gray-50">
          <button type="button" className={tombol} onClick={() => go(ROUTES.PROFILE)}>
            <FaUser className="text-[12px] text-gray-600" />
            Profil
          </button>
          <button type="button" className={tombol} onClick={() => go(ROUTES.DASHBOARD)}>
            <FaThLarge className="text-[12px] text-gray-600" />
            Menu
          </button>
          <button type="button" className={tombol} onClick={handleLogout}>
            <FaSignOutAlt className="text-[12px] text-gray-600" />
            Keluar
          </button>
        </div>
      </div>
    </div>
  );
}
