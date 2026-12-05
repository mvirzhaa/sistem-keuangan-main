import React from "react";
import { KopLaporan } from "../../tagihan/components/KopLaporan";
import { FullScreenReportShell } from "../../tagihan/components/FullScreenReportShell";
import { formatPlainInteger } from "../../tagihan/utils/reportPrintHelper";
import type { DistribusiPembayaranRowData } from "../utils/generatePembayaranLanjutanHtml";

interface DistribusiPembayaranPreviewProps {
  useKop?: boolean;
  unitKerja: string;
  tingkatDistribusi: string;
  tglAwal: string;
  tglAkhir: string;
  selectedFormat: string;
  data: DistribusiPembayaranRowData[];
  formatRupiah?: (num: number) => string;
  onBack?: () => void;
  onLihatTabBaru: () => void;
  onCetakFormat?: () => void;
}

const JENIS_TAGIHAN_COLS: {
  key: keyof DistribusiPembayaranRowData;
  label: string;
}[] = [
  { key: "uangGedungTahap1", label: "Uang Gedung Tahap 1" },
  { key: "spp", label: "SPP" },
  { key: "heregistrasi", label: "Heregistrasi" },
  { key: "upm", label: "UPM (Uang Pembinaan Mahasiswa)" },
  { key: "ujianAkhirSemester", label: "Ujian Akhir Semester" },
  { key: "uktAfirmasiUika", label: "UKT Afirmasi UIKA" },
  { key: "praktikumRpl", label: "Praktikum Rekayasa Perangkat Lunak" },
  { key: "praktikumJarkom", label: "Praktikum Jaringan Komputer" },
  {
    key: "praktikumEmbedded",
    label: "Praktikum Sistem Embedded & Waktu Nyata",
  },
  { key: "praktikumMetodeNumerik", label: "Praktikum Metode Numerik" },
  { key: "praktikumAr", label: "Praktikum Augmented Reality" },
  { key: "praktikumKnowledgeGraph", label: "Praktikum Knowledge Graph" },
  { key: "praktikumPengenalanPola", label: "Praktikum Pengenalan Pola" },
  { key: "praktikumStrukturData", label: "praktikum Struktur Data" },
  { key: "sks", label: "SKS" },
];

function getRowTotal(row: DistribusiPembayaranRowData): number {
  const sumCols = JENIS_TAGIHAN_COLS.reduce(
    (acc, col) => acc + (Number(row[col.key]) || 0),
    0
  );
  return sumCols || row.totalNominal || 0;
}

export const DistribusiPembayaranPreview: React.FC<
  DistribusiPembayaranPreviewProps
> = ({
  useKop = true,
  unitKerja,
  tglAwal,
  tglAkhir,
  data,
  onBack,
  onLihatTabBaru,
  onCetakFormat,
}) => {
  const colTotals = JENIS_TAGIHAN_COLS.map((col) =>
    data.reduce((acc, curr) => acc + (Number(curr[col.key]) || 0), 0)
  );
  const grandTotal = data.reduce((acc, curr) => acc + getRowTotal(curr), 0);

  const handlePrint = onCetakFormat || onLihatTabBaru;

  return (
    <FullScreenReportShell
      id="distribusi-preview-section"
      barTitle="Distribusi Pembayaran"
      onBack={onBack}
      onPrint={handlePrint}
    >
      {useKop ? <KopLaporan showTitle={false} /> : null}

      <div className="text-center pb-3">
        <h3 className="text-xs sm:text-sm font-bold text-gray-900 uppercase tracking-wide">
          DISTRIBUSI PEMBAYARAN
        </h3>
      </div>

      {/* 2-Column Info Block matching image-15 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 text-xs text-gray-900 mb-4">
        <div className="flex">
          <span className="w-36 font-bold shrink-0">Nama Unit</span>
          <span className="w-4 text-center">:</span>
          <span>{unitKerja || "Universitas Ibn Khaldun"}</span>
        </div>
        <div className="flex">
          <span className="w-36 font-bold shrink-0">Tanggal Pembayaran</span>
          <span className="w-4 text-center">:</span>
          <span>
            {tglAwal || "-"} s.d. {tglAkhir || "-"}
          </span>
        </div>
      </div>

      {/* Crisp Black-Bordered Table matching image-15 to image-18 */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[11px] text-gray-900 bg-white">
          <thead>
            <tr>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                Kode Fakultas
              </th>
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                Nama Fakultas
              </th>
              <th className="border border-gray-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                Sumber Data
              </th>
              {JENIS_TAGIHAN_COLS.map((col) => (
                <th
                  key={col.key}
                  className="border border-gray-900 px-2 py-2 text-center font-bold"
                >
                  {col.label}
                </th>
              ))}
              <th className="border border-gray-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={JENIS_TAGIHAN_COLS.length + 4}
                  className="border border-gray-900 px-3 py-4 text-center font-semibold text-gray-700"
                >
                  Data Distribusi Pembayaran tidak ditemukan
                </td>
              </tr>
            ) : (
              data.map((row, idx) => {
                const rowTotal = getRowTotal(row);
                return (
                  <tr
                    key={`${row.kodeFakultas}-${row.sumberData}-${idx}`}
                    className="align-top"
                  >
                    <td className="border border-gray-900 px-2 py-1.5 text-left whitespace-nowrap">
                      {row.kodeFakultas}
                    </td>
                    <td className="border border-gray-900 px-2.5 py-1.5 text-left whitespace-nowrap">
                      {row.namaFakultas}
                    </td>
                    <td className="border border-gray-900 px-2 py-1.5 text-left whitespace-nowrap">
                      {row.sumberData}
                    </td>
                    {JENIS_TAGIHAN_COLS.map((col) => {
                      const val = Number(row[col.key]) || 0;
                      return (
                        <td
                          key={col.key}
                          className="border border-gray-900 px-2 py-1.5 text-right whitespace-nowrap"
                        >
                          {val > 0 ? formatPlainInteger(val) : ""}
                        </td>
                      );
                    })}
                    <td className="border border-gray-900 px-2.5 py-1.5 text-right font-bold whitespace-nowrap">
                      {formatPlainInteger(rowTotal)}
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
                  colSpan={3}
                  className="border border-gray-900 px-3 py-2 text-center"
                >
                  TOTAL
                </td>
                {colTotals.map((tot, idx) => (
                  <td
                    key={JENIS_TAGIHAN_COLS[idx].key}
                    className="border border-gray-900 px-2 py-2 text-right whitespace-nowrap"
                  >
                    {formatPlainInteger(tot)}
                  </td>
                ))}
                <td className="border border-gray-900 px-2.5 py-2 text-right whitespace-nowrap">
                  {formatPlainInteger(grandTotal)}
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </FullScreenReportShell>
  );
};

export default DistribusiPembayaranPreview;
