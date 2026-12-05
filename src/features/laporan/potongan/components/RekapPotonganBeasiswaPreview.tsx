import React from "react";
import { KopLaporan } from "../../tagihan/components/KopLaporan";
import { FullScreenReportShell } from "../../tagihan/components/FullScreenReportShell";
import { formatRupiahSheet } from "../../tagihan/utils/reportPrintHelper";
import type { RekapPotonganBeasiswaRowData } from "../utils/generateLaporanPotonganHtml";

interface RekapPotonganBeasiswaPreviewProps {
  useKop?: boolean;
  jenisPotongan: string;
  rekanan: string;
  periodeAwal: string;
  periodeAkhir: string;
  selectedFormat: string;
  data: RekapPotonganBeasiswaRowData[];
  formatRupiah?: (num: number) => string;
  onBack?: () => void;
  onLihatTabBaru: () => void;
  onCetakFormat?: () => void;
}

export const RekapPotonganBeasiswaPreview: React.FC<
  RekapPotonganBeasiswaPreviewProps
> = ({
  useKop = true,
  jenisPotongan,
  rekanan,
  periodeAwal,
  periodeAkhir,
  data,
  onBack,
  onLihatTabBaru,
  onCetakFormat,
}) => {
  const jenisLabel =
    !jenisPotongan || jenisPotongan.startsWith("--")
      ? "Potongan"
      : jenisPotongan;
  const barTitle = `Rekap ${jenisLabel}`;
  const rekananLabel =
    !rekanan || rekanan.startsWith("--") ? "Semua" : rekanan;
  const awalLabel =
    !periodeAwal || periodeAwal.startsWith("--") ? "-" : periodeAwal;
  const akhirLabel =
    !periodeAkhir || periodeAkhir.startsWith("--") ? "-" : periodeAkhir;

  const handlePrint = onCetakFormat || onLihatTabBaru;

  return (
    <FullScreenReportShell
      id="rekap-potongan-beasiswa-preview"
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

      <div className="text-center pb-3">
        <h3 className="text-xs sm:text-sm font-bold text-gray-900 uppercase tracking-wide">
          {barTitle.toUpperCase()}
        </h3>
      </div>

      {/* 2-Column Info Block matching image-31 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 text-xs text-gray-900 mb-4">
        <div className="space-y-1">
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Jenis Potongan</span>
            <span className="w-4 text-center">:</span>
            <span>{jenisLabel}</span>
          </div>
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Rekanan</span>
            <span className="w-4 text-center">:</span>
            <span>{rekananLabel}</span>
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Periode Awal</span>
            <span className="w-4 text-center">:</span>
            <span>{awalLabel}</span>
          </div>
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Periode Akhir</span>
            <span className="w-4 text-center">:</span>
            <span>{akhirLabel}</span>
          </div>
        </div>
      </div>

      {/* Crisp Black-Bordered Table matching image-31 */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs text-gray-900 bg-white">
          <thead>
            <tr>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold w-12">
                No.
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold">
                Nama Potongan
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold">
                Rekanan
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                Periode Awal
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                Periode Akhir
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold whitespace-nowrap">
                Nominal
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                Persentase
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold whitespace-nowrap">
                Anggaran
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
                <tr key={`${row.no}-${row.namaPotongan}`} className="align-top">
                  <td className="border border-gray-900 px-2.5 py-2 text-right">
                    {row.no}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-left">
                    {row.namaPotongan}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-left">
                    {row.rekanan}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2 text-center whitespace-nowrap">
                    {row.periodeAwal || "-"}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2 text-center whitespace-nowrap">
                    {row.periodeAkhir || "-"}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-right whitespace-nowrap">
                    {formatRupiahSheet(row.nominal ?? row.totalNominal ?? 0)}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2 text-center whitespace-nowrap">
                    {row.persentase
                      ? typeof row.persentase === "number"
                        ? `${row.persentase}%`
                        : row.persentase
                      : "-"}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-right whitespace-nowrap">
                    {row.anggaran ? formatRupiahSheet(row.anggaran) : "-"}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-right whitespace-nowrap">
                    {typeof row.digunakan === "number"
                      ? formatRupiahSheet(row.digunakan)
                      : row.digunakan || `${row.jumlahPenerima || 0} Orang`}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </FullScreenReportShell>
  );
};
