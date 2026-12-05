import React, { useState } from "react";
import { IoEye, IoOpenOutline } from "react-icons/io5";
import {
  academicPeriods,
  programStudiGroups,
  metodePembayaranOptions,
  channelPembayaranOptions,
  penerimaDepositOptions,
  formatOptions,
} from "../constants/laporanDepositData";
import { FormFieldRow } from "../../tagihan/components/FormFieldRow";
import { FormSelect } from "../../tagihan/components/FormSelect";
import { LaporanDepositPreview } from "../components/LaporanDepositPreview";
import { printReportHtml } from "../../tagihan/utils/reportPrintHelper";
import {
  generateLaporanDepositHtml,
  type LaporanDepositRowData,
} from "../utils/generateLaporanDepositHtml";
import {
  exportLaporanDepositToPdf,
  exportLaporanDepositToExcel,
} from "../utils/exportLaporanDeposit";
import { laporanApi } from "../../services/laporan.api";

export default function LaporanDepositPage() {
  document.title = "Laporan Deposit - Sistem Informasi Keuangan UIKA";

  // Form State matching Image 1
  const [tahunAkademik, setTahunAkademik] = useState("2026 Ganjil");
  const [programStudi, setProgramStudi] = useState("-- Pilih Program Studi --");
  const [metodePembayaran, setMetodePembayaran] = useState(
    "-- Pilih Metode Pembayaran --"
  );
  const [channel, setChannel] = useState("-- Pilih Channel --");
  const [penerima, setPenerima] = useState("Mahasiswa");
  const [mahasiswaQuery, setMahasiswaQuery] = useState("");
  const [selectedFormat, setSelectedFormat] = useState("HTML");
  const [useKop, setUseKop] = useState(true);

  // Preview State
  const [showPreview, setShowPreview] = useState(false);
  const [reportData, setReportData] = useState<LaporanDepositRowData[]>([]);

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(num);
  };

  // Mock data for Laporan Deposit
  // Ambil data deposit terfilter dari service layer
  const fetchReportData = async (): Promise<LaporanDepositRowData[]> => {
    const res = await laporanApi.getLaporanDeposit({
      tahunAkademik,
      programStudi,
      metodePembayaran,
      channel,
      mahasiswaQuery,
    });
    const rows = res.data ?? [];
    setReportData(rows);
    return rows;
  };

  const handleTampilkan = async () => {
    await fetchReportData();
    setShowPreview(true);
  };

  const buildReportHtml = (data: LaporanDepositRowData[]) =>
    generateLaporanDepositHtml({
      useKop,
      tahunAkademik,
      programStudi:
        programStudi === "-- Pilih Program Studi --" ? "" : programStudi,
      metodePembayaran:
        metodePembayaran === "-- Pilih Metode Pembayaran --"
          ? ""
          : metodePembayaran,
      channel: channel === "-- Pilih Channel --" ? "" : channel,
      penerima,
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
      await exportLaporanDepositToPdf({
        useKop,
        tahunAkademik,
        programStudi:
          programStudi === "-- Pilih Program Studi --" ? "" : programStudi,
        metodePembayaran:
          metodePembayaran === "-- Pilih Metode Pembayaran --"
            ? ""
            : metodePembayaran,
        channel: channel === "-- Pilih Channel --" ? "" : channel,
        penerima,
        data,
        formatRupiah,
      });
      return;
    }

    if (selectedFormat === "EXCEL") {
      exportLaporanDepositToExcel({
        useKop,
        tahunAkademik,
        programStudi:
          programStudi === "-- Pilih Program Studi --" ? "" : programStudi,
        metodePembayaran:
          metodePembayaran === "-- Pilih Metode Pembayaran --"
            ? ""
            : metodePembayaran,
        channel: channel === "-- Pilih Channel --" ? "" : channel,
        penerima,
        data,
      });
      return;
    }

    // Default HTML Preview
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
        <h1 className="text-2xl font-medium text-gray-800">Laporan Deposit</h1>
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
              <option value="-- Pilih Program Studi --">
                -- Pilih Program Studi --
              </option>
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

          {/* 3. Metode Pembayaran */}
          <FormFieldRow
            id="metode-pembayaran-select"
            label="Metode Pembayaran"
          >
            <FormSelect
              id="metode-pembayaran-select"
              value={metodePembayaran}
              options={metodePembayaranOptions}
              onChange={setMetodePembayaran}
            />
          </FormFieldRow>

          {/* 4. Channel */}
          <FormFieldRow id="channel-select" label="Channel">
            <FormSelect
              id="channel-select"
              value={channel}
              options={channelPembayaranOptions}
              onChange={setChannel}
            />
          </FormFieldRow>

          {/* 5. Penerima */}
          <FormFieldRow id="penerima-select" label="Penerima">
            <FormSelect
              id="penerima-select"
              value={penerima}
              options={penerimaDepositOptions}
              onChange={setPenerima}
            />
          </FormFieldRow>

          {/* 6. Mahasiswa */}
          <FormFieldRow id="mahasiswa-input" label="Mahasiswa">
            <input
              id="mahasiswa-input"
              type="text"
              value={mahasiswaQuery}
              onChange={(e) => setMahasiswaQuery(e.target.value)}
              placeholder="Cari Mahasiswa"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-800 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400"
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
        <LaporanDepositPreview
          useKop={useKop}
          tahunAkademik={tahunAkademik}
          programStudi={programStudi}
          metodePembayaran={metodePembayaran}
          channel={channel}
          penerima={penerima}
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
