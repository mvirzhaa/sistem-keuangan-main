import React, { useEffect, useRef, useState } from "react";
import Dropdown from "../../../components/inputs/Dropdown";
import {
  TARIF_PERIODE_POTONGAN_OPTIONS,
  TARIF_POTONGAN_TYPE_OPTIONS,
} from "../constants/tarifReferensi";

export interface FilterValues {
  jenisPotongan: string;
  potongan: string;
  penerima: string;
  periodeMulai: string;
}

interface FilterDataTarifPotonganProps {
  onFilter?: (filters: FilterValues) => void;
  value?: FilterValues;
  onChange?: (key: keyof FilterValues, value: string) => void;
  className?: string;
}

const FilterDataTarifPotonganCard: React.FC<FilterDataTarifPotonganProps> = ({
  onFilter,
  value,
  onChange,
  className = "",
}) => {
  const [internalFilters, setInternalFilters] = useState<FilterValues>({
    jenisPotongan: "-- Semua Jenis --",
    potongan: "-- Semua Potongan --",
    penerima: "Mahasiswa",
    periodeMulai: "-- Semua Periode --",
  });

  const filters = value || internalFilters;

  // Options untuk dropdown
  const jenisPotonganOptions = [
    "-- Semua Jenis --",
    "Potongan",
    "Diskon",
    "Beasiswa",
  ];

  const potonganOptions = [
    "-- Semua Potongan --",
    ...TARIF_POTONGAN_TYPE_OPTIONS,
  ];

  const penerimaOptions = [
    "-- Semua Penerima --",
    "Mahasiswa",
    "Calon Mahasiswa",
    "Alumni",
  ];

  const periodeMulaiOptions = [
    "-- Semua Periode --",
    ...TARIF_PERIODE_POTONGAN_OPTIONS,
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
        {/* Jenis Potongan */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
            Jenis Potongan
          </label>
          <Dropdown
            options={jenisPotonganOptions}
            value={filters.jenisPotongan}
            onChange={(val) => handleFilterChange("jenisPotongan", val)}
            className="w-full"
          />
        </div>

        {/* Potongan */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
            Potongan
          </label>
          <Dropdown
            options={potonganOptions}
            value={filters.potongan}
            onChange={(val) => handleFilterChange("potongan", val)}
            className="w-full"
          />
        </div>

        {/* Penerima */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
            Penerima
          </label>
          <Dropdown
            options={penerimaOptions}
            value={filters.penerima}
            onChange={(val) => handleFilterChange("penerima", val)}
            className="w-full"
          />
        </div>

        {/* Periode Mulai */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 text-xs flex-shrink-0">
            Periode Mulai
          </label>
          <Dropdown
            options={periodeMulaiOptions}
            value={filters.periodeMulai}
            onChange={(val) => handleFilterChange("periodeMulai", val)}
            className="w-full"
          />
        </div>
      </div>

      {/* Button row */}
    </div>
  );
};

export default FilterDataTarifPotonganCard;

