import React from "react";
import TextField from "../../../components/inputs/TextField";
import SearchableDropdown from "../../../components/inputs/SearchableDropdown";
import {
  formatLiveCurrencyWithDecimal,
  placeCaretBeforeDecimal,
} from "../../../common/helpers/currencyInput";

export interface DetailTarifTagihanFormData {
  periodeMasuk: string;
  gelombang: string;
  sistemKuliah: string;
  jalurPendaftaran: string;
  programStudi: string;
  jenisAkun: string;
  cicilan: string;
  sksSemester: string;
  nominalTarif: string;
  frekuensiDenda: string;
  nominalDenda: string;
  maxDenda: string;
}

interface DetailTarifTagihanFormProps {
  formData: DetailTarifTagihanFormData;
  onChange: (field: keyof DetailTarifTagihanFormData, value: string) => void;
  errors?: Partial<Record<keyof DetailTarifTagihanFormData, boolean>>;
  className?: string;
}

const withCurrentOption = (options: string[], currentValue?: string): string[] => {
  if (!currentValue || options.includes(currentValue)) return options;
  return [currentValue, ...options];
};

const DetailTarifTagihanForm: React.FC<DetailTarifTagihanFormProps> = ({
  formData,
  onChange,
  errors = {},
  className = "",
}) => {
  const periodeMasukOptions = withCurrentOption(
    [
      "2026 Ganjil",
      "2026 Genap",
      "2025 Genap",
      "2025 Ganjil",
      "2024 Genap",
      "2024 Ganjil",
      "2023 Genap",
      "2023 Ganjil",
      "2020 Ganjil",
    ],
    formData.periodeMasuk,
  );

  const gelombangOptions = withCurrentOption(
    ["Gelombang 1", "Gelombang 2", "Gelombang 3", "Gelombang 4"],
    formData.gelombang,
  );

  const sistemKuliahOptions = withCurrentOption(
    ["Reguler", "Reguler Sore", "Non Reguler", "Kelas Karyawan", "Karyawan", "Online"],
    formData.sistemKuliah,
  );

  const jalurPendaftaranOptions = withCurrentOption(
    [
      "SELEKSI MANDIRI",
      "BEASISWA KIP",
      "BEASISWA PRESTASI",
      "SBMPTN",
      "SNMPTN",
      "PMDK",
      "Seleksi Mandiri PTS",
      "Mandiri",
      "Beasiswa",
    ],
    formData.jalurPendaftaran,
  );

  const programStudiOptions = withCurrentOption(
    [
      "Universitas Ibn Khaldun",
      "S1 - Pendidikan Masyarakat",
      "S1 - Kesehatan Masyarakat",
      "S1 - Teknik Informatika",
      "S1 - Sistem Informasi",
      "S1 - Teknik Sipil",
      "S1 - Manajemen",
      "S1 - Akuntansi",
      "S1 - Ilmu Hukum",
      "S2 - Pendidikan Agama Islam (S2)",
    ],
    formData.programStudi,
  );

  const jenisAkunOptions = withCurrentOption(
    [
      "PRAKTIKUM PVDF",
      "SPP",
      "Biaya Pendaftaran",
      "Biaya Kuliah",
      "Biaya Ujian",
      "Biaya Wisuda",
      "UKT KIP Kuliah (A)",
      "UKT KIP Kuliah (B)",
      "UKT KIP Kuliah (C)",
      "Uang Gedung Tahap 1",
      "Uang Gedung Tahap 2",
      "Wakaf Uang Tunai",
      "TOEFL (Unit Pengembangan Bahasa)",
    ],
    formData.jenisAkun,
  );

  const cicilanOptions = [
    "Sekali Bayar",
    "2x Cicilan",
    "3x Cicilan",
    "Cicilan 3x",
    "4x Cicilan",
  ];

  const frekuensiDendaOptions = [
    "-- Pilih Frekuensi Denda --",
    "Harian",
    "Mingguan",
    "Bulanan",
  ];

  return (
    <div className={className}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
        {/* Left Column */}
        <div className="space-y-4">
          {/* Periode Masuk */}
          <div className="flex items-center">
            <label className="w-40 text-blue-700 font-semibold text-xs flex-shrink-0">
              Periode Masuk<span className="text-red-500 ml-0.5">*</span>
            </label>
            <div className={`flex-grow ${errors.periodeMasuk ? "rounded ring-1 ring-red-500" : ""}`}>
              <SearchableDropdown
                options={periodeMasukOptions}
                value={formData.periodeMasuk}
                onChange={(val) => onChange("periodeMasuk", val)}
                className="w-full text-sm"
              />
            </div>
          </div>

          {/* Gelombang */}
          <div className="flex items-center">
            <label className="w-40 text-blue-700 font-semibold text-xs flex-shrink-0">
              Gelombang<span className="text-red-500 ml-0.5">*</span>
            </label>
            <div className={`flex-grow ${errors.gelombang ? "rounded ring-1 ring-red-500" : ""}`}>
              <SearchableDropdown
                options={gelombangOptions}
                value={formData.gelombang}
                onChange={(val) => onChange("gelombang", val)}
                className="w-full text-sm"
              />
            </div>
          </div>

          {/* Sistem Kuliah */}
          <div className="flex items-center">
            <label className="w-40 text-blue-700 font-semibold text-xs flex-shrink-0">
              Sistem Kuliah<span className="text-red-500 ml-0.5">*</span>
            </label>
            <div className={`flex-grow ${errors.sistemKuliah ? "rounded ring-1 ring-red-500" : ""}`}>
              <SearchableDropdown
                options={sistemKuliahOptions}
                value={formData.sistemKuliah}
                onChange={(val) => onChange("sistemKuliah", val)}
                className="w-full text-sm"
              />
            </div>
          </div>

          {/* Jalur Pendaftaran */}
          <div className="flex items-center">
            <label className="w-40 text-blue-700 font-semibold text-xs flex-shrink-0">
              Jalur Pendaftaran<span className="text-red-500 ml-0.5">*</span>
            </label>
            <div className={`flex-grow ${errors.jalurPendaftaran ? "rounded ring-1 ring-red-500" : ""}`}>
              <SearchableDropdown
                options={jalurPendaftaranOptions}
                value={formData.jalurPendaftaran}
                onChange={(val) => onChange("jalurPendaftaran", val)}
                className="w-full text-sm"
              />
            </div>
          </div>

          {/* Program Studi */}
          <div className="flex items-center">
            <label className="w-40 text-blue-700 font-semibold text-xs flex-shrink-0">
              Program Studi<span className="text-red-500 ml-0.5">*</span>
            </label>
            <div className={`flex-grow ${errors.programStudi ? "rounded ring-1 ring-red-500" : ""}`}>
              <SearchableDropdown
                options={programStudiOptions}
                value={formData.programStudi}
                onChange={(val) => onChange("programStudi", val)}
                className="w-full text-sm"
              />
            </div>
          </div>

          {/* Jenis Akun */}
          <div className="flex items-center">
            <label className="w-40 text-blue-700 font-semibold text-xs flex-shrink-0">
              Jenis Akun<span className="text-red-500 ml-0.5">*</span>
            </label>
            <div className={`flex-grow ${errors.jenisAkun ? "rounded ring-1 ring-red-500" : ""}`}>
              <SearchableDropdown
                options={jenisAkunOptions}
                value={formData.jenisAkun}
                onChange={(val) => onChange("jenisAkun", val)}
                className="w-full text-sm"
              />
            </div>
          </div>

          {/* Jml. Cicilan */}
          <div className="flex items-center">
            <label className="w-40 text-blue-700 font-semibold text-xs flex-shrink-0">
              Jml. Cicilan<span className="text-red-500 ml-0.5">*</span>
            </label>
            <div className={`flex-grow ${errors.cicilan ? "rounded ring-1 ring-red-500" : ""}`}>
              <SearchableDropdown
                options={cicilanOptions}
                value={formData.cicilan}
                onChange={(val) => onChange("cicilan", val)}
                className="w-full text-sm"
              />
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* SKS Semester */}
          <div className="flex items-center">
            <label className="w-44 text-blue-700 font-semibold text-xs flex-shrink-0">
              SKS Semester (Rp.)
            </label>
            <div className="flex-grow">
              <TextField
                type="text"
                value={formData.sksSemester}
                onChange={(val) => onChange("sksSemester", val)}
                inputClassName="text-right text-sm"
                fullWidth
              />
            </div>
          </div>

          {/* Nominal Tarif */}
          <div className="flex items-center">
            <label className="w-44 text-blue-700 font-semibold text-xs flex-shrink-0">
              Nominal Tarif (Rp.)<span className="text-red-500 ml-0.5">*</span>
            </label>
            <div className="flex-grow">
              <input
                type="text"
                inputMode="numeric"
                value={formData.nominalTarif}
                onChange={(e) => {
                  const inputEl = e.target;
                  const { formatted } = formatLiveCurrencyWithDecimal(
                    inputEl.value,
                    formData.nominalTarif,
                    { allowEmpty: true },
                  );
                  onChange("nominalTarif", formatted);
                  placeCaretBeforeDecimal(inputEl, formatted);
                }}
                placeholder="0"
                required
                className={`w-full px-3 py-1.5 bg-white border rounded text-right text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  errors.nominalTarif ? "border-red-500" : "border-gray-300"
                }`}
              />
            </div>
          </div>

          {/* Frekuensi Denda */}
          <div className="flex items-center">
            <label className="w-44 text-blue-700 font-semibold text-xs flex-shrink-0">
              Frekuensi Denda
            </label>
            <div className="flex-grow">
              <SearchableDropdown
                options={frekuensiDendaOptions}
                value={formData.frekuensiDenda}
                onChange={(val) => onChange("frekuensiDenda", val)}
                className="w-full text-sm"
              />
            </div>
          </div>

          {/* Nominal Denda */}
          <div className="flex items-center">
            <label className="w-44 text-blue-700 font-semibold text-xs flex-shrink-0">
              Nominal Denda (Rp.)
            </label>
            <div className="flex-grow">
              <TextField
                type="text"
                value={formData.nominalDenda}
                onChange={(val) => onChange("nominalDenda", val)}
                inputClassName="text-right text-sm"
                fullWidth
              />
            </div>
          </div>

          {/* Max Denda */}
          <div className="flex items-center">
            <label className="w-44 text-blue-700 font-semibold text-xs flex-shrink-0">
              Max. Denda (Rp.)
            </label>
            <div className="flex-grow">
              <TextField
                type="text"
                value={formData.maxDenda}
                onChange={(val) => onChange("maxDenda", val)}
                inputClassName="text-right text-sm"
                fullWidth
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailTarifTagihanForm;

