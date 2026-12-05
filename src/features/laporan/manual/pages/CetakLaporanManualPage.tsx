import React, { useState } from "react";
import { IoEye, IoSearchOutline, IoOpenOutline } from "react-icons/io5";
import {
  namaLaporanManualOptions,
  periodeMasukOptions,
  gelombangManualOptions,
  jalurPendaftaranManualOptions,
  sistemKuliahManualOptions,
  formatOptions,
  programStudiGroups,
} from "../constants/laporanManualData";
import { FormFieldRow } from "../../tagihan/components/FormFieldRow";
import { FormSelect } from "../../tagihan/components/FormSelect";
import { CetakLaporanManualPreview } from "../components/CetakLaporanManualPreview";
import { printReportHtml } from "../../tagihan/utils/reportPrintHelper";
import {
  generateLaporanManualHtml,
  type LaporanManualRowData,
} from "../utils/generateLaporanManualHtml";
import {
  exportLaporanManualToPdf,
  exportLaporanManualToExcel,
} from "../utils/exportLaporanManual";
import { laporanApi } from "../../services/laporan.api";

export default function CetakLaporanManualPage() {
  document.title = "Laporan Manual - Sistem Informasi Keuangan UIKA";

  // Card 1 State
  const [namaLaporan, setNamaLaporan] = useState("-- Pilih Nama Laporan --");

  // Card 2 Filter State
  const [periodeMasuk, setPeriodeMasuk] = useState("-- Semua Pilihan --");
  const [programStudi, setProgramStudi] = useState("-- Semua Pilihan --");
  const [gelombang, setGelombang] = useState("-- Semua Pilihan --");
  const [jalur, setJalur] = useState("-- Semua Pilihan --");
  const [sistemKuliah, setSistemKuliah] = useState("-- Semua Pilihan --");
  const [selectedFormat, setSelectedFormat] = useState("HTML");
  const [useKop, setUseKop] = useState(true);

  // Preview State
  const [showPreview, setShowPreview] = useState(false);
  const [reportData, setReportData] = useState<LaporanManualRowData[]>([]);

  // Ambil data laporan manual terfilter dari service layer
  const fetchReportData = async (): Promise<LaporanManualRowData[]> => {
    const res = await laporanApi.getCetakLaporanManual({
      namaLaporan,
      periodeMasuk,
      programStudi,
      gelombang,
      jalur,
      sistemKuliah,
    });
    const rows = res.data ?? [];
    setReportData(rows);
    return rows;
  };

  const handleTampilkan = async () => {
    await fetchReportData();
    setShowPreview(true);
  };

  const buildReportHtml = (data: LaporanManualRowData[]) =>
    generateLaporanManualHtml({
      useKop,
      namaLaporan:
        namaLaporan === "-- Pilih Nama Laporan --"
          ? "Laporan Manual"
          : namaLaporan,
      periodeMasuk:
        periodeMasuk === "-- Semua Pilihan --" ? "" : periodeMasuk,
      programStudi:
        programStudi === "-- Semua Pilihan --" ? "" : programStudi,
      gelombang: gelombang === "-- Semua Pilihan --" ? "" : gelombang,
      jalur: jalur === "-- Semua Pilihan --" ? "" : jalur,
      sistemKuliah:
        sistemKuliah === "-- Semua Pilihan --" ? "" : sistemKuliah,
      data,
    });

  const handleCetakFromPreview = async () => {
    if (selectedFormat === "PDF" || selectedFormat === "EXCEL") {
      await handleLihatTabBaru();
      return;
    }
    printReportHtml(buildReportHtml(reportData));
  };

  const handleLihatTabBaru = async () => {
    const data = await fetchReportData();

    if (selectedFormat === "PDF") {
      await exportLaporanManualToPdf({
        useKop,
        namaLaporan:
          namaLaporan === "-- Pilih Nama Laporan --"
            ? "Laporan Manual"
            : namaLaporan,
        periodeMasuk:
          periodeMasuk === "-- Semua Pilihan --" ? "" : periodeMasuk,
        programStudi:
          programStudi === "-- Semua Pilihan --" ? "" : programStudi,
        gelombang: gelombang === "-- Semua Pilihan --" ? "" : gelombang,
        jalur: jalur === "-- Semua Pilihan --" ? "" : jalur,
        sistemKuliah:
          sistemKuliah === "-- Semua Pilihan --" ? "" : sistemKuliah,
        data,
      });
      return;
    }

    if (selectedFormat === "EXCEL") {
      exportLaporanManualToExcel({
        namaLaporan:
          namaLaporan === "-- Pilih Nama Laporan --"
            ? "Laporan Manual"
            : namaLaporan,
        periodeMasuk:
          periodeMasuk === "-- Semua Pilihan --" ? "" : periodeMasuk,
        programStudi:
          programStudi === "-- Semua Pilihan --" ? "" : programStudi,
        gelombang: gelombang === "-- Semua Pilihan --" ? "" : gelombang,
        jalur: jalur === "-- Semua Pilihan --" ? "" : jalur,
        sistemKuliah:
          sistemKuliah === "-- Semua Pilihan --" ? "" : sistemKuliah,
        data,
      });
      return;
    }

    // Default HTML
    const html = buildReportHtml(data);

    const newWindow = window.open("", "_blank");
    if (newWindow) {
      newWindow.document.write(html);
      newWindow.document.close();
    }
  };

  const isLaporanSelected =
    namaLaporan && namaLaporan !== "-- Pilih Nama Laporan --";

  return (
    <div className="w-full">
      <div className="w-full max-w-3xl mx-auto">
      {/* Title */}
      <div className="mb-4">
        <h1 className="text-2xl font-medium text-gray-800">Laporan Manual</h1>
      </div>

      {/* Card 1: Select Nama Laporan */}
      <div className="bg-white rounded shadow-md border-t-2 border-t-green-800 p-5 sm:p-6 mb-8">
        <FormFieldRow id="nama-laporan-select" label="Nama Laporan">
          <select
            id="nama-laporan-select"
            value={namaLaporan}
            onChange={(e) => {
              setNamaLaporan(e.target.value);
              setShowPreview(false);
            }}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-800 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
          >
            {namaLaporanManualOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </FormFieldRow>
      </div>

      {/* Card 2: Filter Parameters */}
      {isLaporanSelected && (
        <div className="bg-white rounded shadow-md border-t-2 border-t-green-800 p-5 sm:p-6 mb-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleTampilkan();
            }}
          >
            {/* 1. Periode Masuk (WAJIB DIPILIH) */}
            <FormFieldRow
              id="periode-masuk-select"
              label={
                <span>
                  Periode Masuk
                  <span className="text-red-600 font-bold ml-1">
                    (WAJIB DIPILIH)
                  </span>
                </span>
              }
            >
              <select
                id="periode-masuk-select"
                value={periodeMasuk}
                onChange={(e) => setPeriodeMasuk(e.target.value)}
                className="w-full border border-emerald-500 rounded px-3 py-2 text-sm text-gray-800 bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 cursor-pointer"
              >
                {periodeMasukOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </FormFieldRow>

            {/* 2. Program Studi */}
            <FormFieldRow id="program-studi-select" label="Program Studi">
              <select
                id="program-studi-select"
                value={programStudi}
                onChange={(e) => setProgramStudi(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-800 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
              >
                <option value="-- Semua Pilihan --">-- Semua Pilihan --</option>
                <option value="Universitas Ibn Khaldun">
                  Universitas Ibn Khaldun
                </option>
                {programStudiGroups.map((group, idx) => (
                  <optgroup key={idx} label={group.fakultas}>
                    <option value={group.fakultas}>
                      -- {group.fakultas} --
                    </option>
                    {group.prodiList.map((prodi, pIdx) => (
                      <option key={pIdx} value={prodi}>
                        {prodi}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </FormFieldRow>

            {/* 3. Gelombang */}
            <FormFieldRow id="gelombang-select" label="Gelombang">
              <FormSelect
                id="gelombang-select"
                value={gelombang}
                options={gelombangManualOptions}
                onChange={setGelombang}
              />
            </FormFieldRow>

            {/* 4. Jalur Pendaftaran */}
            <FormFieldRow id="jalur-select" label="Jalur Pendaftaran">
              <FormSelect
                id="jalur-select"
                value={jalur}
                options={jalurPendaftaranManualOptions}
                onChange={setJalur}
              />
            </FormFieldRow>

            {/* 5. Sistem Kuliah */}
            <FormFieldRow id="sistem-kuliah-select" label="Sistem Kuliah">
              <FormSelect
                id="sistem-kuliah-select"
                value={sistemKuliah}
                options={sistemKuliahManualOptions}
                onChange={setSistemKuliah}
              />
            </FormFieldRow>

            {/* 6. Format */}
            <FormFieldRow id="format-select" label="Format">
              <FormSelect
                id="format-select"
                value={selectedFormat}
                options={formatOptions}
                onChange={setSelectedFormat}
              />
            </FormFieldRow>

            {/* 7. KOP */}
            <FormFieldRow label="KOP">
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="useKop"
                  checked={useKop}
                  onChange={(e) => setUseKop(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                />
                <label
                  htmlFor="useKop"
                  className="text-sm font-medium text-gray-700 cursor-pointer select-none"
                >
                  Gunakan KOP
                </label>
              </div>
            </FormFieldRow>

            {/* 8. Keterangan */}
            <FormFieldRow label="Keterangan">
              <div className="text-xs text-gray-500 pt-1">
                Silakan pilih filter yang diinginkan lalu klik Tampilkan untuk
                melihat pratinjau data.
              </div>
            </FormFieldRow>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-6 mt-4 border-t border-gray-100">
              <button
                type="submit"
                className="bg-[#274fb8] hover:bg-[#1e3e96] text-white text-sm font-medium px-4 py-2 rounded flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm active:scale-95"
              >
                <IoEye size={18} />
                <span>Tampilkan</span>
              </button>
              <button
                type="button"
                onClick={handleLihatTabBaru}
                className="bg-[#274fb8] hover:bg-[#1e3e96] text-white text-sm font-medium px-4 py-2 rounded flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm active:scale-95"
              >
                <IoOpenOutline size={18} />
                <span>Lihat di Tab Baru</span>
              </button>
            </div>
          </form>
        </div>
      )}
      </div>


      {/* Preview Section */}
      {showPreview && isLaporanSelected && (
        <CetakLaporanManualPreview
          useKop={useKop}
          namaLaporan={namaLaporan}
          periodeMasuk={periodeMasuk}
          programStudi={programStudi}
          gelombang={gelombang}
          jalur={jalur}
          sistemKuliah={sistemKuliah}
          selectedFormat={selectedFormat}
          data={reportData}
          onBack={() => setShowPreview(false)}
          onLihatTabBaru={handleLihatTabBaru}
          onCetakFormat={handleCetakFromPreview}
        />
      )}
    </div>
  );
}
