import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import DetailTarifUktForm, {
  type FormData,
} from "../components/DetailTarifUktForm";
import { validateUktForm } from "./DetailTarifUktPage";
import IconButton from "../../../components/button/IconButton";
import InformasiModal from "../../../components/modal/InformasiModal";
import KonfirmasiModal from "../../../components/modal/KonfirmasiModal";
import { ROUTES } from "../../../common/routes/routes";
import { IoArrowBack, IoAdd, IoPencil, IoTrash } from "react-icons/io5";
import { IoMdClose, IoMdSave } from "react-icons/io";
import {
  deleteMockTarifUkt,
  getMockTarifUkt,
  getMockTarifUktById,
  upsertMockTarifUkt,
  type TarifUktItem,
} from "../constants/mockTarif";

function itemToFormData(item: TarifUktItem): FormData {
  const count = Math.max(1, item.jmlCicilan || item.cicilan || 1);
  const existingCicilan = item.cicilanList || [];
  const defaultPerCicilan =
    existingCicilan.length === 0 && item.nominalTarif > 0
      ? Math.floor(item.nominalTarif / count)
      : 0;

  const cicilanList: string[] = [];
  for (let i = 0; i < count; i++) {
    if (existingCicilan[i] !== undefined) {
      cicilanList.push(String(existingCicilan[i]));
    } else if (defaultPerCicilan > 0) {
      cicilanList.push(String(defaultPerCicilan));
    } else {
      cicilanList.push("");
    }
  }

  return {
    periodeMasuk: item.periodeMasuk || "-- Pilih Periode Masuk --",
    gelombang: item.gelombang || "-- Pilih Gelombang --",
    sistemKuliah: item.sistemKuliah || "-- Pilih Sistem Kuliah --",
    jalurPendaftaran: item.jalurPendaftaran || "-- Pilih Jalur Pendaftaran --",
    programStudi: item.programStudi || "Universitas Ibn Khaldun",
    kelompokUKT: item.kelompokUKT || "-- Pilih Kelompok UKT --",
    nominalTarif:
      item.nominalTarif !== undefined ? String(item.nominalTarif) : "",
    kuotaPenerima:
      item.kuotaPenerima !== null && item.kuotaPenerima !== undefined
        ? String(item.kuotaPenerima)
        : item.kuota
          ? String(item.kuota)
          : "",
    jmlCicilan: String(count),
    cicilanList,
    frekuensiDenda: item.frekuensiDenda || "-- Pilih Frekuensi Denda --",
    nominalDenda:
      item.nominalDenda !== null && item.nominalDenda !== undefined
        ? String(item.nominalDenda)
        : "",
    maxDenda:
      item.maxDenda !== null && item.maxDenda !== undefined
        ? String(item.maxDenda)
        : "",
  };
}

