import React from "react";
import { KopLaporan } from "../../tagihan/components/KopLaporan";
import { FullScreenReportShell } from "../../tagihan/components/FullScreenReportShell";
import { formatPlainInteger } from "../../tagihan/utils/reportPrintHelper";
import type { PivotPembayaranRowData } from "../utils/generatePembayaranAkhirHtml";

interface PivotPembayaranPreviewProps {
  useKop?: boolean;
  unitKerja: string;
  kolomPivot: string;
  tglAwal: string;
  tglAkhir: string;
  selectedFormat: string;
  data: PivotPembayaranRowData[];
  formatRupiah?: (num: number) => string;
  onBack?: () => void;
  onLihatTabBaru: () => void;
  onCetakFormat?: () => void;
}

export const PivotPembayaranPreview: React.FC<PivotPembayaranPreviewProps> = ({
  useKop = true,
  unitKerja,
  kolomPivot,
  tglAwal,
  tglAkhir,
  data,
  onBack,
  onLihatTabBaru,
  onCetakFormat,
}) => {
  const grandTotalNominal = data.reduce(
    (acc, curr) => acc + (curr.totalNominal || 0),
    0
  );
  const pivotHeader =
    !kolomPivot || kolomPivot.startsWith("--") ? "Angkatan" : kolomPivot;

  const handlePrint = onCetakFormat || onLihatTabBaru;

  return (
    <FullScreenReportShell
      id="pivot-pembayaran-preview-section"
      barTitle="Distribusi Pembayaran"
      onBack={onBack}
      onPrint={handlePrint}
    >
      {useKop ? <KopLaporan showTitle={false} /> : null}

      <div className="text-center pb-3">
        <h3 className="text-xs sm:text-sm font-bold text-gray-900 uppercase tracking-wide">
          DISTRIBUSI PEMBAYARAN
        </h3>
      </div>

      {/* 2-Column Info Block matching image-22 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 text-xs text-gray-900 mb-4">
        <div className="flex">
          <span className="w-36 font-bold shrink-0">Nama Unit</span>
          <span className="w-4 text-center">:</span>
          <span>{unitKerja || "Universitas Ibn Khaldun"}</span>
        </div>
        <div className="flex">
          <span className="w-36 font-bold shrink-0">Tanggal Pembayaran</span>
          <span className="w-4 text-center">:</span>
          <span>
            {tglAwal || "-"} s.d. {tglAkhir || "-"}
          </span>
        </div>
      </div>

      {/* Crisp Black-Bordered 3-Column Table matching image-22 */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs text-gray-900 bg-white">
          <thead>
            <tr>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold w-14">
                No.
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold">
                {pivotHeader}
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold w-56">
                Total Nominal
              </th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={3}
                  className="border border-gray-900 px-3 py-4 text-center font-semibold text-gray-700"
                >
                  Data Distribusi Pembayaran tidak ditemukan
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr key={`${row.no}-${row.pivotKey || row.namaMahasiswa}`}>
                  <td className="border border-gray-900 px-3 py-2 text-left">
                    {row.no}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-left">
                    {row.namaMahasiswa || row.pivotKey || "-"}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-right font-bold whitespace-nowrap">
                    {formatPlainInteger(row.totalNominal || 0)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
          {data.length > 0 && (
            <tfoot>
              <tr className="font-bold">
                <td
                  colSpan={2}
                  className="border border-gray-900 px-3 py-2.5 text-center"
                >
                  TOTAL
                </td>
                <td className="border border-gray-900 px-3 py-2.5 text-right whitespace-nowrap">
                  {formatPlainInteger(grandTotalNominal)}
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </FullScreenReportShell>
  );
};

export default PivotPembayaranPreview;
