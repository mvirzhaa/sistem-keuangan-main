import React from "react";

interface KopLaporanProps {
  title?: string;
  periode?: string;
  showTitle?: boolean;
  className?: string;
}

export const KopLaporan: React.FC<KopLaporanProps> = ({
  title = "TAGIHAN MAHASISWA",
  periode = "",
  showTitle = true,
  className = "",
}) => {
  return (
    <div className={`w-full mb-4 ${className}`}>
      {/* Header Container dengan Logo di Kiri & Identitas Kampus di Tengah */}
      <div className="grid grid-cols-[88px_1fr_88px] sm:grid-cols-[140px_1fr_140px] items-center pb-2.5">
        <div className="flex justify-center items-center">
          <img
            src="/images/logo-uika.png"
            alt="Logo Universitas Ibn Khaldun Bogor"
            className="w-16 h-16 sm:w-20 sm:h-20 object-contain"
          />
        </div>

        <div className="text-center">
          <h2 className="text-base sm:text-xl font-bold tracking-wide text-gray-900 uppercase">
            UNIVERSITAS IBN KHALDUN BOGOR
          </h2>
          <p className="text-xs text-gray-800 mt-0.5">
            Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor
          </p>
          <p className="text-[11px] sm:text-xs text-gray-800 mt-0.5">
            Website :uika-bogor.ac.id/ e-Mail :mail@uika-bogor.ac.id / Telepon :0251-8356884
          </p>
        </div>

        <div aria-hidden="true" />
      </div>

      {/* Garis Ganda Pembatas KOP */}
      <div className="w-full border-t border-b border-gray-900 h-[3px] my-1" />

      {/* Judul Laporan */}
      {showTitle && title && (
        <div className="text-center pt-3 pb-1">
          <h3 className="text-xs sm:text-sm font-bold text-gray-900 tracking-wide uppercase">
            {title} {periode ? `PERIODE ${periode.toUpperCase()}` : ""}
          </h3>
        </div>
      )}
    </div>
  );
};

export default KopLaporan;
