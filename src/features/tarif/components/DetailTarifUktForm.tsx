import React, { useMemo } from "react";
import Dropdown from "../../../components/inputs/Dropdown";
import TextField from "../../../components/inputs/TextField";
import { formatLiveIntegerInput } from "../../../common/helpers/currencyInput";
import {
  TARIF_FREKUENSI_DENDA_OPTIONS,
  TARIF_GELOMBANG_OPTIONS,
  TARIF_JALUR_PENDAFTARAN_OPTIONS,
  TARIF_JUMLAH_CICILAN_OPTIONS,
  TARIF_KELOMPOK_UKT_OPTIONS,
  TARIF_PERIODE_OPTIONS,
  TARIF_PROGRAM_STUDI_OPTIONS,
  TARIF_SISTEM_KULIAH_OPTIONS,
} from "../constants/tarifReferensi";

export interface UktFormData {
  periodeMasuk: string;
  gelombang: string;
  sistemKuliah: string;
  jalurPendaftaran: string;
  programStudi: string;
  kelompokUKT: string;
  nominalTarif: string;
  kuotaPenerima: string;
  jmlCicilan: string;
  cicilanList?: string[];
  frekuensiDenda: string;
  nominalDenda: string;
  maxDenda: string;
}

export type FormData = UktFormData;

interface DetailTarifUktFormProps {
  formData: UktFormData;
  onChange: (
    key: keyof UktFormData,
    value: string | string[]
  ) => void;
  mode?: "create" | "view" | "edit";
  errors?: Partial<Record<keyof UktFormData, boolean>>;
  className?: string;
}

const formatDisplayCurrency = (
  raw: string | number | undefined,
  defaultZero = false,
) => {
  if (raw === undefined || raw === null || raw === "") {
    return defaultZero ? "0,00" : "";
  }
  const cleaned = String(raw).replace(/[^\d]/g, "");
  if (!cleaned) return defaultZero ? "0,00" : "";
  const num = Number(cleaned);
  return `${num.toLocaleString("id-ID")},00`;
};

