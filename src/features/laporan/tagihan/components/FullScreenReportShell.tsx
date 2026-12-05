import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { IoChevronBack, IoPrintOutline } from "react-icons/io5";

interface FullScreenReportShellProps {
  id?: string;
  barTitle: string;
  onBack?: () => void;
  onPrint: () => void;
  children: React.ReactNode;
}

export const FullScreenReportShell: React.FC<FullScreenReportShellProps> = ({
  id,
  barTitle,
  onBack,
  onPrint,
  children,
}) => {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const content = (
    <div
      id={id}
      className="fixed inset-0 z-[9999] bg-white overflow-y-auto flex flex-col"
    >
      {/* Full-bleed Top Toolbar Bar matching image-1, image-3, image-5, image-6 */}
      <div className="sticky top-0 z-10 bg-gray-50 border-b border-gray-200 px-6 sm:px-10 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <span className="text-lg font-normal text-gray-500">{barTitle}</span>

        <div className="flex items-center gap-2">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="bg-sky-700 hover:bg-sky-800 text-white px-3.5 py-1.5 rounded text-sm font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <IoChevronBack size={15} />
              <span>Kembali ke Daftar</span>
            </button>
          )}
          <button
            type="button"
            onClick={onPrint}
            className="bg-sky-400 hover:bg-sky-500 text-white px-3.5 py-1.5 rounded text-sm font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <IoPrintOutline size={16} />
            <span>Cetak</span>
          </button>
        </div>
      </div>

      {/* Full-width White Report Document Body */}
      <div className="w-full flex-1 bg-white px-5 sm:px-6 py-5">{children}</div>
    </div>
  );

  if (typeof document === "undefined") {
    return content;
  }

  return createPortal(content, document.body);
};

export default FullScreenReportShell;
