import React, { useState } from "react";
import { IoEye, IoOpenOutline } from "react-icons/io5";
import {
  academicPeriods,
  metodePembayaranOptions,
  channelPembayaranOptions,
  penerimaPembayaranOptions,
  statusPembatalanPerMhsOptions,
  jenisTagihanOptions,
  formatOptions,
} from "../constants/laporanPembayaranData";
import { FormFieldRow } from "../../tagihan/components/FormFieldRow";
import { FormDatePicker } from "../../tagihan/components/FormDatePicker";
import { FormSelect } from "../../tagihan/components/FormSelect";
import { PembayaranPerMahasiswaPreview } from "../components/PembayaranPerMahasiswaPreview";
import { printReportHtml } from "../../tagihan/utils/reportPrintHelper";
import {
  generatePembayaranPerMahasiswaHtml,
  type PembayaranPerMahasiswaRowData,
} from "../utils/generatePembayaranLanjutanHtml";
import {
  exportPembayaranPerMahasiswaToPdf,
  exportPembayaranPerMahasiswaToExcel,
} from "../utils/exportPembayaranLanjutan";
import { laporanApi } from "../../services/laporan.api";

export default function PembayaranPerMahasiswaPage() {
  document.title = "Laporan Pembayaran Per Mahasiswa - Sistem Informasi Keuangan UIKA";

  // Form State
  const [periodePembayaran, setPeriodePembayaran] = useState("");
  const [metodePembayaran, setMetodePembayaran] = useState("");
  const [channel, setChannel] = useState("");
  const [tglAwal, setTglAwal] = useState("");
  const [tglAkhir, setTglAkhir] = useState("");
  const [jenisTagihan, setJenisTagihan] = useState("");
  const [penerima, setPenerima] = useState("");
  const [searchPegawai, setSearchPegawai] = useState("");
  const [statusPembatalan, setStatusPembatalan] = useState("TIDAK");
  const [tampilkanKelompokUkt, setTampilkanKelompokUkt] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState("HTML");
  const [useKop, setUseKop] = useState(true);

  // Preview State
  const [showPreview, setShowPreview] = useState(false);
  const [reportData, setReportData] = useState<PembayaranPerMahasiswaRowData[]>(
    [],
  );

  // Helper currency
  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(num);
  };

  // Ambil data pembayaran per mahasiswa terfilter dari service layer
  const fetchReportData = async (): Promise<PembayaranPerMahasiswaRowData[]> => {
    const res = await laporanApi.getPembayaranPerMahasiswa({
      periodePembayaran,
      metodePembayaran,
      channel,
      tglAwal,
      tglAkhir,
      jenisTagihan,
      penerima,
      searchPegawai,
      statusPembatalan,
    });
    const rows = res.data ?? [];
    setReportData(rows);
    return rows;
  };

  const handleTampilkan = async () => {
    await fetchReportData();
    setShowPreview(true);
  };

  const buildReportHtml = (data: PembayaranPerMahasiswaRowData[]) => {
    const formattedPeriode =
      periodePembayaran === "-- Pilih Periode Pembayaran --"
        ? ""
        : periodePembayaran;

    return generatePembayaranPerMahasiswaHtml({
      useKop,
      periodePembayaran: formattedPeriode,
      metodePembayaran,
      channel,
      tglAwal,
      tglAkhir,
      jenisTagihan,
      penerima,
      statusPembatalan,
      tampilkanKelompokUkt,
      data,
      formatRupiah,
    });
  };

  const handleCetakFromPreview = async () => {
    if (selectedFormat === "PDF" || selectedFormat === "EXCEL") {
      await handleLihatTabBaru();
      return;
    }
    printReportHtml(buildReportHtml(reportData));
  };

  const handleLihatTabBaru = async () => {
    const data = await fetchReportData();
    const formattedPeriode =
      periodePembayaran === "-- Pilih Periode Pembayaran --"
        ? ""
        : periodePembayaran;

    if (selectedFormat === "PDF") {
      await exportPembayaranPerMahasiswaToPdf({
        useKop,
        periodePembayaran: formattedPeriode,
        data,
        tampilkanKelompokUkt,
        formatRupiah,
      });
      return;
    }

    if (selectedFormat === "EXCEL") {
      exportPembayaranPerMahasiswaToExcel({
        useKop,
        periodePembayaran: formattedPeriode,
        data,
        tampilkanKelompokUkt,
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
          Laporan Pembayaran Per Mahasiswa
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
              placeholder="-- Pilih Periode Pembayaran --"
              options={academicPeriods}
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

          {/* Row 3: Channel */}
          <FormFieldRow id="channel-select" label="Channel">
            <FormSelect
              id="channel-select"
              value={channel}
              onChange={setChannel}
              placeholder="-- Pilih Channel --"
              options={channelPembayaranOptions.filter(
                (o) => o !== "-- Pilih Channel --"
              )}
            />
          </FormFieldRow>

          {/* Row 4: Periode Tanggal (Inline s.d.) */}
          <FormFieldRow id="tgl-awal-input" label="Periode Tanggal">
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

          {/* Row 5: Jenis Tagihan */}
          <FormFieldRow id="jenis-tagihan-select" label="Jenis Tagihan">
            <FormSelect
              id="jenis-tagihan-select"
              value={jenisTagihan}
              onChange={setJenisTagihan}
              placeholder="-- Pilih Jenis Tagihan --"
              options={jenisTagihanOptions.filter(
                (o) => o !== "-- Semua Jenis Tagihan --"
              )}
            />
          </FormFieldRow>

          {/* Row 6: Penerima */}
          <FormFieldRow id="penerima-select" label="Penerima">
            <FormSelect
              id="penerima-select"
              value={penerima}
              onChange={setPenerima}
              placeholder="-- Pilih Penerima --"
              options={penerimaPembayaranOptions.filter(
                (o) => o !== "-- Pilih Penerima --"
              )}
            />
          </FormFieldRow>

          {/* Row 7: Pegawai */}
          <FormFieldRow id="pegawai-input" label="Pegawai">
            <input
              id="pegawai-input"
              type="text"
              value={searchPegawai}
              onChange={(e) => setSearchPegawai(e.target.value)}
              placeholder="Cari Pegawai"
              className="w-full px-3 py-2 border border-gray-300 rounded bg-white text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400"
            />
          </FormFieldRow>

          {/* Row 8: Status Pembatalan */}
          <FormFieldRow id="status-pembatalan-select" label="Status Pembatalan">
            <FormSelect
              id="status-pembatalan-select"
              value={statusPembatalan}
              onChange={setStatusPembatalan}
              options={statusPembatalanPerMhsOptions}
            />
          </FormFieldRow>

          {/* Row 9: Kelompok UKT */}
          <FormFieldRow id="kelompok-ukt-checkbox" label="Kelompok UKT" alignCenter>
            <label className="flex items-center gap-2 cursor-pointer select-none text-sm text-gray-800">
              <input
                id="kelompok-ukt-checkbox"
                type="checkbox"
                checked={tampilkanKelompokUkt}
                onChange={(e) => setTampilkanKelompokUkt(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
              />
              <span>Tampilkan Kelompok UKT</span>
            </label>
          </FormFieldRow>

          {/* Row 10: Format */}
          <FormFieldRow id="format-select" label="Format">
            <FormSelect
              id="format-select"
              value={selectedFormat}
              onChange={setSelectedFormat}
              options={formatOptions}
            />
          </FormFieldRow>

          {/* Row 11: KOP */}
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
        <PembayaranPerMahasiswaPreview
          useKop={useKop}
          periodePembayaran={periodePembayaran}
          metodePembayaran={metodePembayaran}
          channel={channel}
          jenisTagihan={jenisTagihan}
          penerima={penerima}
          tampilkanKelompokUkt={tampilkanKelompokUkt}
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
