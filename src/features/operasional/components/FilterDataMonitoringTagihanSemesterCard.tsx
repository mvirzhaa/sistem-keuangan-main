import React, { useEffect, useRef, useState } from "react";
import SearchableDropdown from "../../../components/inputs/SearchableDropdown";
import { OPERASIONAL_REFERENSI as referensi } from "../constants/operasionalReferensi";

export interface FilterTagihanSemesterValues {
  periodeAkademik: string;
  unitKerja: string;
  angkatan: string;
  statusKuliah: string;
  statusTagihan: string;
  jenisTagihan: string;
  tidakLolosAturan: string;
}

export interface FilterDataMonitoringTagihanSemesterProps {
  onFilter?: (filters: FilterTagihanSemesterValues) => void;
  className?: string;
  initialFilters?: FilterTagihanSemesterValues;
}

const FilterDataMonitoringTagihanSemesterCard: React.FC<
  FilterDataMonitoringTagihanSemesterProps
> = ({ onFilter, className = "", initialFilters }) => {

  const [filters, setFilters] = useState<FilterTagihanSemesterValues>(
    initialFilters || {
      periodeAkademik: "-- Semua --",
      unitKerja: "Universitas Ibn Khaldun",
      angkatan: "-- Semua Angkatan --",
      statusKuliah: "-- Semua Status Kuliah --",
      statusTagihan: "-- Semua Status Tagihan --",
      jenisTagihan: "-- Semua Jenis Tagihan --",
      tidakLolosAturan: "-",
    },
  );

  useEffect(() => {
    if (initialFilters) {
      setFilters(initialFilters);
    }
  }, [initialFilters]);

  // Options diambil dari constants referensi
  const periodeAkademikOptions = referensi.periode.includes("-- Semua --")
    ? referensi.periode
    : ["-- Semua --", ...referensi.periode];
  const unitKerjaOptions = referensi.programStudi.filter(
    (p) => p !== "-- Semua --",
  );
  const angkatanOptions = [
    "-- Semua Angkatan --",
    ...referensi.angkatan.filter(
      (a) => a !== "-- Semua --" && a !== "-- Semua Angkatan --",
    ),
  ];
  const statusKuliahOptions = referensi.statusKuliah;
  const statusTagihanOptions = referensi.statusTagihan;
  const jenisTagihanOptions = referensi.jenisTagihan;
  const tidakLolosAturanOptions = [
    "-",
    "Mengambil Cuti",
    "Melihat KHS",
    "Kegiatan Pendukung",
    "Pengambilan KRS reguler (Gasal/Genap)",
    "Pengambilan KRS Semester Pendek",
    "Presensi mahasiswa",
    "Mengambil Proposal",
    "Mengambil Skripsi",
    "Mengikuti UAS",
    "Mengikuti UTS",
    "Mengikuti Wisuda",
  ];

  const handleFilterChange = (
    field: keyof FilterTagihanSemesterValues,
    value: string,
  ) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleApplyFilter = () => {
    if (onFilter) {
      onFilter(filters);
    }
  };

  // Filter langsung diterapkan saat nilai berubah (tanpa tombol "Simpan Filter")
  const lastApplied_handleApplyFilter = useRef(JSON.stringify(filters));
  useEffect(() => {
    const next = JSON.stringify(filters);
    if (next === lastApplied_handleApplyFilter.current) return;
    lastApplied_handleApplyFilter.current = next;
    handleApplyFilter();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  return (
    <div
      className={`border-t-2 border-t-green-800 shadow-md rounded-md p-4 text-xs sm:text-sm bg-white ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
        {/* Periode Akademik */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 shrink-0">
            Periode Akademik
          </label>
          <SearchableDropdown
            options={periodeAkademikOptions}
            defaultValue={filters.periodeAkademik}
            value={filters.periodeAkademik}
            onChange={(val) => handleFilterChange("periodeAkademik", val)}
            className="w-full"
          />
        </div>

        {/* Unit Kerja */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 shrink-0">
            Unit Kerja
          </label>
          <SearchableDropdown
            options={unitKerjaOptions}
            defaultValue={filters.unitKerja}
            value={filters.unitKerja}
            onChange={(val) => handleFilterChange("unitKerja", val)}
            className="w-full"
          />
        </div>

        {/* Angkatan */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 shrink-0">
            Angkatan
          </label>
          <SearchableDropdown
            options={angkatanOptions}
            defaultValue={filters.angkatan}
            value={filters.angkatan}
            onChange={(val) => handleFilterChange("angkatan", val)}
            className="w-full"
          />
        </div>

        {/* Status Kuliah */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 shrink-0">
            Status Kuliah
          </label>
          <SearchableDropdown
            options={statusKuliahOptions}
            defaultValue={filters.statusKuliah}
            value={filters.statusKuliah}
            onChange={(val) => handleFilterChange("statusKuliah", val)}
            className="w-full"
          />
        </div>

        {/* Status Tagihan */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 shrink-0">
            Status Tagihan
          </label>
          <SearchableDropdown
            options={statusTagihanOptions}
            defaultValue={filters.statusTagihan}
            value={filters.statusTagihan}
            onChange={(val) => handleFilterChange("statusTagihan", val)}
            className="w-full"
          />
        </div>

        {/* Jenis Tagihan */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 shrink-0">
            Jenis Tagihan
          </label>
          <SearchableDropdown
            options={jenisTagihanOptions}
            defaultValue={filters.jenisTagihan}
            value={filters.jenisTagihan}
            onChange={(val) => handleFilterChange("jenisTagihan", val)}
            className="w-full"
          />
        </div>

        {/* Tidak Lolos Aturan */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 shrink-0">
            Tidak Lolos Aturan
          </label>
          <SearchableDropdown
            options={tidakLolosAturanOptions}
            defaultValue={filters.tidakLolosAturan}
            value={filters.tidakLolosAturan}
            onChange={(val) => handleFilterChange("tidakLolosAturan", val)}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default FilterDataMonitoringTagihanSemesterCard;
