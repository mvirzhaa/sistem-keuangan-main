import React from "react";
import { KopLaporan } from "../../tagihan/components/KopLaporan";
import { FullScreenReportShell } from "../../tagihan/components/FullScreenReportShell";
import {
  groupMahasiswaTercekal,
  type LaporanMahasiswaTercekalRowData,
} from "../utils/generateLaporanMahasiswaTercekalHtml";

interface LaporanMahasiswaTercekalPreviewProps {
  useKop?: boolean;
  unitKerja: string;
  periodeAkademik: string;
  aturanAkademik: string;
  periodeMasuk: string;
  statusSemester: string;
  selectedFormat: string;
  data: LaporanMahasiswaTercekalRowData[];
  formatRupiah?: (num: number) => string;
  onBack?: () => void;
  onLihatTabBaru: () => void;
  onCetakFormat?: () => void;
}

export const LaporanMahasiswaTercekalPreview: React.FC<
  LaporanMahasiswaTercekalPreviewProps
> = ({
  useKop = true,
  unitKerja,
  periodeAkademik,
  aturanAkademik,
  periodeMasuk,
  data,
  onBack,
  onLihatTabBaru,
  onCetakFormat,
}) => {
  const barTitle = "Laporan Mahasiswa Tercekal Aturan Akademik";
  const cleanPeriodeMasuk =
    !periodeMasuk || periodeMasuk.startsWith("---") ? "Semua" : periodeMasuk;
  const groups = groupMahasiswaTercekal(data, {
    fallbackProdi: unitKerja || "Universitas Ibn Khaldun",
    fallbackAturan: aturanAkademik || "-",
    fallbackPeriodeMasuk: cleanPeriodeMasuk,
  });

  const handlePrint = onCetakFormat || onLihatTabBaru;

  return (
    <FullScreenReportShell
      id="laporan-mahasiswa-tercekal-preview"
      barTitle={barTitle}
      onBack={onBack}
      onPrint={handlePrint}
    >
      {useKop ? <KopLaporan showTitle={false} /> : null}

      <div className="text-center pb-4">
        <h3 className="text-xs sm:text-sm font-bold text-gray-900 uppercase tracking-wide">
          {barTitle.toUpperCase()}
        </h3>
      </div>

      {/* Grouped Program Studi tables matching image-34 & image-35 */}
      <div className="max-w-5xl mx-auto space-y-6">
        {groups.length === 0 ? (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 text-xs text-gray-900 mb-3">
              <div className="space-y-1">
                <div className="flex">
                  <span className="w-32 shrink-0">Program Studi</span>
                  <span className="w-4 text-center">:</span>
                  <span>{unitKerja || "Universitas Ibn Khaldun"}</span>
                </div>
                <div className="flex">
                  <span className="w-32 shrink-0">Periode Akademik</span>
                  <span className="w-4 text-center">:</span>
                  <span>{periodeAkademik || "-"}</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex">
                  <span className="w-32 shrink-0">Aturan Akademik</span>
                  <span className="w-4 text-center">:</span>
                  <span>{aturanAkademik || "-"}</span>
                </div>
                <div className="flex">
                  <span className="w-32 shrink-0">Periode Masuk</span>
                  <span className="w-4 text-center">:</span>
                  <span>{cleanPeriodeMasuk}</span>
                </div>
              </div>
            </div>
            <table className="w-full border-collapse text-xs text-gray-900 bg-white">
              <thead>
                <tr>
                  <th className="border border-gray-900 px-2.5 py-2 text-center font-bold w-10">
                    No
                  </th>
                  <th className="border border-gray-900 px-3 py-2 text-center font-bold whitespace-nowrap">
                    NIM
                  </th>
                  <th className="border border-gray-900 px-3 py-2 text-center font-bold">
                    Mahasiswa
                  </th>
                  <th className="border border-gray-900 px-3 py-2 text-center font-bold">
                    Email
                  </th>
                  <th className="border border-gray-900 px-3 py-2 text-center font-bold whitespace-nowrap">
                    Telepon
                  </th>
                  <th className="border border-gray-900 px-3 py-2 text-center font-bold">
                    Jenis Tagihan
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td
                    colSpan={6}
                    className="border border-gray-900 px-3 py-3 text-center text-gray-800"
                  >
                    Data tidak ditemukan
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          groups.map((group) => (
            <div key={`${group.prodi}-${group.periodeMasuk}`}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 text-xs text-gray-900 mb-3">
                <div className="space-y-1">
                  <div className="flex">
                    <span className="w-32 shrink-0">Program Studi</span>
                    <span className="w-4 text-center">:</span>
                    <span>{group.prodi}</span>
                  </div>
                  <div className="flex">
                    <span className="w-32 shrink-0">Periode Akademik</span>
                    <span className="w-4 text-center">:</span>
                    <span>{periodeAkademik || "-"}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex">
                    <span className="w-32 shrink-0">Aturan Akademik</span>
                    <span className="w-4 text-center">:</span>
                    <span>{group.aturanAkademik}</span>
                  </div>
                  <div className="flex">
                    <span className="w-32 shrink-0">Periode Masuk</span>
                    <span className="w-4 text-center">:</span>
                    <span>{group.periodeMasuk}</span>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-xs text-gray-900 bg-white">
                  <thead>
                    <tr>
                      <th className="border border-gray-900 px-2.5 py-2 text-center font-bold w-10">
                        No
                      </th>
                      <th className="border border-gray-900 px-3 py-2 text-center font-bold whitespace-nowrap">
                        NIM
                      </th>
                      <th className="border border-gray-900 px-3 py-2 text-center font-bold">
                        Mahasiswa
                      </th>
                      <th className="border border-gray-900 px-3 py-2 text-center font-bold">
                        Email
                      </th>
                      <th className="border border-gray-900 px-3 py-2 text-center font-bold whitespace-nowrap">
                        Telepon
                      </th>
                      <th className="border border-gray-900 px-3 py-2 text-center font-bold min-w-48">
                        Jenis Tagihan
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.rows.map((row) => (
                      <tr key={`${row.no}-${row.nim}`} className="align-top">
                        <td className="border border-gray-900 px-2.5 py-2 text-right">
                          {row.no}
                        </td>
                        <td className="border border-gray-900 px-3 py-2 text-center whitespace-nowrap">
                          {row.nim}
                        </td>
                        <td className="border border-gray-900 px-3 py-2 text-left">
                          {row.nama}
                        </td>
                        <td className="border border-gray-900 px-3 py-2 text-center whitespace-nowrap">
                          {row.email || "-"}
                        </td>
                        <td className="border border-gray-900 px-3 py-2 text-center whitespace-nowrap">
                          {row.telepon || "-"}
                        </td>
                        <td className="border border-gray-900 px-3 py-2 text-left">
                          {row.jenisTagihan || row.alasanTercekal || "Belum Lunas"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))
        )}
      </div>
    </FullScreenReportShell>
  );
};
