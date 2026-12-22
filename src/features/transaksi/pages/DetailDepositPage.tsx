import React, { useState, useEffect, useCallback } from "react";
import {
  IoMdArrowBack,
  IoMdSave,
  IoMdSearch,
  IoMdAdd,
  IoMdCreate,
  IoMdTrash,
  IoMdClose,
} from "react-icons/io";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import TextField from "../../../components/inputs/TextField";
import DetailDepositForm, {
  type DetailDepositFormData,
} from "../components/DetailDepositForm";
import { ROUTES } from "../../../common/routes/routes";
import transaksiApi, { type DepositData } from "../services/transaksi.api";
import { notifyError, notifySuccess, notifyWarning } from "../../../common/helpers/toast";
import { ValidationModal } from "../../laporan/tagihan/components/ValidationModal";
import KonfirmasiModal from "../../../components/modal/KonfirmasiModal";

const MONTHS_ID: Record<string, string> = {
  jan: "01",
  feb: "02",
  mar: "03",
  apr: "04",
  mei: "05",
  may: "05",
  jun: "06",
  jul: "07",
  agu: "08",
  aug: "08",
  sep: "09",
  okt: "10",
  oct: "10",
  nov: "11",
  des: "12",
  dec: "12",
};

function parseDepositDateToISO(rawDate?: string): string {
  if (!rawDate) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) return rawDate;
  const datePart = rawDate.split(",")[0].trim();
  const parts = datePart.split(/\s+/);
  if (parts.length === 3) {
    const dd = parts[0].padStart(2, "0");
    const mm = MONTHS_ID[parts[1].slice(0, 3).toLowerCase()] || "01";
    const yyyy = parts[2];
    if (/^\d{4}$/.test(yyyy)) return `${yyyy}-${mm}-${dd}`;
  }
  return "";
}

