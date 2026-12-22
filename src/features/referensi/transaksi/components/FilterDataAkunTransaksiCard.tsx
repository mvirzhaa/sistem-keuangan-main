import React, { useEffect, useRef, useState } from "react";
import Dropdown from "../../../../components/inputs/Dropdown";

export interface FilterValues {
  kelompok: string;
  frekuensi: string;
}

export const defaultFilterValues: FilterValues = {
  kelompok: "-- Semua Kelompok --",
  frekuensi: "-- Semua Frekuensi --",
};

interface FilterDataAkunTransaksiProps {
  onFilter?: (filters: FilterValues) => void;
  className?: string;
  initialFilters?: FilterValues;
}

const FilterDataAkunTransaksiCard: React.FC<FilterDataAkunTransaksiProps> = ({
  onFilter,
  className = "",
  initialFilters,
}) => {
  const [filters, setFilters] = useState<FilterValues>(
    initialFilters || defaultFilterValues,
  );

  useEffect(() => {
    if (initialFilters) {
      setFilters(initialFilters);
    }
  }, [initialFilters]);

  // Options untuk dropdown
  const kelompokOptions = [
    "-- Semua Kelompok --",
    "Biaya Kuliah",
    "KIP Kuliah",
    "Pembayaran",
    "Biaya Lainnya",
  ];

  const frekuensiOptions = [
    "-- Semua Frekuensi --",
    "Semester",
    "Bulanan",
    "Tahunan",
    "Tiap Transaksi",
    "Mingguan",
    "Harian",
  ];

  // Handle perubahan filter
  const handleFilterChange = (key: keyof FilterValues, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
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
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4 flex-1">
          {/* Kelompok Filter */}
          <div className="flex items-center flex-1 min-w-[240px]">
            <label className="text-blue-700 text-xs font-semibold mr-4 w-24 shrink-0">
              Kelompok
            </label>
            <Dropdown
              options={kelompokOptions}
              value={filters.kelompok}
              defaultValue={filters.kelompok}
              onChange={(value) => handleFilterChange("kelompok", value)}
              className="w-full text-xs"
            />
          </div>

          {/* Frekuensi Filter */}
          <div className="flex items-center flex-1 min-w-[240px]">
            <label className="text-blue-700 text-xs font-semibold mr-4 w-24 shrink-0">
              Frekuensi
            </label>
            <Dropdown
              options={frekuensiOptions}
              value={filters.frekuensi}
              defaultValue={filters.frekuensi}
              onChange={(value) => handleFilterChange("frekuensi", value)}
              className="w-full text-xs"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterDataAkunTransaksiCard;

