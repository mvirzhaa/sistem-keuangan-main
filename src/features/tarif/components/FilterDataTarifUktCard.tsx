import React, { useEffect, useRef, useState } from "react";
import Dropdown from "../../../components/inputs/Dropdown";
import {
  TARIF_GELOMBANG_OPTIONS,
  TARIF_JALUR_PENDAFTARAN_OPTIONS,
  TARIF_KELOMPOK_UKT_OPTIONS,
  TARIF_PERIODE_OPTIONS,
  TARIF_PROGRAM_STUDI_OPTIONS,
  TARIF_SISTEM_KULIAH_OPTIONS,
} from "../constants/tarifReferensi";

export interface FilterValues {
  periodeMasuk: string;
  jalurPendaftaran: string;
  programStudi: string;
  gelombang: string;
  sistemKuliah: string;
  kelompokUKT: string;
}

interface FilterDataTarifUktProps {
  onFilter?: (filters: FilterValues) => void;
  value?: FilterValues;
  onChange?: (key: keyof FilterValues, value: string) => void;
  className?: string;
}

const FilterDataTarifUktCard: React.FC<FilterDataTarifUktProps> = ({
  onFilter,
  value,
  onChange,
  className = "",
}) => {
  const [internalFilters, setInternalFilters] = useState<FilterValues>({
    periodeMasuk: "-- Semua Periode Masuk --",
    jalurPendaftaran: "-- Semua Jalur Pendaftaran --",
    programStudi: "Universitas Ibn Khaldun",
    gelombang: "-- Semua Gelombang --",
    sistemKuliah: "-- Semua Sistem Kuliah --",
    kelompokUKT: "-- Semua Kelompok UKT --",
  });

  const filters = value || internalFilters;

  // Options untuk dropdown
  const periodeMasukOptions = [
    "-- Semua Periode Masuk --",
    ...TARIF_PERIODE_OPTIONS,
  ];

  const jalurPendaftaranOptions = [
    "-- Semua Jalur Pendaftaran --",
    ...TARIF_JALUR_PENDAFTARAN_OPTIONS,
  ];

  const programStudiOptions = TARIF_PROGRAM_STUDI_OPTIONS;

  const gelombangOptions = [
    "-- Semua Gelombang --",
    ...TARIF_GELOMBANG_OPTIONS,
  ];

  const sistemKuliahOptions = [
    "-- Semua Sistem Kuliah --",
    ...TARIF_SISTEM_KULIAH_OPTIONS,
  ];

  const kelompokUKTOptions = [
    "-- Semua Kelompok UKT --",
    ...TARIF_KELOMPOK_UKT_OPTIONS,
  ];

  // Handle perubahan filter
  const handleFilterChange = (key: keyof FilterValues, val: string) => {
    if (onChange) {
      onChange(key, val);
    } else {
      setInternalFilters((prev) => ({
        ...prev,
        [key]: val,
      }));
    }
  };

  // Handle submit filter
  const handleSubmit = () => {
    if (onFilter) {
      onFilter(filters);
    }
  };

  // Filter langsung diterapkan saat nilai berubah (tanpa tombol "Simpan Filter")
  const lastApplied_handleSubmit = useRef(JSON.stringify(filters));
  useEffect(() => {
    const next = JSON.stringify(filters);
    if (next === lastApplied_handleSubmit.current) return;
    lastApplied_handleSubmit.current = next;
    handleSubmit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  return (
    <div
      className={`border-t-2 border-t-green-800 bg-white rounded-md shadow-md p-5 text-xs ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
        {/* Periode Masuk */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
            Periode Masuk
          </label>
          <Dropdown
            options={periodeMasukOptions}
            value={filters.periodeMasuk}
            onChange={(val) => handleFilterChange("periodeMasuk", val)}
            className="w-full"
          />
        </div>

        {/* Gelombang */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
            Gelombang
          </label>
          <Dropdown
            options={gelombangOptions}
            value={filters.gelombang}
            onChange={(val) => handleFilterChange("gelombang", val)}
            className="w-full"
          />
        </div>

        {/* Jalur Pendaftaran */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
            Jalur Pendaftaran
          </label>
          <Dropdown
            options={jalurPendaftaranOptions}
            value={filters.jalurPendaftaran}
            onChange={(val) =>
              handleFilterChange("jalurPendaftaran", val)
            }
            className="w-full"
          />
        </div>

        {/* Sistem Kuliah */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
            Sistem Kuliah
          </label>
          <Dropdown
            options={sistemKuliahOptions}
            value={filters.sistemKuliah}
            onChange={(val) => handleFilterChange("sistemKuliah", val)}
            className="w-full"
          />
        </div>

        {/* Program Studi */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
            Program Studi
          </label>
          <Dropdown
            options={programStudiOptions}
            value={filters.programStudi}
            onChange={(val) => handleFilterChange("programStudi", val)}
            className="w-full"
          />
        </div>

        {/* Kelompok UKT */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
            Kelompok UKT
          </label>
          <Dropdown
            options={kelompokUKTOptions}
            value={filters.kelompokUKT}
            onChange={(val) => handleFilterChange("kelompokUKT", val)}
            className="w-full"
          />
        </div>
      </div>

      {/* Button row */}
    </div>
  );
};

export default FilterDataTarifUktCard;

