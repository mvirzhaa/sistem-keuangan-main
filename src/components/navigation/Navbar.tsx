import logo from "../../assets/logo-uika.png";
import {
  IoMdPerson,
  IoMdArrowDropdown,
  IoMdMenu,
} from "react-icons/io";
import NavbarMenu from "./NavbarMenu";
import SidebarMenu from "./SidebarMenu";
import NavbarNotificationMenu from "./NavbarNotificationMenu";
import NavbarHelpMenu from "./NavbarHelpMenu";
import NavbarProfileModal from "./NavbarProfileModal";
import { useState, useRef, useEffect } from "react";
import { useAuth } from "../../features/auth/hooks/useAuth";
import { formatRoleName, getInitials } from "../../common/helpers/helpers";

function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="w-full relative z-40 print:hidden">
      <nav className="bg-header-pattern relative z-50 text-white">
        <div className="max-w-[1260px] mx-auto px-7 h-[96px] sm:h-[120px] flex justify-between items-center">
          <div className="flex items-center gap-4">
            {/* Hamburger menu hanya di mobile */}
            <button
              className="sm:hidden p-2 rounded hover:bg-black/10 transition-colors"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <IoMdMenu className="text-white text-2xl" />
            </button>
            <div className="w-[60px] h-[60px] sm:w-[72px] sm:h-[72px] bg-white rounded-[14px] grid place-items-center shadow-[0_2px_6px_rgba(0,0,0,0.12)] shrink-0">
              <img src={logo} alt="Logo" className="w-[46px] h-[46px] sm:w-14 sm:h-14 object-contain" />
            </div>
            <div className="hidden sm:block">
              <p className="text-[15px] font-light opacity-95 leading-tight">SIM Keuangan Mahasiswa</p>
              <p className="text-[22px] font-semibold tracking-[0.2px] mt-0.5 leading-tight">
                Universitas Ibn Khaldun
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:gap-5 text-[13px]">
            <span className="hidden sm:inline-flex items-center gap-1.5 opacity-95">
              <span className="inline-block w-[18px] h-3 rounded-[2px]" style={{ background: "linear-gradient(#e70011 50%, #fff 50%)" }} />
              ID
            </span>
            <NavbarNotificationMenu />
            <NavbarHelpMenu />
            <MenuAccount />
          </div>
        </div>
      </nav>
      {/* NavbarMenu hanya di desktop */}
      <div className="bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)] hidden sm:block relative z-40">
        <div className="max-w-[1260px] mx-auto px-7">
          <NavbarMenu />
        </div>
      </div>
      {/* SidebarMenu hanya di mobile */}
      <SidebarMenu open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </div>
  );
}

function MenuAccount() {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isOpen = isHovered || isClicked;

  const { user, activeRole } = useAuth();
  const userName = user?.nama || "Siddik Super Admin";
  const initials = getInitials(userName);

  // Click outside listener untuk menutup modal profil
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsClicked(false);
        setIsHovered(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsClicked((prev) => !prev);
  };

  const handleClose = () => {
    setIsClicked(false);
    setIsHovered(false);
  };

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button
        type="button"
        className={`p-1.5 sm:px-2 sm:py-1.5 flex items-center gap-3 rounded-md transition-colors duration-200 cursor-pointer text-white ${
          isOpen ? "" : "hover:bg-black/10"
        }`}
        onClick={handleClick}
        aria-label="User menu"
      >
        <IoMdPerson className="text-white text-lg shrink-0" title={initials} />
        <div className="hidden sm:block">
          <p className="text-white text-start text-sm font-medium max-w-[170px] truncate uppercase">
            {userName}
          </p>
          <p className="text-white text-xs font-normal text-start opacity-90">
            {(user as { jabatan?: string } | null)?.jabatan || formatRoleName(activeRole) || "Super Admin"}
          </p>
        </div>
        <IoMdArrowDropdown
          className={`text-white text-base hidden sm:block transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Profile Modal positioned below the button */}
      {isOpen && (
        <div className="absolute right-0 top-full pt-3 z-50 animate-fade-in">
          <NavbarProfileModal isOpen={isOpen} onClose={handleClose} />
        </div>
      )}
    </div>
  );
}

export default Navbar;
