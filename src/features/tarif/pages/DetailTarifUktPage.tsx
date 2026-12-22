import { useState, useEffect } from "react";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import DetailTarifUktForm, {
  type FormData,
} from "../components/DetailTarifUktForm";
import IconButton from "../../../components/button/IconButton";
import InformasiModal from "../../../components/modal/InformasiModal";
import KonfirmasiModal from "../../../components/modal/KonfirmasiModal";
import { ROUTES } from "../../../common/routes/routes";
import { notifySuccess } from "../../../common/helpers/toast";
import { IoArrowBack, IoAdd, IoPencil, IoTrash } from "react-icons/io5";
import { IoMdClose, IoMdSave } from "react-icons/io";
import {
  deleteMockTarifUkt,
  getMockTarifUktById,
  upsertMockTarifUkt,
  type TarifUktItem,
} from "../constants/mockTarif";
import {
  formatIntegerID,
  parseIntegerInput,
} from "../../../common/helpers/currencyInput";

const REQUIRED_UKT_FIELDS: (keyof FormData)[] = [
  "periodeMasuk",
  "gelombang",
  "sistemKuliah",
  "jalurPendaftaran",
  "programStudi",
  "kelompokUKT",
  "nominalTarif",
  "jmlCicilan",
];

export function validateUktForm(formData: FormData): {
  valid: boolean;
  errors: Partial<Record<keyof FormData, boolean>>;
} {
  const errors: Partial<Record<keyof FormData, boolean>> = {};
  for (const key of REQUIRED_UKT_FIELDS) {
    const raw = formData[key];
    const str = Array.isArray(raw) ? raw.join("") : String(raw || "").trim();
    if (!str || str.startsWith("-- Pilih")) {
      errors[key] = true;
    } else if (key === "nominalTarif" && parseIntegerInput(str) <= 0) {
      errors[key] = true;
    }
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

const DEFAULT_CREATE_FORM: FormData = {
  periodeMasuk: "2024 Ganjil",
  gelombang: "Gelombang 1",
  sistemKuliah: "Reguler",
  jalurPendaftaran: "SNMPTN",
  programStudi: "Universitas Ibn Khaldun",
  kelompokUKT: "-- Pilih Kelompok UKT --",
  nominalTarif: "",
  kuotaPenerima: "",
  jmlCicilan: "1",
  cicilanList: [""],
  frekuensiDenda: "-- Pilih Frekuensi Denda --",
  nominalDenda: "",
  maxDenda: "",
};

function distributeCicilan(nominalTarif: number, jmlCicilan: number): number[] {
  if (nominalTarif <= 0 || jmlCicilan <= 0) {
    return Array.from({ length: Math.max(1, jmlCicilan) }, () => 0);
  }
  const base = Math.floor(nominalTarif / jmlCicilan);
  const remainder = nominalTarif - base * jmlCicilan;
  return Array.from({ length: jmlCicilan }, (_, idx) =>
    idx === jmlCicilan - 1 ? base + remainder : base,
  );
}

function itemToFormData(item: TarifUktItem): FormData {
  const count = Math.max(1, item.jmlCicilan || item.cicilan || 1);
  const existingCicilan = item.cicilanList || [];
  const defaultCicilan =
    existingCicilan.length === 0
      ? distributeCicilan(item.nominalTarif || 0, count)
      : existingCicilan;

  const cicilanList: string[] = [];
  for (let i = 0; i < count; i++) {
    const val = defaultCicilan[i];
    cicilanList.push(val !== undefined && val > 0 ? formatIntegerID(val) : "");
  }

  return {
    periodeMasuk: item.periodeMasuk || "-- Pilih Periode Masuk --",
    gelombang: item.gelombang || "-- Pilih Gelombang --",
    sistemKuliah: item.sistemKuliah || "-- Pilih Sistem Kuliah --",
    jalurPendaftaran: item.jalurPendaftaran || "-- Pilih Jalur Pendaftaran --",
    programStudi: item.programStudi || "Universitas Ibn Khaldun",
    kelompokUKT: item.kelompokUKT || "-- Pilih Kelompok UKT --",
    nominalTarif:
      item.nominalTarif !== undefined && item.nominalTarif > 0
        ? formatIntegerID(item.nominalTarif)
        : "",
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
        ? formatIntegerID(item.nominalDenda)
        : "",
    maxDenda:
      item.maxDenda !== null && item.maxDenda !== undefined
        ? formatIntegerID(item.maxDenda)
        : "",
  };
}

export default function DetailTarifUktPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const routeState = (location.state || {}) as {
    item?: TarifUktItem;
    mode?: "create" | "view" | "edit";
  };

  const paramId = searchParams.get("id");
  const resolvedInitialItem =
    (routeState.item?.id && getMockTarifUktById(routeState.item.id)) ||
    routeState.item ||
    (paramId ? getMockTarifUktById(paramId) : undefined) ||
    null;

  const initialMode: "create" | "view" | "edit" =
    routeState.mode === "create"
      ? "create"
      : resolvedInitialItem
        ? routeState.mode === "edit"
          ? "edit"
          : "view"
        : "create";

  useEffect(() => {
    document.title = "Tarif UKT - Detail Uang Kuliah Tunggal";
  }, []);

  const [currentItem, setCurrentItem] = useState<TarifUktItem | null>(
    initialMode === "create" ? null : resolvedInitialItem,
  );
  const [mode, setMode] = useState<"create" | "view" | "edit">(initialMode);
  const [formData, setFormData] = useState<FormData>(() =>
    initialMode === "create" || !resolvedInitialItem
      ? { ...DEFAULT_CREATE_FORM }
      : itemToFormData(resolvedInitialItem),
  );

  const [errors, setErrors] = useState<
    Partial<Record<keyof FormData, boolean>>
  >({});
  const [isValidationModalOpen, setIsValidationModalOpen] = useState(false);
  const [isSaveConfirmOpen, setIsSaveConfirmOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  useEffect(() => {
    if (routeState.mode === "create") {
      setCurrentItem(null);
      setMode("create");
      setFormData({ ...DEFAULT_CREATE_FORM });
      setErrors({});
      return;
    }

    const found =
      (routeState.item?.id && getMockTarifUktById(routeState.item.id)) ||
      routeState.item ||
      (paramId ? getMockTarifUktById(paramId) : undefined) ||
      null;

    if (found) {
      setCurrentItem(found);
      setFormData(itemToFormData(found));
      setMode(routeState.mode === "edit" ? "edit" : "view");
      setErrors({});
    }
  }, [routeState.item, routeState.mode, paramId]);

  const handleFormChange = (
    key: keyof FormData,
    value: string | string[],
  ) => {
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

  const handleStartCreate = () => {
    setCurrentItem(null);
    setMode("create");
    setFormData({ ...DEFAULT_CREATE_FORM });
    setErrors({});
    if (paramId) {
      setSearchParams({});
    }
  };

  const handleCancelEdit = () => {
    if (currentItem) {
      setFormData(itemToFormData(currentItem));
      setErrors({});
      setMode("view");
    } else {
      navigate(ROUTES.TARIF.UKT);
    }
  };

  const handleSave = () => {
    const validation = validateUktForm(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      setIsValidationModalOpen(true);
      return;
    }

    setErrors({});
    setIsSaveConfirmOpen(true);
  };

  const handleConfirmSave = () => {
    const nominalTarif = parseIntegerInput(formData.nominalTarif);
    const jmlCicilan = Math.max(1, Number(formData.jmlCicilan) || 1);
    const kuotaNum = formData.kuotaPenerima
      ? parseIntegerInput(formData.kuotaPenerima)
      : null;

    const cicilanNumbers =
      mode === "edit"
        ? (formData.cicilanList || []).map((c) => parseIntegerInput(c))
        : distributeCicilan(nominalTarif, jmlCicilan);

    const saved = upsertMockTarifUkt({
      ...(mode === "edit" && currentItem ? { id: currentItem.id } : {}),
      periodeMasuk: formData.periodeMasuk,
      gelombang: formData.gelombang,
      sistemKuliah: formData.sistemKuliah,
      jalurPendaftaran: formData.jalurPendaftaran,
      programStudi: formData.programStudi,
      kelompokUKT: formData.kelompokUKT,
      nominalTarif,
      jmlCicilan,
      cicilan: jmlCicilan,
      kuota: kuotaNum ?? 0,
      kuotaPenerima: kuotaNum,
      cicilanList: cicilanNumbers,
      frekuensiDenda: formData.frekuensiDenda,
      nominalDenda: formData.nominalDenda
        ? parseIntegerInput(formData.nominalDenda)
        : null,
      maxDenda: formData.maxDenda ? parseIntegerInput(formData.maxDenda) : null,
    });

    setIsSaveConfirmOpen(false);
    if (mode === "create") {
      notifySuccess("Tarif UKT berhasil ditambahkan");
      navigate(ROUTES.TARIF.UKT);
      return;
    }

    setCurrentItem(saved);
    setFormData(itemToFormData(saved));
    setErrors({});
    setMode("view");
    notifySuccess("Tarif UKT berhasil diperbarui");
  };

  const handleConfirmDelete = () => {
    if (currentItem?.id) {
      deleteMockTarifUkt(currentItem.id);
      notifySuccess("Tarif UKT berhasil dihapus");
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

      <div className="bg-white rounded-md shadow-md p-6 border-t-2 border-t-green-800">
        {/* Top Action Buttons */}
        <div className="flex flex-wrap justify-end items-center gap-2 mb-6 border-b border-gray-100 pb-4">
          <IconButton
            icon={<IoArrowBack className="text-base" />}
            text="Kembali ke Daftar"
            variant="info"
            className="text-sm cursor-pointer shadow-sm"
            onClick={() => navigate(ROUTES.TARIF.UKT)}
          />

          {mode === "create" && (
            <IconButton
              icon={<IoMdSave className="text-base" />}
              text="Simpan"
              variant="success"
              className="text-sm cursor-pointer shadow-sm"
              onClick={handleSave}
            />
          )}

          {mode === "view" && (
            <>
              <IconButton
                icon={<IoAdd className="text-base" />}
                text="Tambah Baru"
                variant="success"
                className="text-sm cursor-pointer shadow-sm"
                onClick={handleStartCreate}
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
          )}

          {mode === "edit" && (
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
        isOpen={isSaveConfirmOpen}
        onClose={() => setIsSaveConfirmOpen(false)}
        onConfirm={handleConfirmSave}
        title="Konfirmasi"
        message="Apakah anda yakin akan menyimpan data ini?"
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
        confirmVariant="primary"
      />

      <KonfirmasiModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Konfirmasi"
        message="Apakah anda yakin akan menghapus data ini?"
        cancelText="Batalkan"
        confirmText="Ya, Yakin"
        confirmVariant="danger"
      />
    </div>
  );
}