export default function DetailUktPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const routeState = (location.state || {}) as {
    item?: TarifUktItem;
    mode?: "view" | "edit";
  };

  useEffect(() => {
    document.title = "Tarif UKT - Detail Uang Kuliah Tunggal";
  }, []);

  const resolvedInitialItem =
    (routeState.item?.id && getMockTarifUktById(routeState.item.id)) ||
    routeState.item ||
    getMockTarifUkt()[0];

  const [currentItem, setCurrentItem] =
    useState<TarifUktItem>(resolvedInitialItem);
  const [mode, setMode] = useState<"view" | "edit">(
    routeState.mode === "edit" ? "edit" : "view"
  );
  const [formData, setFormData] = useState<FormData>(() =>
    itemToFormData(resolvedInitialItem)
  );
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormData, boolean>>
  >({});
  const [isValidationModalOpen, setIsValidationModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  useEffect(() => {
    if (routeState.item) {
      const fresh =
        (routeState.item.id && getMockTarifUktById(routeState.item.id)) ||
        routeState.item;
      setCurrentItem(fresh);
      setFormData(itemToFormData(fresh));
      setErrors({});
    }
  }, [routeState.item]);

  const handleFormChange = (key: keyof FormData, value: string | string[]) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSave = () => {
    const validation = validateUktForm(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      setIsValidationModalOpen(true);
      return;
    }

    const jmlCicilan = Number(formData.jmlCicilan) || 1;
    const kuotaNum = formData.kuotaPenerima
      ? Number(formData.kuotaPenerima)
      : null;

    const updated = upsertMockTarifUkt({
      id: currentItem.id,
      periodeMasuk: formData.periodeMasuk,
      gelombang: formData.gelombang,
      sistemKuliah: formData.sistemKuliah,
      jalurPendaftaran: formData.jalurPendaftaran,
      programStudi: formData.programStudi,
      kelompokUKT: formData.kelompokUKT,
      nominalTarif: Number(formData.nominalTarif) || 0,
      jmlCicilan,
      cicilan: jmlCicilan,
      kuota: kuotaNum ?? 0,
      kuotaPenerima: kuotaNum,
      cicilanList: (formData.cicilanList || []).map((c) => Number(c) || 0),
      frekuensiDenda: formData.frekuensiDenda,
      nominalDenda: formData.nominalDenda
        ? Number(formData.nominalDenda)
        : null,
      maxDenda: formData.maxDenda ? Number(formData.maxDenda) : null,
    });

    setCurrentItem(updated);
    setFormData(itemToFormData(updated));
    setErrors({});
    setMode("view");
  };

  const handleCancelEdit = () => {
    setFormData(itemToFormData(currentItem));
    setErrors({});
    setMode("view");
  };

  const handleConfirmDelete = () => {
    if (currentItem?.id) {
      deleteMockTarifUkt(currentItem.id);
    }
    setIsDeleteModalOpen(false);
    navigate(ROUTES.TARIF.UKT);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-baseline gap-2">
        <h1 className="text-2xl font-medium text-gray-900">Tarif UKT</h1>
        <span className="text-sm text-gray-500">
          Detail Uang Kuliah Tunggal
        </span>
      </div>

      <div className="bg-white rounded-md shadow-md p-6 border-t-4 border-t-emerald-600">
        {/* Top Action Buttons */}
        <div className="flex flex-wrap justify-end items-center gap-2 mb-6 border-b border-gray-100 pb-4">
          <IconButton
            icon={<IoArrowBack className="text-base" />}
            text="Kembali ke Daftar"
            variant="info"
            className="text-sm cursor-pointer shadow-sm"
            onClick={() => navigate(ROUTES.TARIF.UKT)}
          />

          {mode === "view" ? (
            <>
              <IconButton
                icon={<IoAdd className="text-base" />}
                text="Tambah Baru"
                variant="success"
                className="text-sm cursor-pointer shadow-sm"
                onClick={() => navigate(ROUTES.TARIF.DETAIL_TARIF_UKT)}
              />
              <IconButton
                icon={<IoPencil className="text-base" />}
                text="Edit"
                variant="warning"
                className="text-sm cursor-pointer shadow-sm"
                onClick={() => setMode("edit")}
              />
              <IconButton
                icon={<IoTrash className="text-base" />}
                text="Hapus"
                variant="danger"
                className="text-sm cursor-pointer shadow-sm"
                onClick={() => setIsDeleteModalOpen(true)}
              />
            </>
          ) : (
            <>
              <IconButton
                icon={<IoMdSave className="text-base" />}
                text="Simpan"
                variant="success"
                className="text-sm cursor-pointer shadow-sm"
                onClick={handleSave}
              />
              <IconButton
                icon={<IoMdClose className="text-base" />}
                text="Batal"
                variant="warning"
                className="text-sm cursor-pointer shadow-sm"
                onClick={handleCancelEdit}
              />
              <IconButton
                icon={<IoTrash className="text-base" />}
                text="Hapus"
                variant="danger"
                className="text-sm cursor-pointer shadow-sm"
                onClick={() => setIsDeleteModalOpen(true)}
              />
            </>
          )}
        </div>

        {/* Form Detail UKT */}
        <DetailTarifUktForm
          formData={formData}
          onChange={handleFormChange}
          mode={mode}
          errors={errors}
        />
      </div>

      <InformasiModal
        isOpen={isValidationModalOpen}
        onClose={() => setIsValidationModalOpen(false)}
        title="Informasi"
        message="Mohon mengisi isian yang bergaris merah"
        buttonText="Oke"
      />

      <KonfirmasiModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Konfirmasi"
        message="Apakah anda yakin akan menghapus data ini?"
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
        confirmVariant="primary"
      />
    </div>
  );
}
