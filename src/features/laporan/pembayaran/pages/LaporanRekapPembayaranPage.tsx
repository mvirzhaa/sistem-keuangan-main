import React, { useState } from "react";
import { IoEye, IoOpenOutline } from "react-icons/io5";
import {
  academicPeriods,
  metodePembayaranOptions,
  channelPembayaranOptions,
  penerimaPembayaranOptions,
  jalurPendaftaranOptions,
  gelombangOptions,
  sistemKuliahOptions,
  formatOptions,
  programStudiGroups,
} from "../constants/laporanPembayaranData";
import { FormFieldRow } from "../../tagihan/components/FormFieldRow";
import { FormDatePicker } from "../../tagihan/components/FormDatePicker";
import { FormSelect } from "../../tagihan/components/FormSelect";
import { LaporanRekapPembayaranPreview } from "../components/LaporanRekapPembayaranPreview";
import { printReportHtml } from "../../tagihan/utils/reportPrintHelper";
import {
  generateLaporanRekapPembayaranHtml,
  type RekapPembayaranRowData,
} from "../utils/generateLaporanRekapPembayaranHtml";
import {
  exportRekapPembayaranToPdf,
  exportRekapPembayaranToExcel,
} from "../utils/exportLaporanRekapPembayaran";
import { laporanApi } from "../../services/laporan.api";

