import React from "react";
import { KopLaporan } from "./KopLaporan";
import { FullScreenReportShell } from "./FullScreenReportShell";
import type { RekapRowData } from "../utils/generateLaporanRekapHtml";
import {
  formatPlainInteger,
  formatTodayBogor,
} from "../utils/reportPrintHelper";

interface LaporanRekapTagihanPreviewProps {
  useKop?: boolean;
  tahunAkademik: string;
  selectedProdi: string;
  selectedJenisTagihan?: string;
  selectedPenerima?: string;
  selectedFormat: string;
  rekapData: RekapRowData[];
  formatRupiah: (num: number) => string;
  onBack?: () => void;
  onLihatTabBaru: () => void;
  onCetakFormat?: () => void;
}

export const LaporanRekapTagihanPreview: React.FC<
  LaporanRekapTagihanPreviewProps
> = ({
  useKop = true,
  tahunAkademik,
  selectedProdi,
  selectedJenisTagihan,
  selectedPenerima,
  rekapData,
  formatRupiah,
  onBack,
  onLihatTabBaru,
  onCetakFormat,
}) => {
  const periodeLabel = tahunAkademik || "Semua Periode";
  const barTitle = `Rekap Tagihan Periode ${periodeLabel}`;
  const unitKerjaLabel =
    !selectedProdi ||
    selectedProdi === "Universitas Ibn Khaldun" ||
    selectedProdi.startsWith("--")
      ? "Semua Unit"
      : selectedProdi;
  const penerimaLabel =
    !selectedPenerima || selectedPenerima.startsWith("--")
      ? "Semua Penerima"
      : selectedPenerima;
  const jenisTagihanLabel =
    !selectedJenisTagihan || selectedJenisTagihan.startsWith("--")
      ? "Semua Jenis Tagihan"
      : selectedJenisTagihan;

  const totalNominal = rekapData.reduce((acc, curr) => acc + curr.nominal, 0);
  const totalPotongan = rekapData.reduce((acc, curr) => acc + curr.potongan, 0);
  const totalDenda = rekapData.reduce((acc, curr) => acc + curr.denda, 0);
  const totalTagihan = rekapData.reduce(
    (acc, curr) => acc + curr.totalTagihan,
    0,
  );
  const totalBayar = rekapData.reduce((acc, curr) => acc + curr.bayar, 0);
  const totalSisa = rekapData.reduce((acc, curr) => acc + curr.sisa, 0);
  const totalJumlahTagihan = rekapData.reduce(
    (acc, curr) => acc + curr.jumlahTagihan,
    0,
  );
  const totalJumlahLunas = rekapData.reduce(
    (acc, curr) => acc + curr.jumlahLunas,
    0,
  );

  const handlePrint = onCetakFormat || onLihatTabBaru;

  return (
    <FullScreenReportShell
      id="rekap-preview-section"
      barTitle={barTitle}
      onBack={onBack}
      onPrint={handlePrint}
    >
      {useKop ? (
          <KopLaporan title="REKAP TAGIHAN" periode={periodeLabel} />
        ) : (
          <div className="text-center pb-3">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
              REKAP TAGIHAN PERIODE {periodeLabel.toUpperCase()}
            </h3>
          </div>
        )}

        {/* Filter Metadata 2-Column Info Block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 text-xs text-gray-900 mb-4">
          <div className="space-y-1">
            <div className="flex">
              <span className="w-32 font-bold shrink-0">Unit Kerja</span>
              <span className="w-4 text-center">:</span>
              <span>{unitKerjaLabel}</span>
            </div>
            <div className="flex">
              <span className="w-32 font-bold shrink-0">Penerima</span>
              <span className="w-4 text-center">:</span>
              <span>{penerimaLabel}</span>
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex">
              <span className="w-32 font-bold shrink-0">Jenis Tagihan</span>
              <span className="w-4 text-center">:</span>
              <span>{jenisTagihanLabel}</span>
            </div>
          </div>
        </div>

        {/* Crisp Black-Bordered Report Table matching image-3 & image-4 */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs text-gray-900 bg-white">
            <thead>
              <tr>
                <th className="border border-gray-900 px-2 py-2 text-center font-bold w-10">
                  No.
                </th>
                <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                  Kode Prodi
                </th>
                <th className="border border-gray-900 px-2.5 py-2 text-center font-bold">
                  Program Studi
                </th>
                <th className="border border-gray-900 px-2.5 py-2 text-center font-bold">
                  Jenis Tagihan
                </th>
                <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                  Tagihan
                </th>
                <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                  Potongan
                </th>
                <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                  Denda
                </th>
                <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                  Total Tagihan
                </th>
                <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                  Pembayaran
                </th>
                <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                  Sisa Tagihan
                </th>
                <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                  Jumlah Tagihan
                </th>
                <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                  Jumlah Lunas
                </th>
              </tr>
            </thead>
            <tbody>
              {rekapData.length === 0 ? (
                <tr>
                  <td
                    colSpan={12}
                    className="border border-gray-900 px-3 py-4 text-center font-semibold text-gray-700"
                  >
                    Data Rekap Tagihan tidak ditemukan
                  </td>
                </tr>
              ) : (
                rekapData.map((row) => (
                  <tr key={row.no} className="align-top">
                    <td className="border border-gray-900 px-2 py-2 text-center">
                      {row.no}
                    </td>
                    <td className="border border-gray-900 px-2 py-2 text-center whitespace-nowrap">
                      {row.kodeProdi}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-left">
                      {row.prodi}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-left">
                      {row.jenisTagihan}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-right whitespace-nowrap">
                      {formatRupiah(row.nominal)}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-right whitespace-nowrap">
                      {formatRupiah(row.potongan)}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-right whitespace-nowrap">
                      {formatRupiah(row.denda)}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-right whitespace-nowrap">
                      {formatRupiah(row.totalTagihan)}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-right whitespace-nowrap">
                      {formatRupiah(row.bayar)}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-2 text-right whitespace-nowrap">
                      {formatRupiah(row.sisa)}
                    </td>
                    <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                      {formatPlainInteger(row.jumlahTagihan)}
                    </td>
                    <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                      {formatPlainInteger(row.jumlahLunas)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            {rekapData.length > 0 && (
              <tfoot>
                <tr className="font-bold">
                  <td
                    colSpan={4}
                    className="border border-gray-900 px-3 py-2.5 text-center"
                  >
                    TOTAL
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2.5 text-right whitespace-nowrap">
                    {formatRupiah(totalNominal)}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2.5 text-right whitespace-nowrap">
                    {formatRupiah(totalPotongan)}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2.5 text-right whitespace-nowrap">
                    {formatRupiah(totalDenda)}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2.5 text-right whitespace-nowrap">
                    {formatRupiah(totalTagihan)}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2.5 text-right whitespace-nowrap">
                    {formatRupiah(totalBayar)}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2.5 text-right whitespace-nowrap">
                    {formatRupiah(totalSisa)}
                  </td>
                  <td className="border border-gray-900 px-2 py-2.5 text-right whitespace-nowrap">
                    {formatPlainInteger(totalJumlahTagihan)}
                  </td>
                  <td className="border border-gray-900 px-2 py-2.5 text-right whitespace-nowrap">
                    {formatPlainInteger(totalJumlahLunas)}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        {/* Bottom-right Bogor date matching image-4 */}
        <div className="mt-8 text-right pr-12 text-xs text-gray-900">
          {formatTodayBogor()}
        </div>
    </FullScreenReportShell>
  );
};

export default LaporanRekapTagihanPreview;
