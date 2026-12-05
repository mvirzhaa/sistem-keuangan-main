import React from "react";
import { KopLaporan } from "../../tagihan/components/KopLaporan";
import { FullScreenReportShell } from "../../tagihan/components/FullScreenReportShell";
import {
  formatPlainInteger,
  formatRupiahSheet,
  formatTodayBogor,
} from "../../tagihan/utils/reportPrintHelper";
import type { RekapPembayaranRowData } from "../utils/generateLaporanRekapPembayaranHtml";

interface LaporanRekapPembayaranPreviewProps {
  useKop?: boolean;
  periodePembayaran: string;
  prodi: string;
  metodePembayaran: string;
  channel: string;
  penerima: string;
  tglAwal?: string;
  tglAkhir?: string;
  selectedFormat: string;
  data: RekapPembayaranRowData[];
  formatRupiah?: (num: number) => string;
  onBack?: () => void;
  onLihatTabBaru: () => void;
  onCetakFormat?: () => void;
}

export const LaporanRekapPembayaranPreview: React.FC<
  LaporanRekapPembayaranPreviewProps
> = ({
  useKop = true,
  periodePembayaran,
  prodi,
  metodePembayaran,
  channel,
  penerima,
  tglAwal,
  tglAkhir,
  data,
  onBack,
  onLihatTabBaru,
  onCetakFormat,
}) => {
  const cleanPeriode =
    !periodePembayaran || periodePembayaran.startsWith("--")
      ? ""
      : periodePembayaran;
  const barTitle = cleanPeriode
    ? `Rekap Pembayaran Periode ${cleanPeriode}`
    : "Rekap Pembayaran Semua Periode";

  const prodiLabel =
    !prodi || prodi.startsWith("--") ? "Semua Program Studi" : prodi;
  const metodeLabel =
    !metodePembayaran || metodePembayaran.startsWith("--")
      ? "Semua Metode Pembayaran"
      : metodePembayaran;
  const channelLabel =
    !channel || channel.startsWith("--") ? "Semua Channel" : channel;
  const penerimaLabel =
    !penerima || penerima.startsWith("--") ? "Semua Penerima" : penerima;
  const tanggalLabel =
    tglAwal || tglAkhir ? `${tglAwal || "-"} s/d ${tglAkhir || "-"}` : "-";

  const totalBsi = data.reduce(
    (acc, curr) => acc + (curr.bankSyariahIndonesia || 0),
    0
  );
  const totalBask = data.reduce(
    (acc, curr) => acc + (curr.kasirBaskUika || 0),
    0
  );
  const totalAmanah = data.reduce(
    (acc, curr) => acc + (curr.bankAmanahUmmah || 0),
    0
  );
  const totalH2h = data.reduce((acc, curr) => acc + (curr.hostToHost || 0), 0);
  const totalEdufin = data.reduce((acc, curr) => acc + (curr.eduFin || 0), 0);
  const totalDeposit = data.reduce((acc, curr) => acc + (curr.deposit || 0), 0);
  const totalSimponi = data.reduce((acc, curr) => acc + (curr.simponi || 0), 0);
  const grandTotal = data.reduce((acc, curr) => acc + (curr.total || 0), 0);
  const totalJumlahPembayaran = data.reduce(
    (acc, curr) => acc + (curr.jumlahPembayaran || 0),
    0
  );

  const handlePrint = onCetakFormat || onLihatTabBaru;

  return (
    <FullScreenReportShell
      id="rekap-pembayaran-preview-section"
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

      {/* 2-Column Info Block matching image-11 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 text-xs text-gray-900 mb-4">
        <div className="space-y-1">
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Program Studi</span>
            <span className="w-4 text-center">:</span>
            <span>{prodiLabel}</span>
          </div>
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Channel</span>
            <span className="w-4 text-center">:</span>
            <span>{channelLabel}</span>
          </div>
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Penerima</span>
            <span className="w-4 text-center">:</span>
            <span>{penerimaLabel}</span>
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Metode Pembayaran</span>
            <span className="w-4 text-center">:</span>
            <span>{metodeLabel}</span>
          </div>
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Tanggal</span>
            <span className="w-4 text-center">:</span>
            <span>{tanggalLabel}</span>
          </div>
        </div>
      </div>

      {/* Crisp Black-Bordered Table matching image-11 & image-12 */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs text-gray-900 bg-white">
          <thead>
            <tr>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold w-10">
                No.
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                Kode Prodi
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold">
                Program Studi
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                Bank Syariah Indonesia
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                Kasir BASK UIKA
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                Bank Amanah Ummah
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                Host to Host
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                EduFin
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold text-gray-400">
                Deposit
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                SIMPONI
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                Total
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                Jumlah Pembayaran
              </th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={12}
                  className="border border-gray-900 px-3 py-4 text-center font-semibold text-gray-700"
                >
                  Data Rekap Pembayaran tidak ditemukan
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr key={`${row.no}-${row.kodeProdi}`} className="align-top">
                  <td className="border border-gray-900 px-2 py-2 text-center">
                    {row.no}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-center whitespace-nowrap">
                    {row.kodeProdi}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2 text-left">
                    {row.prodi}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                    {formatRupiahSheet(row.bankSyariahIndonesia || 0)}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                    {formatRupiahSheet(row.kasirBaskUika || 0)}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                    {formatRupiahSheet(row.bankAmanahUmmah || 0)}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                    {formatRupiahSheet(row.hostToHost || 0)}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                    {formatRupiahSheet(row.eduFin || 0)}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                    {formatRupiahSheet(row.deposit || 0)}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                    {formatRupiahSheet(row.simponi || 0)}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                    {formatRupiahSheet(row.total || 0)}
                  </td>
                  <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                    {formatPlainInteger(row.jumlahPembayaran || 0)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
          {data.length > 0 && (
            <tfoot>
              <tr className="font-bold">
                <td
                  colSpan={3}
                  className="border border-gray-900 px-3 py-2.5 text-center"
                >
                  TOTAL
                </td>
                <td className="border border-gray-900 px-2 py-2.5 text-right whitespace-nowrap">
                  {formatRupiahSheet(totalBsi)}
                </td>
                <td className="border border-gray-900 px-2 py-2.5 text-right whitespace-nowrap">
                  {formatRupiahSheet(totalBask)}
                </td>
                <td className="border border-gray-900 px-2 py-2.5 text-right whitespace-nowrap">
                  {formatRupiahSheet(totalAmanah)}
                </td>
                <td className="border border-gray-900 px-2 py-2.5 text-right whitespace-nowrap">
                  {formatRupiahSheet(totalH2h)}
                </td>
                <td className="border border-gray-900 px-2 py-2.5 text-right whitespace-nowrap">
                  {formatRupiahSheet(totalEdufin)}
                </td>
                <td className="border border-gray-900 px-2 py-2.5 text-right whitespace-nowrap">
                  {formatRupiahSheet(totalDeposit)}
                </td>
                <td className="border border-gray-900 px-2 py-2.5 text-right whitespace-nowrap">
                  {formatRupiahSheet(totalSimponi)}
                </td>
                <td className="border border-gray-900 px-2 py-2.5 text-right whitespace-nowrap">
                  {formatRupiahSheet(grandTotal)}
                </td>
                <td className="border border-gray-900 px-2 py-2.5 text-right whitespace-nowrap">
                  {formatPlainInteger(totalJumlahPembayaran)}
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* Bottom-right signature date matching image-12 */}
      <div className="mt-8 text-right pr-8 text-xs text-gray-900">
        {formatTodayBogor()}
      </div>
    </FullScreenReportShell>
  );
};

export default LaporanRekapPembayaranPreview;