export default function DetailDepositPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramId = searchParams.get("id");
  const initialPenerima =
    (location.state as { penerima?: string } | null)?.penerima === "Pendaftar"
      ? "Pendaftar"
      : "Mahasiswa";

  // State
  const [deposit, setDeposit] = useState<DepositData | null>(null);
  const [allDeposits, setAllDeposits] = useState<DepositData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isValidationModalOpen, setIsValidationModalOpen] = useState<boolean>(false);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [deleteLoading, setDeleteLoading] = useState<boolean>(false);
  const [pendingSaveData, setPendingSaveData] =
    useState<DetailDepositFormData | null>(null);

  // Load deposit data if paramId is present
  const fetchDepositDetail = useCallback(async () => {
    setLoading(true);
    try {
      const res = await transaksiApi.getDeposit();
      if (res && res.data) {
        setAllDeposits(res.data);
        if (paramId) {
          const found = res.data.find(
            (d) =>
              String(d.id) === String(paramId) ||
              d.kodeDeposit === paramId ||
              d.nim === paramId
          );
          if (found) {
            setDeposit(found);
            setSearchQuery(found.kodeDeposit);
          } else {
            setDeposit(null);
          }
        } else {
          setDeposit(null);
        }
      }
    } catch (err) {
      console.error("Gagal memuat detail deposit:", err);
      setDeposit(null);
    } finally {
      setLoading(false);
    }
  }, [paramId]);

  useEffect(() => {
    fetchDepositDetail();
  }, [fetchDepositDetail]);

  // Set page title & subtitle based on transaction direction (Masuk / Keluar)
  const isDetailView = Boolean(deposit && paramId);
  const depositDirection =
    deposit?.posisiTransaksi || (deposit?.keluar ? "Keluar" : "Masuk");
  const subTitle = isDetailView
    ? `Detail Deposit ${depositDirection}`
    : "Detail Deposit Masuk";

  document.title = `Transaksi - ${subTitle}`;

  // Handle Hapus Deposit
  const handleConfirmDelete = async () => {
    if (!deposit) return;
    setDeleteLoading(true);
    try {
      await transaksiApi.deleteDeposit(deposit.id);
      setIsDeleteModalOpen(false);
      notifySuccess("Data deposit berhasil dihapus");
      navigate(ROUTES.TRANSAKSI.DEPOSIT);
    } catch (err) {
      console.error("Gagal menghapus data deposit:", err);
      notifyError("Gagal menghapus data deposit");
    } finally {
      setDeleteLoading(false);
    }
  };

  // Handle Search in Top Bar
  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    const q = searchQuery.toLowerCase().trim();
    const found = allDeposits.find(
      (d) =>
        d.kodeDeposit?.toLowerCase().includes(q) ||
        d.nim?.toLowerCase().includes(q) ||
        d.nama?.toLowerCase().includes(q)
    );
    if (found) {
      setIsEditMode(false);
      setDeposit(found);
      setSearchParams({ id: found.id });
    } else {
      notifyWarning("Data transaksi deposit tidak ditemukan");
    }
  };

  // Helper currency format
  const formatCurrencyDecimal = (val?: number | null) => {
    if (val === null || val === undefined) return "0,00";
    return `${val.toLocaleString("id-ID")},00`;
  };

  // Buka modal konfirmasi saat form valid dan user klik Simpan
  const handleFormSubmit = (formData: DetailDepositFormData) => {
    if (
      !formData.mahasiswaText.trim() ||
      formData.periode === "-- Pilih Periode --" ||
      formData.metodePembayaran === "-- Pilih Metode Pembayaran --" ||
      !formData.nominal ||
      formData.nominal <= 0
    ) {
      setIsValidationModalOpen(true);
      return;
    }
    setPendingSaveData(formData);
  };

  // Eksekusi simpan data deposit setelah konfirmasi Ya, Yakin
  const handleConfirmSave = async () => {
    if (!pendingSaveData) return;
    const formData = pendingSaveData;

    setSaving(true);
    try {
      const formattedTanggal = formData.tglDeposit
        ? new Date(formData.tglDeposit).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
          }) + ", 00:00:00"
        : new Date().toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
          }) + `, ${new Date().toLocaleTimeString("id-ID")}`;

      if (isDetailView && isEditMode && deposit) {
        const isKeluar = depositDirection === "Keluar";
        const updatePayload: Partial<DepositData> = {
          penerima: formData.penerima,
          nim: formData.nim || formData.mahasiswaText.split(" - ")[0] || deposit.nim,
          nama: formData.nama || formData.mahasiswaText.split(" - ")[1] || deposit.nama,
          periode: formData.periode.includes(" ")
            ? formData.periode.replace(/Ganjil/i, "1").replace(/Genap/i, "2").replace(/\s+/g, "")
            : formData.periode,
          periodeDeposit: formData.periode,
          tanggal: formData.tglDeposit ? formattedTanggal : deposit.tanggal,
          metodePembayaran: formData.metodePembayaran,
          channel: formData.channel === "-- Pilih Channel --" ? "" : formData.channel,
          masuk: isKeluar ? null : formData.nominal,
          keluar: isKeluar ? formData.nominal : null,
          uraian: formData.uraian || "",
          dokumenPendukung: formData.dokumenPendukung || deposit.dokumenPendukung || "-",
        };
        const res = await transaksiApi.updateDeposit(deposit.id, updatePayload);
        const updatedRecord = { ...deposit, ...updatePayload, ...(res?.data || {}) };
        setDeposit(updatedRecord);
        setAllDeposits((prev) =>
          prev.map((item) => (item.id === deposit.id ? updatedRecord : item))
        );
        setPendingSaveData(null);
        setIsEditMode(false);
        notifySuccess("Data deposit berhasil diperbarui");
        return;
      }

      // Auto-generate deposit code
      const currentYear = new Date().getFullYear();
      const randomSeq = Math.floor(1000000 + Math.random() * 9000000)
        .toString()
        .slice(1);
      const generatedKode = `DEP/${currentYear}1/00${randomSeq.slice(0, 5)}`;

      const newDepositPayload: Partial<DepositData> = {
        kodeDeposit: generatedKode,
        nim: formData.nim || formData.mahasiswaText.split(" - ")[0] || "231106040904",
        nama: formData.nama || formData.mahasiswaText.split(" - ")[1] || formData.mahasiswaText,
        periode: formData.periode.includes(" ") ? formData.periode.replace(/\s+/g, "") : "20261",
        periodeDeposit: formData.periode,
        tanggal: formattedTanggal,
        metodePembayaran: formData.metodePembayaran,
        channel: formData.channel === "-- Pilih Channel --" ? "" : formData.channel,
        masuk: formData.nominal,
        keluar: null,
        posisiTransaksi: "Masuk",
        eksekutor: "Kasir BASK UIKA",
        uraian: formData.uraian || "",
        dokumenPendukung: formData.dokumenPendukung || "-",
        penerima: formData.penerima,
      };

      await transaksiApi.createDeposit(newDepositPayload);
      setPendingSaveData(null);
      notifySuccess("Data deposit berhasil ditambahkan");
      navigate(ROUTES.TRANSAKSI.DEPOSIT);
    } catch (err) {
      console.error("Gagal menyimpan data deposit:", err);
      notifyError("Gagal menyimpan data deposit. Silakan coba lagi.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {/* Title Header */}
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium text-gray-800">Transaksi</h1>
        <p className="text-sm text-gray-500 mb-1">{subTitle}</p>
      </div>

      {/* Main Container Card dengan background putih */}
      <div className="w-full bg-white shadow-md rounded-md border-t-2 border-t-green-800 p-5 sm:p-7">
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 justify-between items-stretch sm:items-center pb-5 mb-5 border-b border-gray-100">
          {/* Sisi Kiri: Search Transaksi */}
          <div className="flex items-center">
            <TextField
              placeholder="Cari Transaksi"
              value={searchQuery}
              onChange={(val) => setSearchQuery(val)}
              onEnter={handleSearch}
              className="w-full sm:w-80 text-xs"
              inputClassName="h-[34px] rounded-l rounded-r-none border-r-0"
            />
            <button
              type="button"
              onClick={handleSearch}
              className="h-[34px] w-[34px] flex items-center justify-center bg-green-600 hover:bg-green-700 text-white rounded-l-none rounded-r cursor-pointer transition-colors shrink-0"
              title="Cari Transaksi"
            >
              <IoMdSearch size={18} />
            </button>
          </div>

          {/* Sisi Kanan: Action Buttons */}
          <div className="flex flex-wrap gap-2 items-center">
            <button
              type="button"
              onClick={() => navigate(ROUTES.TRANSAKSI.DEPOSIT)}
              className="bg-cyan-500 hover:bg-cyan-500 text-white px-4 py-2 rounded flex items-center space-x-1.5 text-xs font-semibold cursor-pointer shadow-xs transition-colors"
            >
              <IoMdArrowBack className="text-base" />
              <span>Kembali ke Daftar</span>
            </button>

            {isDetailView && deposit ? (
              isEditMode ? (
                <>
                  <button
                    type="submit"
                    form="detail-deposit-form"
                    disabled={saving}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded flex items-center space-x-1.5 text-xs font-semibold cursor-pointer shadow-xs transition-colors disabled:opacity-50"
                  >
                    <IoMdSave className="text-base" />
                    <span>{saving ? "Menyimpan..." : "Simpan"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditMode(false)}
                    className="bg-amber-500 hover:bg-amber-500 text-white px-4 py-2 rounded flex items-center space-x-1.5 text-xs font-semibold cursor-pointer shadow-xs transition-colors"
                  >
                    <IoMdClose className="text-base" />
                    <span>Batal</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsDeleteModalOpen(true)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded flex items-center space-x-1.5 text-xs font-semibold cursor-pointer shadow-xs transition-colors"
                  >
                    <IoMdTrash className="text-base" />
                    <span>Hapus</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditMode(false);
                      setDeposit(null);
                      setSearchParams({});
                      setSearchQuery("");
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded flex items-center space-x-1.5 text-xs font-semibold cursor-pointer shadow-xs transition-colors"
                  >
                    <IoMdAdd className="text-base" />
                    <span>Tambah Baru</span>
                  </button>
                  {depositDirection === "Masuk" && (
                    <>
                      <button
                        type="button"
                        onClick={() => setIsEditMode(true)}
                        className="bg-amber-500 hover:bg-amber-500 text-white px-4 py-2 rounded flex items-center space-x-1.5 text-xs font-semibold cursor-pointer shadow-xs transition-colors"
                      >
                        <IoMdCreate className="text-base" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsDeleteModalOpen(true)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded flex items-center space-x-1.5 text-xs font-semibold cursor-pointer shadow-xs transition-colors"
                      >
                        <IoMdTrash className="text-base" />
                        <span>Hapus</span>
                      </button>
                    </>
                  )}
                </>
              )
            ) : (
              /* Case 1: Tombol Simpan */
              <button
                type="submit"
                form="detail-deposit-form"
                disabled={saving}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded flex items-center space-x-1.5 text-xs font-semibold cursor-pointer shadow-xs transition-colors disabled:opacity-50"
              >
                <IoMdSave className="text-base" />
                <span>{saving ? "Menyimpan..." : "Simpan"}</span>
              </button>
            )}
          </div>
        </div>

        {/* Content Body */}
        {loading ? (
          <div className="py-12 text-center text-gray-500 text-sm">
            Memuat data detail deposit...
          </div>
        ) : isDetailView && deposit && !isEditMode ? (
          /* ========================================================= */
          /* CASE 2: READ-ONLY VIEW DETAIL DEPOSIT                     */
          /* ========================================================= */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3 text-sm">
            {/* Kolom Kiri */}
            <div className="space-y-3">
              <div className="flex items-center py-1 border-b border-gray-50">
                <span className="w-44 text-xs font-semibold text-blue-700 shrink-0">
                  Kode Deposit
                </span>
                <span className="text-gray-900">
                  {deposit.kodeDeposit}
                </span>
              </div>

              <div className="flex items-center py-1 border-b border-gray-50">
                <span className="w-44 text-xs font-semibold text-blue-700 shrink-0">
                  {deposit.penerima === "Pendaftar" ? "Pendaftar" : "Mahasiswa"}
                </span>
                <span className="text-gray-900 font-medium">
                  {deposit.nim} - {deposit.nama}
                </span>
              </div>

              <div className="flex items-center py-1 border-b border-gray-50">
                <span className="w-44 text-xs font-semibold text-blue-700 shrink-0">
                  Tgl. Deposit
                </span>
                <span className="text-gray-900">
                  {deposit.tanggal}
                </span>
              </div>

              <div className="flex items-center py-1 border-b border-gray-50">
                <span className="w-44 text-xs font-semibold text-blue-700 shrink-0">
                  Periode
                </span>
                <span className="text-gray-900">
                  {deposit.periodeDeposit || deposit.periode}
                </span>
              </div>

              <div className="flex items-center py-1 border-b border-gray-50">
                <span className="w-44 text-xs font-semibold text-blue-700 shrink-0">
                  Metode Pembayaran
                </span>
                <span className="text-gray-900">
                  {deposit.metodePembayaran || "-"}
                </span>
              </div>

              <div className="flex items-center py-1 border-b border-gray-50">
                <span className="w-44 text-xs font-semibold text-blue-700 shrink-0">
                  Channel
                </span>
                <span className="text-gray-900">
                  {deposit.channel || "-"}
                </span>
              </div>
            </div>

            {/* Kolom Kanan */}
            <div className="space-y-3">
              <div className="flex items-center py-1 border-b border-gray-50">
                <span className="w-44 text-xs font-semibold text-blue-700 shrink-0">
                  Nominal
                </span>
                <span className="text-gray-900 font-semibold">
                  {formatCurrencyDecimal(deposit.keluar || deposit.masuk)}
                </span>
              </div>

              <div className="flex items-center py-1 border-b border-gray-50">
                <span className="w-44 text-xs font-semibold text-blue-700 shrink-0">
                  Posisi Transaksi
                </span>
                <span className="text-gray-900">
                  {deposit.posisiTransaksi || (deposit.keluar ? "Keluar" : "Masuk")}
                </span>
              </div>

              <div className="flex items-center py-1 border-b border-gray-50">
                <span className="w-44 text-xs font-semibold text-blue-700 shrink-0">
                  Eksekutor
                </span>
                <span className="text-gray-900">
                  {deposit.eksekutor || "-"}
                </span>
              </div>

              <div className="flex items-center py-1 border-b border-gray-50">
                <span className="w-44 text-xs font-semibold text-blue-700 shrink-0">
                  Uraian
                </span>
                <span className="text-gray-900">
                  {deposit.uraian || "-"}
                </span>
              </div>

              <div className="flex items-center py-1 border-b border-gray-50">
                <span className="w-44 text-xs font-semibold text-blue-700 shrink-0">
                  Dokumen Pendukung
                </span>
                <span className="text-gray-900">
                  {deposit.dokumenPendukung || "-"}
                </span>
              </div>
            </div>
          </div>
        ) : (
          /* ========================================================= */
          /* CASE 1 & EDIT MODE: FORM DEPOSIT                          */
          /* ========================================================= */
          <div>
            <DetailDepositForm
              key={isEditMode && deposit ? `edit-${deposit.id}` : `new-${initialPenerima}`}
              formId="detail-deposit-form"
              isEdit={Boolean(isEditMode && deposit)}
              initialData={
                isEditMode && deposit
                  ? {
                      kodeDeposit: deposit.kodeDeposit,
                      penerima: deposit.penerima === "Pendaftar" ? "Pendaftar" : "Mahasiswa",
                      nim: deposit.nim,
                      nama: deposit.nama,
                      mahasiswaText: `${deposit.nim} - ${deposit.nama}`,
                      tglDeposit: parseDepositDateToISO(deposit.tanggal),
                      periode: deposit.periodeDeposit || deposit.periode || "-- Pilih Periode --",
                      metodePembayaran: deposit.metodePembayaran || "-- Pilih Metode Pembayaran --",
                      channel: deposit.channel || "-- Pilih Channel --",
                      nominal: deposit.keluar || deposit.masuk || 0,
                      posisiTransaksi: depositDirection,
                      eksekutor: deposit.eksekutor || "Kasir BASK UIKA",
                      uraian: deposit.uraian || "",
                      dokumenPendukung: deposit.dokumenPendukung || "",
                    }
                  : { penerima: initialPenerima }
              }
              onSubmit={handleFormSubmit}
              onValidationError={() => setIsValidationModalOpen(true)}
            />
          </div>
        )}
      </div>

      {/* Modal Validasi: Mohon mengisi isian yang bergaris merah (Gambar 3) */}
      <ValidationModal
        isOpen={isValidationModalOpen}
        onClose={() => setIsValidationModalOpen(false)}
        title="Informasi"
        message="Mohon mengisi isian yang bergaris merah"
      />

      {/* Modal Konfirmasi Simpan Deposit */}
      <KonfirmasiModal
        isOpen={Boolean(pendingSaveData)}
        onClose={() => setPendingSaveData(null)}
        onConfirm={handleConfirmSave}
        title="Konfirmasi"
        message="Apakah anda yakin akan menyimpan data deposit ini?"
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
        loading={saving}
      />

      {/* Modal Konfirmasi Hapus Deposit */}
      <KonfirmasiModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Konfirmasi"
        message="Apakah anda yakin akan menghapus data deposit ini?"
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
        loading={deleteLoading}
      />
    </>
  );
}
