import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../common/routes/routes";
import FilterDataGenerateTagihanCard, {
  type FilterValues,
} from "../components/FilterDataGenerateTagihanCard";
import TagihanPendaftarTable from "../components/TagihanPendaftarTable";
import {
  GENERATE_PENDAFTAR_COLUMNS,
  buildGenerateUnitTree,
  filterGenerateUnitTree,
} from "../constants/generateReferensi";

export default function TagihanPendaftarPage() {
  document.title = "Generate Tagihan Pendaftar";
  const navigate = useNavigate();

  const [currentFilters, setCurrentFilters] = useState<FilterValues>({
    frekuensi: "Tiap Transaksi",
    periodeTagihan: "2025 Genap",
    periodeMasuk: "-- Semua Periode Masuk --",
    gelombang: "-- Semua Gelombang --",
    jalurPendaftaran: "-- Semua Jalur Pendaftaran --",
    sistemKuliah: "-- Semua Sistem Kuliah --",
    unitKerja: "Universitas Ibn Khaldun",
  });

  // Data hierarki universitas, fakultas, dan program studi
  const dummyData = useMemo(
    () => buildGenerateUnitTree(GENERATE_PENDAFTAR_COLUMNS),
    [],
  );

  // Filter data tabel berdasarkan unit kerja yang dipilih di filter
  const filteredData = useMemo(
    () => filterGenerateUnitTree(dummyData, currentFilters.unitKerja),
    [currentFilters.unitKerja, dummyData],
  );

  // Aksi Klik di Tabel: Navigasi ke Halaman Detail Monitoring Generate Tagihan Pendaftar
  const handleDetail = (item: any) => {
    navigate(ROUTES.GENERATE.DETAIL_MONITORING_TAGIHAN_PENDAFTAR, {
      state: {
        item,
        frekuensi: currentFilters.frekuensi,
        periodeTagihan: currentFilters.periodeTagihan,
      },
    });
  };

  return (
    <>
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium text-gray-900">
          Generate Tagihan Pendaftar
        </h1>
      </div>

      <div>
        <FilterDataGenerateTagihanCard
          storageKey="saved_filter_generate_tagihan_pendaftar"
          onFilter={(filters) => {
            setCurrentFilters(filters);
          }}
        />
      </div>

      <div className="container shadow-md rounded-md border-t-green-800 border-t-4 p-4 mt-4 bg-white">
        <TagihanPendaftarTable
          data={filteredData}
          columns={GENERATE_PENDAFTAR_COLUMNS}
          onDetail={handleDetail}
          onGenerate={handleDetail}
        />
      </div>
    </>
  );
}
