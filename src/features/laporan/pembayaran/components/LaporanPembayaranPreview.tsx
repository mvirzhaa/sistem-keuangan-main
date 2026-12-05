import React from "react";
import { KopLaporan } from "../../tagihan/components/KopLaporan";
import { FullScreenReportShell } from "../../tagihan/components/FullScreenReportShell";
import {
  formatRupiahSheet,
  formatTodayBogor,
} from "../../tagihan/utils/reportPrintHelper";
import type { PembayaranRowData } from "../utils/generateLaporanPembayaranHtml";

interface LaporanPembayaranPreviewProps {
  useKop?: boolean;
  periodePembayaran: string[];
  metodePembayaran: string;
  channel: string;
  penerima: string;
  kelasKuliah?: string;
  selectedFormat: string;
  data: PembayaranRowData[];
  formatRupiah?: (num: number) => string;
  onBack?: () => void;
  onLihatTabBaru: () => void;
  onCetakFormat?: () => void;
}

export const LaporanPembayaranPreview: React.FC<
  LaporanPembayaranPreviewProps
> = ({
  useKop = true,
  periodePembayaran,
  metodePembayaran,
  channel,
  kelasKuliah,
  data,
  onBack,
  onLihatTabBaru,
  onCetakFormat,
}) => {
  const hasPeriods = periodePembayaran.length > 0;
  const periodeLabel = hasPeriods
    ? periodePembayaran.join(", ")
    : "Semua Periode";
  const barTitle = hasPeriods
    ? `Pembayaran Per Mahasiswa dan Per Pendaftar Periode ${periodeLabel}`
    : "Pembayaran Per Mahasiswa dan Per Pendaftar Semua Periode";

  const metodeLabel =
    !metodePembayaran || metodePembayaran.startsWith("--")
      ? "Semua Metode Pembayaran"
      : metodePembayaran;
  const channelLabel =
    !channel || channel.startsWith("--") ? "Semua Channel" : channel;
  const kelasLabel =
    !kelasKuliah || kelasKuliah.startsWith("--")
      ? "Semua Kelas Perkuliahan"
      : kelasKuliah;

  const totalNominal = data.reduce(
    (acc, curr) =>
      acc + (curr.status === "Batal" || curr.status === "Ya" ? 0 : curr.nominal),
    0
  );

  const handlePrint = onCetakFormat || onLihatTabBaru;

  return (
    <FullScreenReportShell
      id="pembayaran-preview-section"
      barTitle={barTitle}
      onBack={onBack}
      onPrint={handlePrint}
    >
      {useKop ? (
        <KopLaporan
          title="PEMBAYARAN PER MAHASISWA DAN PER PENDAFTAR"
          periode={hasPeriods ? periodeLabel : ""}
          showTitle={false}
        />
      ) : null}

      <div className="text-center pb-3">
        <h3 className="text-xs sm:text-sm font-bold text-gray-900 uppercase tracking-wide">
          {barTitle.toUpperCase()}
        </h3>
      </div>

      {/* 2-Column Info Block matching image-9 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 text-xs text-gray-900 mb-4">
        <div className="space-y-1">
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Unit Kerja</span>
            <span className="w-4 text-center">:</span>
            <span>Semua</span>
          </div>
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Channel</span>
            <span className="w-4 text-center">:</span>
            <span>{channelLabel}</span>
          </div>
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Kelas Mahasiswa</span>
            <span className="w-4 text-center">:</span>
            <span>{kelasLabel}</span>
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Metode Pembayaran</span>
            <span className="w-4 text-center">:</span>
            <span>{metodeLabel}</span>
          </div>
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Angkatan</span>
            <span className="w-4 text-center">:</span>
            <span>Semua Angkatan</span>
          </div>
        </div>
      </div>

      {/* Crisp Black-Bordered Table matching image-9 & image-10 */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs text-gray-900 bg-white">
          <thead>
            <tr>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold w-10">
                No.
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                Kode Pembayaran
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                NIM / Kode Pendaftar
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
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                Metode Pembayaran
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                Channel
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                Tanggal
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                Nominal
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                Status Pembatalan
              </th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={11}
                  className="border border-gray-900 px-3 py-4 text-center font-semibold text-gray-700"
                >
                  Data Pembayaran tidak ditemukan
                </td>
              </tr>
            ) : (
              data.map((row) => {
                const statusText =
                  row.status === "Batal" || row.status === "Ya"
                    ? "YA"
                    : "TIDAK";
                return (
                  <tr key={`${row.no}-${row.kodePembayaran}`} className="align-top">
                    <td className="border border-gray-900 px-2 py-2 text-center">
                      {row.no}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-center whitespace-nowrap">
                      {row.kodePembayaran}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-center whitespace-nowrap">
                      {row.nim}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-left">
                      {row.nama}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-left">
                      {row.prodi}
                    </td>
                    <td className="border border-gray-900 px-2 py-2 text-center whitespace-nowrap">
                      {row.periode}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-center">
                      {row.metodePembayaran}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-center">
                      {row.channel}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-center whitespace-nowrap">
                      {row.tanggalBayar}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-right whitespace-nowrap">
                      {formatRupiahSheet(row.nominal)}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-center whitespace-nowrap">
                      {statusText}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
          {data.length > 0 && (
            <tfoot>
              <tr className="font-bold">
                <td
                  colSpan={9}
                  className="border border-gray-900 px-3 py-2.5 text-center"
                >
                  TOTAL
                </td>
                <td className="border border-gray-900 px-2.5 py-2.5 text-right whitespace-nowrap">
                  {formatRupiahSheet(totalNominal)}
                </td>
                <td className="border border-gray-900 px-2.5 py-2.5" />
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* Bottom-right signature date matching image-10 */}
      <div className="mt-8 text-right pr-8 text-xs text-gray-900">
        {formatTodayBogor()}
      </div>
    </FullScreenReportShell>
  );
};

export default LaporanPembayaranPreview;
