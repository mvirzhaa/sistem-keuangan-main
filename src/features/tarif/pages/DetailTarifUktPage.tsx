import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DetailTarifUktForm, {
  type FormData,
} from "../components/DetailTarifUktForm";
import IconButton from "../../../components/button/IconButton";
import InformasiModal from "../../../components/modal/InformasiModal";
import { ROUTES } from "../../../common/routes/routes";
import { IoArrowBack } from "react-icons/io5";
import { IoMdSave } from "react-icons/io";
import { upsertMockTarifUkt } from "../constants/mockTarif";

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
    }
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export default function DetailTarifUktPage() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Tarif UKT - Detail Uang Kuliah Tunggal";
  }, []);

  const [formData, setFormData] = useState<FormData>({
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
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof FormData, boolean>>
  >({});
  const [isValidationModalOpen, setIsValidationModalOpen] = useState(false);

  const handleFormChange = (
    key: keyof FormData,
    value: string | string[]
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

  const handleSave = () => {
    const validation = validateUktForm(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      setIsValidationModalOpen(true);
      return;
    }

    const cicilanNumbers = (formData.cicilanList || []).map(
      (c) => Number(c) || 0
    );

    const jmlCicilan = Number(formData.jmlCicilan) || 1;
    const kuotaNum = formData.kuotaPenerima
      ? Number(formData.kuotaPenerima)
      : null;

    upsertMockTarifUkt({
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
      cicilanList: cicilanNumbers,
      frekuensiDenda: formData.frekuensiDenda,
      nominalDenda: formData.nominalDenda
        ? Number(formData.nominalDenda)
        : null,
      maxDenda: formData.maxDenda ? Number(formData.maxDenda) : null,
    });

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
        <div className="flex justify-end items-center gap-2 mb-6 border-b border-gray-100 pb-4">
          <IconButton
            icon={<IoArrowBack className="text-base" />}
            text="Kembali ke Daftar"
            variant="info"
            className="text-sm cursor-pointer shadow-sm"
            onClick={() => navigate(ROUTES.TARIF.UKT)}
          />

          <IconButton
            icon={<IoMdSave className="text-base" />}
            text="Simpan"
            variant="success"
            className="text-sm cursor-pointer shadow-sm"
            onClick={handleSave}
          />
        </div>

        {/* Form Detail UKT */}
        <DetailTarifUktForm
          formData={formData}
          onChange={handleFormChange}
          mode="create"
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
    </div>
  );
}
