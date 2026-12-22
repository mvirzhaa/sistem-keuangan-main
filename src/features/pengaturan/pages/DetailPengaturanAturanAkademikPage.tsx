import { useState, useEffect } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { IoChevronBack, IoPencil } from "react-icons/io5";
import {
  IoMdAdd,
  IoMdTrash,
  IoMdSave,
  IoMdRefresh,
  IoMdSearch,
  IoMdArrowBack,
} from "react-icons/io";
import { ROUTES } from "../../../common/routes/routes";
import { notifySuccess, notifyWarning } from "../../../common/helpers/toast";
import KonfirmasiModal from "../../../components/modal/KonfirmasiModal";
import InformasiModal from "../../../components/modal/InformasiModal";
import IconButton from "../../../components/button/IconButton";
import TextField from "../../../components/inputs/TextField";
import DetailPengaturanAturanAkademikForm, {
  type AturanAkademikFormData,
} from "../components/DetailPengaturanAturanAkademikForm";

const defaultDetailData: AturanAkademikFormData = {
  jenisAturan: "Pengambilan KRS reguler (Gasal/Genap)",
  unitKerja: "Universitas Ibn Khaldun",
  jenisTagihan: "SPP",
  cicilanAwal: "Semua Cicilan",
  pemeriksaanTagihan: "Periode Saat Ini dan Sebelumnya",
  aturanPembayaran: "Persentase",
  pembayaranMinimal: "100,00",
  validasiTagihan: false,
  status: true,
};

const defaultCreateData: AturanAkademikFormData = {
  jenisAturan: "-- Pilih Jenis Aturan --",
  unitKerja: "-- Pilih Unit Kerja --",
  jenisTagihan: "-- Pilih Jenis Tagihan --",
  cicilanAwal: "Semua Cicilan",
  pemeriksaanTagihan: "Hanya Periode Saat Ini",
  aturanPembayaran: "Nominal",
  pembayaranMinimal: "",
  validasiTagihan: false,
  status: false,
};

