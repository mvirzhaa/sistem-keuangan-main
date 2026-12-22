import { Link, useLocation } from "react-router-dom";
import { FaChevronRight, FaFile } from "react-icons/fa";
import { useMemo } from "react";
import { menuList, type MenuItem } from "../navigation/MenuData";

function Breadcrumb() {
  const location = useLocation();
  const currentPath = location.pathname;

  const breadcrumbItems = useMemo(() => {
    const normalizedPath =
      currentPath.length > 1 && currentPath.endsWith("/")
        ? currentPath.slice(0, -1)
        : currentPath;

    // Fungsi untuk mencari breadcrumb berdasarkan path persis
    const findBreadcrumbPath = (
      items: MenuItem[],
      targetPath: string,
      current: MenuItem[] = [],
    ): MenuItem[] | null => {
      for (const item of items) {
        const newPath = [...current, item];

        // Jika item ini adalah target, kembalikan path
        if (item.route === targetPath) {
          return newPath;
        }

        // Jika item memiliki children, cari di dalamnya
        if (item.children) {
          const result = findBreadcrumbPath(item.children, targetPath, newPath);
          if (result) return result;
        }
      }

      return null;
    };

    // Temukan breadcrumb untuk path saat ini
    let breadcrumbPath = findBreadcrumbPath(menuList, normalizedPath);

    // Fallback prefix match jika exact match tidak ditemukan
    if (!breadcrumbPath) {
      const findPrefixPath = (
        items: MenuItem[],
        targetPath: string,
        current: MenuItem[] = [],
      ): MenuItem[] | null => {
        for (const item of items) {
          const newPath = [...current, item];
          if (item.children) {
            const res = findPrefixPath(item.children, targetPath, newPath);
            if (res) return res;
          }
          if (
            item.route &&
            targetPath.startsWith(item.route) &&
            item.route !== "/" &&
            item.route !== "/dashboard"
          ) {
            return newPath;
          }
        }
        return null;
      };
      breadcrumbPath = findPrefixPath(menuList, normalizedPath);
    }

    // Jika tetap tidak ditemukan, tampilkan Dashboard
    if (!breadcrumbPath || breadcrumbPath.length === 0) {
      return [{ label: "Dashboard", path: "/dashboard", active: true }];
    }

    // Ubah hasil menjadi format breadcrumb
    return breadcrumbPath.map((item, index) => ({
      label: item.menu,
      path: item.route || "#",
      active: index === breadcrumbPath.length - 1,
    }));
  }, [currentPath]);

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-[13px] text-gray-800">
        <li>
          <Link to="/dashboard" className="flex items-center gap-2 text-gray-800 hover:text-green-800 transition-colors">
            <FaFile className="text-[11px]" />
            Beranda
          </Link>
        </li>

        {breadcrumbItems
          .filter((item) => !(item.label === "Dashboard" && item.path === "/dashboard"))
          .map((item, index) => (
            <li key={`${item.path}-${index}`} className="flex items-center gap-2">
              <FaChevronRight className="text-[9px] text-gray-400" />
              {item.active ? (
                <span className="text-gray-800">{item.label}</span>
              ) : item.path && item.path !== "#" ? (
                <Link to={item.path} className="text-gray-500 hover:text-green-800 transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-gray-500 cursor-default">{item.label}</span>
              )}
            </li>
          ))}
      </ol>
    </nav>
  );
}

export default Breadcrumb;
