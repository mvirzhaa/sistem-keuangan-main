import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { IoChevronBack, IoPencil, IoSearch, IoTrash } from "react-icons/io5";
import { IoMdAdd, IoMdRefresh, IoMdSave } from "react-icons/io";
import { ROUTES } from "../../../../common/routes/routes";
import { notifySuccess } from "../../../../common/helpers/toast";
import DetailPotonganForm, {
  type DetailPotonganFormData,
} from "../components/DetailPotonganForm";
import DetailAturanPotonganTable, {
  type AturanPotonganItem,
} from "../components/DetailAturanPotonganTable";
import {
  deleteMockPotongan,
  getMockPotonganList,
  upsertMockPotongan,
  type Potongan,
} from "../components/PotonganTable";
import InformasiModal from "../../../../components/modal/InformasiModal";
import KonfirmasiModal from "../../../../components/modal/KonfirmasiModal";

const parseNumericInput = (val: string): number => {
  if (!val) return 0;
  // Handle decimal formatted as "4.320.000,00" vs integer input "4.320.000"
  const beforeComma = val.split(",")[0];
  const digits = beforeComma.replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
};

const formatDisplayCurrency = (val: number): string => {
  return val.toLocaleString("id-ID", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

const formatEditableNumber = (val: number): string => {
  if (!val) return "";
  return val.toLocaleString("id-ID");
};

const defaultCreateData: DetailPotonganFormData = {
  namaPotongan: "",
  tipePotongan: "Potongan Rata",
  metodePotongan: "Nominal",
  nominalPotongan: "",
  anggaran: "",
  periodeAwal: "2027 Genap",
  periodeAkhir: "2027 Genap",
  jenisPotongan: "Potongan",
  rekanan: "-- Pilih Rekanan --",
  jumlahPenerima: "",
  realisasi: "",
  memotongTagihan: true,
};

function potonganToFormData(
  item: Potongan,
  forEdit: boolean,
): DetailPotonganFormData {
  return {
    namaPotongan: item.namaBeasiswa || "",
    tipePotongan: item.tipePotongan || "Potongan Rata",
    metodePotongan: item.metodePotongan || "Nominal",
    nominalPotongan: forEdit
      ? formatEditableNumber(item.nominalBeasiswa)
      : formatDisplayCurrency(item.nominalBeasiswa),
    anggaran: forEdit
      ? formatEditableNumber(item.anggaran)
      : formatDisplayCurrency(item.anggaran),
    periodeAwal: item.periodeAwal || "2025 Ganjil",
    periodeAkhir: item.periodeAkhir || "2025 Genap",
    jenisPotongan: item.jenisPotongan || "Beasiswa",
    rekanan: item.rekanan || "-- Pilih Rekanan --",
    jumlahPenerima:
      item.jumlahPenerima !== undefined ? String(item.jumlahPenerima) : "",
    realisasi: item.realisasi ? formatDisplayCurrency(item.realisasi) : "",
    memotongTagihan: item.memotongTagihan ?? true,
  };
}

export default function DetailPotonganPage() {
  document.title = "Detail Potongan";

  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state || {}) as {
    item?: Potongan;
    mode?: "view" | "create" | "edit";
  };

  const initialMode: "view" | "create" | "edit" =
    state.mode || (state.item ? "view" : "create");

  const resolvedItem: Potongan | null =
    state.item ||
    (initialMode !== "create" ? getMockPotonganList()[0] : null);

  const [mode, setMode] = useState<"view" | "create" | "edit">(initialMode);
  const [currentItem, setCurrentItem] = useState<Potongan | null>(resolvedItem);

  const [formData, setFormData] = useState<DetailPotonganFormData>(() =>
    resolvedItem && initialMode !== "create"
      ? potonganToFormData(resolvedItem, initialMode === "edit")
      : defaultCreateData,
  );
  const [aturanList, setAturanList] = useState<AturanPotonganItem[]>(() =>
    resolvedItem && initialMode !== "create"
      ? resolvedItem.aturanList || []
      : [],
  );

  const [errors, setErrors] = useState<
    Partial<Record<keyof DetailPotonganFormData, boolean>>
  >({});
  const [searchKeyword, setSearchKeyword] = useState<string>("");
  const [isValidationModalOpen, setIsValidationModalOpen] = useState(false);
  const [isSaveConfirmOpen, setIsSaveConfirmOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const isReadOnly = mode === "view";

  const handleInputChange = (
    field: keyof DetailPotonganFormData,
    value: any,
  ) => {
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

  const handleAddAturan = (item: Omit<AturanPotonganItem, "id">) => {
    const newItem: AturanPotonganItem = {
      ...item,
      id: `atr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setAturanList((prev) => [...prev, newItem]);
  };

  const handleUpdateAturan = (
    id: string,
    updated: Partial<AturanPotonganItem>,
  ) => {
    setAturanList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item)),
    );
  };

  const handleDeleteAturan = (id: string) => {
    setAturanList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSwitchToCreate = () => {
    setCurrentItem(null);
    setFormData(defaultCreateData);
    setAturanList([]);
    setErrors({});
    setMode("create");
  };

  const handleSwitchToEdit = () => {
    if (currentItem) {
      setFormData(potonganToFormData(currentItem, true));
      setAturanList(currentItem.aturanList ? [...currentItem.aturanList] : []);
    }
    setErrors({});
    setMode("edit");
  };

  const handleCancelEdit = () => {
    if (currentItem) {
      setFormData(potonganToFormData(currentItem, false));
      setAturanList(currentItem.aturanList ? [...currentItem.aturanList] : []);
      setErrors({});
      setMode("view");
    } else {
      navigate(ROUTES.REFERENSI.POTONGAN.POTONGAN);
    }
  };

  const handleSave = () => {
    const nextErrors: Partial<Record<keyof DetailPotonganFormData, boolean>> =
      {};
    if (!formData.namaPotongan.trim()) nextErrors.namaPotongan = true;
    if (!formData.nominalPotongan.trim()) nextErrors.nominalPotongan = true;
    if (!formData.anggaran.trim()) nextErrors.anggaran = true;
    if (!formData.jenisPotongan.trim()) nextErrors.jenisPotongan = true;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setIsValidationModalOpen(true);
      return;
    }

    setErrors({});
    setIsSaveConfirmOpen(true);
  };

  const handleConfirmSave = () => {
    const saved = upsertMockPotongan({
      id: currentItem?.id,
      namaBeasiswa: formData.namaPotongan.trim(),
      periodeAwal: formData.periodeAwal,
      periodeAkhir: formData.periodeAkhir,
      nominalBeasiswa: parseNumericInput(formData.nominalPotongan),
      anggaran: parseNumericInput(formData.anggaran),
      jumlahPenerima: Number(formData.jumlahPenerima) || currentItem?.jumlahPenerima || 0,
      realisasi: currentItem?.realisasi ?? 0,
      memotongTagihan: formData.memotongTagihan,
      tipePotongan: formData.tipePotongan,
      metodePotongan: formData.metodePotongan,
      rekanan: formData.rekanan,
      jenisPotongan: formData.jenisPotongan,
      aturanList,
    });

    setIsSaveConfirmOpen(false);
    if (mode === "create") {
      notifySuccess("Data potongan berhasil ditambahkan");
      navigate(ROUTES.REFERENSI.POTONGAN.POTONGAN);
      return;
    }

    setCurrentItem(saved);
    setFormData(potonganToFormData(saved, false));
    setAturanList(saved.aturanList || []);
    setErrors({});
    setMode("view");
    notifySuccess("Data potongan berhasil diperbarui");
  };

  const handleConfirmDelete = () => {
    if (currentItem?.id) {
      deleteMockPotongan(currentItem.id);
      notifySuccess("Data potongan berhasil dihapus");
    }
    setIsDeleteModalOpen(false);
    navigate(ROUTES.REFERENSI.POTONGAN.POTONGAN);
  };

  return (
    <>
      <div className="flex items-baseline space-x-3 mb-3">
        <h1 className="text-2xl font-medium text-gray-800">Detail Potongan</h1>
      </div>

      <div className="container bg-white shadow-lg rounded border-t-2 border-t-green-800 p-5 sm:p-6">
        {/* Top Header Row with Search & Buttons */}
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 mb-4 pb-4 border-b border-gray-100">
          {/* Search bar */}
          <div className="flex items-center">
            <div className="flex items-center border border-gray-300 rounded overflow-hidden">
              <input
                type="text"
                placeholder="Cari Detail Potongan"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="px-3 py-1.5 text-sm w-60 sm:w-80 focus:outline-none text-gray-700"
              />
              <button
                type="button"
                className="bg-green-600 hover:bg-green-700 text-white px-3.5 py-2 transition-colors cursor-pointer"
                title="Cari"
              >
                <IoSearch size={16} />
              </button>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => navigate(ROUTES.REFERENSI.POTONGAN.POTONGAN)}
              className="bg-cyan-500 hover:bg-cyan-500 text-white px-3.5 py-2 rounded text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            >
              <IoChevronBack size={16} />
              <span>Kembali ke Daftar</span>
            </button>

            {mode === "view" && (
              <>
                <button
                  type="button"
                  onClick={handleSwitchToCreate}
                  className="bg-green-600 hover:bg-green-700 text-white px-3.5 py-2 rounded text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <IoMdAdd size={16} />
                  <span>Tambah Baru</span>
                </button>
                <button
                  type="button"
                  onClick={handleSwitchToEdit}
                  className="bg-amber-500 hover:bg-amber-500 text-white px-3.5 py-2 rounded text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <IoPencil size={15} />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsDeleteModalOpen(true)}
                  className="bg-red-600 hover:bg-red-700 text-white px-3.5 py-2 rounded text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <IoTrash size={15} />
                  <span>Hapus</span>
                </button>
              </>
            )}

            {mode === "create" && (
              <button
                type="button"
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-700 text-white px-3.5 py-2 rounded text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
              >
                <IoMdSave size={16} />
                <span>Simpan</span>
              </button>
            )}

            {mode === "edit" && (
              <>
                <button
                  type="button"
                  onClick={handleSave}
                  className="bg-green-600 hover:bg-green-700 text-white px-3.5 py-2 rounded text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <IoMdSave size={16} />
                  <span>Simpan</span>
                </button>
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="bg-amber-500 hover:bg-amber-500 text-white px-3.5 py-2 rounded text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <IoMdRefresh size={16} />
                  <span>Batal</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsDeleteModalOpen(true)}
                  className="bg-red-600 hover:bg-red-700 text-white px-3.5 py-2 rounded text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <IoTrash size={15} />
                  <span>Hapus</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Form Fields Component */}
        <DetailPotonganForm
          formData={formData}
          onChange={handleInputChange}
          isReadOnly={isReadOnly}
          errors={errors}
        />

        {/* Aturan Potongan Section */}
        <div className="mt-6">
          <h2 className="text-base font-bold text-gray-800 mb-2">
            Aturan Potongan
          </h2>
          <DetailAturanPotonganTable
            aturanList={aturanList}
            onAddAturan={handleAddAturan}
            onUpdateAturan={handleUpdateAturan}
            onDeleteAturan={handleDeleteAturan}
            searchKeyword={searchKeyword}
            isReadOnly={isReadOnly}
          />
        </div>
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