export default function DetailPengaturanAturanAkademikPage() {
  document.title = "Detail Pengaturan Aturan Akademik";

  const { id } = useParams<{ id?: string }>();
  const isDetailMode = Boolean(id);

  const navigate = useNavigate();
  const location = useLocation();

  const [isEdit, setIsEdit] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSavedAlert, setShowSavedAlert] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [showSaveConfirmModal, setShowSaveConfirmModal] = useState(false);
  const [errors, setErrors] = useState<
    Partial<Record<keyof AturanAkademikFormData, boolean>>
  >({});

  const getInitialFormData = (): AturanAkademikFormData => {
    if (!isDetailMode) {
      return defaultCreateData;
    }
    const item = location.state?.item;
    if (item) {
      return {
        jenisAturan:
          location.state?.activeTab === "krs_pendek"
            ? "Pengambilan KRS Semester Pendek"
            : location.state?.activeTab === "uas"
              ? "Mengikuti UAS"
              : location.state?.activeTab === "uts"
                ? "Mengikuti UTS"
                : location.state?.activeTab === "daftar_ulang"
                  ? "Daftar Ulang"
                  : "Pengambilan KRS reguler (Gasal/Genap)",
        unitKerja: "Universitas Ibn Khaldun",
        jenisTagihan: item.jenisTagihan || "SPP",
        cicilanAwal: item.syaratCicilan || "Semua Cicilan",
        pemeriksaanTagihan:
          item.keteranganTagihan || "Periode Saat Ini dan Sebelumnya",
        aturanPembayaran: item.pembayaranMinimal?.includes("%")
          ? "Persentase"
          : "Nominal",
        pembayaranMinimal: item.pembayaranMinimal
          ? item.pembayaranMinimal.replace("%", "").trim()
          : "100,00",
        validasiTagihan: Boolean(item.syaratCicilanTambahan),
        status: item.status === "Aktif",
      };
    }
    return defaultDetailData;
  };

  const [formData, setFormData] = useState<AturanAkademikFormData>(getInitialFormData);
  const [savedData, setSavedData] = useState<AturanAkademikFormData>(getInitialFormData);

  useEffect(() => {
    const data = getInitialFormData();
    setFormData(data);
    setSavedData(data);
    setIsEdit(false);
    setErrors({});
  }, [id, location.state]);

  const handleChange = (field: keyof AturanAkademikFormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSave = () => {
    const nextErrors: Partial<Record<keyof AturanAkademikFormData, boolean>> =
      {};

    const isPlaceholderOrEmpty = (val: string) =>
      !val || !val.trim() || val.trim().startsWith("-- Pilih");

    if (isPlaceholderOrEmpty(formData.jenisAturan)) nextErrors.jenisAturan = true;
    if (isPlaceholderOrEmpty(formData.unitKerja)) nextErrors.unitKerja = true;
    if (isPlaceholderOrEmpty(formData.jenisTagihan)) nextErrors.jenisTagihan = true;
    if (isPlaceholderOrEmpty(formData.cicilanAwal)) nextErrors.cicilanAwal = true;
    if (isPlaceholderOrEmpty(formData.pemeriksaanTagihan)) {
      nextErrors.pemeriksaanTagihan = true;
    }
    if (!formData.pembayaranMinimal.trim()) {
      nextErrors.pembayaranMinimal = true;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setShowInfoModal(true);
      notifyWarning("Mohon lengkapi semua field yang wajib diisi");
      return;
    }

    setErrors({});
    setShowSaveConfirmModal(true);
  };

  const handleConfirmSave = () => {
    setSavedData(formData);
    setShowSaveConfirmModal(false);
    if (isDetailMode) {
      setIsEdit(false);
    }
    setShowSavedAlert(true);
    setTimeout(() => setShowSavedAlert(false), 3000);
    notifySuccess(
      isDetailMode
        ? "Aturan akademik berhasil diperbarui"
        : "Aturan akademik berhasil ditambahkan",
    );
  };

  const handleCancel = () => {
    setFormData(savedData);
    setErrors({});
    setIsEdit(false);
  };

  return (
    <>
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium">Pengaturan</h1>
        <p className="text-sm text-gray-500 mb-1">Detail Aturan Akademik</p>
      </div>

      {showSavedAlert && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded mb-4 text-xs sm:text-sm flex justify-between items-center transition-all">
          <span>Data pengaturan berhasil disimpan.</span>
          <button
            type="button"
            onClick={() => setShowSavedAlert(false)}
            className="text-emerald-800 font-bold text-lg leading-none cursor-pointer hover:opacity-75"
          >
            &times;
          </button>
        </div>
      )}

      <div className="container bg-white shadow-lg rounded border-t-2 border-t-green-800 p-5 mt-4">
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
          {/* Search Input on Left with green search icon */}
          <div className="flex items-center w-full sm:w-auto">
            <TextField
              placeholder="Cari Pengaturan"
              className="w-full sm:w-80 text-sm"
              inputClassName="h-[34px] rounded-l rounded-r-none border-r-0"
              value={searchQuery}
              onChange={(val) => setSearchQuery(val)}
            />
            <IconButton
              icon={<IoMdSearch size={18} />}
              variant="success"
              className="rounded-l-none rounded-r"
              title="Cari"
            />
          </div>

          {/* Action Buttons on Right */}
          {!isDetailMode ? (
            /* Tambah Baru Mode: Kembali & Simpan */
            <div className="flex space-x-2 shrink-0">
              <IconButton
                icon={<IoMdArrowBack />}
                responsive={false}
                text="Kembali"
                variant="info"
                className="text-sm cursor-pointer"
                onClick={() => navigate(ROUTES.PENGATURAN.ATURAN_AKADEMIK)}
              />
              <IconButton
                icon={<IoMdSave />}
                responsive={false}
                text="Simpan"
                variant="success"
                className="text-sm cursor-pointer"
                onClick={handleSave}
              />
            </div>
          ) : (
            /* Detail Mode (Gambar 3 & 4) */
            <div className="flex flex-wrap items-center gap-2">
              {/* Kembali ke Daftar */}
              <button
                type="button"
                onClick={() => navigate(ROUTES.PENGATURAN.ATURAN_AKADEMIK)}
                className="bg-cyan-500 hover:bg-cyan-500 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
              >
                <IoChevronBack size={15} />
                <span>Kembali ke Daftar</span>
              </button>

              {!isEdit ? (
                /* Gambar 3: View Mode */
                <>
                  {/* Tambah Baru */}
                  <button
                    type="button"
                    onClick={() =>
                      navigate(ROUTES.PENGATURAN.DETAIL_ATURAN_AKADEMIK)
                    }
                    className="bg-green-600 hover:bg-green-700 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                  >
                    <IoMdAdd size={16} />
                    <span>Tambah Baru</span>
                  </button>

                  {/* Edit */}
                  <button
                    type="button"
                    onClick={() => setIsEdit(true)}
                    className="bg-amber-500 hover:bg-amber-500 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                  >
                    <IoPencil size={15} />
                    <span>Edit</span>
                  </button>

                  {/* Hapus */}
                  <button
                    type="button"
                    onClick={() => setShowDeleteModal(true)}
                    className="bg-red-600 hover:bg-red-700 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                  >
                    <IoMdTrash size={16} />
                    <span>Hapus</span>
                  </button>
                </>
              ) : (
                /* Gambar 4: Edit Mode */
                <>
                  {/* Simpan */}
                  <button
                    type="button"
                    onClick={handleSave}
                    className="bg-green-600 hover:bg-green-700 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                  >
                    <IoMdSave size={16} />
                    <span>Simpan</span>
                  </button>

                  {/* Batal */}
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="bg-amber-500 hover:bg-amber-500 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                  >
                    <IoMdRefresh size={16} />
                    <span>Batal</span>
                  </button>

                  {/* Hapus */}
                  <button
                    type="button"
                    onClick={() => setShowDeleteModal(true)}
                    className="bg-red-600 hover:bg-red-700 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                  >
                    <IoMdTrash size={16} />
                    <span>Hapus</span>
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Content (Form or View Mode) */}
        <div>
          <DetailPengaturanAturanAkademikForm
            form={formData}
            onChange={handleChange}
            isEdit={!isDetailMode || isEdit}
            errors={errors}
            searchQuery={searchQuery}
          />
        </div>
      </div>

      {/* Modal Informasi Validasi */}
      <InformasiModal
        isOpen={showInfoModal}
        onClose={() => setShowInfoModal(false)}
        title="Informasi"
        message="Mohon mengisi isian yang bergaris merah"
        buttonText="Oke"
      />

      {/* Modal Konfirmasi Simpan */}
      <KonfirmasiModal
        isOpen={showSaveConfirmModal}
        onClose={() => setShowSaveConfirmModal(false)}
        onConfirm={handleConfirmSave}
        title="Konfirmasi"
        message="Apakah anda yakin akan menyimpan data ini?"
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
      />

      {/* Modal Konfirmasi Hapus */}
      <KonfirmasiModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => {
          setShowDeleteModal(false);
          notifySuccess("Aturan akademik berhasil dihapus");
          navigate(ROUTES.PENGATURAN.ATURAN_AKADEMIK);
        }}
        title="Konfirmasi"
        message="Apakah anda yakin akan menghapus data ini?"
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
      />
    </>
  );
}
