import React from "react";
import { KopLaporan } from "./KopLaporan";
import { FullScreenReportShell } from "./FullScreenReportShell";
import type { ReportRowData } from "../utils/generateLaporanHtml";

interface LaporanTagihanPreviewProps {
  useKop?: boolean;
  selectedPenerima: string;
  selectedPeriods: string[];
  selectedProdi?: string;
  selectedJenisTagihan?: string;
  selectedFormat: string;
  reportData: ReportRowData[];
  formatRupiah: (num: number) => string;
  onBack?: () => void;
  onLihatTabBaru: () => void;
  onCetakFormat?: () => void;
}

export const LaporanTagihanPreview: React.FC<LaporanTagihanPreviewProps> = ({
  useKop = true,
  selectedPenerima,
  selectedPeriods,
  selectedProdi,
  selectedJenisTagihan,
  reportData,
  formatRupiah,
  onBack,
  onLihatTabBaru,
  onCetakFormat,
}) => {
  const periodeLabel =
    selectedPeriods.length > 0 ? selectedPeriods.join(", ") : "Semua Periode";
  const barTitle = `Tagihan ${selectedPenerima} Periode ${periodeLabel}`;
  const unitKerjaLabel =
    !selectedProdi ||
    selectedProdi === "Universitas Ibn Khaldun" ||
    selectedProdi.startsWith("--")
      ? "Semua Unit"
      : selectedProdi;
  const jenisTagihanLabel =
    !selectedJenisTagihan || selectedJenisTagihan.startsWith("--")
      ? "Semua Jenis Tagihan"
      : selectedJenisTagihan;

  const totalNominal = reportData.reduce((acc, r) => acc + r.nominal, 0);
  const totalDenda = reportData.reduce((acc, r) => acc + r.denda, 0);
  const totalPotongan = reportData.reduce((acc, r) => acc + r.potongan, 0);
  const totalBayar = reportData.reduce((acc, r) => acc + r.bayar, 0);
  const totalSisa = reportData.reduce((acc, r) => acc + r.sisa, 0);

  const handlePrint = onCetakFormat || onLihatTabBaru;

  return (
    <FullScreenReportShell
      id="report-preview-section"
      barTitle={barTitle}
      onBack={onBack}
      onPrint={handlePrint}
    >
      {useKop ? (
          <KopLaporan
            title={`TAGIHAN ${selectedPenerima.toUpperCase()}`}
            periode={periodeLabel}
          />
        ) : (
          <div className="text-center pb-3">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
              TAGIHAN {selectedPenerima.toUpperCase()} PERIODE{" "}
              {periodeLabel.toUpperCase()}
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
              <span>{selectedPenerima}</span>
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

        {/* Crisp Black-Bordered Report Table matching image-1 & image-2 */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs text-gray-900 bg-white">
            <thead>
              <tr>
                <th className="border border-gray-900 px-2 py-2 text-center font-bold w-10">
                  No.
                </th>
                <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                  Kode Tagihan
                </th>
                <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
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
                <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                  Jenis Tagihan
                </th>
                <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                  Cicilan
                </th>
                <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                  Bulan
                </th>
                <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                  Tagihan
                </th>
                <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                  Denda
                </th>
                <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                  Potongan
                </th>
                <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                  Pembayaran
                </th>
                <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                  Lunas?
                </th>
                <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                  Sisa Tagihan
                </th>
                <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                  Suspend?
                </th>
              </tr>
            </thead>
            <tbody>
              {reportData.length === 0 ? (
                <tr>
                  <td
                    colSpan={16}
                    className="border border-gray-900 px-3 py-4 text-center font-semibold text-gray-700"
                  >
                    Data Tagihan tidak ditemukan
                  </td>
                </tr>
              ) : (
                reportData.map((row) => {
                  const isLunas =
                    row.status === "Lunas" || row.status === "Ya";
                  const isSuspended =
                    row.suspend === "Ya" ||
                    row.suspend === "Suspended" ||
                    row.suspend === "true";
                  const bulanText =
                    row.bulan && row.bulan !== "-" ? row.bulan : "";

                  return (
                    <tr key={row.no} className="align-top">
                      <td className="border border-gray-900 px-2 py-2 text-center">
                        {row.no}
                      </td>
                      <td className="border border-gray-900 px-2 py-2 text-center whitespace-nowrap">
                        {row.kodeTagihan}
                      </td>
                      <td className="border border-gray-900 px-2 py-2 text-center whitespace-nowrap">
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
                      <td className="border border-gray-900 px-2 py-2 text-center">
                        {row.jenisTagihan}
                      </td>
                      <td className="border border-gray-900 px-2 py-2 text-center">
                        {row.cicilan}
                      </td>
                      <td className="border border-gray-900 px-2 py-2 text-center">
                        {bulanText}
                      </td>
                      <td className="border border-gray-900 px-2.5 py-2 text-right whitespace-nowrap">
                        {formatRupiah(row.nominal)}
                      </td>
                      <td className="border border-gray-900 px-2.5 py-2 text-right whitespace-nowrap">
                        {formatRupiah(row.denda)}
                      </td>
                      <td className="border border-gray-900 px-2.5 py-2 text-right whitespace-nowrap">
                        {formatRupiah(row.potongan)}
                      </td>
                      <td className="border border-gray-900 px-2.5 py-2 text-right whitespace-nowrap">
                        {formatRupiah(row.bayar)}
                      </td>
                      <td className="border border-gray-900 px-2 py-2 text-center">
                        {isLunas ? (
                          <span className="text-green-700 font-bold">✔</span>
                        ) : (
                          <span className="text-red-500 font-bold">✖</span>
                        )}
                      </td>
                      <td className="border border-gray-900 px-2.5 py-2 text-right whitespace-nowrap">
                        {formatRupiah(row.sisa)}
                      </td>
                      <td className="border border-gray-900 px-2 py-2 text-center">
                        {isSuspended ? (
                          <span className="text-green-700 font-bold">✔</span>
                        ) : (
                          <span className="text-red-500 font-bold">✖</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
            {reportData.length > 0 && (
              <tfoot>
                <tr className="font-bold">
                  <td
                    colSpan={9}
                    className="border border-gray-900 px-3 py-2.5 text-center"
                  >
                    TOTAL
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2.5 text-right whitespace-nowrap">
                    {formatRupiah(totalNominal)}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2.5 text-right whitespace-nowrap">
                    {formatRupiah(totalDenda)}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2.5 text-right whitespace-nowrap">
                    {formatRupiah(totalPotongan)}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2.5 text-right whitespace-nowrap">
                    {formatRupiah(totalBayar)}
                  </td>
                  <td className="border border-gray-900 px-2 py-2.5 text-center">
                    <span className="text-green-700 font-bold">✔</span>
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2.5 text-right whitespace-nowrap">
                    {formatRupiah(totalSisa)}
                  </td>
                  <td className="border border-gray-900 px-2 py-2.5 text-center">
                    <span className="text-red-500 font-bold">✖</span>
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
    </FullScreenReportShell>
  );
};

export default LaporanTagihanPreview;
