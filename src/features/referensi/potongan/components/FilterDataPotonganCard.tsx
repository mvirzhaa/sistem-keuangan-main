import React, { useEffect, useRef, useState } from "react";
import Dropdown from "../../../../components/inputs/Dropdown";

interface FilterDataPotonganCardProps {
  onFilter?: (filters: FilterValues) => void;
  className?: string;
  initialFilters?: FilterValues;
}

export interface FilterValues {
  jenisPotongan: string;
  jenisTagihan: string;
  rekanan: string;
  tipePotongan: string;
}

export const defaultPotonganFilterValues: FilterValues = {
  jenisPotongan: "Potongan",
  jenisTagihan: "-- Semua Jenis Tagihan --",
  rekanan: "-- Semua Rekanan --",
  tipePotongan: "-- Semua Tipe Potongan --",
};

const FilterDataPotonganCard: React.FC<FilterDataPotonganCardProps> = ({
  onFilter,
  className = "",
  initialFilters,
}) => {
  const [filters, setFilters] = useState<FilterValues>(
    initialFilters || defaultPotonganFilterValues,
  );

  useEffect(() => {
    setFilters(initialFilters || defaultPotonganFilterValues);
  }, [initialFilters]);

  // Options untuk dropdown
  const jenisPotonganOptions = ["Potongan", "Beasiswa"];
  const jenisTagihanOptions = [
    "-- Semua Jenis Tagihan --",
    "UKT",
    "SPP",
    "Pendaftaran",
    "Registrasi Ulang",
  ];
  const rekananOptions = [
    "-- Semua Rekanan --",
    "Universitas Ibn Khaldun",
    "PUSLAPDIK",
    "Pemerintah",
    "Bank Syariah Indonesia",
    "Swasta",
  ];
  const tipePotonganOptions = [
    "-- Semua Tipe Potongan --",
    "Potongan Rata",
    "Nominal",
    "Persentase",
    "Bebas",
    "Progresif",
    "Bertahap",
  ];

  // Handle perubahan filter
  const handleFilterChange = (key: keyof FilterValues, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // Handle simpan filter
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
      className={`bg-white border-t-2 border-t-green-800 rounded-md shadow-md p-5 text-xs ${className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="flex items-center">
          <label className="w-32 font-semibold text-blue-700 text-xs">
            Jenis Potongan
          </label>
          <Dropdown
            options={jenisPotonganOptions}
            value={filters.jenisPotongan}
            defaultValue={filters.jenisPotongan}
            onChange={(value) => handleFilterChange("jenisPotongan", value)}
            className="w-full"
          />
        </div>

        <div className="flex items-center">
          <label className="w-32 font-semibold text-blue-700 text-xs">
            Rekanan
          </label>
          <Dropdown
            options={rekananOptions}
            value={filters.rekanan}
            defaultValue={filters.rekanan}
            onChange={(value) => handleFilterChange("rekanan", value)}
            className="w-full"
          />
        </div>

        <div className="flex items-center">
          <label className="w-32 font-semibold text-blue-700 text-xs">
            Jenis Tagihan
          </label>
          <Dropdown
            options={jenisTagihanOptions}
            value={filters.jenisTagihan}
            defaultValue={filters.jenisTagihan}
            onChange={(value) => handleFilterChange("jenisTagihan", value)}
            className="w-full"
          />
        </div>

        <div className="flex items-center">
          <label className="w-32 font-semibold text-blue-700 text-xs">
            Tipe Potongan
          </label>
          <Dropdown
            options={tipePotonganOptions}
            value={filters.tipePotongan}
            defaultValue={filters.tipePotongan}
            onChange={(value) => handleFilterChange("tipePotongan", value)}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default FilterDataPotonganCard;
