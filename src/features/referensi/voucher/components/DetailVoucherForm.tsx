import React, { useState, useEffect } from "react";
import TextField from "../../../../components/inputs/TextField";
import Dropdown from "../../../../components/inputs/Dropdown";
import DatePicker from "../../../../components/inputs/DatePicker";
import {
  formatIntegerID,
  parseIntegerInput,
} from "../../../../common/helpers/currencyInput";

export interface DetailVoucherFormData {
  id?: string;
  kodeVoucher: string;
  namaVoucher: string;
  periodeAwal: string;
  periodeAkhir: string;
  tglExpired: string;
  nominal: number;
  anggaran: number;
  realisasi: number;
}

interface DetailVoucherFormProps {
  initialData?: DetailVoucherFormData;
  onChange?: (data: DetailVoucherFormData) => void;
  errors?: Partial<Record<keyof DetailVoucherFormData, boolean>>;
}

const DetailVoucherForm: React.FC<DetailVoucherFormProps> = ({
  initialData,
  onChange,
  errors = {},
}) => {
  const [formData, setFormData] = useState<DetailVoucherFormData>(
    initialData || {
      kodeVoucher: "",
      namaVoucher: "",
      periodeAwal: "2027 Genap",
      periodeAkhir: "2027 Genap",
      tglExpired: "",
      nominal: 0,
      anggaran: 0,
      realisasi: 0,
    },
  );

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const [autoGenerateCode, setAutoGenerateCode] = useState(false);

  const periodeOptions = [
    "2027 Genap",
    "2027 Ganjil",
    "2026 Genap",
    "2026 Ganjil",
    "2025 Genap",
    "2025 Ganjil",
    "2024 Genap",
    "2024 Ganjil",
  ];

  const updateFormData = (updated: Partial<DetailVoucherFormData>) => {
    setFormData((prev) => {
      const next = { ...prev, ...updated };
      if (onChange) {
        onChange(next);
      }
      return next;
    });
  };

  const handleTextChange = (
    field: keyof DetailVoucherFormData,
    value: string,
  ) => {
    updateFormData({ [field]: value });
  };

  const handleNumberChange = (
    field: keyof DetailVoucherFormData,
    value: string,
  ) => {
    updateFormData({ [field]: parseIntegerInput(value) });
  };

  const handleDropdownChange = (
    field: keyof DetailVoucherFormData,
    value: string,
  ) => {
    updateFormData({ [field]: value });
  };

  const handleDateChange = (
    field: keyof DetailVoucherFormData,
    value: string,
  ) => {
    updateFormData({ [field]: value });
  };

  const handleGenerateKode = () => {
    const randomCode = `VOUCHER${Math.floor(Math.random() * 10000)
      .toString()
      .padStart(4, "0")}`;

    updateFormData({ kodeVoucher: randomCode });
  };

  const handleAutoGenerateToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isChecked = e.target.checked;
    setAutoGenerateCode(isChecked);

    if (isChecked) {
      handleGenerateKode();
    }
  };

  return (
    <div className="py-3 font-medium">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
        {/* Kolom Kiri */}
        <div className="divide-y divide-gray-100">
          {/* Kode Voucher */}
          <div className="flex items-start py-2">
            <div className="w-1/3 pt-1.5">
              <label className="text-xs font-semibold text-blue-700 select-none">
                Kode Voucher<span className="text-red-500">*</span>
              </label>
            </div>
            <div className="w-2/3 flex flex-col">
              <TextField
                value={formData.kodeVoucher}
                onChange={(value) => handleTextChange("kodeVoucher", value)}
                className="w-full font-medium"
                inputClassName={`font-medium ${
                  errors.kodeVoucher ? "!border-red-500 ring-1 ring-red-500" : ""
                }`}
                disabled={autoGenerateCode}
              />
              <div className="flex items-center mt-1.5">
                <input
                  type="checkbox"
                  id="autoGenerateCheckbox"
                  checked={autoGenerateCode}
                  onChange={handleAutoGenerateToggle}
                  className="mr-2 h-4 w-4 accent-blue-600 border-gray-300 rounded cursor-pointer"
                />
                <label
                  htmlFor="autoGenerateCheckbox"
                  className="text-sm font-medium text-gray-700 cursor-pointer select-none"
                >
                  Generate Kode Otomatis
                </label>
              </div>
            </div>
          </div>

          {/* Nama Voucher */}
          <div className="flex items-center py-2">
            <div className="w-1/3">
              <label className="text-xs font-semibold text-blue-700 select-none">
                Nama Voucher<span className="text-red-500">*</span>
              </label>
            </div>
            <div className="w-2/3">
              <TextField
                value={formData.namaVoucher}
                onChange={(value) => handleTextChange("namaVoucher", value)}
                className="w-full font-medium"
                inputClassName={`font-medium ${
                  errors.namaVoucher ? "!border-red-500 ring-1 ring-red-500" : ""
                }`}
              />
            </div>
          </div>

          {/* Periode Awal */}
          <div className="flex items-center py-2">
            <div className="w-1/3">
              <label className="text-xs font-semibold text-blue-700 select-none">
                Periode Awal
              </label>
            </div>
            <div className="w-2/3">
              <Dropdown
                options={periodeOptions}
                value={formData.periodeAwal}
                defaultValue={formData.periodeAwal}
                onChange={(value) => handleDropdownChange("periodeAwal", value)}
                className="w-full font-medium"
              />
            </div>
          </div>

          {/* Periode Akhir */}
          <div className="flex items-center py-2">
            <div className="w-1/3">
              <label className="text-xs font-semibold text-blue-700 select-none">
                Periode Akhir
              </label>
            </div>
            <div className="w-2/3">
              <Dropdown
                options={periodeOptions}
                value={formData.periodeAkhir}
                defaultValue={formData.periodeAkhir}
                onChange={(value) => handleDropdownChange("periodeAkhir", value)}
                className="w-full font-medium"
              />
            </div>
          </div>
        </div>

        {/* Kolom Kanan */}
        <div className="divide-y divide-gray-100">
          {/* Tgl. Expired */}
          <div className="flex items-center py-2">
            <div className="w-1/3">
              <label className="text-xs font-semibold text-blue-700 select-none">
                Tgl. Expired
              </label>
            </div>
            <div className="w-2/3">
              <DatePicker
                value={formData.tglExpired}
                onChange={(value) => handleDateChange("tglExpired", value)}
                placeholder="dd-mm-yyyy"
                iconPosition="left"
                className="w-full font-medium"
              />
            </div>
          </div>

          {/* Nominal */}
          <div className="flex items-center py-2">
            <div className="w-1/3">
              <label className="text-xs font-semibold text-blue-700 select-none">
                Nominal<span className="text-red-500">*</span>
              </label>
            </div>
            <div className="w-2/3">
              <TextField
                value={
                  formData.nominal > 0 ? formatIntegerID(formData.nominal) : ""
                }
                onChange={(value) => handleNumberChange("nominal", value)}
                className="w-full font-medium"
                inputClassName={`font-medium text-right ${
                  errors.nominal ? "!border-red-500 ring-1 ring-red-500" : ""
                }`}
              />
            </div>
          </div>

          {/* Anggaran */}
          <div className="flex items-center py-2">
            <div className="w-1/3">
              <label className="text-xs font-semibold text-blue-700 select-none">
                Anggaran<span className="text-red-500">*</span>
              </label>
            </div>
            <div className="w-2/3">
              <TextField
                value={
                  formData.anggaran > 0
                    ? formatIntegerID(formData.anggaran)
                    : ""
                }
                onChange={(value) => handleNumberChange("anggaran", value)}
                className="w-full font-medium"
                inputClassName={`font-medium text-right ${
                  errors.anggaran ? "!border-red-500 ring-1 ring-red-500" : ""
                }`}
              />
            </div>
          </div>

          {/* Realisasi */}
          <div className="flex items-center py-2.5">
            <div className="w-1/3">
              <label className="text-xs font-semibold text-blue-700 select-none">
                Realisasi
              </label>
            </div>
            <div className="w-2/3">
              <span className="text-sm font-medium text-gray-800">
                {formData.realisasi > 0
                  ? formData.realisasi.toLocaleString("id-ID")
                  : ""}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailVoucherForm;
