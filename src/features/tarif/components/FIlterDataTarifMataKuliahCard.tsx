import React, { useEffect, useRef, useState } from "react";
import Dropdown from "../../../components/inputs/Dropdown";
import {
  TARIF_GELOMBANG_OPTIONS,
  TARIF_JALUR_PENDAFTARAN_OPTIONS,
  TARIF_KURIKULUM_OPTIONS,
  TARIF_PERIODE_OPTIONS,
  TARIF_PROGRAM_STUDI_OPTIONS,
  TARIF_SISTEM_KULIAH_OPTIONS,
} from "../constants/tarifReferensi";

export interface FilterValues {
  periodeMasuk: string;
  jalur: string;
  programStudi: string;
  gelombang: string;
  sistemKuliah: string;
  kurikulum: string;
}

interface FilterDataTarifMataKuliahProps {
  onFilter?: (filters: FilterValues) => void;
  value?: FilterValues;
  onChange?: (key: keyof FilterValues, value: string) => void;
  className?: string;
}

const FilterDataTarifMataKuliahCard: React.FC<
  FilterDataTarifMataKuliahProps
> = ({ onFilter, value, onChange, className = "" }) => {
  const [internalFilters, setInternalFilters] = useState<FilterValues>({
    periodeMasuk: "-- Semua Periode Masuk --",
    jalur: "-- Semua Jalur --",
    programStudi: "Universitas Ibn Khaldun",
    gelombang: "-- Semua Gelombang --",
    sistemKuliah: "-- Semua Sistem Kuliah --",
    kurikulum: "-- Semua Kurikulum --",
  });

  const filters = value || internalFilters;

  // Options untuk dropdown
  const periodeMasukOptions = [
    "-- Semua Periode Masuk --",
    ...TARIF_PERIODE_OPTIONS,
  ];

  const jalurOptions = [
    "-- Semua Jalur --",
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

  const kurikulumOptions = [
    "-- Semua Kurikulum --",
    ...TARIF_KURIKULUM_OPTIONS,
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

        {/* Jalur */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
            Jalur
          </label>
          <Dropdown
            options={jalurOptions}
            value={filters.jalur}
            onChange={(val) => handleFilterChange("jalur", val)}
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

        {/* Kurikulum */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
            Kurikulum
          </label>
          <Dropdown
            options={kurikulumOptions}
            value={filters.kurikulum}
            onChange={(val) => handleFilterChange("kurikulum", val)}
            className="w-full"
          />
        </div>
      </div>

      {/* Button row */}
    </div>
  );
};

export default FilterDataTarifMataKuliahCard;
