import React from "react";
import { KopLaporan } from "../../tagihan/components/KopLaporan";
import { FullScreenReportShell } from "../../tagihan/components/FullScreenReportShell";
import {
  formatDecimalNumber,
  formatTodayBogor,
} from "../../tagihan/utils/reportPrintHelper";
import type { PembayaranPerMahasiswaRowData } from "../utils/generatePembayaranLanjutanHtml";

interface PembayaranPerMahasiswaPreviewProps {
  useKop?: boolean;
  periodePembayaran: string;
  metodePembayaran: string;
  channel: string;
  jenisTagihan: string;
  penerima: string;
  tampilkanKelompokUkt: boolean;
  selectedFormat: string;
  data: PembayaranPerMahasiswaRowData[];
  formatRupiah?: (num: number) => string;
  onBack?: () => void;
  onLihatTabBaru: () => void;
  onCetakFormat?: () => void;
}

export const PembayaranPerMahasiswaPreview: React.FC<
  PembayaranPerMahasiswaPreviewProps
> = ({
  useKop = true,
  periodePembayaran,
  metodePembayaran,
  channel,
  data,
  onBack,
  onLihatTabBaru,
  onCetakFormat,
}) => {
  const cleanPeriode =
    !periodePembayaran || periodePembayaran.startsWith("--")
      ? ""
      : periodePembayaran;
  const periodeTitle = cleanPeriode
    ? `Periode ${cleanPeriode}`
    : "Semua Periode";
  const barTitle = `Rekap Pembayaran Per Mahasiswa dan Per Pendaftar ${periodeTitle}`;

  const metodeLabel =
    !metodePembayaran || metodePembayaran.startsWith("--")
      ? "Semua Metode Pembayaran"
      : metodePembayaran;
  const channelLabel =
    !channel || channel.startsWith("--") ? "Semua Channel" : channel;

  const totalTagihanSemua = data.reduce(
    (acc, curr) => acc + (curr.totalTagihan || curr.nominal || 0),
    0
  );
  const totalPembayaranSemua = data.reduce(
    (acc, curr) =>
      acc +
      (curr.batal === "Ya" || curr.status === "Batal"
        ? 0
        : curr.totalPembayaran || curr.nominal || 0),
    0
  );

  const handlePrint = onCetakFormat || onLihatTabBaru;

  return (
    <FullScreenReportShell
      id="per-mhs-preview-section"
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

      {/* 2-Column Info Block matching image-13 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 text-xs text-gray-900 mb-4">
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
        <div className="space-y-1">
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Channel</span>
            <span className="w-4 text-center">:</span>
            <span>{channelLabel}</span>
          </div>
          <div className="flex">
            <span className="w-36 font-bold shrink-0">Kelas Mahasiswa</span>
            <span className="w-4 text-center">:</span>
            <span>Semua Kelas Perkuliahan</span>
          </div>
        </div>
      </div>

      {/* Crisp Black-Bordered Table matching image-13 & image-14 */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[11px] text-gray-900 bg-white">
          <thead>
            <tr>
              <th className="border border-gray-900 px-1.5 py-2 text-center font-bold w-8">
                No.
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                NIM
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                ID Pendaftar
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                Nama
              </th>
              <th className="border border-gray-900 px-1.5 py-2 text-center font-bold">
                Semester Aktif
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                Prodi
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                Pembayaran
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                Tanggal
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                Nominal Transaksi
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                Kode Tagihan
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                Jenis Tagihan
              </th>
              <th className="border border-gray-900 px-1.5 py-2 text-center font-bold">
                Cicilan Ke-
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold">
                Bulan
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                Nominal Detail
              </th>
              <th className="border border-gray-900 px-1.5 py-2 text-center font-bold">
                Batal
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                Semester / TA
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                Total Tagihan
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                Total Pembayaran
              </th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={18}
                  className="border border-gray-900 px-3 py-4 text-center font-semibold text-gray-700"
                >
                  Data Pembayaran Per Mahasiswa tidak ditemukan
                </td>
              </tr>
            ) : (
              data.map((row) => {
                const isBatal =
                  row.batal === "Ya" || row.status === "Batal";
                return (
                  <tr
                    key={`${row.no}-${row.kodeTagihan || row.kodePembayaran}`}
                    className="align-top"
                  >
                    <td className="border border-gray-900 px-1.5 py-1.5 text-center">
                      {row.no}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-center whitespace-nowrap">
                      {row.nim || "-"}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-center whitespace-nowrap">
                      {row.idPendaftar && row.idPendaftar !== "-"
                        ? row.idPendaftar
                        : ""}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-left">
                      {row.nama}
                    </td>
                    <td className="border border-gray-900 px-1.5 py-1.5 text-center">
                      {row.semesterAktif && row.semesterAktif !== "-"
                        ? row.semesterAktif
                        : ""}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-left">
                      {row.prodi}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-left whitespace-nowrap">
                      {row.pembayaran || row.metodePembayaran || "-"}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-center whitespace-nowrap">
                      {row.tanggal || row.tanggalBayar || "-"}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-right whitespace-nowrap">
                      {formatDecimalNumber(
                        row.nominalTransaksi || row.nominal || 0
                      )}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-center whitespace-nowrap">
                      {row.kodeTagihan || "-"}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-left">
                      {row.jenisTagihan || "-"}
                    </td>
                    <td className="border border-gray-900 px-1.5 py-1.5 text-center">
                      {row.cicilanKe ?? ""}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-center">
                      {row.bulan && row.bulan !== "-" ? row.bulan : ""}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-right whitespace-nowrap">
                      {formatDecimalNumber(
                        row.nominalDetail || row.nominal || 0
                      )}
                    </td>
                    <td className="border border-gray-900 px-1.5 py-1.5 text-center">
                      {isBatal ? (
                        <span className="text-green-700 font-bold">✔</span>
                      ) : (
                        <span className="text-red-500 font-bold">✖</span>
                      )}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-center whitespace-nowrap">
                      {row.semesterTa || "-"}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-right whitespace-nowrap">
                      {formatDecimalNumber(
                        row.totalTagihan || row.nominal || 0
                      )}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-right whitespace-nowrap">
                      {formatDecimalNumber(
                        row.totalPembayaran || row.nominal || 0
                      )}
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
                  colSpan={16}
                  className="border border-gray-900 px-3 py-2 text-right"
                >
                  TOTAL
                </td>
                <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                  {formatDecimalNumber(totalTagihanSemua)}
                </td>
                <td className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap">
                  {formatDecimalNumber(totalPembayaranSemua)}
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* Bottom-right signature matching image-14 */}
      <div className="mt-8 flex justify-end pr-8">
        <div className="text-center text-xs text-gray-900 space-y-1">
          <p>{formatTodayBogor()}</p>
          <p>Universitas Ibn Khaldun</p>
        </div>
      </div>
    </FullScreenReportShell>
  );
};

export default PembayaranPerMahasiswaPreview;
