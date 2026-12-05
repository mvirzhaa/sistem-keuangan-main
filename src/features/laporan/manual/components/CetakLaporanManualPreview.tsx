import React from "react";
import { KopLaporan } from "../../tagihan/components/KopLaporan";
import { FullScreenReportShell } from "../../tagihan/components/FullScreenReportShell";
import type { LaporanManualRowData } from "../utils/generateLaporanManualHtml";

interface CetakLaporanManualPreviewProps {
  useKop?: boolean;
  namaLaporan: string;
  periodeMasuk: string;
  programStudi: string;
  gelombang: string;
  jalur: string;
  sistemKuliah: string;
  selectedFormat: string;
  data: LaporanManualRowData[];
  onBack?: () => void;
  onLihatTabBaru: () => void;
  onCetakFormat?: () => void;
}

export const CetakLaporanManualPreview: React.FC<
  CetakLaporanManualPreviewProps
> = ({
  useKop = true,
  namaLaporan,
  data,
  onBack,
  onLihatTabBaru,
  onCetakFormat,
}) => {
  const titleLabel =
    !namaLaporan || namaLaporan.startsWith("--")
      ? "Laporan Manual"
      : namaLaporan;

  const handlePrint = onCetakFormat || onLihatTabBaru;

  return (
    <FullScreenReportShell
      id="cetak-laporan-manual-preview"
      barTitle={titleLabel}
      onBack={onBack}
      onPrint={handlePrint}
    >
      {useKop ? <KopLaporan showTitle={false} /> : null}

      <div className="text-center pb-3">
        <h3 className="text-sm sm:text-base font-bold text-gray-900">
          {titleLabel}
        </h3>
      </div>

      {/* Crisp Black-Bordered 11-Column Table matching image-32 & image-33 */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs text-gray-900 bg-white">
          <thead>
            <tr>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold w-10">
                No
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold">
                Nama
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                Status Semester
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                NIM
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold">
                Prodi
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                Periode Masuk
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                Gelombang
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold">
                Jalur Pendaftaran
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                Sistem Kuliah
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                Status Mahasiswa
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                Periode Akademik
              </th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={11}
                  className="border border-gray-900 px-3 py-3 text-center text-gray-800"
                >
                  Data tidak ditemukan
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr key={`${row.no}-${row.nim}`} className="align-top">
                  <td className="border border-gray-900 px-2 py-2 text-left">
                    {row.no}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2 text-left">
                    {row.nama}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-left whitespace-nowrap">
                    {row.statusSemester || row.status || "Aktif"}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2 text-left whitespace-nowrap">
                    {row.nim}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2 text-left">
                    {row.prodi}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-left whitespace-nowrap">
                    {row.periodeMasuk}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-left">
                    {row.gelombang}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2 text-left">
                    {row.jalur}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-left whitespace-nowrap">
                    {row.sistemKuliah}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-left whitespace-nowrap">
                    {row.statusMahasiswa || "Aktif"}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-left whitespace-nowrap">
                    {row.periodeAkademik || "2026 Ganjil"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </FullScreenReportShell>
  );
};
