import React, { useEffect, useRef, useState } from "react";
import Dropdown from "../../../components/inputs/Dropdown";
import { TRANSAKSI_REFERENSI as referensi } from "../constants/transaksiReferensi";

export interface FilterPotonganDanBeasiswaValues {
  jenisPotongan: string;
  penerima: string;
  beasiswa: string;
  periodeAkademik: string;
}

export const defaultFilterPotonganValues: FilterPotonganDanBeasiswaValues = {
  jenisPotongan: "Beasiswa",
  penerima: "Mahasiswa",
  beasiswa: "-- Semua Beasiswa --",
  periodeAkademik: "-- Semua Periode --",
};

interface FilterDataPotonganDanBeasiswaProps {
  onFilter?: (filters: FilterPotonganDanBeasiswaValues) => void;
  className?: string;
  initialFilters?: FilterPotonganDanBeasiswaValues;
}

const FilterDataPotonganDanBeasiswaCard: React.FC<
  FilterDataPotonganDanBeasiswaProps
> = ({ onFilter, className = "", initialFilters }) => {

  const [filters, setFilters] = useState<FilterPotonganDanBeasiswaValues>(
    initialFilters || defaultFilterPotonganValues
  );

  useEffect(() => {
    if (initialFilters) {
      setFilters(initialFilters);
    }
  }, [initialFilters]);

  // Options diambil dari constants referensi
  const jenisPotonganOptions = ["Beasiswa", "Potongan Biaya"];

  const penerimaOptions = referensi.penerima?.length
    ? referensi.penerima
    : ["Mahasiswa", "Pendaftar"];

  const beasiswaOptions = [
    "-- Semua Beasiswa --",
    "BCB (Beasiswa Cendikia Baznas) 2024",
    "BCB (Beasiswa Cendikia Baznas) 2023",
    "Beasiswa KIP",
    "Beasiswa Prestasi",
    "Beasiswa Tahfidz",
  ];

  const periodeAkademikOptions = [
    "-- Semua Periode --",
    ...(referensi.periode?.filter(
      (p) => p !== "-- Semua --" && p !== "-- Semua Periode --"
    ) || [
      "2026 Ganjil",
      "2026 Genap",
      "2025 Ganjil",
      "2025 Genap",
      "2024 Ganjil",
      "2024 Genap",
    ]),
  ];

  // Handle perubahan filter
  const handleFilterChange = (
    key: keyof FilterPotonganDanBeasiswaValues,
    value: string
  ) => {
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
      className={`bg-white border-t-2 border-t-green-800 rounded-md shadow-md p-5 text-sm ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
        {/* Baris 1: Jenis Potongan & Beasiswa */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 text-xs shrink-0">
            Jenis Potongan
          </label>
          <div className="flex-1">
            <Dropdown
              options={jenisPotonganOptions}
              value={filters.jenisPotongan}
              defaultValue="Beasiswa"
              onChange={(value) => handleFilterChange("jenisPotongan", value)}
              className="w-full text-sm"
            />
          </div>
        </div>

        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 text-xs shrink-0">
            Beasiswa
          </label>
          <div className="flex-1">
            <Dropdown
              options={beasiswaOptions}
              value={filters.beasiswa}
              defaultValue="-- Semua Beasiswa --"
              onChange={(value) => handleFilterChange("beasiswa", value)}
              className="w-full text-sm"
            />
          </div>
        </div>

        {/* Baris 2: Penerima & Periode Akademik */}
        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 text-xs shrink-0">
            Penerima
          </label>
          <div className="flex-1">
            <Dropdown
              options={penerimaOptions}
              value={filters.penerima}
              defaultValue="Mahasiswa"
              onChange={(value) => handleFilterChange("penerima", value)}
              className="w-full text-sm"
            />
          </div>
        </div>

        <div className="flex items-center">
          <label className="w-36 font-semibold text-blue-700 text-xs shrink-0">
            Periode Akademik
          </label>
          <div className="flex-1">
            <Dropdown
              options={periodeAkademikOptions}
              value={filters.periodeAkademik}
              defaultValue="-- Semua Periode --"
              onChange={(value) => handleFilterChange("periodeAkademik", value)}
              className="w-full text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterDataPotonganDanBeasiswaCard;
