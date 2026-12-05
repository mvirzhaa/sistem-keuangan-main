import React, { useState } from "react";
import { IoEye, IoOpenOutline } from "react-icons/io5";
import {
  metodePembayaranOptions,
  angkatanOptions,
  jalurPendaftaranOptions,
  gelombangOptions,
  sistemKuliahOptions,
  formatOptions,
  programStudiGroups,
} from "../constants/laporanPembayaranData";
import { FormFieldRow } from "../../tagihan/components/FormFieldRow";
import { FormDatePicker } from "../../tagihan/components/FormDatePicker";
import { FormSelect } from "../../tagihan/components/FormSelect";
import { DistribusiPembayaranPerTanggalPreview } from "../components/DistribusiPembayaranPerTanggalPreview";
import { printReportHtml } from "../../tagihan/utils/reportPrintHelper";
import {
  generateDistribusiPembayaranPerTanggalHtml,
  type DistribusiPembayaranPerTanggalRowData,
} from "../utils/generatePembayaranAkhirHtml";
import {
  exportDistribusiPembayaranPerTanggalToPdf,
  exportDistribusiPembayaranPerTanggalToExcel,
} from "../utils/exportPembayaranAkhir";
import { laporanApi } from "../../services/laporan.api";

export default function DistribusiPembayaranPerTanggalPage() {
  document.title =
    "Laporan Distribusi Pembayaran Akun Channel Per Tanggal - Sistem Informasi Keuangan UIKA";

  // Form State (Default values matching Image 1)
  const [unitKerja, setUnitKerja] = useState("Universitas Ibn Khaldun");
  const [metodePembayaran, setMetodePembayaran] = useState("");
  const [tglAwal, setTglAwal] = useState("01-10-2026");
  const [tglAkhir, setTglAkhir] = useState("21-10-2026");
  const [angkatan, setAngkatan] = useState("");
  const [jalurPendaftaran, setJalurPendaftaran] = useState("");
  const [gelombang, setGelombang] = useState("");
  const [sistemKuliah, setSistemKuliah] = useState("");
  const [selectedFormat, setSelectedFormat] = useState("HTML");
  const [useKop, setUseKop] = useState(true);

  // Preview State
  const [showPreview, setShowPreview] = useState(false);
  const [reportData, setReportData] = useState<
    DistribusiPembayaranPerTanggalRowData[]
  >([]);

  // Helper currency
  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(num);
  };

  // Ambil data distribusi channel per tanggal terfilter dari service layer
  const fetchReportData = async (): Promise<
    DistribusiPembayaranPerTanggalRowData[]
  > => {
    const res = await laporanApi.getDistribusiPembayaranPerTanggal({
      unitKerja,
      metodePembayaran,
      tglAwal,
      tglAkhir,
      angkatan,
      jalurPendaftaran,
      gelombang,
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

  const buildReportHtml = (data: DistribusiPembayaranPerTanggalRowData[]) =>
    generateDistribusiPembayaranPerTanggalHtml({
      useKop,
      unitKerja,
      metodePembayaran,
      tglAwal,
      tglAkhir,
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
      await exportDistribusiPembayaranPerTanggalToPdf({
        useKop,
        unitKerja,
        data,
        formatRupiah,
      });
      return;
    }

    if (selectedFormat === "EXCEL") {
      exportDistribusiPembayaranPerTanggalToExcel({
        useKop,
        unitKerja,
        data,
      });
      return;
    }

    const reportHtml = buildReportHtml(data);

    const newWindow = window.open("", "_blank");
    if (newWindow) {
      newWindow.document.write(reportHtml);
      newWindow.document.close();
    }
  };

  return (
    <div className="w-full">
      <div className="w-full max-w-3xl mx-auto">
      {/* Title */}
      <div className="mb-4">
        <h1 className="text-2xl font-medium text-gray-800">
          Laporan Distribusi Pembayaran Akun Channel Per Tanggal
        </h1>
      </div>

      {/* Main Filter Card */}
      <div className="bg-white rounded shadow-md border-t-2 border-t-green-800 p-5 sm:p-6 mb-8">
        <div className="space-y-4">
          {/* Row 1: Unit Kerja */}
          <FormFieldRow id="unit-kerja-select" label="Unit Kerja">
            <FormSelect
              id="unit-kerja-select"
              value={unitKerja}
              onChange={setUnitKerja}
              options={["Universitas Ibn Khaldun"]}
              optGroups={programStudiGroups.map((g) => ({
                label: g.fakultas,
                options: g.prodiList,
              }))}
            />
          </FormFieldRow>

          {/* Row 2: Metode Pembayaran */}
          <FormFieldRow id="metode-pembayaran-select" label="Metode Pembayaran">
            <FormSelect
              id="metode-pembayaran-select"
              value={metodePembayaran}
              onChange={setMetodePembayaran}
              placeholder="-- Pilih Metode Pembayaran --"
              options={metodePembayaranOptions.filter(
                (o) => o !== "-- Semua Metode Pembayaran --"
              )}
            />
          </FormFieldRow>

          {/* Row 3: Tanggal Awal* */}
          <FormFieldRow id="tanggal-awal-input" label="Tanggal Awal" required>
            <FormDatePicker
              id="tanggal-awal-input"
              value={tglAwal}
              onChange={setTglAwal}
            />
          </FormFieldRow>

          {/* Row 4: Tanggal Akhir* */}
          <FormFieldRow id="tanggal-akhir-input" label="Tanggal Akhir" required>
            <FormDatePicker
              id="tanggal-akhir-input"
              value={tglAkhir}
              onChange={setTglAkhir}
            />
          </FormFieldRow>

          {/* Row 5: Angkatan */}
          <FormFieldRow id="angkatan-select" label="Angkatan">
            <FormSelect
              id="angkatan-select"
              value={angkatan}
              onChange={setAngkatan}
              placeholder="-- Pilih Angkatan --"
              options={angkatanOptions.filter((o) => o !== "-- Pilih Angkatan --")}
            />
          </FormFieldRow>

          {/* Row 6: Jalur Pendaftaran */}
          <FormFieldRow id="jalur-pendaftaran-select" label="Jalur Pendaftaran">
            <FormSelect
              id="jalur-pendaftaran-select"
              value={jalurPendaftaran}
              onChange={setJalurPendaftaran}
              placeholder="-- Pilih Jalur Pendaftaran --"
              options={jalurPendaftaranOptions.filter(
                (o) => o !== "-- Semua Jalur Pendaftaran --"
              )}
            />
          </FormFieldRow>

          {/* Row 7: Gelombang */}
          <FormFieldRow id="gelombang-select" label="Gelombang">
            <FormSelect
              id="gelombang-select"
              value={gelombang}
              onChange={setGelombang}
              placeholder="-- Pilih Gelombang --"
              options={gelombangOptions.filter((o) => o !== "-- Semua Gelombang --")}
            />
          </FormFieldRow>

          {/* Row 8: Sistem Kuliah */}
          <FormFieldRow id="sistem-kuliah-select" label="Sistem Kuliah">
            <FormSelect
              id="sistem-kuliah-select"
              value={sistemKuliah}
              onChange={setSistemKuliah}
              placeholder="-- Pilih Sistem Kuliah --"
              options={sistemKuliahOptions.filter(
                (o) => o !== "-- Semua Sistem Kuliah --"
              )}
            />
          </FormFieldRow>

          {/* Row 9: Format */}
          <FormFieldRow id="format-select" label="Format">
            <FormSelect
              id="format-select"
              value={selectedFormat}
              onChange={setSelectedFormat}
              options={formatOptions}
            />
          </FormFieldRow>

          {/* Row 10: KOP */}
          <FormFieldRow id="kop-checkbox" label="KOP" alignCenter>
            <label className="flex items-center gap-2 cursor-pointer select-none text-sm text-gray-800">
              <input
                id="kop-checkbox"
                type="checkbox"
                checked={useKop}
                onChange={(e) => setUseKop(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
              />
              <span>Gunakan KOP</span>
            </label>
          </FormFieldRow>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 pt-6 mt-4 border-t border-gray-100">
          <button
            type="button"
            onClick={handleTampilkan}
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
      </div>
      </div>


      {/* Preview Section */}
      {showPreview && (
        <DistribusiPembayaranPerTanggalPreview
          useKop={useKop}
          unitKerja={unitKerja}
          tglAwal={tglAwal}
          tglAkhir={tglAkhir}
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
