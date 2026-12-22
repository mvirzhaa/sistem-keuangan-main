import React, { useEffect, useRef, useState } from "react";
import SearchableDropdown from "../../../components/inputs/SearchableDropdown";
import { OPERASIONAL_REFERENSI as referensi } from "../constants/operasionalReferensi";

interface FilterDataMonitoringUktProps {
  initialFilters?: FilterValues;
  onFilter?: (filters: FilterValues) => void;
  className?: string;
}

export interface FilterValues {
  penerima: string;
  periodeMasuk: string;
  gelombang: string;
  jalurPendaftaran: string;
  sistemKuliah: string;
  programStudi: string;
  kelompokUkt: string;
}

const FilterDataMonitoringUktCard: React.FC<FilterDataMonitoringUktProps> = ({
  initialFilters,
  onFilter,
  className = "",
}) => {

  const [filters, setFilters] = useState<FilterValues>(
    initialFilters || {
      penerima: "Mahasiswa",
      periodeMasuk: "-- Semua --",
      gelombang: "-- Semua Gelombang --",
      jalurPendaftaran: "-- Semua Jalur Pendaftaran --",
      sistemKuliah: "-- Semua Sistem Kuliah --",
      programStudi: "Universitas Ibn Khaldun",
      kelompokUkt: "-- Semua Kelompok UKT --",
    },
  );

  useEffect(() => {
    if (initialFilters) {
      setFilters(initialFilters);
    }
  }, [initialFilters]);

  // Options diambil dari constants referensi
  const penerimaOptions = referensi.penerima;
  const periodeMasukOptions = referensi.periode.includes("-- Semua --")
    ? referensi.periode
    : ["-- Semua --", ...referensi.periode];
  const gelombangOptions = [
    "-- Semua Gelombang --",
    ...referensi.gelombang.filter(
      (g) => g !== "-- Semua --" && g !== "-- Semua Gelombang --",
    ),
  ];
  const jalurPendaftaranOptions = [
    "-- Semua Jalur Pendaftaran --",
    ...referensi.jalurPendaftaran.filter(
      (j) => j !== "-- Semua --" && j !== "-- Semua Jalur Pendaftaran --",
    ),
  ];
  const sistemKuliahOptions = [
    "-- Semua Sistem Kuliah --",
    ...referensi.sistemKuliah.filter(
      (s) => s !== "-- Semua --" && s !== "-- Semua Sistem Kuliah --",
    ),
  ];
  const programStudiOptions = referensi.programStudi.filter(
    (p) => p !== "-- Semua --",
  );
  const kelompokUktOptions = referensi.kelompokUkt;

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
      className={`border-t-2 border-t-green-800 shadow-md rounded-md p-4 text-xs sm:text-sm bg-white ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
        {/* Baris 1: Kolom Kiri */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 shrink-0">
            Penerima
          </label>
          <SearchableDropdown
            options={penerimaOptions}
            defaultValue={filters.penerima}
            value={filters.penerima}
            onChange={(value) => handleFilterChange("penerima", value)}
            className="w-full"
          />
        </div>

        {/* Baris 1: Kolom Kanan */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 shrink-0">
            Periode Masuk
          </label>
          <SearchableDropdown
            options={periodeMasukOptions}
            defaultValue={filters.periodeMasuk}
            value={filters.periodeMasuk}
            onChange={(value) => handleFilterChange("periodeMasuk", value)}
            className="w-full"
          />
        </div>

        {/* Baris 2: Kolom Kiri */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 shrink-0">
            Gelombang
          </label>
          <SearchableDropdown
            options={gelombangOptions}
            defaultValue={filters.gelombang}
            value={filters.gelombang}
            onChange={(value) => handleFilterChange("gelombang", value)}
            className="w-full"
          />
        </div>

        {/* Baris 2: Kolom Kanan */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 shrink-0">
            Jalur Pendaftaran
          </label>
          <SearchableDropdown
            options={jalurPendaftaranOptions}
            defaultValue={filters.jalurPendaftaran}
            value={filters.jalurPendaftaran}
            onChange={(value) => handleFilterChange("jalurPendaftaran", value)}
            className="w-full"
          />
        </div>

        {/* Baris 3: Kolom Kiri */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 shrink-0">
            Sistem Kuliah
          </label>
          <SearchableDropdown
            options={sistemKuliahOptions}
            defaultValue={filters.sistemKuliah}
            value={filters.sistemKuliah}
            onChange={(value) => handleFilterChange("sistemKuliah", value)}
            className="w-full"
          />
        </div>

        {/* Baris 3: Kolom Kanan */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 shrink-0">
            Program Studi
          </label>
          <SearchableDropdown
            options={programStudiOptions}
            defaultValue={filters.programStudi}
            value={filters.programStudi}
            onChange={(value) => handleFilterChange("programStudi", value)}
            className="w-full"
          />
        </div>

        {/* Baris 4: Kolom Kiri */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 shrink-0">
            Kelompok UKT
          </label>
          <SearchableDropdown
            options={kelompokUktOptions}
            defaultValue={filters.kelompokUkt}
            value={filters.kelompokUkt}
            onChange={(value) => handleFilterChange("kelompokUkt", value)}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default FilterDataMonitoringUktCard;