export default function LaporanRekapPembayaranPage() {
  document.title = "Laporan Rekapitulasi Pembayaran - Sistem Informasi Keuangan UIKA";

  // Form State
  const [periodePembayaran, setPeriodePembayaran] = useState("");
  const [prodi, setProdi] = useState("");
  const [metodePembayaran, setMetodePembayaran] = useState("");
  const [channel, setChannel] = useState("");
  const [tglAwal, setTglAwal] = useState("");
  const [tglAkhir, setTglAkhir] = useState("");
  const [periodeMasuk, setPeriodeMasuk] = useState("");
  const [jalurPendaftaran, setJalurPendaftaran] = useState("");
  const [gelombang, setGelombang] = useState("");
  const [sistemKuliah, setSistemKuliah] = useState("");
  const [penerima, setPenerima] = useState("");
  const [selectedFormat, setSelectedFormat] = useState("HTML");
  const [useKop, setUseKop] = useState(true);

  // Preview State
  const [showPreview, setShowPreview] = useState(false);
  const [rekapData, setRekapData] = useState<RekapPembayaranRowData[]>([]);

  // Format currency helper
  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(num);
  };

  // Ambil data rekapitulasi pembayaran terfilter dari service layer
  const fetchRekapData = async (): Promise<RekapPembayaranRowData[]> => {
    const res = await laporanApi.getLaporanRekapPembayaran({
      periodePembayaran,
      prodi,
      metodePembayaran,
      channel,
      tglAwal,
      tglAkhir,
      periodeMasuk,
      jalurPendaftaran,
      gelombang,
      sistemKuliah,
      penerima,
    });
    const rows = res.data ?? [];
    setRekapData(rows);
    return rows;
  };

  // Handler Tampilkan Preview
  const handleTampilkan = async () => {
    await fetchRekapData();
    setShowPreview(true);
  };

  const buildReportHtml = (data: RekapPembayaranRowData[]) => {
    const formattedPeriode =
      periodePembayaran === "-- Pilih Semua Periode Akademik --"
        ? ""
        : periodePembayaran;
    const formattedProdi =
      prodi === "-- Pilih Semua Program Studi --" ? "" : prodi;
    const formattedMetode =
      metodePembayaran === "-- Pilih Semua Metode Pembayaran --"
        ? ""
        : metodePembayaran;
    const formattedChannel =
      channel === "-- Pilih Semua Channel --" ? "" : channel;
    const formattedPenerima =
      penerima === "-- Pilih Semua Penerima --" ? "" : penerima;

    return generateLaporanRekapPembayaranHtml({
      useKop,
      periodePembayaran: formattedPeriode,
      prodi: formattedProdi,
      metodePembayaran: formattedMetode,
      channel: formattedChannel,
      tglAwal,
      tglAkhir,
      periodeMasuk,
      jalurPendaftaran,
      gelombang,
      sistemKuliah,
      penerima: formattedPenerima,
      data,
      formatRupiah,
    });
  };

  const handleCetakFromPreview = async () => {
    if (selectedFormat === "PDF" || selectedFormat === "EXCEL") {
      await handleLihatTabBaru();
      return;
    }
    printReportHtml(buildReportHtml(rekapData));
  };

  // Handler Lihat di Tab Baru & Auto Download
  const handleLihatTabBaru = async () => {
    const data = await fetchRekapData();
    const formattedPeriode =
      periodePembayaran === "-- Pilih Semua Periode Akademik --"
        ? ""
        : periodePembayaran;
    const formattedProdi =
      prodi === "-- Pilih Semua Program Studi --" ? "" : prodi;
    const formattedMetode =
      metodePembayaran === "-- Pilih Semua Metode Pembayaran --"
        ? ""
        : metodePembayaran;
    const formattedChannel =
      channel === "-- Pilih Semua Channel --" ? "" : channel;
    const formattedPenerima =
      penerima === "-- Pilih Semua Penerima --" ? "" : penerima;

    if (selectedFormat === "PDF") {
      await exportRekapPembayaranToPdf({
        useKop,
        periodePembayaran: formattedPeriode,
        prodi: formattedProdi,
        metodePembayaran: formattedMetode,
        channel: formattedChannel,
        tglAwal,
        tglAkhir,
        penerima: formattedPenerima,
        data,
        formatRupiah,
      });
      return;
    }

    if (selectedFormat === "EXCEL") {
      exportRekapPembayaranToExcel({
        useKop,
        periodePembayaran: formattedPeriode,
        prodi: formattedProdi,
        metodePembayaran: formattedMetode,
        channel: formattedChannel,
        tglAwal,
        tglAkhir,
        penerima: formattedPenerima,
        data,
      });
      return;
    }

    // Default HTML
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
          Laporan Rekapitulasi Pembayaran
        </h1>
      </div>

      {/* Main Filter Card */}
      <div className="bg-white rounded shadow-md border-t-2 border-t-green-800 p-5 sm:p-6 mb-8">
        <div className="space-y-4">
          {/* Row 1: Periode Pembayaran */}
          <FormFieldRow id="periode-pembayaran-select" label="Periode Pembayaran">
            <FormSelect
              id="periode-pembayaran-select"
              value={periodePembayaran}
              onChange={setPeriodePembayaran}
              placeholder="-- Pilih Semua Periode Akademik --"
              options={academicPeriods}
            />
          </FormFieldRow>

          {/* Row 2: Program Studi */}
          <FormFieldRow id="program-studi-select" label="Program Studi">
            <FormSelect
              id="program-studi-select"
              value={prodi}
              onChange={setProdi}
              placeholder="-- Pilih Semua Program Studi --"
              optGroups={programStudiGroups.map((g) => ({
                label: g.fakultas,
                options: g.prodiList,
              }))}
            />
          </FormFieldRow>

          {/* Row 3: Metode Pembayaran */}
          <FormFieldRow id="metode-pembayaran-select" label="Metode Pembayaran">
            <FormSelect
              id="metode-pembayaran-select"
              value={metodePembayaran}
              onChange={setMetodePembayaran}
              placeholder="-- Pilih Semua Metode Pembayaran --"
              options={metodePembayaranOptions.filter(
                (o) => o !== "-- Semua Metode Pembayaran --"
              )}
            />
          </FormFieldRow>

          {/* Row 4: Channel */}
          <FormFieldRow id="channel-select" label="Channel">
            <FormSelect
              id="channel-select"
              value={channel}
              onChange={setChannel}
              placeholder="-- Pilih Semua Channel --"
              options={channelPembayaranOptions.filter(
                (o) => o !== "-- Pilih Channel --"
              )}
            />
          </FormFieldRow>

          {/* Row 5: Tanggal (Inline s.d.) */}
          <FormFieldRow id="tgl-awal-input" label="Tanggal">
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <FormDatePicker
                  id="tgl-awal-input"
                  value={tglAwal}
                  onChange={setTglAwal}
                />
              </div>
              <span className="text-sm text-gray-500 font-medium select-none">
                s.d.
              </span>
              <div className="flex-1">
                <FormDatePicker
                  id="tgl-akhir-input"
                  value={tglAkhir}
                  onChange={setTglAkhir}
                />
              </div>
            </div>
          </FormFieldRow>

          {/* Row 6: Periode Masuk */}
          <FormFieldRow id="periode-masuk-select" label="Periode Masuk">
            <FormSelect
              id="periode-masuk-select"
              value={periodeMasuk}
              onChange={setPeriodeMasuk}
              placeholder="-- Pilih Semua Periode Masuk --"
              options={academicPeriods}
            />
          </FormFieldRow>

          {/* Row 7: Jalur Pendaftaran */}
          <FormFieldRow id="jalur-pendaftaran-select" label="Jalur Pendaftaran">
            <FormSelect
              id="jalur-pendaftaran-select"
              value={jalurPendaftaran}
              onChange={setJalurPendaftaran}
              placeholder="-- Pilih Semua Jalur Pendaftaran --"
              options={jalurPendaftaranOptions.filter(
                (o) => o !== "-- Semua Jalur Pendaftaran --"
              )}
            />
          </FormFieldRow>

          {/* Row 8: Gelombang */}
          <FormFieldRow id="gelombang-select" label="Gelombang">
            <FormSelect
              id="gelombang-select"
              value={gelombang}
              onChange={setGelombang}
              placeholder="-- Pilih Semua Gelombang --"
              options={gelombangOptions.filter(
                (o) => o !== "-- Semua Gelombang --"
              )}
            />
          </FormFieldRow>

          {/* Row 9: Sistem Kuliah */}
          <FormFieldRow id="sistem-kuliah-select" label="Sistem Kuliah">
            <FormSelect
              id="sistem-kuliah-select"
              value={sistemKuliah}
              onChange={setSistemKuliah}
              placeholder="-- Pilih Semua Sistem Kuliah --"
              options={sistemKuliahOptions.filter(
                (o) => o !== "-- Semua Sistem Kuliah --"
              )}
            />
          </FormFieldRow>

          {/* Row 10: Penerima */}
          <FormFieldRow id="penerima-select" label="Penerima">
            <FormSelect
              id="penerima-select"
              value={penerima}
              onChange={setPenerima}
              placeholder="-- Pilih Semua Penerima --"
              options={penerimaPembayaranOptions.filter(
                (o) => o !== "-- Pilih Penerima --"
              )}
            />
          </FormFieldRow>

          {/* Row 11: Format */}
          <FormFieldRow id="format-select" label="Format">
            <FormSelect
              id="format-select"
              value={selectedFormat}
              onChange={setSelectedFormat}
              options={formatOptions}
            />
          </FormFieldRow>

          {/* Row 12: KOP */}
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
        <LaporanRekapPembayaranPreview
          useKop={useKop}
          periodePembayaran={periodePembayaran}
          prodi={prodi}
          metodePembayaran={metodePembayaran}
          channel={channel}
          penerima={penerima}
          tglAwal={tglAwal}
          tglAkhir={tglAkhir}
          selectedFormat={selectedFormat}
          data={rekapData}
          formatRupiah={formatRupiah}
          onBack={() => setShowPreview(false)}
          onLihatTabBaru={handleLihatTabBaru}
          onCetakFormat={handleCetakFromPreview}
        />
      )}
    </div>
  );
}
