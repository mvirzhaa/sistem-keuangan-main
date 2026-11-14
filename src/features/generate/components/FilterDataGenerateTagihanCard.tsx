import React, { useState } from "react";
import Dropdown from "../../../components/inputs/Dropdown";
import { IoFilter } from "react-icons/io5";
import { GENERATE_REFERENSI } from "../constants/generateReferensi";

interface FilterDataGenerateTagihanProps {
  onFilter?: (filters: FilterValues) => void;
  storageKey?: string;
  className?: string;
}

export interface FilterValues {
  frekuensi: string;
  periodeTagihan: string;
  periodeMasuk: string;
  gelombang: string;
  jalurPendaftaran: string;
  sistemKuliah: string;
  unitKerja: string;
}

const defaultFilters: FilterValues = {
  frekuensi: "Tiap Transaksi",
  periodeTagihan: "2025 Genap",
  periodeMasuk: "-- Semua Periode Masuk --",
  gelombang: "-- Semua Gelombang --",
  jalurPendaftaran: "-- Semua Jalur Pendaftaran --",
  sistemKuliah: "-- Semua Sistem Kuliah --",
  unitKerja: "Universitas Ibn Khaldun",
};

const FilterDataGenerateTagihanCard: React.FC<FilterDataGenerateTagihanProps> = ({
  onFilter,
  className = "",
}) => {
  const [filters, setFilters] = useState<FilterValues>(defaultFilters);

  // Options untuk dropdown dari generateReferensi
  const frekuensiOptions = GENERATE_REFERENSI.frekuensi;
  const periodeTagihanOptions = GENERATE_REFERENSI.periodeTagihan;
  const periodeMasukOptions = GENERATE_REFERENSI.periodeMasukFilter;
  const gelombangOptions = GENERATE_REFERENSI.gelombang;
  const jalurPendaftaranOptions = GENERATE_REFERENSI.jalurPendaftaran;
  const sistemKuliahOptions = GENERATE_REFERENSI.sistemKuliah;
  const unitKerjaOptions = GENERATE_REFERENSI.unitKerja;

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

  return (
    <div
      className={`border-t-4 border-t-amber-500 bg-white rounded-md shadow-md p-5 text-xs ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Baris 1 */}
        <div className="flex items-center">
          <label className="w-36 font-medium text-amber-600 text-sm flex-shrink-0">
            Frekuensi
          </label>
          <Dropdown
            options={frekuensiOptions}
            defaultValue={filters.frekuensi}
            value={filters.frekuensi}
            onChange={(value) => handleFilterChange("frekuensi", value)}
            className="w-full"
          />
        </div>

        <div className="flex items-center">
          <label className="w-36 font-medium text-amber-600 text-sm flex-shrink-0">
            Periode Tagihan
          </label>
          <Dropdown
            options={periodeTagihanOptions}
            defaultValue={filters.periodeTagihan}
            value={filters.periodeTagihan}
            onChange={(value) => handleFilterChange("periodeTagihan", value)}
            className="w-full"
          />
        </div>

        {/* Divider */}
        <div className="md:col-span-2 border-b border-gray-100 my-1"></div>

        {/* Baris 2 */}
        <div className="flex items-center">
          <label className="w-36 font-medium text-amber-600 text-sm flex-shrink-0">
            Periode Masuk
          </label>
          <Dropdown
            options={periodeMasukOptions}
            defaultValue={filters.periodeMasuk}
            value={filters.periodeMasuk}
            onChange={(value) => handleFilterChange("periodeMasuk", value)}
            className="w-full"
          />
        </div>

        <div className="flex items-center">
          <label className="w-36 font-medium text-amber-600 text-sm flex-shrink-0">
            Gelombang
          </label>
          <Dropdown
            options={gelombangOptions}
            defaultValue={filters.gelombang}
            value={filters.gelombang}
            onChange={(value) => handleFilterChange("gelombang", value)}
            className="w-full"
          />
        </div>

        {/* Baris 3 */}
        <div className="flex items-center">
          <label className="w-36 font-medium text-amber-600 text-sm flex-shrink-0">
            Jalur Pendaftaran
          </label>
          <Dropdown
            options={jalurPendaftaranOptions}
            defaultValue={filters.jalurPendaftaran}
            value={filters.jalurPendaftaran}
            onChange={(value) => handleFilterChange("jalurPendaftaran", value)}
            className="w-full"
          />
        </div>

        <div className="flex items-center">
          <label className="w-36 font-medium text-amber-600 text-sm flex-shrink-0">
            Sistem Kuliah
          </label>
          <Dropdown
            options={sistemKuliahOptions}
            defaultValue={filters.sistemKuliah}
            value={filters.sistemKuliah}
            onChange={(value) => handleFilterChange("sistemKuliah", value)}
            className="w-full"
          />
        </div>

        {/* Baris 4 */}
        <div className="flex items-center">
          <label className="w-36 font-medium text-amber-600 text-sm flex-shrink-0">
            Unit Kerja
          </label>
          <Dropdown
            options={unitKerjaOptions}
            defaultValue={filters.unitKerja}
            value={filters.unitKerja}
            onChange={(value) => handleFilterChange("unitKerja", value)}
            className="w-full"
          />
        </div>

        <div className="flex justify-end items-center">
          <button
            type="button"
            onClick={handleSubmit}
            className="bg-amber-500 text-white px-4 py-2 rounded-md flex items-center hover:bg-amber-600 transition-colors shadow-sm font-medium cursor-pointer"
          >
            <IoFilter className="mr-2" />
            Simpan Filter
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterDataGenerateTagihanCard;
