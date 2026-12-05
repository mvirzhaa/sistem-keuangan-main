import React, { useState } from "react";
import { IoEye, IoOpenOutline } from "react-icons/io5";
import {
  academicPeriods,
  kelompokUktOptions,
  sistemKuliahUktOptions,
  jalurPendaftaranUktOptions,
  gelombangUktOptions,
  formatOptions,
  programStudiGroups,
} from "../constants/laporanUktData";
import { FormFieldRow } from "../../tagihan/components/FormFieldRow";
import { FormSelect } from "../../tagihan/components/FormSelect";
import { LaporanTarifUktPreview } from "../components/LaporanTarifUktPreview";
import { printReportHtml } from "../../tagihan/utils/reportPrintHelper";
import {
  generateLaporanTarifUktHtml,
  type LaporanTarifUktRowData,
} from "../utils/generateLaporanUktHtml";
import {
  exportLaporanTarifUktToPdf,
  exportLaporanTarifUktToExcel,
} from "../utils/exportLaporanUkt";
import { laporanApi } from "../../services/laporan.api";

export default function LaporanTarifUktPage() {
  document.title = "Laporan Tarif UKT - Sistem Informasi Keuangan UIKA";

  // Form State matching Image 2
  const [tahunAkademik, setTahunAkademik] = useState("2026 Ganjil");
  const [programStudi, setProgramStudi] = useState("Universitas Ibn Khaldun");
  const [kelompokUkt, setKelompokUkt] = useState("-- Pilih Kelompok UKT --");
  const [sistemKuliah, setSistemKuliah] = useState("-- Pilih Sistem Kuliah --");
  const [jalurPendaftaran, setJalurPendaftaran] = useState(
    "-- Pilih Jalur Pendaftaran --"
  );
  const [gelombang, setGelombang] = useState("-- Pilih Gelombang --");
  const [selectedFormat, setSelectedFormat] = useState("HTML");
  const [useKop, setUseKop] = useState(true);

  // Preview State
  const [showPreview, setShowPreview] = useState(false);
  const [reportData, setReportData] = useState<LaporanTarifUktRowData[]>([]);

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(num);
  };

  // Ambil data tarif UKT terfilter dari service layer
  const fetchReportData = async (): Promise<LaporanTarifUktRowData[]> => {
    const res = await laporanApi.getLaporanTarifUkt({
      tahunAkademik,
      programStudi,
      kelompokUkt,
      sistemKuliah,
      jalurPendaftaran,
      gelombang,
    });
    const rows = res.data ?? [];
    setReportData(rows);
    return rows;
  };

  const handleTampilkan = async () => {
    await fetchReportData();
    setShowPreview(true);
  };

  const buildReportHtml = (data: LaporanTarifUktRowData[]) =>
    generateLaporanTarifUktHtml({
      useKop,
      tahunAkademik,
      programStudi,
      kelompokUkt:
        kelompokUkt === "-- Pilih Kelompok UKT --" ? "" : kelompokUkt,
      sistemKuliah:
        sistemKuliah === "-- Pilih Sistem Kuliah --" ? "" : sistemKuliah,
      jalurPendaftaran:
        jalurPendaftaran === "-- Pilih Jalur Pendaftaran --"
          ? ""
          : jalurPendaftaran,
      gelombang: gelombang === "-- Pilih Gelombang --" ? "" : gelombang,
      data,
      formatRupiah,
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
      await exportLaporanTarifUktToPdf({
        useKop,
        tahunAkademik,
        programStudi,
        kelompokUkt:
          kelompokUkt === "-- Pilih Kelompok UKT --" ? "" : kelompokUkt,
        sistemKuliah:
          sistemKuliah === "-- Pilih Sistem Kuliah --" ? "" : sistemKuliah,
        jalurPendaftaran:
          jalurPendaftaran === "-- Pilih Jalur Pendaftaran --"
            ? ""
            : jalurPendaftaran,
        gelombang: gelombang === "-- Pilih Gelombang --" ? "" : gelombang,
        data,
        formatRupiah,
      });
      return;
    }

    if (selectedFormat === "EXCEL") {
      exportLaporanTarifUktToExcel({
        useKop,
        tahunAkademik,
        programStudi,
        kelompokUkt:
          kelompokUkt === "-- Pilih Kelompok UKT --" ? "" : kelompokUkt,
        sistemKuliah:
          sistemKuliah === "-- Pilih Sistem Kuliah --" ? "" : sistemKuliah,
        jalurPendaftaran:
          jalurPendaftaran === "-- Pilih Jalur Pendaftaran --"
            ? ""
            : jalurPendaftaran,
        gelombang: gelombang === "-- Pilih Gelombang --" ? "" : gelombang,
        data,
      });
      return;
    }

    // HTML Preview in new tab
    const html = buildReportHtml(data);

    const newWindow = window.open("", "_blank");
    if (newWindow) {
      newWindow.document.write(html);
      newWindow.document.close();
    }
  };

  return (
    <div className="w-full">
      <div className="w-full max-w-3xl mx-auto">
      {/* Title */}
      <div className="mb-4">
        <h1 className="text-2xl font-medium text-gray-800">
          Laporan Tarif UKT
        </h1>
      </div>

      {/* Main Filter Card */}
      <div className="bg-white rounded shadow-md border-t-2 border-t-green-800 p-5 sm:p-6 mb-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleTampilkan();
          }}
        >
          {/* 1. Tahun Akademik */}
          <FormFieldRow id="tahun-akademik-select" label="Tahun Akademik">
            <FormSelect
              id="tahun-akademik-select"
              value={tahunAkademik}
              options={academicPeriods}
              onChange={setTahunAkademik}
            />
          </FormFieldRow>

          {/* 2. Program Studi */}
          <FormFieldRow id="program-studi-select" label="Program Studi">
            <select
              id="program-studi-select"
              value={programStudi}
              onChange={(e) => setProgramStudi(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-800 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
            >
              <option value="Universitas Ibn Khaldun">
                Universitas Ibn Khaldun
              </option>
              {programStudiGroups.map((group, idx) => (
                <optgroup key={idx} label={group.fakultas}>
                  <option value={group.fakultas}>-- {group.fakultas} --</option>
                  {group.prodiList.map((prodi, pIdx) => (
                    <option key={pIdx} value={prodi}>
                      {prodi}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </FormFieldRow>

          {/* 3. Kelompok UKT */}
          <FormFieldRow id="kelompok-ukt-select" label="Kelompok UKT">
            <FormSelect
              id="kelompok-ukt-select"
              value={kelompokUkt}
              options={kelompokUktOptions}
              onChange={setKelompokUkt}
            />
          </FormFieldRow>

          {/* 4. Sistem Kuliah */}
          <FormFieldRow id="sistem-kuliah-select" label="Sistem Kuliah">
            <FormSelect
              id="sistem-kuliah-select"
              value={sistemKuliah}
              options={sistemKuliahUktOptions}
              onChange={setSistemKuliah}
            />
          </FormFieldRow>

          {/* 5. Jalur Pendaftaran */}
          <FormFieldRow id="jalur-pendaftaran-select" label="Jalur Pendaftaran">
            <FormSelect
              id="jalur-pendaftaran-select"
              value={jalurPendaftaran}
              options={jalurPendaftaranUktOptions}
              onChange={setJalurPendaftaran}
            />
          </FormFieldRow>

          {/* 6. Gelombang */}
          <FormFieldRow id="gelombang-select" label="Gelombang">
            <FormSelect
              id="gelombang-select"
              value={gelombang}
              options={gelombangUktOptions}
              onChange={setGelombang}
            />
          </FormFieldRow>

          {/* 7. Format */}
          <FormFieldRow id="format-select" label="Format">
            <FormSelect
              id="format-select"
              value={selectedFormat}
              options={formatOptions}
              onChange={setSelectedFormat}
            />
          </FormFieldRow>

          {/* 8. KOP */}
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
      </div>


      {/* Preview Section */}
      {showPreview && (
        <LaporanTarifUktPreview
          useKop={useKop}
          tahunAkademik={tahunAkademik}
          programStudi={programStudi}
          kelompokUkt={kelompokUkt}
          sistemKuliah={sistemKuliah}
          jalurPendaftaran={jalurPendaftaran}
          gelombang={gelombang}
          selectedFormat={selectedFormat}
          data={reportData}
          formatRupiah={formatRupiah}
          onBack={() => setShowPreview(false)}
          onLihatTabBaru={handleLihatTabBaru}
          onCetakFormat={handleCetakFromPreview}
        />
      )}
    </div>
  );
}
