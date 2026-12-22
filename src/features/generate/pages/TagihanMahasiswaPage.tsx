import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../common/routes/routes";
import FilterDataGenerateTagihanCard, {
  type FilterValues,
} from "../components/FilterDataGenerateTagihanCard";
import TagihanMahasiswaTable from "../components/TagihanMahasiswaTable";
import GenerateTagihanActionModal from "../components/GenerateTagihanActionModal";
import generateApi from "../services/generate.api";
import { notifyError, notifySuccess } from "../../../common/helpers/toast";
import {
  GENERATE_MAHASISWA_COLUMNS,
  buildGenerateUnitTree,
  filterGenerateUnitTree,
} from "../constants/generateReferensi";

export default function TagihanMahasiswaPage() {
  document.title = "Generate Tagihan Mahasiswa";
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

  // State untuk modal generate / cancel
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    mode: "generate" | "cancel";
    item?: any;
  }>({
    isOpen: false,
    mode: "generate",
  });

  const dummyData = useMemo(
    () => buildGenerateUnitTree(GENERATE_MAHASISWA_COLUMNS),
    [],
  );

  // Filter tabel berdasarkan unit kerja yang dipilih di filter
  const filteredData = useMemo(
    () => filterGenerateUnitTree(dummyData, currentFilters.unitKerja),
    [currentFilters.unitKerja, dummyData],
  );

  // Aksi 1 (Pensil): Navigasi ke halaman Detail Monitoring Generate Tagihan Mahasiswa
  const handleDetail = (item: any) => {
    navigate(ROUTES.GENERATE.DETAIL_MONITORING_TAGIHAN_MAHASISWA, {
      state: {
        item,
        frekuensi: currentFilters.frekuensi,
        periodeTagihan: currentFilters.periodeTagihan,
      },
    });
  };

  // Aksi 2 (Ceklis Hijau): Buka Modal Generate Tagihan
  const handleOpenGenerateModal = (item: any) => {
    setModalState({
      isOpen: true,
      mode: "generate",
      item,
    });
  };

  // Aksi 3 (Silang Merah): Buka Modal Batalkan Tagihan
  const handleOpenCancelModal = (item: any) => {
    setModalState({
      isOpen: true,
      mode: "cancel",
      item,
    });
  };

  // Konfirmasi dari modal
  const handleModalConfirm = async (
    selectedItems: string[],
    mode: "generate" | "cancel",
  ) => {
    const payload = {
      unitId: modalState.item?.id,
      unitNama: modalState.item?.name,
      frekuensi: currentFilters.frekuensi,
      periodeTagihan: currentFilters.periodeTagihan,
      periodeMasuk: currentFilters.periodeMasuk,
      gelombang: currentFilters.gelombang,
      jalurPendaftaran: currentFilters.jalurPendaftaran,
      sistemKuliah: currentFilters.sistemKuliah,
      items: selectedItems,
    };
    try {
      if (mode === "generate") {
        await generateApi.generateTagihanMahasiswa(payload);
        notifySuccess("Generate tagihan mahasiswa berhasil diproses");
      } else {
        await generateApi.batalkanTagihanMahasiswa(payload);
        notifySuccess("Tagihan mahasiswa berhasil dibatalkan");
      }
    } catch (err) {
      console.error("Gagal memproses aksi generate tagihan:", err);
      notifyError("Gagal memproses aksi generate tagihan");
    } finally {
      setModalState((prev) => ({ ...prev, isOpen: false }));
    }
  };

  return (
    <>
      <div className="flex items-baseline space-x-3 mb-4">
        <h1 className="text-2xl font-medium text-gray-900">
          Generate Tagihan Mahasiswa
        </h1>
      </div>

      {/* Card Filter */}
      <div>
        <FilterDataGenerateTagihanCard
          storageKey="saved_filter_generate_tagihan_mahasiswa"
          onFilter={(filters) => {
            setCurrentFilters(filters);
          }}
        />
      </div>

      {/* Wrapper Tabel: bg-white */}
      <div className="container shadow-md rounded-md border-t-2 border-t-green-800 p-4 mt-4 bg-white">
        <TagihanMahasiswaTable
          data={filteredData}
          columns={GENERATE_MAHASISWA_COLUMNS}
          onDetail={handleDetail}
          onGenerate={handleOpenGenerateModal}
          onCancel={handleOpenCancelModal}
        />
      </div>

      {/* Modal Aksi Reusable */}
      <GenerateTagihanActionModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState((prev) => ({ ...prev, isOpen: false }))}
        mode={modalState.mode}
        frekuensi={currentFilters.frekuensi}
        unitName={modalState.item?.name}
        onConfirm={handleModalConfirm}
      />
    </>
  );
}
