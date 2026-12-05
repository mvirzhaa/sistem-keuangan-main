import React, { useState, useRef } from "react";
import {
  IoEye,
  IoOpenOutline,
  IoInformationCircleOutline,
} from "react-icons/io5";
import {
  academicPeriods,
  metodePembayaranOptions,
  channelPembayaranOptions,
  penerimaPembayaranOptions,
  statusPembatalanOptions,
  jalurPendaftaranOptions,
  gelombangOptions,
  sistemKuliahOptions,
  kelasKuliahPembayaranOptions,
  formatOptions,
} from "../constants/laporanPembayaranData";
import { FormFieldRow } from "../../tagihan/components/FormFieldRow";
import { FormDatePicker } from "../../tagihan/components/FormDatePicker";
import { FormSelect } from "../../tagihan/components/FormSelect";
import { PeriodeAkademikSelect, type PeriodeAkademikSelectRef } from "../../tagihan/components/PeriodeAkademikSelect";
import { CollapsibleSection } from "../../tagihan/components/CollapsibleSection";
import { ValidationModal } from "../../tagihan/components/ValidationModal";
import { LaporanPembayaranPreview } from "../components/LaporanPembayaranPreview";
import { printReportHtml } from "../../tagihan/utils/reportPrintHelper";
import {
  generateLaporanPembayaranHtml,
  type PembayaranRowData,
} from "../utils/generateLaporanPembayaranHtml";
import {
  exportPembayaranToPdf,
  exportPembayaranToExcel,
} from "../utils/exportLaporanPembayaran";
import { laporanApi } from "../../services/laporan.api";

