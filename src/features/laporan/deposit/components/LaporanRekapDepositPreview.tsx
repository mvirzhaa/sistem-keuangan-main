import React from "react";
import { KopLaporan } from "../../tagihan/components/KopLaporan";
import { FullScreenReportShell } from "../../tagihan/components/FullScreenReportShell";
import {
  formatRupiahSheet,
  formatTodayBogor,
} from "../../tagihan/utils/reportPrintHelper";
import type { LaporanRekapDepositRowData } from "../utils/generateLaporanDepositHtml";

interface LaporanRekapDepositPreviewProps {
  useKop?: boolean;
  tahunAkademik: string;
  programStudi: string;
  metodePembayaran: string;
  channel: string;
  tglAwal?: string;
  tglAkhir?: string;
  selectedFormat: string;
  data: LaporanRekapDepositRowData[];
  formatRupiah?: (num: number) => string;
  onBack?: () => void;
  onLihatTabBaru: () => void;
  onCetakFormat?: () => void;
}

export const LaporanRekapDepositPreview: React.FC<
  LaporanRekapDepositPreviewProps
> = ({
  useKop = true,
  tahunAkademik,
  programStudi,
  metodePembayaran,
  channel,
  data,
  onBack,
  onLihatTabBaru,
  onCetakFormat,
}) => {
  const barTitle = `Rekap Deposit Periode ${tahunAkademik || "-"}`;
  const ptLabel =
    !programStudi || programStudi.startsWith("--")
      ? "Universitas Ibn Khaldun"
      : programStudi;
  const metodeLabel =
    !metodePembayaran || metodePembayaran.startsWith("--")
      ? "Semua Metode Pembayaran"
      : metodePembayaran;
  const channelLabel =
    !channel || channel.startsWith("--") ? "Semua Channel" : channel;

  const totalMasuk = data.reduce(
    (acc, curr) => acc + (curr.masuk ?? curr.totalDepositMasuk ?? 0),
    0
  );
  const totalKeluar = data.reduce(
    (acc, curr) => acc + (curr.keluar ?? curr.totalTerpakai ?? 0),
    0
  );

  const handlePrint = onCetakFormat || onLihatTabBaru;

  return (
    <FullScreenReportShell
      id="laporan-rekap-deposit-preview"
      barTitle={barTitle}
      onBack={onBack}
      onPrint={handlePrint}
    >
      {useKop ? <KopLaporan showTitle={false} /> : null}

      <div className="text-center pb-3">
        <h3 className="text-xs sm:text-sm font-bold text-gray-900 uppercase tracking-wide">
          {barTitle.toUpperCase()}
        </h3>
      </div>

      {/* 2-Column Info Block matching image-29 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 text-xs text-gray-900 mb-4 max-w-4xl mx-auto">
        <div className="space-y-1">
          <div className="flex">
            <span className="w-32 font-bold shrink-0">Perguruan Tinggi</span>
            <span className="w-4 text-center">:</span>
            <span>{ptLabel}</span>
          </div>
          <div className="flex">
            <span className="w-32 font-bold shrink-0">Channel</span>
            <span className="w-4 text-center">:</span>
            <span>{channelLabel}</span>
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Metode Pembayaran</span>
            <span className="w-4 text-center">:</span>
            <span>{metodeLabel}</span>
          </div>
        </div>
      </div>

      {/* Crisp Black-Bordered Table matching image-29 */}
      <div className="overflow-x-auto max-w-4xl mx-auto">
        <table className="w-full border-collapse text-xs text-gray-900 bg-white">
          <thead>
            <tr>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold w-14">
                No.
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold">
                Program Studi
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold w-48">
                Masuk
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold w-48">
                Keluar
              </th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="border border-gray-900 px-3 py-3 text-center text-gray-800"
                >
                  Data tidak ditemukan
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr key={`${row.no}-${row.prodi}`}>
                  <td className="border border-gray-900 px-3 py-2 text-center">
                    {row.no}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-left">
                    {row.prodi}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-right whitespace-nowrap">
                    {formatRupiahSheet(row.masuk ?? row.totalDepositMasuk ?? 0)}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-right whitespace-nowrap">
                    {formatRupiahSheet(row.keluar ?? row.totalTerpakai ?? 0)}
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
                  {formatRupiahSheet(totalMasuk)}
                </td>
                <td className="border border-gray-900 px-3 py-2.5 text-right whitespace-nowrap">
                  {formatRupiahSheet(totalKeluar)}
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* Bottom-right signature matching image-29 */}
      <div className="mt-8 flex justify-end max-w-4xl mx-auto pr-8">
        <div className="text-center text-xs text-gray-900 space-y-1">
          <p>{formatTodayBogor()}</p>
          <p>Universitas Ibn Khaldun</p>
        </div>
      </div>
    </FullScreenReportShell>
  );
};
