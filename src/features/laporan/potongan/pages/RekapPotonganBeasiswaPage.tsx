import React, { useState } from "react";
import { IoEye, IoOpenOutline } from "react-icons/io5";
import {
  jenisPotonganOptions,
  rekananOptions,
  periodeAwalOptions,
  periodeAkhirOptions,
  formatOptions,
} from "../constants/laporanPotonganData";
import { FormFieldRow } from "../../tagihan/components/FormFieldRow";
import { FormSelect } from "../../tagihan/components/FormSelect";
import { RekapPotonganBeasiswaPreview } from "../components/RekapPotonganBeasiswaPreview";
import { printReportHtml } from "../../tagihan/utils/reportPrintHelper";
import {
  generateRekapPotonganBeasiswaHtml,
  type RekapPotonganBeasiswaRowData,
} from "../utils/generateLaporanPotonganHtml";
import {
  exportRekapPotonganBeasiswaToPdf,
  exportRekapPotonganBeasiswaToExcel,
} from "../utils/exportLaporanPotongan";
import { laporanApi } from "../../services/laporan.api";

export default function RekapPotonganBeasiswaPage() {
  document.title =
    "Rekap Potongan / Beasiswa - Sistem Informasi Keuangan UIKA";

  // Form State matching Image 2
  const [jenisPotongan, setJenisPotongan] = useState("Potongan");
  const [rekanan, setRekanan] = useState("-- Pilih Rekanan --");
  const [periodeAwal, setPeriodeAwal] = useState("-- Semua --");
  const [periodeAkhir, setPeriodeAkhir] = useState("-- Semua --");
  const [selectedFormat, setSelectedFormat] = useState("HTML");
  const [useKop, setUseKop] = useState(true);

  // Preview State
  const [showPreview, setShowPreview] = useState(false);
  const [reportData, setReportData] = useState<RekapPotonganBeasiswaRowData[]>(
    [],
  );

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(num);
  };

  // Ambil data rekap potongan/beasiswa terfilter dari service layer
  const fetchReportData = async (): Promise<RekapPotonganBeasiswaRowData[]> => {
    const res = await laporanApi.getRekapPotonganBeasiswa({
      jenisPotongan,
      rekanan,
      periodeAwal,
      periodeAkhir,
    });
    const rows = res.data ?? [];
    setReportData(rows);
    return rows;
  };

  const handleTampilkan = async () => {
    await fetchReportData();
    setShowPreview(true);
  };

  const buildReportHtml = (data: RekapPotonganBeasiswaRowData[]) =>
    generateRekapPotonganBeasiswaHtml({
      useKop,
      jenisPotongan,
      rekanan: rekanan === "-- Pilih Rekanan --" ? "" : rekanan,
      periodeAwal: periodeAwal === "-- Semua --" ? "" : periodeAwal,
      periodeAkhir: periodeAkhir === "-- Semua --" ? "" : periodeAkhir,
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
      await exportRekapPotonganBeasiswaToPdf({
        useKop,
        jenisPotongan,
        rekanan: rekanan === "-- Pilih Rekanan --" ? "" : rekanan,
        periodeAwal: periodeAwal === "-- Semua --" ? "" : periodeAwal,
        periodeAkhir: periodeAkhir === "-- Semua --" ? "" : periodeAkhir,
        data,
        formatRupiah,
      });
      return;
    }

    if (selectedFormat === "EXCEL") {
      exportRekapPotonganBeasiswaToExcel({
        useKop,
        jenisPotongan,
        rekanan: rekanan === "-- Pilih Rekanan --" ? "" : rekanan,
        periodeAwal: periodeAwal === "-- Semua --" ? "" : periodeAwal,
        periodeAkhir: periodeAkhir === "-- Semua --" ? "" : periodeAkhir,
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

  return (
    <div className="w-full">
      <div className="w-full max-w-3xl mx-auto">
      {/* Title */}
      <div className="mb-4">
        <h1 className="text-2xl font-medium text-gray-800">
          Rekap Potongan / Beasiswa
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
          {/* 1. Jenis Potongan */}
          <FormFieldRow id="jenis-potongan-select" label="Jenis Potongan">
            <FormSelect
              id="jenis-potongan-select"
              value={jenisPotongan}
              options={jenisPotonganOptions}
              onChange={setJenisPotongan}
            />
          </FormFieldRow>

          {/* 2. Rekanan */}
          <FormFieldRow id="rekanan-select" label="Rekanan">
            <FormSelect
              id="rekanan-select"
              value={rekanan}
              options={rekananOptions}
              onChange={setRekanan}
            />
          </FormFieldRow>

          {/* 3. Periode Awal */}
          <FormFieldRow id="periode-awal-select" label="Periode Awal">
            <FormSelect
              id="periode-awal-select"
              value={periodeAwal}
              options={periodeAwalOptions}
              onChange={setPeriodeAwal}
            />
          </FormFieldRow>

          {/* 4. Periode Akhir */}
          <FormFieldRow id="periode-akhir-select" label="Periode Akhir">
            <FormSelect
              id="periode-akhir-select"
              value={periodeAkhir}
              options={periodeAkhirOptions}
              onChange={setPeriodeAkhir}
            />
          </FormFieldRow>

          {/* 5. Format */}
          <FormFieldRow id="format-select" label="Format">
            <FormSelect
              id="format-select"
              value={selectedFormat}
              options={formatOptions}
              onChange={setSelectedFormat}
            />
          </FormFieldRow>

          {/* 6. KOP */}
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
        <RekapPotonganBeasiswaPreview
          useKop={useKop}
          jenisPotongan={jenisPotongan}
          rekanan={rekanan}
          periodeAwal={periodeAwal}
          periodeAkhir={periodeAkhir}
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
