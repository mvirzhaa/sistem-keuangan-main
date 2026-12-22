import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { IoChevronBack, IoPencil, IoTrash } from "react-icons/io5";
import { IoMdSearch, IoMdAdd, IoMdSave, IoMdRefresh } from "react-icons/io";
import InformasiModal from "../../../../components/modal/InformasiModal";
import KonfirmasiModal from "../../../../components/modal/KonfirmasiModal";
import DetailVoucherForm, {
  type DetailVoucherFormData,
} from "../components/DetailVoucherForm";
import DetailVoucherView, {
  type VoucherDetailData,
} from "../components/DetailVoucherView";
import {
  deleteMockVoucher,
  getMockVouchers,
  upsertMockVoucher,
} from "../components/VoucherTable";
import { ROUTES } from "../../../../common/routes/routes";
import { notifySuccess } from "../../../../common/helpers/toast";

const emptyCreateVoucher: DetailVoucherFormData = {
  kodeVoucher: "",
  namaVoucher: "",
  periodeAwal: "2027 Genap",
  periodeAkhir: "2027 Genap",
  tglExpired: "",
  nominal: 0,
  anggaran: 0,
  realisasi: 0,
};

export default function DetailVoucherPage() {
  document.title = "Detail Voucher";

  const navigate = useNavigate();
  const location = useLocation();

  const stateMode = (location.state as { mode?: "view" | "create" | "edit" })
    ?.mode;
  const stateVoucher = (location.state as { voucher?: any })?.voucher;

  const firstStored = getMockVouchers()[0];
  const defaultVoucher: VoucherDetailData = firstStored
    ? {
        id: firstStored.id,
        kodeVoucher: firstStored.kodeVoucher,
        namaVoucher: firstStored.voucher,
        periodeAwal: firstStored.periodeAwal,
        periodeAkhir: firstStored.periodeAkhir,
        tglExpired: firstStored.tglExpired,
        nominal: firstStored.nominal,
        anggaran: firstStored.anggaran ?? 9000000,
        realisasi: firstStored.realisasi ?? 0,
        isUsed: true,
      }
    : {
        id: "1",
        kodeVoucher: "KIPSGRUIKA25",
        namaVoucher: "KIP Abah Sogir 30",
        periodeAwal: "2025 Ganjil",
        periodeAkhir: "2025 Ganjil",
        tglExpired: "19 Juni 2025",
        nominal: 300000,
        anggaran: 9000000,
        realisasi: 0,
        isUsed: true,
      };

  const resolvedMode: "view" | "create" | "edit" =
    stateMode || (stateVoucher ? "view" : "create");

  const initialVoucher: VoucherDetailData = stateVoucher
    ? {
        id: stateVoucher.id || "1",
        kodeVoucher: stateVoucher.kodeVoucher || "",
        namaVoucher: stateVoucher.voucher || stateVoucher.namaVoucher || "",
        periodeAwal: stateVoucher.periodeAwal || "2025 Ganjil",
        periodeAkhir: stateVoucher.periodeAkhir || "2025 Ganjil",
        tglExpired: stateVoucher.tglExpired || "19 Juni 2025",
        nominal: stateVoucher.nominal ?? 300000,
        anggaran: stateVoucher.anggaran ?? 9000000,
        realisasi: stateVoucher.realisasi ?? 0,
        isUsed: true,
      }
    : defaultVoucher;

  const [mode, setMode] = useState<"view" | "create" | "edit">(resolvedMode);
  const [currentVoucher, setCurrentVoucher] =
    useState<VoucherDetailData>(initialVoucher);
  const [formData, setFormData] = useState<DetailVoucherFormData>(() =>
    resolvedMode === "create"
      ? { ...emptyCreateVoucher }
      : {
          id: initialVoucher.id,
          kodeVoucher: initialVoucher.kodeVoucher,
          namaVoucher: initialVoucher.namaVoucher,
          periodeAwal: initialVoucher.periodeAwal,
          periodeAkhir: initialVoucher.periodeAkhir,
          tglExpired: initialVoucher.tglExpired,
          nominal: initialVoucher.nominal,
          anggaran: initialVoucher.anggaran,
          realisasi: initialVoucher.realisasi,
        },
  );

  const [errors, setErrors] = useState<
    Partial<Record<keyof DetailVoucherFormData, boolean>>
  >({});
  const [searchQuery, setSearchQuery] = useState("");
  const [isValidationModalOpen, setIsValidationModalOpen] = useState(false);
  const [isSaveConfirmOpen, setIsSaveConfirmOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // Switch to create mode
  const handleTambahBaru = () => {
    setFormData({ ...emptyCreateVoucher });
    setErrors({});
    setMode("create");
  };

  // Switch to edit mode
  const handleEdit = () => {
    setFormData({
      id: currentVoucher.id,
      kodeVoucher: currentVoucher.kodeVoucher,
      namaVoucher: currentVoucher.namaVoucher,
      periodeAwal: currentVoucher.periodeAwal,
      periodeAkhir: currentVoucher.periodeAkhir,
      tglExpired: currentVoucher.tglExpired,
      nominal: currentVoucher.nominal,
      anggaran: currentVoucher.anggaran,
      realisasi: currentVoucher.realisasi,
    });
    setErrors({});
    setMode("edit");
  };

  // Save changes
  const handleSave = () => {
    const nextErrors: Partial<Record<keyof DetailVoucherFormData, boolean>> =
      {};
    if (!formData.kodeVoucher.trim()) nextErrors.kodeVoucher = true;
    if (!formData.namaVoucher.trim()) nextErrors.namaVoucher = true;
    if (!formData.nominal || formData.nominal <= 0) nextErrors.nominal = true;
    if (!formData.anggaran || formData.anggaran <= 0) nextErrors.anggaran = true;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setIsValidationModalOpen(true);
      return;
    }

    setErrors({});
    setIsSaveConfirmOpen(true);
  };

  const handleConfirmSave = () => {
    const saved = upsertMockVoucher({
      id: mode === "edit" ? currentVoucher.id : undefined,
      voucher: formData.namaVoucher.trim(),
      kodeVoucher: formData.kodeVoucher.trim(),
      periodeAwal: formData.periodeAwal,
      periodeAkhir: formData.periodeAkhir,
      tglExpired: formData.tglExpired || "-",
      nominal: formData.nominal,
      anggaran: formData.anggaran,
      realisasi: formData.realisasi,
    });

    setIsSaveConfirmOpen(false);
    if (mode === "create") {
      notifySuccess("Data voucher berhasil ditambahkan");
      navigate(ROUTES.REFERENSI.VOUCHER.VOUCHER);
      return;
    }

    setCurrentVoucher({
      id: saved.id,
      kodeVoucher: saved.kodeVoucher,
      namaVoucher: saved.voucher,
      periodeAwal: saved.periodeAwal,
      periodeAkhir: saved.periodeAkhir,
      tglExpired: saved.tglExpired,
      nominal: saved.nominal,
      anggaran: saved.anggaran ?? formData.anggaran,
      realisasi: saved.realisasi ?? 0,
      isUsed: true,
    });
    setErrors({});
    setMode("view");
    notifySuccess("Data voucher berhasil diperbarui");
  };

  // Cancel edit
  const handleBatal = () => {
    setFormData({
      id: currentVoucher.id,
      kodeVoucher: currentVoucher.kodeVoucher,
      namaVoucher: currentVoucher.namaVoucher,
      periodeAwal: currentVoucher.periodeAwal,
      periodeAkhir: currentVoucher.periodeAkhir,
      tglExpired: currentVoucher.tglExpired,
      nominal: currentVoucher.nominal,
      anggaran: currentVoucher.anggaran,
      realisasi: currentVoucher.realisasi,
    });
    setErrors({});
    setMode("view");
  };

  const handleBack = () => {
    navigate(ROUTES.REFERENSI.VOUCHER.VOUCHER);
  };

  const handleConfirmDelete = () => {
    if (currentVoucher?.id) {
      deleteMockVoucher(currentVoucher.id);
      notifySuccess("Data voucher berhasil dihapus");
    }
    setIsDeleteModalOpen(false);
    navigate(ROUTES.REFERENSI.VOUCHER.VOUCHER);
  };

  return (
    <>
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium">Voucher</h1>
        <p className="text-sm text-gray-500 mb-1">Detail Voucher</p>
      </div>

      <div className="container bg-white shadow-lg rounded border-t-2 border-t-green-800 p-4 mt-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-gray-100">
          {/* Search Input */}
          <div className="flex items-stretch w-full sm:w-80">
            <input
              type="text"
              placeholder="Cari Voucher"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full border border-gray-300 rounded-l px-3 py-1.5 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button
              type="button"
              className="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-r transition-colors flex items-center justify-center cursor-pointer"
              title="Cari"
            >
              <IoMdSearch size={18} />
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleBack}
              className="bg-cyan-500 hover:bg-cyan-500 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <IoChevronBack size={16} />
              Kembali ke Daftar
            </button>

            {mode === "view" && (
              <>
                <button
                  type="button"
                  onClick={handleTambahBaru}
                  className="bg-green-600 hover:bg-green-700 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <IoMdAdd size={16} />
                  Tambah Baru
                </button>
                <button
                  type="button"
                  onClick={handleEdit}
                  className="bg-amber-500 hover:bg-amber-500 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <IoPencil size={15} />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setIsDeleteModalOpen(true)}
                  className="bg-red-600 hover:bg-red-700 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <IoTrash size={15} />
                  Hapus
                </button>
              </>
            )}

            {mode === "create" && (
              <button
                type="button"
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-700 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <IoMdSave size={16} />
                Simpan
              </button>
            )}

            {mode === "edit" && (
              <>
                <button
                  type="button"
                  onClick={handleSave}
                  className="bg-green-600 hover:bg-green-700 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <IoMdSave size={16} />
                  Simpan
                </button>
                <button
                  type="button"
                  onClick={handleBatal}
                  className="bg-amber-500 hover:bg-amber-500 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <IoMdRefresh size={16} />
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => setIsDeleteModalOpen(true)}
                  className="bg-red-600 hover:bg-red-700 text-white px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <IoTrash size={15} />
                  Hapus
                </button>
              </>
            )}
          </div>
        </div>

        {/* Content Body */}
        {mode === "view" ? (
          <DetailVoucherView data={currentVoucher} />
        ) : (
          <DetailVoucherForm
            initialData={formData}
            onChange={(updated) => {
              setFormData(updated);
              setErrors((prev) => {
                const next = { ...prev };
                if (updated.kodeVoucher.trim()) delete next.kodeVoucher;
                if (updated.namaVoucher.trim()) delete next.namaVoucher;
                if (updated.nominal > 0) delete next.nominal;
                if (updated.anggaran > 0) delete next.anggaran;
                return next;
              });
            }}
            errors={errors}
          />
        )}
      </div>

      <InformasiModal
        isOpen={isValidationModalOpen}
        onClose={() => setIsValidationModalOpen(false)}
        title="Informasi"
        message="Mohon mengisi isian yang bergaris merah"
        buttonText="Oke"
      />

      <KonfirmasiModal
        isOpen={isSaveConfirmOpen}
        onClose={() => setIsSaveConfirmOpen(false)}
        onConfirm={handleConfirmSave}
        title="Konfirmasi"
        message="Apakah anda yakin akan menyimpan data ini?"
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
      />

      <KonfirmasiModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Konfirmasi"
        message="Apakah anda yakin akan menghapus data ini?"
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
      />
    </>
  );
}
