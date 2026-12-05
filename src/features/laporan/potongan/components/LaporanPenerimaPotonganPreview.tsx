import React from "react";
import { KopLaporan } from "../../tagihan/components/KopLaporan";
import { FullScreenReportShell } from "../../tagihan/components/FullScreenReportShell";
import {
  formatRupiahSheet,
  formatTodayBogor,
} from "../../tagihan/utils/reportPrintHelper";
import type { LaporanPenerimaPotonganRowData } from "../utils/generateLaporanPotonganHtml";

interface LaporanPenerimaPotonganPreviewProps {
  useKop?: boolean;
  tahunAkademik: string;
  programStudi: string;
  jenisPotongan: string;
  namaPotongan: string;
  penerima: string;
  selectedFormat: string;
  data: LaporanPenerimaPotonganRowData[];
  formatRupiah?: (num: number) => string;
  onBack?: () => void;
  onLihatTabBaru: () => void;
  onCetakFormat?: () => void;
}

export const LaporanPenerimaPotonganPreview: React.FC<
  LaporanPenerimaPotonganPreviewProps
> = ({
  useKop = true,
  tahunAkademik,
  programStudi,
  namaPotongan,
  data,
  onBack,
  onLihatTabBaru,
  onCetakFormat,
}) => {
  const barTitle = `Daftar Penerima Potongan Tahun Akademik ${tahunAkademik || "-"}`;
  const ptLabel =
    !programStudi || programStudi.startsWith("--")
      ? "Universitas Ibn Khaldun"
      : programStudi;
  const namaPotonganLabel =
    !namaPotongan || namaPotongan.startsWith("--")
      ? "Semua Potongan"
      : namaPotongan;

  const handlePrint = onCetakFormat || onLihatTabBaru;

  return (
    <FullScreenReportShell
      id="laporan-penerima-potongan-preview"
      barTitle={barTitle}
      onBack={onBack}
      onPrint={handlePrint}
    >
      {useKop ? <KopLaporan showTitle={false} /> : null}

      {data.length === 0 && (
        <div className="bg-amber-50 border border-amber-200 text-amber-800 text-center py-3 px-4 rounded text-xs font-bold mb-4">
          Tidak ada data yang ditemukan
        </div>
      )}

      <div className="text-center pb-3 space-y-0.5">
        <h3 className="text-xs sm:text-sm font-bold text-gray-900 uppercase tracking-wide">
          DAFTAR PENERIMA POTONGAN
        </h3>
        <p className="text-xs sm:text-sm font-bold text-gray-900 uppercase tracking-wide">
          TAHUN AKADEMIK {(tahunAkademik || "-").toUpperCase()}
        </p>
      </div>

      {/* 2-Column Info Block matching image-30 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 text-xs text-gray-900 mb-4">
        <div className="flex">
          <span className="w-36 font-bold shrink-0">Perguruan Tinggi</span>
          <span className="w-4 text-center">:</span>
          <span>{ptLabel}</span>
        </div>
        <div className="flex">
          <span className="w-36 font-bold shrink-0">Nama Potongan</span>
          <span className="w-4 text-center">:</span>
          <span>{namaPotonganLabel}</span>
        </div>
      </div>

      {/* Crisp Black-Bordered Table matching image-30 */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs text-gray-900 bg-white">
          <thead>
            <tr>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold w-12">
                No.
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold whitespace-nowrap">
                NIM
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold">
                Nama
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold">
                Program Studi
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold">
                Sumber
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold">
                Potongan
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold whitespace-nowrap">
                Nominal
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold whitespace-nowrap">
                Persentase
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold whitespace-nowrap">
                Digunakan
              </th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={9}
                  className="border border-gray-900 px-3 py-3 text-center text-gray-800"
                >
                  Data tidak ditemukan
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr key={`${row.no}-${row.nim}`} className="align-top">
                  <td className="border border-gray-900 px-2.5 py-2 text-right">
                    {row.no}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-center whitespace-nowrap">
                    {row.nim}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-left">
                    {row.nama}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-left">
                    {row.prodi}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-left">
                    {row.sumber || row.jenisPotongan || "-"}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-left">
                    {row.potongan || row.namaPotongan || "-"}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-right whitespace-nowrap">
                    {formatRupiahSheet(row.nominal ?? row.nominalPotongan ?? 0)}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-center whitespace-nowrap">
                    {row.persentase
                      ? typeof row.persentase === "number"
                        ? `${row.persentase}%`
                        : row.persentase
                      : "-"}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-right whitespace-nowrap">
                    {typeof row.digunakan === "number"
                      ? formatRupiahSheet(row.digunakan)
                      : row.digunakan || row.status || "-"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Bottom-right signature matching image-30 */}
      <div className="mt-8 flex justify-end pr-8">
        <div className="text-center text-xs text-gray-900 space-y-1">
          <p>{formatTodayBogor()}</p>
          <p>Universitas Ibn Khaldun</p>
        </div>
      </div>
    </FullScreenReportShell>
  );
};
