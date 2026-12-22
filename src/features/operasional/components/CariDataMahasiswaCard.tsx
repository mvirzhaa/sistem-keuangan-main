import React, { useEffect, useRef, useState } from "react";
import SearchableDropdown from "../../../components/inputs/SearchableDropdown";
import { OPERASIONAL_REFERENSI as referensi } from "../constants/operasionalReferensi";

export interface FilterData {
  penerima: string;
  periodeMasuk: string;
  gelombang: string;
  jalurPendaftaran: string;
  sistemKuliah: string;
  programStudi: string;
}

interface CariDataMahasiswaCardProps {
  filters?: FilterData;
  onFilterChange?: (filters: FilterData) => void;
  onSearch?: (filters: FilterData) => void;
  className?: string;
}

const CariDataMahasiswaCard: React.FC<CariDataMahasiswaCardProps> = ({
  filters: propFilters,
  onFilterChange,
  onSearch,
  className = "",
}) => {

  const [internalFilters, setInternalFilters] = useState<FilterData>(
    propFilters || {
      penerima: "Mahasiswa",
      periodeMasuk: "2026 Ganjil",
      gelombang: "-- Semua --",
      jalurPendaftaran: "-- Semua --",
      sistemKuliah: "-- Semua --",
      programStudi: "-- Semua --",
    },
  );

  // Sinkronisasi state lokal saat propFilters berubah (misal saat reset / refresh)
  useEffect(() => {
    if (propFilters) {
      setInternalFilters(propFilters);
    }
  }, [propFilters]);

  // Options diambil dari constants referensi
  const penerimaOptions = referensi.penerima;
  const periodeOptions = referensi.periode.includes("-- Semua --")
    ? referensi.periode
    : ["-- Semua --", ...referensi.periode];
  const gelombangOptions = referensi.gelombang;
  const jalurOptions = referensi.jalurPendaftaran;
  const sistemOptions = referensi.sistemKuliah;
  const programOptions = referensi.programStudi;

  // Handle perubahan filter hanya di state lokal card
  const handleDropdownChange = (key: keyof FilterData, value: string) => {
    setInternalFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // Handle tombol Simpan Filter: baru memicu aksi filter ke halaman / parent
  const handleApplyFilter = () => {
    if (onFilterChange) {
      onFilterChange(internalFilters);
    }
    if (onSearch) {
      onSearch(internalFilters);
    }
  };

  // Filter langsung diterapkan saat nilai berubah (tanpa tombol "Simpan Filter")
  const lastApplied_handleApplyFilter = useRef(JSON.stringify(internalFilters));
  useEffect(() => {
    const next = JSON.stringify(internalFilters);
    if (next === lastApplied_handleApplyFilter.current) return;
    lastApplied_handleApplyFilter.current = next;
    handleApplyFilter();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [internalFilters]);

  return (
    <div
      className={`border-t-2 border-t-green-800 shadow-md rounded-md p-4 text-xs sm:text-sm bg-white ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
        {/* Kolom Kiri */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="w-32 font-semibold text-blue-700">Penerima</label>
            <SearchableDropdown
              options={penerimaOptions}
              value={internalFilters.penerima}
              defaultValue={internalFilters.penerima}
              onChange={(value) => handleDropdownChange("penerima", value)}
              className="w-72 sm:w-96"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="w-32 font-semibold text-blue-700">Gelombang</label>
            <SearchableDropdown
              options={gelombangOptions}
              value={internalFilters.gelombang}
              defaultValue={internalFilters.gelombang}
              onChange={(value) => handleDropdownChange("gelombang", value)}
              className="w-72 sm:w-96"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="w-32 font-semibold text-blue-700">Sistem Kuliah</label>
            <SearchableDropdown
              options={sistemOptions}
              value={internalFilters.sistemKuliah}
              defaultValue={internalFilters.sistemKuliah}
              onChange={(value) => handleDropdownChange("sistemKuliah", value)}
              className="w-72 sm:w-96"
            />
          </div>
        </div>

        {/* Kolom Kanan */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="w-32 font-semibold text-blue-700">Periode Masuk</label>
            <SearchableDropdown
              options={periodeOptions}
              value={internalFilters.periodeMasuk}
              defaultValue={internalFilters.periodeMasuk}
              onChange={(value) => handleDropdownChange("periodeMasuk", value)}
              className="w-72 sm:w-96"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="w-32 font-semibold text-blue-700">
              Jalur Pendaftaran
            </label>
            <SearchableDropdown
              options={jalurOptions}
              value={internalFilters.jalurPendaftaran}
              defaultValue={internalFilters.jalurPendaftaran}
              onChange={(value) => handleDropdownChange("jalurPendaftaran", value)}
              className="w-72 sm:w-96"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="w-32 font-semibold text-blue-700">Program Studi</label>
            <SearchableDropdown
              options={programOptions}
              value={internalFilters.programStudi}
              defaultValue={internalFilters.programStudi}
              onChange={(value) => handleDropdownChange("programStudi", value)}
              className="w-72 sm:w-96"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CariDataMahasiswaCard;