export default function LaporanPembayaranPage() {
  document.title = "Laporan Pembayaran - Sistem Informasi Keuangan UIKA";

  // Form State
  const [selectedPeriods, setSelectedPeriods] = useState<string[]>([]);
  const [metodePembayaran, setMetodePembayaran] = useState("");
  const [channel, setChannel] = useState("");
  const [tglAwal, setTglAwal] = useState("");
  const [tglAkhir, setTglAkhir] = useState("");
  const [penerima, setPenerima] = useState("");

  // Detail Penerima Toggle & Fields
  const [isDetailPenerimaOpen, setIsDetailPenerimaOpen] = useState(false);
  const [periodeMasuk, setPeriodeMasuk] = useState("");
  const [jalurPendaftaran, setJalurPendaftaran] = useState("");
  const [gelombang, setGelombang] = useState("");
  const [sistemKuliah, setSistemKuliah] = useState("");
  const [kelasKuliah, setKelasKuliah] = useState("Semua Kelas Perkuliahan");
  const [searchPegawai, setSearchPegawai] = useState("");

  // State Output
  const [statusPembatalan, setStatusPembatalan] = useState("");
  const [selectedFormat, setSelectedFormat] = useState("HTML");
  const [useKop, setUseKop] = useState(true);

  // Validation State
  const [hasValidationError, setHasValidationError] = useState(false);
  const [showValidationModal, setShowValidationModal] = useState(false);

  // Preview State
  const [showPreview, setShowPreview] = useState(false);
  const [pembayaranData, setPembayaranData] = useState<PembayaranRowData[]>([]);

  // Ref untuk accessibility fokus label Periode
  const periodeSelectRef = useRef<PeriodeAkademikSelectRef>(null);

  // Multi-select Periode handler (maksimal 2 periode)
  const handleTogglePeriod = (period: string) => {
    setHasValidationError(false);
    if (selectedPeriods.includes(period)) {
      setSelectedPeriods(selectedPeriods.filter((p) => p !== period));
    } else {
      if (selectedPeriods.length >= 2) {
        setSelectedPeriods([selectedPeriods[1], period]);
      } else {
        setSelectedPeriods([...selectedPeriods, period]);
      }
    }
  };

  const handleRemovePeriod = (period: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedPeriods(selectedPeriods.filter((p) => p !== period));
  };

  // Validasi isian wajib (Periode Pembayaran)
  const validateForm = (): boolean => {
    if (selectedPeriods.length === 0) {
      setHasValidationError(true);
      setShowValidationModal(true);
      return false;
    }
    return true;
  };

  // Format currency helper
  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(num);
  };

  // Ambil data pembayaran terfilter dari service layer
  const fetchPembayaranData = async (): Promise<PembayaranRowData[]> => {
    const res = await laporanApi.getLaporanPembayaran({
      selectedPeriods,
      metodePembayaran,
      channel,
      tglAwal,
      tglAkhir,
      penerima,
      statusPembatalan,
      periodeMasuk,
      jalurPendaftaran,
      gelombang,
      sistemKuliah,
      kelasKuliah,
      searchPegawai,
    });
    const rows = res.data ?? [];
    setPembayaranData(rows);
    return rows;
  };

  // Handler Tampilkan Preview
  const handleTampilkan = async () => {
    if (!validateForm()) return;
    await fetchPembayaranData();
    setShowPreview(true);
  };

  const buildReportHtml = (data: PembayaranRowData[]) => {
    const formattedMetode =
      metodePembayaran === "-- Semua Metode Pembayaran --"
        ? ""
        : metodePembayaran;
    const formattedChannel =
      channel === "-- Pilih Channel --" ? "" : channel;
    const formattedPenerima =
      penerima === "-- Pilih Penerima --" ? "" : penerima;
    const formattedStatus =
      statusPembatalan === "-- Pilih Status Pembatalan --"
        ? ""
        : statusPembatalan;

    return generateLaporanPembayaranHtml({
      useKop,
      selectedPeriods,
      metodePembayaran: formattedMetode,
      channel: formattedChannel,
      tglAwal,
      tglAkhir,
      penerima: formattedPenerima,
      statusPembatalan: formattedStatus,
      kelasKuliah,
      pembayaranData: data,
      formatRupiah,
    });
  };

  // Handler Cetak langsung dari full-screen preview
  const handleCetakFromPreview = async () => {
    if (selectedFormat === "PDF" || selectedFormat === "EXCEL") {
      await handleLihatTabBaru();
      return;
    }
    printReportHtml(buildReportHtml(pembayaranData));
  };

  // Handler Lihat di Tab Baru & Auto Download
  const handleLihatTabBaru = async () => {
    if (!validateForm()) return;

    const data = await fetchPembayaranData();
    const formattedMetode =
      metodePembayaran === "-- Semua Metode Pembayaran --"
        ? ""
        : metodePembayaran;
    const formattedChannel =
      channel === "-- Pilih Channel --" ? "" : channel;
    const formattedPenerima =
      penerima === "-- Pilih Penerima --" ? "" : penerima;
    const formattedStatus =
      statusPembatalan === "-- Pilih Status Pembatalan --"
        ? ""
        : statusPembatalan;

    if (selectedFormat === "PDF") {
      await exportPembayaranToPdf({
        useKop,
        selectedPeriods,
        metodePembayaran: formattedMetode,
        channel: formattedChannel,
        tglAwal,
        tglAkhir,
        penerima: formattedPenerima,
        statusPembatalan: formattedStatus,
        pembayaranData: data,
        formatRupiah,
      });
      return;
    }

    if (selectedFormat === "EXCEL") {
      exportPembayaranToExcel({
        useKop,
        selectedPeriods,
        metodePembayaran: formattedMetode,
        channel: formattedChannel,
        tglAwal,
        tglAkhir,
        penerima: formattedPenerima,
        statusPembatalan: formattedStatus,
        pembayaranData: data,
      });
      return;
    }

    // Default HTML: Buka di tab baru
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
          Laporan Pembayaran
        </h1>
      </div>

      {/* Main Filter Card */}
      <div className="bg-white rounded shadow-md border-t-2 border-t-green-800 p-5 sm:p-6 mb-8">
        <div className="space-y-4">
          {/* Row 1: Periode Pembayaran* (Required) */}
          <FormFieldRow
            id="periode-pembayaran-input"
            label="Periode Pembayaran"
            required
            onLabelClick={() => periodeSelectRef.current?.openDropdown()}
          >
            <PeriodeAkademikSelect
              ref={periodeSelectRef}
              id="periode-pembayaran-input"
              periods={academicPeriods}
              selectedPeriods={selectedPeriods}
              onTogglePeriod={handleTogglePeriod}
              onRemovePeriod={handleRemovePeriod}
              hasError={hasValidationError && selectedPeriods.length === 0}
            />
          </FormFieldRow>

          {/* Row 2: Metode Pembayaran */}
          <FormFieldRow id="metode-pembayaran-select" label="Metode Pembayaran">
            <FormSelect
              id="metode-pembayaran-select"
              value={metodePembayaran}
              onChange={setMetodePembayaran}
              options={metodePembayaranOptions}
            />
          </FormFieldRow>

          {/* Row 3: Channel */}
          <FormFieldRow id="channel-select" label="Channel">
            <FormSelect
              id="channel-select"
              value={channel}
              onChange={setChannel}
              options={channelPembayaranOptions}
            />
          </FormFieldRow>

          {/* Row 4: Dari Tgl. */}
          <FormFieldRow id="dari-tgl-input" label="Dari Tgl.">
            <FormDatePicker
              id="dari-tgl-input"
              value={tglAwal}
              onChange={setTglAwal}
            />
          </FormFieldRow>

          {/* Row 5: Sampai Tgl. */}
          <FormFieldRow id="sampai-tgl-input" label="Sampai Tgl.">
            <FormDatePicker
              id="sampai-tgl-input"
              value={tglAkhir}
              onChange={setTglAkhir}
            />
          </FormFieldRow>

          {/* Row 6: Penerima */}
          <FormFieldRow id="penerima-select" label="Penerima">
            <FormSelect
              id="penerima-select"
              value={penerima}
              onChange={setPenerima}
              options={penerimaPembayaranOptions}
            />
          </FormFieldRow>

          {/* Row 7: Detail Penerima (Collapsible Section) */}
          <CollapsibleSection
            id="detail-penerima-toggle"
            title="Detail Penerima"
            isOpen={isDetailPenerimaOpen}
            onToggle={() => setIsDetailPenerimaOpen(!isDetailPenerimaOpen)}
          >
            <FormFieldRow id="periode-masuk-select" label="Periode Masuk">
              <FormSelect
                id="periode-masuk-select"
                value={periodeMasuk}
                onChange={setPeriodeMasuk}
                placeholder="-- Pilih Periode Masuk --"
                options={academicPeriods}
              />
            </FormFieldRow>

            <FormFieldRow
              id="jalur-pendaftaran-select"
              label="Jalur Pendaftaran"
            >
              <FormSelect
                id="jalur-pendaftaran-select"
                value={jalurPendaftaran}
                onChange={setJalurPendaftaran}
                options={jalurPendaftaranOptions}
              />
            </FormFieldRow>

            <FormFieldRow id="gelombang-select" label="Gelombang">
              <FormSelect
                id="gelombang-select"
                value={gelombang}
                onChange={setGelombang}
                options={gelombangOptions}
              />
            </FormFieldRow>

            <FormFieldRow id="sistem-kuliah-select" label="Sistem Kuliah">
              <FormSelect
                id="sistem-kuliah-select"
                value={sistemKuliah}
                onChange={setSistemKuliah}
                options={sistemKuliahOptions}
              />
            </FormFieldRow>

            <FormFieldRow id="kelas-kuliah-select" label="Kelas Kuliah">
              <FormSelect
                id="kelas-kuliah-select"
                value={kelasKuliah}
                onChange={setKelasKuliah}
                options={kelasKuliahPembayaranOptions}
              />
            </FormFieldRow>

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
          </CollapsibleSection>

          {/* Row 8: Status Pembatalan */}
          <FormFieldRow
            id="status-pembatalan-select"
            label="Status Pembatalan"
          >
            <FormSelect
              id="status-pembatalan-select"
              value={statusPembatalan}
              onChange={setStatusPembatalan}
              options={statusPembatalanOptions}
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

      {/* Validation Information Modal */}
      <ValidationModal
        isOpen={showValidationModal}
        onClose={() => setShowValidationModal(false)}
      />
      </div>


      {/* Preview Section */}
      {showPreview && (
        <LaporanPembayaranPreview
          useKop={useKop}
          periodePembayaran={selectedPeriods}
          metodePembayaran={metodePembayaran}
          channel={channel}
          penerima={penerima}
          kelasKuliah={kelasKuliah}
          selectedFormat={selectedFormat}
          data={pembayaranData}
          formatRupiah={formatRupiah}
          onBack={() => setShowPreview(false)}
          onLihatTabBaru={handleLihatTabBaru}
          onCetakFormat={handleCetakFromPreview}
        />
      )}
    </div>
  );
}
