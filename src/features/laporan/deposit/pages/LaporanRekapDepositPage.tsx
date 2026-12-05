import React, { useState } from "react";
import { IoEye, IoOpenOutline } from "react-icons/io5";
import {
  academicPeriods,
  programStudiGroups,
  metodePembayaranOptions,
  channelPembayaranOptions,
  formatOptions,
} from "../constants/laporanDepositData";
import { FormFieldRow } from "../../tagihan/components/FormFieldRow";
import { FormSelect } from "../../tagihan/components/FormSelect";
import { FormDatePicker } from "../../tagihan/components/FormDatePicker";
import { LaporanRekapDepositPreview } from "../components/LaporanRekapDepositPreview";
import { printReportHtml } from "../../tagihan/utils/reportPrintHelper";
import {
  generateLaporanRekapDepositHtml,
  type LaporanRekapDepositRowData,
} from "../utils/generateLaporanDepositHtml";
import {
  exportLaporanRekapDepositToPdf,
  exportLaporanRekapDepositToExcel,
} from "../utils/exportLaporanDeposit";
import { laporanApi } from "../../services/laporan.api";

export default function LaporanRekapDepositPage() {
  document.title = "Laporan Rekap Deposit - Sistem Informasi Keuangan UIKA";

  // Form State matching Image 2
  const [tahunAkademik, setTahunAkademik] = useState("2026 Ganjil");
  const [programStudi, setProgramStudi] = useState("Universitas Ibn Khaldun");
  const [metodePembayaran, setMetodePembayaran] = useState(
    "-- Pilih Metode Pembayaran --"
  );
  const [channel, setChannel] = useState("-- Pilih Channel --");
  const [tglAwal, setTglAwal] = useState("");
  const [tglAkhir, setTglAkhir] = useState("");
  const [selectedFormat, setSelectedFormat] = useState("HTML");
  const [useKop, setUseKop] = useState(true);

  // Preview State
  const [showPreview, setShowPreview] = useState(false);
  const [reportData, setReportData] = useState<LaporanRekapDepositRowData[]>(
    [],
  );

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(num);
  };

  // Mock data for Laporan Rekap Deposit
  // Ambil data rekap deposit terfilter dari service layer
  const fetchReportData = async (): Promise<LaporanRekapDepositRowData[]> => {
    const res = await laporanApi.getLaporanRekapDeposit({
      tahunAkademik,
      programStudi,
      metodePembayaran,
      channel,
      tglAwal,
      tglAkhir,
    });
    const rows = res.data ?? [];
    setReportData(rows);
    return rows;
  };

  const handleTampilkan = async () => {
    await fetchReportData();
    setShowPreview(true);
  };

  const buildReportHtml = (data: LaporanRekapDepositRowData[]) =>
    generateLaporanRekapDepositHtml({
      useKop,
      tahunAkademik,
      programStudi:
        programStudi === "Universitas Ibn Khaldun" ? "" : programStudi,
      metodePembayaran:
        metodePembayaran === "-- Pilih Metode Pembayaran --"
          ? ""
          : metodePembayaran,
      channel: channel === "-- Pilih Channel --" ? "" : channel,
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
      await exportLaporanRekapDepositToPdf({
        useKop,
        tahunAkademik,
        programStudi:
          programStudi === "Universitas Ibn Khaldun" ? "" : programStudi,
        metodePembayaran:
          metodePembayaran === "-- Pilih Metode Pembayaran --"
            ? ""
            : metodePembayaran,
        channel: channel === "-- Pilih Channel --" ? "" : channel,
        tglAwal,
        tglAkhir,
        data,
        formatRupiah,
      });
      return;
    }

    if (selectedFormat === "EXCEL") {
      exportLaporanRekapDepositToExcel({
        useKop,
        tahunAkademik,
        programStudi:
          programStudi === "Universitas Ibn Khaldun" ? "" : programStudi,
        metodePembayaran:
          metodePembayaran === "-- Pilih Metode Pembayaran --"
            ? ""
            : metodePembayaran,
        channel: channel === "-- Pilih Channel --" ? "" : channel,
        tglAwal,
        tglAkhir,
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
        <h1 className="text-2xl font-medium text-gray-800">
          Laporan Rekap Deposit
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

          {/* 5. Tanggal Awal */}
          <FormFieldRow id="tanggal-awal-input" label="Tanggal Awal">
            <FormDatePicker
              id="tanggal-awal-input"
              value={tglAwal}
              onChange={setTglAwal}
            />
          </FormFieldRow>

          {/* 6. Tanggal Akhir */}
          <FormFieldRow id="tanggal-akhir-input" label="Tanggal Akhir">
            <FormDatePicker
              id="tanggal-akhir-input"
              value={tglAkhir}
              onChange={setTglAkhir}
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
        <LaporanRekapDepositPreview
          useKop={useKop}
          tahunAkademik={tahunAkademik}
          programStudi={programStudi}
          metodePembayaran={metodePembayaran}
          channel={channel}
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
