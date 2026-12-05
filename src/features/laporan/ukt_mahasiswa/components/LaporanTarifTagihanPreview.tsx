import React from "react";
import { KopLaporan } from "../../tagihan/components/KopLaporan";
import { FullScreenReportShell } from "../../tagihan/components/FullScreenReportShell";
import {
  formatRupiahSheet,
  formatTodayBogor,
} from "../../tagihan/utils/reportPrintHelper";
import type { LaporanTarifTagihanRowData } from "../utils/generateLaporanUktHtml";

interface LaporanTarifTagihanPreviewProps {
  useKop?: boolean;
  tahunAkademik: string;
  programStudi: string;
  sistemKuliah: string;
  jalurPendaftaran: string;
  gelombang: string;
  jenisTagihan: string;
  selectedFormat: string;
  data: LaporanTarifTagihanRowData[];
  formatRupiah?: (num: number) => string;
  onBack?: () => void;
  onLihatTabBaru: () => void;
  onCetakFormat?: () => void;
}

export const LaporanTarifTagihanPreview: React.FC<
  LaporanTarifTagihanPreviewProps
> = ({
  useKop = true,
  tahunAkademik,
  programStudi,
  sistemKuliah,
  jalurPendaftaran,
  gelombang,
  jenisTagihan,
  data,
  onBack,
  onLihatTabBaru,
  onCetakFormat,
}) => {
  const barTitle = `Tarif Tagihan Periode Masuk ${tahunAkademik || "-"}`;
  const ptLabel =
    !programStudi || programStudi.startsWith("--")
      ? "Universitas Ibn Khaldun"
      : programStudi;
  const sistemLabel =
    !sistemKuliah || sistemKuliah.startsWith("--")
      ? "Semua Sistem Kuliah"
      : sistemKuliah;
  const jalurLabel =
    !jalurPendaftaran || jalurPendaftaran.startsWith("--")
      ? "Semua Jalur Pendaftaran"
      : jalurPendaftaran;
  const gelombangLabel =
    !gelombang || gelombang.startsWith("--") ? "Semua Gelombang" : gelombang;
  const jenisLabel =
    !jenisTagihan || jenisTagihan.startsWith("--")
      ? "Semua Jenis Tagihan"
      : jenisTagihan;

  const handlePrint = onCetakFormat || onLihatTabBaru;

  return (
    <FullScreenReportShell
      id="laporan-tarif-tagihan-preview"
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

      {/* 2-Column Info Block matching image-25 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 text-xs text-gray-900 mb-4">
        <div className="space-y-1">
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Perguruan Tinggi</span>
            <span className="w-4 text-center">:</span>
            <span>{ptLabel}</span>
          </div>
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Jalur Pendaftaran</span>
            <span className="w-4 text-center">:</span>
            <span>{jalurLabel}</span>
          </div>
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Jenis Tagihan</span>
            <span className="w-4 text-center">:</span>
            <span>{jenisLabel}</span>
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Sistem Kuliah</span>
            <span className="w-4 text-center">:</span>
            <span>{sistemLabel}</span>
          </div>
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Gelombang</span>
            <span className="w-4 text-center">:</span>
            <span>{gelombangLabel}</span>
          </div>
        </div>
      </div>

      {/* Crisp Black-Bordered Table matching image-25 & image-26 */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs text-gray-900 bg-white">
          <thead>
            <tr>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold w-12">
                No.
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold">
                Program Studi
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                Gelombang
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold">
                Jalur Pendaftaran
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold">
                Sistem Kuliah
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold">
                Jenis Akun
              </th>
              <th className="border border-gray-900 px-3 py-2 text-center font-bold whitespace-nowrap">
                Nominal Tarif
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold">
                Jml. Cicilan
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold">
                Semester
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
                <tr key={`${row.no}-${row.prodi}-${row.jenisAkun}`} className="align-top">
                  <td className="border border-gray-900 px-2.5 py-2 text-right">
                    {row.no}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-left">
                    {row.prodi}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2 text-left">
                    {row.gelombang}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-left">
                    {row.jalurPendaftaran}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2 text-left">
                    {row.sistemKuliah}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2 text-left whitespace-nowrap">
                    {row.jenisAkun || row.jenisTagihan || "-"}
                  </td>
                  <td className="border border-gray-900 px-3 py-2 text-right whitespace-nowrap">
                    {formatRupiahSheet(
                      row.nominalTarif || row.besaranTarif || 0
                    )}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2 text-center whitespace-nowrap">
                    {row.jmlCicilan ?? 1}
                  </td>
                  <td className="border border-gray-900 px-2.5 py-2 text-center whitespace-nowrap">
                    {row.semester && row.semester !== "-" ? row.semester : ""}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Bottom-right signature matching image-26 */}
      <div className="mt-8 flex justify-end pr-8">
        <div className="text-center text-xs text-gray-900 space-y-1">
          <p>{formatTodayBogor()}</p>
          <p>Universitas Ibn Khaldun</p>
        </div>
      </div>
    </FullScreenReportShell>
  );
};
