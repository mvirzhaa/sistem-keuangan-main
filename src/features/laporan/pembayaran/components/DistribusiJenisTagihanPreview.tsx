import React from "react";
import { KopLaporan } from "../../tagihan/components/KopLaporan";
import { FullScreenReportShell } from "../../tagihan/components/FullScreenReportShell";
import { formatPlainInteger } from "../../tagihan/utils/reportPrintHelper";
import {
  DISTRIBUSI_JENIS_TAGIHAN_COLS,
  type DistribusiJenisTagihanRowData,
} from "../utils/generatePembayaranLanjutanHtml";

interface DistribusiJenisTagihanPreviewProps {
  useKop?: boolean;
  unitKerja: string;
  tglAwal: string;
  tglAkhir: string;
  selectedFormat: string;
  data: DistribusiJenisTagihanRowData[];
  formatRupiah?: (num: number) => string;
  onBack?: () => void;
  onLihatTabBaru: () => void;
  onCetakFormat?: () => void;
}

export const DistribusiJenisTagihanPreview: React.FC<
  DistribusiJenisTagihanPreviewProps
> = ({
  useKop = true,
  unitKerja,
  tglAwal,
  tglAkhir,
  data,
  onBack,
  onLihatTabBaru,
  onCetakFormat,
}) => {
  const colTotals = DISTRIBUSI_JENIS_TAGIHAN_COLS.map((col) =>
    data.reduce((acc, curr) => acc + (Number(curr[col.key]) || 0), 0)
  );
  const grandTotal = data.reduce(
    (acc, curr) => acc + (curr.total || curr.totalPembayaran || 0),
    0
  );

  const handlePrint = onCetakFormat || onLihatTabBaru;

  return (
    <FullScreenReportShell
      id="distribusi-tagihan-preview-section"
      barTitle="Distribusi Pembayaran Jenis Tagihan Per Tanggal"
      onBack={onBack}
      onPrint={handlePrint}
    >
      {useKop ? <KopLaporan showTitle={false} /> : null}

      <div className="text-center pb-3">
        <h3 className="text-xs sm:text-sm font-bold text-gray-900 uppercase tracking-wide">
          DISTRIBUSI PEMBAYARAN JENIS TAGIHAN PER TANGGAL
        </h3>
      </div>

      {/* 2-Column Info Block matching image-19 */}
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

      {/* Crisp Black-Bordered Table matching image-19 & image-20 */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[11px] text-gray-900 bg-white">
          <thead>
            <tr>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                Tanggal
              </th>
              {DISTRIBUSI_JENIS_TAGIHAN_COLS.map((col) => (
                <th
                  key={col.key}
                  className="border border-gray-900 px-2 py-2 text-center font-bold"
                >
                  {col.label}
                </th>
              ))}
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={DISTRIBUSI_JENIS_TAGIHAN_COLS.length + 2}
                  className="border border-gray-900 px-3 py-4 text-center font-semibold text-gray-700"
                >
                  Data Distribusi Pembayaran Jenis Tagihan Per Tanggal tidak ditemukan
                </td>
              </tr>
            ) : (
              data.map((row, idx) => (
                <tr key={`${row.tanggal}-${idx}`} className="align-top">
                  <td className="border border-gray-900 px-2 py-1.5 text-left whitespace-nowrap">
                    {row.tanggal}
                  </td>
                  {DISTRIBUSI_JENIS_TAGIHAN_COLS.map((col) => {
                    const val = Number(row[col.key]) || 0;
                    return (
                      <td
                        key={col.key}
                        className="border border-gray-900 px-2 py-1.5 text-right whitespace-nowrap"
                      >
                        {val > 0 ? formatPlainInteger(val) : ""}
                      </td>
                    );
                  })}
                  <td className="border border-gray-900 px-2.5 py-1.5 text-right font-bold whitespace-nowrap">
                    {formatPlainInteger(row.total || row.totalPembayaran || 0)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
          {data.length > 0 && (
            <tfoot>
              <tr className="font-bold">
                <td className="border border-gray-900 px-2 py-2 text-center whitespace-nowrap">
                  TOTAL
                </td>
                {colTotals.map((tot, idx) => (
                  <td
                    key={DISTRIBUSI_JENIS_TAGIHAN_COLS[idx].key}
                    className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap"
                  >
                    {formatPlainInteger(tot)}
                  </td>
                ))}
                <td className="border border-gray-900 px-2.5 py-2 text-right whitespace-nowrap">
                  {formatPlainInteger(grandTotal)}
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </FullScreenReportShell>
  );
};

export default DistribusiJenisTagihanPreview;
