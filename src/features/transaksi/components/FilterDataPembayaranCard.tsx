import React, { useState, useEffect } from "react";
import SearchableDropdown from "../../../components/inputs/SearchableDropdown";
import { IoFilter } from "react-icons/io5";
import { TRANSAKSI_REFERENSI as referensi } from "../constants/transaksiReferensi";

export interface FilterPembayaranValues {
  penerima: string;
  periodePembayaran: string;
  metodePembayaran: string;
  channel: string;
  angkatan: string;
  programStudi: string;
  gelombang: string;
  jalurPendaftaran: string;
  sistemKuliah: string;
}

export interface FilterDataPembayaranProps {
  onFilter?: (filters: FilterPembayaranValues) => void;
  className?: string;
  initialFilters?: FilterPembayaranValues;
}

export const defaultFilterPembayaranValues: FilterPembayaranValues = {
  penerima: "Mahasiswa",
  periodePembayaran: "-- Semua Periode --",
  metodePembayaran: "-- Semua Metode Pembayaran --",
  channel: "-- Semua Channel --",
  angkatan: "-- Semua Angkatan --",
  programStudi: "Universitas Ibn Khaldun",
  gelombang: "-- Semua Gelombang --",
  jalurPendaftaran: "-- Semua Jalur Pendaftaran --",
  sistemKuliah: "-- Semua Sistem Kuliah --",
};

