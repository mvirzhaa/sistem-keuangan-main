import React from "react";
import { KopLaporan } from "./KopLaporan";
import { FullScreenReportShell } from "./FullScreenReportShell";
import type { PerwalianRowData } from "../utils/generateTagihanPerwalianHtml";

interface TagihanPerwalianPreviewProps {
  useKop?: boolean;
  periodePerwalian: string;
  selectedProdi: string;
  statusSemester?: string;
  jenisTagihan?: string;
  tahunTagihan?: string;
  bulanTagihan?: string;
  selectedFormat: string;
  tampilkanKontak?: boolean;
  tampilkanDenda?: string;
  reportData: PerwalianRowData[];
  formatRupiah: (num: number) => string;
  onBack?: () => void;
  onLihatTabBaru: () => void;
  onCetakFormat?: () => void;
}

export const TagihanPerwalianPreview: React.FC<
  TagihanPerwalianPreviewProps
> = ({
  useKop = true,
  periodePerwalian,
  selectedProdi,
  statusSemester,
  jenisTagihan,
  tahunTagihan,
  bulanTagihan,
  reportData,
  formatRupiah,
  onBack,
  onLihatTabBaru,
  onCetakFormat,
}) => {
  const barTitle = "Laporan Daftar Tagihan Perwalian";
  const periodeLabel = periodePerwalian || "Semua Periode";
  const statusSmtLabel =
    !statusSemester || statusSemester.startsWith("--")
      ? "Semua Status"
      : statusSemester;
  const jenisLabel =
    !jenisTagihan || jenisTagihan.startsWith("--")
      ? "Semua Jenis Tagihan"
      : jenisTagihan;
  const tahunLabel =
    !tahunTagihan || tahunTagihan.startsWith("--") ? "-" : tahunTagihan;
  const bulanLabel =
    !bulanTagihan || bulanTagihan.startsWith("--") ? "-" : bulanTagihan;
  const unitLabel = selectedProdi || "Universitas Ibn Khaldun";

  const totalNominal = reportData.reduce(
    (acc, curr) => acc + curr.nominalTagihan,
    0,
  );
  const totalDenda = reportData.reduce((acc, curr) => acc + curr.denda, 0);
  const totalPotongan = reportData.reduce(
    (acc, curr) => acc + curr.potongan,
    0,
  );
  const totalTagihan = reportData.reduce(
    (acc, curr) => acc + curr.totalTagihan,
    0,
  );
  const totalBayar = reportData.reduce((acc, curr) => acc + curr.totalBayar, 0);
  const totalSisa = reportData.reduce((acc, curr) => acc + curr.sisaTagihan, 0);

  const handlePrint = onCetakFormat || onLihatTabBaru;

  return (
    <FullScreenReportShell
      id="perwalian-preview-section"
      barTitle={barTitle}
      onBack={onBack}
      onPrint={handlePrint}
    >
      {useKop && <KopLaporan showTitle={false} className="mb-3" />}

        {/* Empty Data Warning Banner matching image-5 */}
        {reportData.length === 0 && (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 text-center text-xs font-bold py-3 px-4 rounded my-3">
            Tidak ada data yang ditemukan
          </div>
        )}

        {/* Report Title & Double Line matching image-5 */}
        <div className="text-center pt-2 pb-3">
          <h3 className="text-xs sm:text-sm font-bold text-gray-900 tracking-wide uppercase">
            LAPORAN DAFTAR TAGIHAN PERWALIAN
          </h3>
        </div>
        <div className="w-full border-t border-b border-gray-900 h-[3px] mb-4" />

        {/* 2-Column Metadata Info Block matching image-5 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 text-xs text-gray-900 mb-5">
          <div className="space-y-1.5">
            <div className="flex">
              <span className="w-36 font-bold shrink-0">Periode</span>
              <span className="w-4 text-center">:</span>
              <span>{periodeLabel}</span>
            </div>
            <div className="flex">
              <span className="w-36 font-bold shrink-0">Status Semester</span>
              <span className="w-4 text-center">:</span>
              <span>{statusSmtLabel}</span>
            </div>
            <div className="flex">
              <span className="w-36 font-bold shrink-0">Tahun</span>
              <span className="w-4 text-center">:</span>
              <span>{tahunLabel}</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex">
              <span className="w-36 font-bold shrink-0">Unit Kerja</span>
              <span className="w-4 text-center">:</span>
              <span>{unitLabel}</span>
            </div>
            <div className="flex">
              <span className="w-36 font-bold shrink-0">Jenis Tagihan</span>
              <span className="w-4 text-center">:</span>
              <span>{jenisLabel}</span>
            </div>
            <div className="flex">
              <span className="w-36 font-bold shrink-0">Bulan</span>
              <span className="w-4 text-center">:</span>
              <span>{bulanLabel}</span>
            </div>
          </div>
        </div>

        {/* Crisp Black-Bordered Table matching image-5 */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[11px] text-gray-900 bg-white">
            <thead>
              <tr>
                <th className="border border-gray-900 px-2 py-1.5 text-center font-bold">
                  No.
                </th>
                <th className="border border-gray-900 px-2 py-1.5 text-center font-bold">
                  NIM
                </th>
                <th className="border border-gray-900 px-2 py-1.5 text-center font-bold">
                  Nama
                </th>
                <th className="border border-gray-900 px-2 py-1.5 text-center font-bold whitespace-nowrap">
                  Program Studi
                </th>
                <th className="border border-gray-900 px-2 py-1.5 text-center font-bold whitespace-nowrap">
                  Periode / Semester
                </th>
                <th className="border border-gray-900 px-2 py-1.5 text-center font-bold whitespace-nowrap">
                  Status Semester
                </th>
                <th className="border border-gray-900 px-2 py-1.5 text-center font-bold">
                  SKS
                </th>
                <th className="border border-gray-900 px-2 py-1.5 text-center font-bold whitespace-nowrap">
                  Jenis Tagihan
                </th>
                <th className="border border-gray-900 px-2 py-1.5 text-center font-bold whitespace-nowrap">
                  ID Tagihan
                </th>
                <th className="border border-gray-900 px-2 py-1.5 text-center font-bold whitespace-nowrap">
                  Bulan Tagihan
                </th>
                <th className="border border-gray-900 px-2 py-1.5 text-center font-bold whitespace-nowrap">
                  Nominal Tagihan
                </th>
                <th className="border border-gray-900 px-2 py-1.5 text-center font-bold">
                  Denda
                </th>
                <th className="border border-gray-900 px-2 py-1.5 text-center font-bold">
                  Potongan
                </th>
                <th className="border border-gray-900 px-2 py-1.5 text-center font-bold whitespace-nowrap">
                  Total Tagihan
                </th>
                <th className="border border-gray-900 px-2 py-1.5 text-center font-bold whitespace-nowrap">
                  Total Bayar
                </th>
                <th className="border border-gray-900 px-2 py-1.5 text-center font-bold whitespace-nowrap">
                  Sisa Tagihan
                </th>
                <th className="border border-gray-900 px-2 py-1.5 text-center font-bold">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {reportData.length === 0 ? (
                <tr>
                  <td
                    colSpan={17}
                    className="border border-gray-900 px-3 py-2 text-center font-bold text-gray-900"
                  >
                    Data Tagihan Mahasiswa tidak ditemukan
                  </td>
                </tr>
              ) : (
                reportData.map((row) => (
                  <tr key={row.no} className="align-top">
                    <td className="border border-gray-900 px-2 py-1.5 text-center">
                      {row.no}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-center whitespace-nowrap">
                      {row.nim}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-left">
                      {row.nama}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-left">
                      {row.prodi}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-center whitespace-nowrap">
                      {row.periodeSemester}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-center whitespace-nowrap">
                      {row.statusSemester}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-center">
                      {row.sks}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-left">
                      {row.jenisTagihan}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-center whitespace-nowrap">
                      {row.idTagihan}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-center whitespace-nowrap">
                      {row.bulanTagihan}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-right whitespace-nowrap">
                      {formatRupiah(row.nominalTagihan)}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-right whitespace-nowrap">
                      {formatRupiah(row.denda)}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-right whitespace-nowrap">
                      {formatRupiah(row.potongan)}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-right whitespace-nowrap">
                      {formatRupiah(row.totalTagihan)}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-right whitespace-nowrap">
                      {formatRupiah(row.totalBayar)}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-right whitespace-nowrap">
                      {formatRupiah(row.sisaTagihan)}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-center whitespace-nowrap">
                      {row.status}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            {reportData.length > 0 && (
              <tfoot>
                <tr className="font-bold">
                  <td
                    colSpan={10}
                    className="border border-gray-900 px-2 py-2 text-center"
                  >
                    TOTAL
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                    {formatRupiah(totalNominal)}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                    {formatRupiah(totalDenda)}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                    {formatRupiah(totalPotongan)}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                    {formatRupiah(totalTagihan)}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                    {formatRupiah(totalBayar)}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                    {formatRupiah(totalSisa)}
                  </td>
                  <td className="border border-gray-900 px-2 py-2" />
                </tr>
              </tfoot>
            )}
          </table>
        </div>
    </FullScreenReportShell>
  );
};

export default TagihanPerwalianPreview;
