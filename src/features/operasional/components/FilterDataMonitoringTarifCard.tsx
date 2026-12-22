import React, { useEffect, useRef, useState } from "react";
import SearchableDropdown from "../../../components/inputs/SearchableDropdown";
import { OPERASIONAL_REFERENSI as referensi } from "../constants/operasionalReferensi";

export interface FilterDataMonitoringTarifProps {
  onFilter?: (filters: FilterValues) => void;
  className?: string;
  initialFilters?: FilterValues;
}

export interface FilterValues {
  penerima: string;
  periodeMasuk: string;
  unit: string;
  status: string;
  jenisAkun: string;
  frekuensi: string;
  kelompok: string;
}

const FilterDataMonitoringTarifCard: React.FC<FilterDataMonitoringTarifProps> = ({
  onFilter,
  className = "",
  initialFilters,
}) => {

  const [filters, setFilters] = useState<FilterValues>(
    initialFilters || {
      penerima: "Mahasiswa",
      periodeMasuk: "-- Semua --",
      unit: "Universitas Ibn Khaldun",
      status: "-- Semua --",
      jenisAkun: "-- Semua --",
      frekuensi: "-- Semua --",
      kelompok: "-- Semua --",
    },
  );

  // Options diambil dari constants referensi
  const penerimaOptions = referensi.penerima;
  const periodeOptions = [
    "-- Semua --",
    ...referensi.periode.filter(
      (p) => p !== "-- Semua --" && p !== "-- Semua Periode --",
    ),
  ];
  const unitOptions = referensi.programStudi;
  const statusOptions = referensi.statusMahasiswa;
  const jenisAkunOptions = referensi.jenisAkun;
  const frekuensiOptions = referensi.frekuensi;
  const kelompokOptions = referensi.kelompok;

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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
        {/* Baris 1 */}
        <div className="flex items-center">
          <label className="w-32 font-semibold text-blue-700">Penerima</label>
          <SearchableDropdown
            options={penerimaOptions}
            defaultValue={filters.penerima}
            onChange={(value) => handleFilterChange("penerima", value)}
            className="w-full"
          />
        </div>

        <div className="flex items-center">
          <label className="w-32 font-semibold text-blue-700">Periode Masuk</label>
          <SearchableDropdown
            options={periodeOptions}
            defaultValue={filters.periodeMasuk}
            onChange={(value) => handleFilterChange("periodeMasuk", value)}
            className="w-full"
          />
        </div>

        {/* Divider */}

        {/* Baris 2 */}
        <div className="flex items-center">
          <label className="w-32 font-semibold text-blue-700">Unit</label>
          <SearchableDropdown
            options={unitOptions}
            defaultValue={filters.unit}
            onChange={(value) => handleFilterChange("unit", value)}
            className="w-full"
          />
        </div>

        <div className="flex items-center">
          <label className="w-32 font-semibold text-blue-700">Status</label>
          <SearchableDropdown
            options={statusOptions}
            defaultValue={filters.status}
            onChange={(value) => handleFilterChange("status", value)}
            className="w-full"
          />
        </div>

        {/* Divider */}

        {/* Baris 3 */}
        <div className="flex items-center">
          <label className="w-32 font-semibold text-blue-700">Jenis Akun</label>
          <SearchableDropdown
            options={jenisAkunOptions}
            defaultValue={filters.jenisAkun}
            onChange={(value) => handleFilterChange("jenisAkun", value)}
            className="w-full"
          />
        </div>

        <div className="flex items-center">
          <label className="w-32 font-semibold text-blue-700">Frekuensi</label>
          <SearchableDropdown
            options={frekuensiOptions}
            defaultValue={filters.frekuensi}
            onChange={(value) => handleFilterChange("frekuensi", value)}
            className="w-full"
          />
        </div>

        {/* Divider */}

        {/* Baris 4 */}
        <div className="flex items-center">
          <label className="w-32 font-semibold text-blue-700">Kelompok</label>
          <SearchableDropdown
            options={kelompokOptions}
            defaultValue={filters.kelompok}
            onChange={(value) => handleFilterChange("kelompok", value)}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default FilterDataMonitoringTarifCard;
