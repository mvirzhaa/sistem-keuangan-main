import React from "react";
import { KopLaporan } from "../../tagihan/components/KopLaporan";
import { FullScreenReportShell } from "../../tagihan/components/FullScreenReportShell";
import {
  formatRupiahSheet,
  formatTodayBogor,
} from "../../tagihan/utils/reportPrintHelper";
import type { LaporanDepositRowData } from "../utils/generateLaporanDepositHtml";

interface LaporanDepositPreviewProps {
  useKop?: boolean;
  tahunAkademik: string;
  programStudi: string;
  metodePembayaran: string;
  channel: string;
  penerima: string;
  selectedFormat: string;
  data: LaporanDepositRowData[];
  formatRupiah?: (num: number) => string;
  onBack?: () => void;
  onLihatTabBaru: () => void;
  onCetakFormat?: () => void;
}

export const LaporanDepositPreview: React.FC<LaporanDepositPreviewProps> = ({
  useKop = true,
  tahunAkademik,
  penerima,
  data,
  onBack,
  onLihatTabBaru,
  onCetakFormat,
}) => {
  const penerimaLabel =
    !penerima || penerima.startsWith("--") ? "Mahasiswa" : penerima;
  const barTitle = `Deposit ${penerimaLabel} Periode ${tahunAkademik || "-"}`;

  const handlePrint = onCetakFormat || onLihatTabBaru;

  return (
    <FullScreenReportShell
      id="laporan-deposit-preview"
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

      {/* Crisp Black-Bordered Table matching image-27 & image-28 */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs text-gray-900 bg-white">
          <thead>
            <tr>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold w-10">
                No.
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                Kode Deposit
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                NIM
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold">
                Nama
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold">
                Program Studi
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                Periode
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold">
                Metode Pembayaran
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold">
                Keterangan
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold">
                Tanggal
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                Masuk
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                Keluar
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
              data.map((row) => {
                const masukVal = row.masuk ?? row.nominalDeposit ?? 0;
                const keluarVal = row.keluar ?? 0;
                const ket =
                  row.keterangan && row.keterangan !== "-"
                    ? row.keterangan
                    : "";
                return (
                  <tr key={`${row.no}-${row.kodeDeposit}`} className="align-top">
                    <td className="border border-gray-900 px-2 py-2 text-right">
                      {row.no}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-left whitespace-nowrap">
                      {row.kodeDeposit || "-"}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-left whitespace-nowrap">
                      {row.nim}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-left">
                      {row.nama}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-left">
                      {row.prodi}
                    </td>
                    <td className="border border-gray-900 px-2 py-2 text-center whitespace-nowrap">
                      {row.periode || "-"}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-left">
                      {row.metodePembayaran}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-left whitespace-nowrap">
                      {ket}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-center">
                      {row.tanggal || row.tanggalDeposit || "-"}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-right whitespace-nowrap">
                      {masukVal > 0 ? formatRupiahSheet(masukVal) : ""}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-right whitespace-nowrap">
                      {keluarVal > 0 ? formatRupiahSheet(keluarVal) : ""}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Bottom-right signature date matching image-28 */}
      <div className="mt-8 text-right pr-8 text-xs text-gray-900">
        {formatTodayBogor()}
      </div>
    </FullScreenReportShell>
  );
};