const FilterDataPembayaranCard: React.FC<FilterDataPembayaranProps> = ({
  onFilter,
  className = "",
  initialFilters,
}) => {

  const [filters, setFilters] = useState<FilterPembayaranValues>(
    initialFilters || defaultFilterPembayaranValues
  );

  useEffect(() => {
    if (initialFilters) {
      setFilters(initialFilters);
    }
  }, [initialFilters]);

  // Options diambil dari constants referensi
  const penerimaOptions = referensi.penerima.length
    ? referensi.penerima
    : ["Mahasiswa", "Pendaftar"];

  const periodePembayaranOptions = [
    "-- Semua Periode --",
    ...(referensi.periode.length
      ? referensi.periode.filter(
          (p) => p !== "-- Semua --" && p !== "-- Semua Periode --"
        )
      : [
          "2026 Ganjil",
          "2026 Genap",
          "2025 Ganjil",
          "2025 Genap",
          "2024 Genap",
          "2024 Ganjil",
        ]),
  ];

  const metodePembayaranOptions = [
    "-- Semua Metode Pembayaran --",
    "EduFin",
    "Kasir BASK UIKA",
    "SevimaPay",
    "Transfer",
    "Virtual Account",
    "Cash",
    "QRIS",
  ];

  const channelOptions = [
    "-- Semua Channel --",
    "BPRS Amanah Ummah",
    "Shopee",
    "Bank Muamalat",
    "Tokopedia",
  ];

  const angkatanOptions = [
    "-- Semua Angkatan --",
    ...referensi.angkatan.filter(
      (a) => a !== "-- Semua --" && a !== "-- Semua Angkatan --"
    ),
  ];

  const programStudiOptions = referensi.programStudi.filter(
    (p) => p !== "-- Semua --"
  );

  const gelombangOptions = [
    "-- Semua Gelombang --",
    ...referensi.gelombang.filter(
      (g) => g !== "-- Semua --" && g !== "-- Semua Gelombang --"
    ),
  ];

  const jalurPendaftaranOptions = [
    "-- Semua Jalur Pendaftaran --",
    ...referensi.jalurPendaftaran.filter(
      (j) => j !== "-- Semua --" && j !== "-- Semua Jalur Pendaftaran --"
    ),
  ];

  const sistemKuliahOptions = [
    "-- Semua Sistem Kuliah --",
    ...referensi.sistemKuliah.filter(
      (s) => s !== "-- Semua --" && s !== "-- Semua Sistem Kuliah --"
    ),
  ];

  // Handle perubahan filter di state lokal (tidak langsung trigger onFilter)
  const handleFilterChange = (
    key: keyof FilterPembayaranValues,
    value: string
  ) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // Hanya submit/terapkan filter saat tombol "Simpan Filter" diklik
  const handleSaveFilter = (e: React.FormEvent) => {
    e.preventDefault();
    if (onFilter) {
      onFilter(filters);
    }
  };

  return (
    <form
      onSubmit={handleSaveFilter}
      className={`bg-white border-t-4 border-t-amber-500 rounded-md shadow-md p-5 text-sm ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
        {/* Baris 1: Penerima & Periode Pembayaran */}
        <div className="flex items-center justify-between">
          <label className="w-36 font-medium text-amber-600 text-sm">
            Penerima
          </label>
          <SearchableDropdown
            options={penerimaOptions}
            value={filters.penerima}
            defaultValue={filters.penerima}
            onChange={(value) => handleFilterChange("penerima", value)}
            className="w-full text-sm"
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="w-36 font-medium text-amber-600 text-sm">
            Periode Pembayaran
          </label>
          <SearchableDropdown
            options={periodePembayaranOptions}
            value={filters.periodePembayaran}
            defaultValue={filters.periodePembayaran}
            onChange={(value) => handleFilterChange("periodePembayaran", value)}
            className="w-full text-sm"
          />
        </div>

        {/* Baris 2: Metode Pembayaran & Channel */}
        <div className="flex items-center justify-between">
          <label className="w-36 font-medium text-amber-600 text-sm">
            Metode Pembayaran
          </label>
          <SearchableDropdown
            options={metodePembayaranOptions}
            value={filters.metodePembayaran}
            defaultValue={filters.metodePembayaran}
            onChange={(value) => handleFilterChange("metodePembayaran", value)}
            className="w-full text-sm"
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="w-36 font-medium text-amber-600 text-sm">
            Channel
          </label>
          <SearchableDropdown
            options={channelOptions}
            value={filters.channel}
            defaultValue={filters.channel}
            onChange={(value) => handleFilterChange("channel", value)}
            className="w-full text-sm"
          />
        </div>

        {/* Baris 3: Angkatan & Program Studi */}
        <div className="flex items-center justify-between">
          <label className="w-36 font-medium text-amber-600 text-sm">
            Angkatan
          </label>
          <SearchableDropdown
            options={angkatanOptions}
            value={filters.angkatan}
            defaultValue={filters.angkatan}
            onChange={(value) => handleFilterChange("angkatan", value)}
            className="w-full text-sm"
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="w-36 font-medium text-amber-600 text-sm">
            Program Studi
          </label>
          <SearchableDropdown
            options={programStudiOptions}
            value={filters.programStudi}
            defaultValue={filters.programStudi}
            onChange={(value) => handleFilterChange("programStudi", value)}
            className="w-full text-sm"
          />
        </div>

        {/* Baris 4: Gelombang & Jalur Pendaftaran */}
        <div className="flex items-center justify-between">
          <label className="w-36 font-medium text-amber-600 text-sm">
            Gelombang
          </label>
          <SearchableDropdown
            options={gelombangOptions}
            value={filters.gelombang}
            defaultValue={filters.gelombang}
            onChange={(value) => handleFilterChange("gelombang", value)}
            className="w-full text-sm"
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="w-36 font-medium text-amber-600 text-sm">
            Jalur Pendaftaran
          </label>
          <SearchableDropdown
            options={jalurPendaftaranOptions}
            value={filters.jalurPendaftaran}
            defaultValue={filters.jalurPendaftaran}
            onChange={(value) => handleFilterChange("jalurPendaftaran", value)}
            className="w-full text-sm"
          />
        </div>

        {/* Baris 5: Sistem Kuliah & Tombol Simpan Filter */}
        <div className="flex items-center justify-between">
          <label className="w-36 font-medium text-amber-600 text-sm">
            Sistem Kuliah
          </label>
          <SearchableDropdown
            options={sistemKuliahOptions}
            value={filters.sistemKuliah}
            defaultValue={filters.sistemKuliah}
            onChange={(value) => handleFilterChange("sistemKuliah", value)}
            className="w-full text-sm"
          />
        </div>

        <div className="flex justify-end items-center pt-1">
          <button
            type="submit"
            className="bg-amber-500 hover:bg-amber-600 text-white font-medium px-4 py-2 rounded-md flex items-center transition-colors cursor-pointer text-xs shadow-sm whitespace-nowrap"
          >
            <IoFilter className="mr-2 text-sm" />
            Simpan Filter
          </button>
        </div>
      </div>
    </form>
  );
};

export default FilterDataPembayaranCard;
