import React from "react";
import { KopLaporan } from "./KopLaporan";
import { FullScreenReportShell } from "./FullScreenReportShell";
import type { PivotRowData } from "../utils/generateLaporanPivotHtml";
import { formatPlainInteger } from "../utils/reportPrintHelper";

interface LaporanPivotPreviewProps {
  useKop?: boolean;
  periodeTagihan: string[];
  unitKerja: string;
  selectedFormat: string;
  kolomPivot: string;
  pivotData: PivotRowData[];
  formatRupiah: (num: number) => string;
  onBack?: () => void;
  onLihatTabBaru: () => void;
  onCetakFormat?: () => void;
}

export const LaporanPivotPreview: React.FC<LaporanPivotPreviewProps> = ({
  useKop = true,
  unitKerja,
  kolomPivot,
  pivotData,
  onBack,
  onLihatTabBaru,
  onCetakFormat,
}) => {
  const barTitle = "Distribusi Tagihan";
  const pivotHeader = kolomPivot || "Angkatan";
  const unitLabel = unitKerja || "Universitas Ibn Khaldun";

  const totalJumlahTagihan = pivotData.reduce(
    (acc, curr) => acc + curr.jumlahTagihan,
    0,
  );
  const totalNominalTagihan = pivotData.reduce(
    (acc, curr) => acc + curr.nominalTagihan,
    0,
  );
  const totalDenda = pivotData.reduce((acc, curr) => acc + curr.denda, 0);
  const totalPotongan = pivotData.reduce((acc, curr) => acc + curr.potongan, 0);
  const totalTagihan = pivotData.reduce(
    (acc, curr) => acc + curr.totalTagihan,
    0,
  );
  const totalNominalBayar = pivotData.reduce(
    (acc, curr) => acc + curr.nominalBayar,
    0,
  );
  const totalSisaTagihan = pivotData.reduce(
    (acc, curr) => acc + curr.sisaTagihan,
    0,
  );

  const handlePrint = onCetakFormat || onLihatTabBaru;

  return (
    <FullScreenReportShell
      id="pivot-preview-section"
      barTitle={barTitle}
      onBack={onBack}
      onPrint={handlePrint}
    >
      {useKop ? (
          <KopLaporan title="DISTRIBUSI TAGIHAN" periode="" />
        ) : (
          <div className="text-center pb-3">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
              DISTRIBUSI TAGIHAN
            </h3>
          </div>
        )}

        {/* Filter Metadata Info Block matching image-6 */}
        <div className="text-xs text-gray-900 mb-4">
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Nama Unit</span>
            <span className="w-4 text-center">:</span>
            <span>{unitLabel}</span>
          </div>
        </div>

        {/* Crisp Black-Bordered Table matching image-6 & image-7 */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs text-gray-900 bg-white">
            <thead>
              <tr>
                <th className="border border-gray-900 px-2.5 py-2 text-center font-bold w-12">
                  No.
                </th>
                <th className="border border-gray-900 px-3 py-2 text-center font-bold">
                  {pivotHeader}
                </th>
                <th className="border border-gray-900 px-3 py-2 text-center font-bold whitespace-nowrap">
                  Jumlah Tagihan
                </th>
                <th className="border border-gray-900 px-3 py-2 text-center font-bold whitespace-nowrap">
                  Nominal Tagihan
                </th>
                <th className="border border-gray-900 px-3 py-2 text-center font-bold whitespace-nowrap">
                  Denda
                </th>
                <th className="border border-gray-900 px-3 py-2 text-center font-bold whitespace-nowrap">
                  Potongan / Beasiswa
                </th>
                <th className="border border-gray-900 px-3 py-2 text-center font-bold whitespace-nowrap">
                  Total Tagihan
                </th>
                <th className="border border-gray-900 px-3 py-2 text-center font-bold whitespace-nowrap">
                  Nominal Bayar
                </th>
                <th className="border border-gray-900 px-3 py-2 text-center font-bold whitespace-nowrap">
                  Sisa Tagihan
                </th>
              </tr>
            </thead>
            <tbody>
              {pivotData.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="border border-gray-900 px-3 py-4 text-center font-semibold text-gray-700"
                  >
                    Data Distribusi Tagihan tidak ditemukan
                  </td>
                </tr>
              ) : (
                pivotData.map((row) => (
                  <tr key={row.no} className="align-top">
                    <td className="border border-gray-900 px-2.5 py-2 text-left">
                      {row.no}
                    </td>
                    <td className="border border-gray-900 px-3 py-2 text-left">
                      {row.namaMahasiswa}
                    </td>
                    <td className="border border-gray-900 px-3 py-2 text-right font-bold whitespace-nowrap">
                      {formatPlainInteger(row.jumlahTagihan)}
                    </td>
                    <td className="border border-gray-900 px-3 py-2 text-right font-bold whitespace-nowrap">
                      {formatPlainInteger(row.nominalTagihan)}
                    </td>
                    <td className="border border-gray-900 px-3 py-2 text-right font-bold whitespace-nowrap">
                      {formatPlainInteger(row.denda)}
                    </td>
                    <td className="border border-gray-900 px-3 py-2 text-right font-bold whitespace-nowrap">
                      {formatPlainInteger(row.potongan)}
                    </td>
                    <td className="border border-gray-900 px-3 py-2 text-right font-bold whitespace-nowrap">
                      {formatPlainInteger(row.totalTagihan)}
                    </td>
                    <td className="border border-gray-900 px-3 py-2 text-right font-bold whitespace-nowrap">
                      {formatPlainInteger(row.nominalBayar)}
                    </td>
                    <td className="border border-gray-900 px-3 py-2 text-right font-bold whitespace-nowrap">
                      {formatPlainInteger(row.sisaTagihan)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            {pivotData.length > 0 && (
              <tfoot>
                <tr className="font-bold">
                  <td
                    colSpan={2}
                    className="border border-gray-900 px-3 py-2.5 text-center"
                  >
                    TOTAL
                  </td>
                  <td className="border border-gray-900 px-3 py-2.5 text-right whitespace-nowrap">
                    {formatPlainInteger(totalJumlahTagihan)}
                  </td>
                  <td className="border border-gray-900 px-3 py-2.5 text-right whitespace-nowrap">
                    {formatPlainInteger(totalNominalTagihan)}
                  </td>
                  <td className="border border-gray-900 px-3 py-2.5 text-right whitespace-nowrap">
                    {formatPlainInteger(totalDenda)}
                  </td>
                  <td className="border border-gray-900 px-3 py-2.5 text-right whitespace-nowrap">
                    {formatPlainInteger(totalPotongan)}
                  </td>
                  <td className="border border-gray-900 px-3 py-2.5 text-right whitespace-nowrap">
                    {formatPlainInteger(totalTagihan)}
                  </td>
                  <td className="border border-gray-900 px-3 py-2.5 text-right whitespace-nowrap">
                    {formatPlainInteger(totalNominalBayar)}
                  </td>
                  <td className="border border-gray-900 px-3 py-2.5 text-right whitespace-nowrap">
                    {formatPlainInteger(totalSisaTagihan)}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
    </FullScreenReportShell>
  );
};

export default LaporanPivotPreview;