const DetailTarifUktForm: React.FC<DetailTarifUktFormProps> = ({
  formData,
  onChange,
  mode = "edit",
  errors = {},
  className = "",
}) => {
  const isView = mode === "view";

  const periodeMasukOptions = [
    "-- Pilih Periode Masuk --",
    ...TARIF_PERIODE_OPTIONS,
  ];
  const gelombangOptions = [
    "-- Pilih Gelombang --",
    ...TARIF_GELOMBANG_OPTIONS,
  ];
  const sistemKuliahOptions = [
    "-- Pilih Sistem Kuliah --",
    ...TARIF_SISTEM_KULIAH_OPTIONS,
  ];
  const jalurPendaftaranOptions = [
    "-- Pilih Jalur Pendaftaran --",
    ...TARIF_JALUR_PENDAFTARAN_OPTIONS,
  ];
  const programStudiOptions = TARIF_PROGRAM_STUDI_OPTIONS;
  const kelompokUKTOptions = [
    "-- Pilih Kelompok UKT --",
    ...TARIF_KELOMPOK_UKT_OPTIONS,
  ];

  const cicilanCount = Math.max(1, parseInt(formData.jmlCicilan || "1", 10) || 1);

  const normalizedCicilanList = useMemo(() => {
    const base = Array.isArray(formData.cicilanList)
      ? [...formData.cicilanList]
      : [];
    while (base.length < cicilanCount) base.push("");
    return base.slice(0, cicilanCount);
  }, [formData.cicilanList, cicilanCount]);

  const handleJmlCicilanChange = (val: string) => {
    onChange("jmlCicilan", val);
    const nextCount = Math.max(1, parseInt(val, 10) || 1);
    const nextList = [...normalizedCicilanList];
    while (nextList.length < nextCount) nextList.push("");
    onChange("cicilanList", nextList.slice(0, nextCount));
  };

  const handleCicilanItemChange = (index: number, val: string) => {
    const nextList = [...normalizedCicilanList];
    nextList[index] = val;
    onChange("cicilanList", nextList);
  };

  const midIndex = Math.ceil(normalizedCicilanList.length / 2);
  const leftCicilan = normalizedCicilanList
    .slice(0, midIndex)
    .map((val, idx) => ({ index: idx, labelNo: idx + 1, value: val }));
  const rightCicilan = normalizedCicilanList
    .slice(midIndex)
    .map((val, idx) => ({
      index: midIndex + idx,
      labelNo: midIndex + idx + 1,
      value: val,
    }));

  const viewTextValue = (val: string) => {
    if (!val || val.startsWith("-- Pilih")) return "";
    return val;
  };

  return (
    <div className={`space-y-8 ${className}`}>
      {/* Bagian Atas Form - Informasi Umum */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
        {/* Kolom Kiri */}
        <div className="space-y-3">
          <div className="grid grid-cols-12 items-center gap-4 py-1 border-b border-gray-100">
            <label className="col-span-4 text-xs font-semibold text-blue-700">
              Periode Masuk<span className="text-red-500 ml-0.5">*</span>
            </label>
            <div className="col-span-8 text-sm text-gray-800">
              {isView ? (
                <span className="block py-1">
                  {viewTextValue(formData.periodeMasuk)}
                </span>
              ) : (
                <Dropdown
                  options={periodeMasukOptions}
                  value={formData.periodeMasuk}
                  onChange={(val) => onChange("periodeMasuk", val)}
                  error={!!errors.periodeMasuk}
                  className="w-full"
                />
              )}
            </div>
          </div>

          <div className="grid grid-cols-12 items-center gap-4 py-1 border-b border-gray-100">
            <label className="col-span-4 text-xs font-semibold text-blue-700">
              Gelombang<span className="text-red-500 ml-0.5">*</span>
            </label>
            <div className="col-span-8 text-sm text-gray-800">
              {isView ? (
                <span className="block py-1">
                  {viewTextValue(formData.gelombang)}
                </span>
              ) : (
                <Dropdown
                  options={gelombangOptions}
                  value={formData.gelombang}
                  onChange={(val) => onChange("gelombang", val)}
                  error={!!errors.gelombang}
                  className="w-full"
                />
              )}
            </div>
          </div>

          <div className="grid grid-cols-12 items-center gap-4 py-1 border-b border-gray-100">
            <label className="col-span-4 text-xs font-semibold text-blue-700">
              Sistem Kuliah<span className="text-red-500 ml-0.5">*</span>
            </label>
            <div className="col-span-8 text-sm text-gray-800">
              {isView ? (
                <span className="block py-1">
                  {viewTextValue(formData.sistemKuliah)}
                </span>
              ) : (
                <Dropdown
                  options={sistemKuliahOptions}
                  value={formData.sistemKuliah}
                  onChange={(val) => onChange("sistemKuliah", val)}
                  error={!!errors.sistemKuliah}
                  className="w-full"
                />
              )}
            </div>
          </div>
        </div>

        {/* Kolom Kanan */}
        <div className="space-y-3">
          <div className="grid grid-cols-12 items-center gap-4 py-1 border-b border-gray-100">
            <label className="col-span-4 text-xs font-semibold text-blue-700">
              Jalur Pendaftaran<span className="text-red-500 ml-0.5">*</span>
            </label>
            <div className="col-span-8 text-sm text-gray-800">
              {isView ? (
                <span className="block py-1">
                  {viewTextValue(formData.jalurPendaftaran)}
                </span>
              ) : (
                <Dropdown
                  options={jalurPendaftaranOptions}
                  value={formData.jalurPendaftaran}
                  onChange={(val) => onChange("jalurPendaftaran", val)}
                  error={!!errors.jalurPendaftaran}
                  className="w-full"
                />
              )}
            </div>
          </div>

          <div className="grid grid-cols-12 items-center gap-4 py-1 border-b border-gray-100">
            <label className="col-span-4 text-xs font-semibold text-blue-700">
              Program Studi<span className="text-red-500 ml-0.5">*</span>
            </label>
            <div className="col-span-8 text-sm text-gray-800">
              {isView ? (
                <span className="block py-1">
                  {viewTextValue(formData.programStudi)}
                </span>
              ) : (
                <Dropdown
                  options={programStudiOptions}
                  value={formData.programStudi}
                  onChange={(val) => onChange("programStudi", val)}
                  error={!!errors.programStudi}
                  className="w-full"
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Section: Tarif dan Kuota Penerima UKT */}
      <div className="space-y-4 pt-2">
        <h3 className="text-sm font-semibold text-green-800 border-b-2 border-emerald-600 pb-1.5 w-full">
          Tarif dan Kuota Penerima UKT
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
          {/* Kolom Kiri */}
          <div className="space-y-3">
            <div className="grid grid-cols-12 items-center gap-4 py-1 border-b border-gray-100">
              <label className="col-span-4 text-xs font-semibold text-blue-700">
                Kelompok UKT<span className="text-red-500 ml-0.5">*</span>
              </label>
              <div className="col-span-8 text-sm text-gray-800">
                {isView ? (
                  <span className="block py-1">
                    {viewTextValue(formData.kelompokUKT)}
                  </span>
                ) : (
                  <Dropdown
                    options={kelompokUKTOptions}
                    value={formData.kelompokUKT}
                    onChange={(val) => onChange("kelompokUKT", val)}
                    error={!!errors.kelompokUKT}
                    className="w-full"
                  />
                )}
              </div>
            </div>

            <div className="grid grid-cols-12 items-center gap-4 py-1 border-b border-gray-100">
              <label className="col-span-4 text-xs font-semibold text-blue-700">
                Kuota Penerima UKT
              </label>
              <div className="col-span-8 text-sm text-gray-800">
                {isView ? (
                  <span className="block py-1">{formData.kuotaPenerima}</span>
                ) : (
                  <TextField
                    type="number"
                    value={formData.kuotaPenerima}
                    onChange={(val) => onChange("kuotaPenerima", val)}
                    className="w-full"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Kolom Kanan */}
          <div className="space-y-3">
            <div className="grid grid-cols-12 items-center gap-4 py-1 border-b border-gray-100">
              <label className="col-span-4 text-xs font-semibold text-blue-700">
                Nominal Tarif (Rp.)
                <span className="text-red-500 ml-0.5">*</span>
              </label>
              <div className="col-span-8 text-sm text-gray-800">
                {isView ? (
                  <span className="block py-1">
                    {formatDisplayCurrency(formData.nominalTarif)}
                  </span>
                ) : (
                  <TextField
                    type="text"
                    placeholder="Nominal Tarif (Rp.)"
                    value={formData.nominalTarif}
                    onChange={(val) =>
                      onChange(
                        "nominalTarif",
                        formatLiveIntegerInput(val, { allowEmpty: true })
                          .formatted,
                      )
                    }
                    error={errors.nominalTarif ? "Nominal tarif wajib diisi" : undefined}
                    inputClassName={`text-right ${
                      errors.nominalTarif
                        ? "!border-red-500 ring-1 ring-red-500"
                        : ""
                    }`}
                    className="w-full"
                  />
                )}
              </div>
            </div>

            <div className="grid grid-cols-12 items-center gap-4 py-1 border-b border-gray-100">
              <label className="col-span-4 text-xs font-semibold text-blue-700">
                Jml. Cicilan<span className="text-red-500 ml-0.5">*</span>
              </label>
              <div className="col-span-8 text-sm text-gray-800">
                {isView ? (
                  <span className="block py-1">{formData.jmlCicilan}</span>
                ) : (
                  <Dropdown
                    options={TARIF_JUMLAH_CICILAN_OPTIONS}
                    value={formData.jmlCicilan}
                    onChange={handleJmlCicilanChange}
                    error={!!errors.jmlCicilan}
                    className="w-full"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section: Skema Cicilan Tagihan UKT (hanya tampil pada detail / edit, tidak saat tambah) */}
      {mode !== "create" && (
        <div className="space-y-4 pt-2">
          <h3 className="text-sm font-semibold text-green-800 border-b-2 border-emerald-600 pb-1.5 w-full">
            Skema Cicilan Tagihan UKT
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
            <div className="space-y-3">
              {leftCicilan.map((item) => (
                <div
                  key={item.index}
                  className="grid grid-cols-12 items-center gap-4 py-1 border-b border-gray-100"
                >
                  <label className="col-span-4 text-xs font-semibold text-blue-700">
                    Nominal Cicilan Ke-{item.labelNo}
                  </label>
                  <div className="col-span-8 text-sm text-gray-800">
                    {isView ? (
                      <span className="block py-1">
                        {formatDisplayCurrency(item.value)}
                      </span>
                    ) : (
                      <TextField
                        type="text"
                        placeholder={`Nominal Cicilan Ke-${item.labelNo}`}
                        value={item.value}
                        onChange={(val) =>
                          handleCicilanItemChange(
                            item.index,
                            formatLiveIntegerInput(val, { allowEmpty: true })
                              .formatted,
                          )
                        }
                        inputClassName="text-right"
                        className="w-full"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              {rightCicilan.map((item) => (
                <div
                  key={item.index}
                  className="grid grid-cols-12 items-center gap-4 py-1 border-b border-gray-100"
                >
                  <label className="col-span-4 text-xs font-semibold text-blue-700">
                    Nominal Cicilan Ke-{item.labelNo}
                  </label>
                  <div className="col-span-8 text-sm text-gray-800">
                    {isView ? (
                      <span className="block py-1">
                        {formatDisplayCurrency(item.value)}
                      </span>
                    ) : (
                      <TextField
                        type="text"
                        placeholder={`Nominal Cicilan Ke-${item.labelNo}`}
                        value={item.value}
                        onChange={(val) =>
                          handleCicilanItemChange(
                            item.index,
                            formatLiveIntegerInput(val, { allowEmpty: true })
                              .formatted,
                          )
                        }
                        inputClassName="text-right"
                        className="w-full"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Section: Aturan Denda Keterlambatan Pembayaran */}
      <div className="space-y-4 pt-2">
        <h3 className="text-sm font-semibold text-green-800 border-b-2 border-emerald-600 pb-1.5 w-full">
          Aturan Denda Keterlambatan Pembayaran
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
          {/* Kolom Kiri */}
          <div className="space-y-3">
            <div className="grid grid-cols-12 items-center gap-4 py-1 border-b border-gray-100">
              <label className="col-span-4 text-xs font-semibold text-blue-700">
                Frekuensi Denda
              </label>
              <div className="col-span-8 text-sm text-gray-800">
                {isView ? (
                  <span className="block py-1">
                    {viewTextValue(formData.frekuensiDenda)}
                  </span>
                ) : (
                  <Dropdown
                    options={TARIF_FREKUENSI_DENDA_OPTIONS}
                    value={formData.frekuensiDenda}
                    onChange={(val) => onChange("frekuensiDenda", val)}
                    className="w-full"
                  />
                )}
              </div>
            </div>

            <div className="grid grid-cols-12 items-center gap-4 py-1 border-b border-gray-100">
              <label className="col-span-4 text-xs font-semibold text-blue-700">
                Nominal Denda (Rp.)
              </label>
              <div className="col-span-8 text-sm text-gray-800">
                {isView ? (
                  <span className="block py-1">
                    {formatDisplayCurrency(formData.nominalDenda, true)}
                  </span>
                ) : (
                  <TextField
                    type="text"
                    value={formData.nominalDenda}
                    onChange={(val) =>
                      onChange(
                        "nominalDenda",
                        formatLiveIntegerInput(val, { allowEmpty: true })
                          .formatted,
                      )
                    }
                    inputClassName="text-right"
                    className="w-full"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Kolom Kanan */}
          <div className="space-y-3">
            <div className="grid grid-cols-12 items-center gap-4 py-1 border-b border-gray-100">
              <label className="col-span-4 text-xs font-semibold text-blue-700">
                Max. Denda (Rp.)
              </label>
              <div className="col-span-8 text-sm text-gray-800">
                {isView ? (
                  <span className="block py-1">
                    {formatDisplayCurrency(formData.maxDenda, true)}
                  </span>
                ) : (
                  <TextField
                    type="text"
                    value={formData.maxDenda}
                    onChange={(val) =>
                      onChange(
                        "maxDenda",
                        formatLiveIntegerInput(val, { allowEmpty: true })
                          .formatted,
                      )
                    }
                    inputClassName="text-right"
                    className="w-full"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailTarifUktForm;
